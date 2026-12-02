"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { loadCatalog, validateContent } = require("./catalog");
const { loadConfig, loadEnvironment } = require("./config");
const { loadState } = require("./project");
const { readJson, assertNoLinks } = require("./files");

function probe(command, args) {
  const result = spawnSync(command, args, { encoding: "utf8", timeout: 10000, windowsHide: true });
  if (result.error) return { ok: false, message: result.error.message };
  return {
    ok: result.status === 0,
    message: (result.status === 0 ? result.stdout : result.stderr).trim().split(/\r?\n/)[0] ||
      `${command} exited with status ${result.status}`,
  };
}

function doctor(root, { strict = false } = {}) {
  const checks = [];
  const add = (name, status, message) => checks.push({ name, status, message });
  add("Node.js", Number(process.versions.node.split(".")[0]) >= 22 ? "pass" : "fail", process.version);
  let catalog;
  try {
    catalog = loadCatalog(root);
    const errors = validateContent(root, catalog);
    add("Purview content", errors.length ? "fail" : "pass",
      errors.length ? errors.join("; ") : `${catalog.personas.length} personas, ${catalog.skills.length} skills, ${catalog.templates.length} templates`);
  } catch (error) {
    add("Purview content", "fail", error.message);
  }
  try {
    if (!catalog) throw new Error("Cannot validate the active persona without a valid local catalog.");
    const config = loadConfig(root, catalog);
    loadState(root);
    for (const file of ["team.md", "routing.md", "ceremonies.md"]) {
      const target = path.join(root, ".squad", file);
      assertNoLinks(target);
      if (!fs.statSync(target).isFile()) throw new Error(`Missing active team file: ${file}`);
    }
    const skillFile = path.join(root, ".squad", "skills.json");
    assertNoLinks(skillFile);
    const active = readJson(skillFile);
    const expected = catalog.personas.find((persona) => persona.id === config.persona).skills;
    if (active.schemaVersion !== 1 || active.persona !== config.persona ||
        !Array.isArray(active.skills) || active.skills.length !== expected.length ||
        active.skills.some((skill, index) => !skill || skill.id !== expected[index] ||
          skill.path !== catalog.skills.find((entry) => entry.id === skill.id)?.path)) {
      throw new Error("Active skill selection does not match the configured persona.");
    }
    add("Project", "pass", `Active persona: ${config.persona}`);
  } catch (error) {
    add("Project", "fail", `${error.message} Initialize a separate project directory first.`);
  }
  try {
    const environment = loadEnvironment(root);
    add("Tenant context", environment.tenantId ? "pass" : "warn",
      environment.tenantId ? `Local ${environment.cloud} context configured; authentication and licensing have NOT been tested.` :
        "Offline mode. Configure a tenant only when authorized; offline work is supported.");
  } catch (error) {
    add("Tenant context", "fail", error.message);
  }
  for (const [name, command, args] of [
    ["Git", "git", ["--version"]],
    ["GitHub Copilot CLI", "copilot", ["--version"]],
    ["PowerShell (optional automation)", "pwsh", ["-NoLogo", "-NoProfile", "-Command", "$PSVersionTable.PSVersion.ToString()"]],
  ]) {
    const result = probe(command, args);
    add(name, result.ok ? "pass" : "warn", result.message);
  }
  const ignoreFile = path.join(root, ".gitignore");
  if (!fs.existsSync(ignoreFile)) {
    add("Private context ignore rules", "fail", "Missing .gitignore; do not commit customer context.");
  } else {
    const privateFiles = [".purview/environment.json", "dsecops-squad.config.json", "evidence/example.json", "exports/example.csv", "reports/example.md"];
    const gitRoot = spawnSync("git", ["rev-parse", "--show-toplevel"], { cwd: root, encoding: "utf8", timeout: 10000, windowsHide: true });
    if (gitRoot.status === 0) {
      const ignored = spawnSync("git", ["check-ignore", "--no-index", "--", ...privateFiles],
        { cwd: root, encoding: "utf8", timeout: 10000, windowsHide: true });
      if (ignored.error || (ignored.status !== 0 && ignored.status !== 1)) {
        add("Private context ignore rules", "fail", ignored.error?.message || ignored.stderr.trim());
      } else {
        const matches = new Set(ignored.stdout.trim().split(/\r?\n/));
        const exposed = privateFiles.filter((file) => !matches.has(file));
        add("Private context ignore rules", exposed.length ? "fail" : "pass",
          exposed.length ? `Not ignored: ${exposed.join(", ")}` : "Local context and evidence paths are ignored. This is not a data-loss prevention boundary.");
      }
    } else {
      add("Private context ignore rules", "warn", ".gitignore exists; initialize Git and run doctor again to verify effective rules.");
    }
  }
  return { ok: !checks.some((check) => check.status === "fail" || (strict && check.status === "warn")), strict, checks };
}

module.exports = { doctor };
