"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");

test("the real npm tarball installs and scaffolds a complete portable project", { timeout: 180000 }, (t) => {
  const directory = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), "dsecops-pack-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const source = path.join(directory, "source");
  fs.cpSync(ROOT, source, {
    recursive: true,
    filter: (file) => !/^(?:\.git|node_modules|\.purview)(?:[\\/]|$)/.test(path.relative(ROOT, file)) &&
      !/\.(?:tgz|zip)$/.test(file),
  });
  for (const relative of [
    ".purview/evidence/private.json", "evidence/private.json", "exports/private.csv", "reports/private.md",
    ".squad/log/private.md", ".squad/orchestration-log/private.md", ".squad/decisions/inbox/private.md",
    ".squad/agents/purview-dlp/history.md", "dsecops-squad.config.json",
  ]) {
    const file = path.join(source, relative);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, "SYNTHETIC-PRIVATE-CONTEXT-DO-NOT-DISTRIBUTE\n");
  }
  const npm = process.env.npm_execpath;
  assert.ok(npm, "Run this package integration test through npm test.");
  const runNpm = (args, cwd = ROOT) => {
    const result = spawnSync(process.execPath, [npm, ...args], {
      cwd, encoding: "utf8", timeout: 120000, maxBuffer: 4 * 1024 * 1024,
    });
    assert.equal(result.status, 0, result.stderr || result.stdout || result.error?.message);
    return result;
  };
  const packed = JSON.parse(runNpm(["pack", "--ignore-scripts", "--json", "--pack-destination", directory], source).stdout)[0];
  const names = packed.files.map((file) => file.path);
  for (const required of [
    "catalog.json", "assets/project.gitignore", "npm-shrinkwrap.json",
    ".github/agents/dsecops-squad.agent.md", ".github/skills/purview-context/SKILL.md",
    "scripts/Deploy-DlpPilot.ps1", "test/runtime.test.js",
  ]) assert.ok(names.includes(required), `Tarball must include ${required}`);
  assert.equal(names.some((file) => /^(?:\.git\/|\.purview\/|node_modules\/)/.test(file)), false);
  assert.equal(names.some((file) => /^(?:evidence\/|exports\/|reports\/|\.squad\/(?:log\/|orchestration-log\/|decisions\/inbox\/|agents\/[^/]+\/history\.md$))/.test(file)), false);
  assert.equal(names.includes("dsecops-squad.config.json"), false);
  const prefix = path.join(directory, "tools");
  runNpm(["install", "--global", "--prefix", prefix, "--ignore-scripts", "--no-audit", "--no-fund", path.join(directory, packed.filename)]);
  const packageRoot = process.platform === "win32" ? path.join(prefix, "node_modules", "dsecops-squad-starter-kit") :
    path.join(prefix, "lib", "node_modules", "dsecops-squad-starter-kit");
  const shim = process.platform === "win32" ? path.join(prefix, "dsecops-squad.cmd") : path.join(prefix, "bin", "dsecops-squad");
  assert.ok(fs.existsSync(shim), "npm must expose the declared executable.");
  const project = path.join(directory, "new project");
  const created = spawnSync(process.execPath, [path.join(packageRoot, "cli", "index.js"), "init", project, "--persona", "dlp"],
    { cwd: directory, encoding: "utf8", timeout: 60000 });
  assert.equal(created.status, 0, created.stderr);
  const status = spawnSync(process.execPath, [path.join(project, "cli", "index.js"), "status", "--json"],
    { cwd: project, encoding: "utf8" });
  assert.equal(status.status, 0, status.stderr);
  assert.equal(JSON.parse(status.stdout).persona, "dlp");
  runNpm(["ci", "--ignore-scripts", "--no-audit", "--no-fund"], project);
  const validation = spawnSync(process.execPath, [path.join(project, "scripts", "validate.js")],
    { cwd: project, encoding: "utf8", timeout: 30000 });
  assert.equal(validation.status, 0, validation.stderr);
});
