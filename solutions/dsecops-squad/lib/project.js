"use strict";

const fs = require("node:fs");
const path = require("node:path");
const {
  readJson, isObject, isRelativeFile, inside, assertNoLinks, walk, hash, writeFile, jsonText,
} = require("./files");
const { loadCatalog, findById, validateContent } = require("./catalog");
const { CONFIG_FILE, ENV_FILE, newEnvironment, loadConfig, loadEnvironment } = require("./config");

const STATE_FILE = ".purview/install-state.json";
const DIRECTORIES = [".github", ".squad", "cli", "lib", "scripts", "test", "docs", "personas", "templates", "assets"];
const FILES = [
  "catalog.json", "dsecops-squad.config.schema.json", "purview.environment.schema.json",
  "package.json", "npm-shrinkwrap.json", "README.md", "SKILLS_CATALOG.md", "CONTRIBUTING.md",
  "SECURITY.md", "LICENSE", "NOTICE", "install.ps1", "install.sh",
  "dsecops-squad.cmd", "dsecops-squad.sh", ".gitattributes",
];
const PRIVATE_SQUAD = /^\.squad\/(?:log\/|orchestration-log\/|decisions\/inbox\/|agents\/[^/]+\/history\.md$)/;

function personaFiles(catalog, personaId) {
  const persona = findById(catalog, "personas", personaId);
  const selected = personaId === "full-purview" ?
    catalog.personas.filter((entry) => entry.id !== "full-purview") : [persona];
  const team = [
    "# DSecOps Squad", "", `Active persona: **${persona.name}** (\`${persona.id}\`).`, "",
    "Human-directed Microsoft Purview data security and compliance. Specialists remain available for handoffs.", "",
    "## Coordinator", "", "[dsecops-squad](../.github/agents/dsecops-squad.agent.md) routes work and assembles evidence-backed outcomes.", "",
    "## Members", "", "| Agent | Solution | Focus |", "| --- | --- | --- |",
    ...selected.map((entry) =>
      `| [${entry.agent}](../.github/agents/${entry.agent}.agent.md) | ${entry.name} | ${entry.description} |`),
    "", "## Operating contract", "",
    "- Read local `.purview/environment.json` before tenant-related work; null tenant means offline, not authenticated.",
    "- Use `.squad/routing.md` for cross-solution handoffs and `.squad/skills.json` for the active skill set.",
    "- Service changes, sensitive exports, employee identity disclosure, holds and deletion need explicit human approval.",
    "- GitHub Copilot is the development host; Security Copilot in Purview is a separate licensed service.",
    "- Record sanitized decisions only. Keep customer evidence and private session notes under ignored `.purview/`.", "",
  ].join("\n");
  const routing = [
    "# Purview routing", "", `Current focus: ${persona.name}. All specialists are available when the task crosses boundaries.`, "",
    "| Work | Agent |", "| --- | --- |",
    ...catalog.personas.filter((entry) => entry.id !== "full-purview").map((entry) =>
      `| ${entry.name}: ${entry.description} | [${entry.agent}](../.github/agents/${entry.agent}.agent.md) |`),
    "", "## Handoff envelope", "",
    "Include approved scope, pseudonymized evidence references, observed facts, unresolved assumptions, requested outcome, owner and approvals.",
    "Delegate independent work only when the host supports it. Otherwise state the active role and work sequentially; do not claim remote agents exist.",
    "The human operator approves tenant mutations and consequential legal, privacy or employee decisions.", "",
  ].join("\n");
  return new Map([
    [".squad/team.md", Buffer.from(team)],
    [".squad/routing.md", Buffer.from(routing)],
    [".squad/skills.json", Buffer.from(jsonText({
      schemaVersion: 1,
      persona: personaId,
      skills: persona.skills.map((id) => findById(catalog, "skills", id)),
    }))],
  ]);
}

function distribution(sourceRoot, catalog, personaId) {
  const files = new Map();
  for (const directory of DIRECTORIES) {
    for (const file of walk(sourceRoot, directory)) {
      if (!PRIVATE_SQUAD.test(file) && file !== ".squad/decisions.md") {
        files.set(file, fs.readFileSync(inside(sourceRoot, file)));
      }
    }
  }
  for (const file of FILES) {
    assertNoLinks(inside(sourceRoot, file));
    files.set(file, fs.readFileSync(inside(sourceRoot, file)));
  }
  files.set(".gitignore", fs.readFileSync(inside(sourceRoot, "assets/project.gitignore")));
  files.set(".squad/decisions.md", Buffer.from(
    "# Shared decisions\n\nRecord sanitized, reusable decisions here. Customer-specific decisions and evidence belong in ignored `.purview/`.\n\n" +
    "- All tenant actions require verified scope, roles and licensing; mutations need explicit human approval.\n" +
    "- Preserve IRM pseudonymization, reviewer separation and legal holds. AI output is not a legal or personnel decision.\n",
  ));
  for (const [file, content] of personaFiles(catalog, personaId)) files.set(file, content);
  return files;
}

function loadState(root) {
  const file = inside(root, STATE_FILE);
  assertNoLinks(file);
  const state = readJson(file);
  if (!isObject(state) || state.schemaVersion !== 1 || typeof state.packageVersion !== "string" ||
      !isObject(state.files) || Object.entries(state.files).some(([name, digest]) =>
        !isRelativeFile(name) || typeof digest !== "string" || !/^[a-f0-9]{64}$/.test(digest))) {
    throw new Error(`Invalid ${STATE_FILE}. Restore the install state before updating.`);
  }
  return state;
}

function preflight(root, files, state) {
  assertNoLinks(root);
  const plan = { created: [], updated: [], unchanged: [], preserved: [], conflicts: [] };
  for (const [file, content] of files) {
    const target = inside(root, file);
    assertNoLinks(target);
    if (!fs.existsSync(target)) {
      plan.created.push(file);
      continue;
    }
    if (!fs.statSync(target).isFile()) {
      plan.conflicts.push(file);
      continue;
    }
    const actual = hash(fs.readFileSync(target));
    const next = hash(content);
    const previous = state?.files[file];
    if (actual === next) plan.unchanged.push(file);
    else if (previous === next) plan.preserved.push(file);
    else if (previous && actual === previous) plan.updated.push(file);
    else plan.conflicts.push(file);
  }
  if (plan.conflicts.length) {
    throw new Error(`No files changed. Resolve these existing/customized file conflicts first:\n${plan.conflicts.join("\n")}\nUse a new empty directory for a fresh installation; never overwrite customer work.`);
  }
  return plan;
}

function applyPlan(root, files, plan) {
  for (const file of [...plan.created, ...plan.updated]) {
    writeFile(inside(root, file), files.get(file), {
      create: plan.created.includes(file),
      executable: file.endsWith(".sh") || file === "cli/index.js",
    });
  }
}

function nextState(sourceRoot, files, previous = { files: {} }) {
  return {
    schemaVersion: 1,
    packageVersion: readJson(inside(sourceRoot, "package.json")).version,
    files: { ...previous.files, ...Object.fromEntries([...files].map(([file, content]) => [file, hash(content)])) },
  };
}

function assertContent(sourceRoot, catalog) {
  const errors = validateContent(sourceRoot, catalog);
  if (errors.length) throw new Error(`Incomplete starter-kit content:\n${errors.join("\n")}`);
}

function initProject(sourceRoot, target, { persona = "full-purview", tenantId, cloud, dryRun = false } = {}) {
  const root = path.resolve(target);
  if (!path.relative(path.resolve(sourceRoot), root)) {
    throw new Error("Choose a separate project directory; do not initialize over the starter-kit source.");
  }
  assertNoLinks(root);
  const catalog = loadCatalog(sourceRoot);
  findById(catalog, "personas", persona);
  const environment = newEnvironment(tenantId, cloud);
  const statePath = inside(root, STATE_FILE);
  if (fs.existsSync(statePath)) {
    loadState(root);
    const current = loadConfig(root, catalog);
    const currentEnvironment = loadEnvironment(root);
    if (current.persona !== persona ||
        (tenantId !== undefined && currentEnvironment.tenantId !== tenantId) ||
        (cloud !== undefined && currentEnvironment.cloud !== cloud)) {
      throw new Error("Already initialized with different settings. Use persona switch or env configure.");
    }
    return { root, persona, alreadyInitialized: true, dryRun, created: [], updated: [], unchanged: [], preserved: [], conflicts: [] };
  }
  assertContent(sourceRoot, catalog);
  const files = distribution(sourceRoot, catalog, persona);
  const config = { $schema: "./dsecops-squad.config.schema.json", schemaVersion: 1, persona };
  const managed = nextState(sourceRoot, files);
  files.set(CONFIG_FILE, Buffer.from(jsonText(config)));
  files.set(ENV_FILE, Buffer.from(jsonText(environment)));
  const plan = preflight(root, files);
  assertNoLinks(statePath);
  if (!dryRun) {
    applyPlan(root, files, plan);
    writeFile(statePath, jsonText(managed), { create: true });
  }
  return { root, persona, alreadyInitialized: false, dryRun, ...plan };
}

function updateProject(sourceRoot, root, { dryRun = false } = {}) {
  const catalog = loadCatalog(sourceRoot);
  assertContent(sourceRoot, catalog);
  const config = loadConfig(root, catalog);
  loadEnvironment(root);
  const state = loadState(root);
  const files = distribution(sourceRoot, catalog, config.persona);
  const plan = preflight(root, files, state);
  if (!dryRun) {
    applyPlan(root, files, plan);
    writeFile(inside(root, STATE_FILE), jsonText(nextState(sourceRoot, files, state)));
  }
  return { root: path.resolve(root), persona: config.persona, dryRun, ...plan };
}

function switchPersona(sourceRoot, root, id) {
  const catalog = loadCatalog(sourceRoot);
  const config = loadConfig(root, catalog);
  const state = loadState(root);
  const files = personaFiles(catalog, id);
  const plan = preflight(root, files, state);
  applyPlan(root, files, plan);
  writeFile(inside(root, CONFIG_FILE), jsonText({ ...config, persona: id }));
  writeFile(inside(root, STATE_FILE), jsonText(nextState(sourceRoot, files, state)));
  return { persona: id, ...plan };
}

function copyTemplate(sourceRoot, root, id, destination) {
  const catalog = loadCatalog(sourceRoot);
  const template = findById(catalog, "templates", id);
  const target = path.resolve(root, destination);
  const relative = path.relative(root, target).split(path.sep).join("/");
  if (!isRelativeFile(relative)) throw new Error("Template destination must be a file inside the current project.");
  const source = inside(sourceRoot, template.path);
  assertNoLinks(source);
  assertNoLinks(target);
  if (fs.existsSync(target)) throw new Error(`Destination already exists; no files changed: ${target}`);
  writeFile(target, fs.readFileSync(source), { create: true });
  return { id, destination: target };
}

module.exports = { STATE_FILE, personaFiles, initProject, updateProject, switchPersona, copyTemplate, loadState };
