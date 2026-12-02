"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");
const { loadCatalog } = require("../lib/catalog");
const { readJson, hash } = require("../lib/files");
const { initProject, updateProject, switchPersona, copyTemplate, STATE_FILE } = require("../lib/project");
const { CONFIG_FILE, ENV_FILE, configureEnvironment } = require("../lib/config");

const ROOT = path.resolve(__dirname, "..");
const BIN = path.join(ROOT, "cli", "index.js");
const TENANT = "11111111-2222-4333-8444-555555555555";

function scratch(t) {
  const directory = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), "dsecops-test-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  return directory;
}

function cli(args, cwd = ROOT) {
  return spawnSync(process.execPath, [BIN, ...args], { cwd, encoding: "utf8", timeout: 60000 });
}

function installed(t, persona = "full-purview") {
  const project = path.join(scratch(t), "customer project");
  initProject(ROOT, project, { persona });
  return project;
}

function sourceCopy(t) {
  const destination = path.join(scratch(t), "new-kit");
  fs.cpSync(ROOT, destination, {
    recursive: true,
    filter: (source) => {
      const relative = path.relative(ROOT, source).split(path.sep).join("/");
      return !/^(?:\.git|node_modules|\.purview)(?:\/|$)/.test(relative) &&
        !/\.(?:tgz|zip)$/.test(relative) && relative !== CONFIG_FILE;
    },
  });
  return destination;
}

test("dry-run creates nothing, then a complete project runs independently from its installed CLI", (t) => {
  const project = path.join(scratch(t), "project with spaces");
  const preview = cli(["init", project, "--dry-run"]);
  assert.equal(preview.status, 0, preview.stderr);
  assert.equal(fs.existsSync(project), false);
  const result = cli(["init", project]);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(readJson(path.join(project, CONFIG_FILE)).persona, "full-purview");
  assert.equal(readJson(path.join(project, ENV_FILE)).tenantId, null);
  assert.equal(fs.existsSync(path.join(project, ".git")), false);
  const status = spawnSync(process.execPath, [path.join(project, "cli", "index.js"), "status", "--json"],
    { cwd: project, encoding: "utf8" });
  assert.equal(status.status, 0, status.stderr);
  assert.deepEqual(JSON.parse(status.stdout), {
    version: require("../package.json").version, persona: "full-purview", tenantId: null,
    cloud: "commercial", mode: "offline", authenticated: "not tested",
  });
  const skills = readJson(path.join(project, ".squad", "skills.json"));
  assert.equal(skills.skills.length, loadCatalog(ROOT).skills.length);
});

test("reinitialization is idempotent and preserves private context and local edits", (t) => {
  const project = installed(t);
  configureEnvironment(project, TENANT, "commercial");
  fs.appendFileSync(path.join(project, "README.md"), "\nLocal operator guidance.\n");
  const before = fs.readFileSync(path.join(project, "README.md"));
  const result = initProject(ROOT, project);
  assert.equal(result.alreadyInitialized, true);
  assert.deepEqual(fs.readFileSync(path.join(project, "README.md")), before);
  assert.equal(readJson(path.join(project, ENV_FILE)).tenantId, TENANT);
  assert.throws(() => initProject(ROOT, project, { persona: "audit" }), /different settings/);
});

test("invalid persona, GUID, cloud and flags fail before any installation writes", (t) => {
  const base = scratch(t);
  for (const [index, args] of [
    ["--persona", "not-a-solution"], ["--tenant-id", "bad-guid"], ["--cloud", "moon"],
    ["--persona"], ["--unknown-option"],
  ].entries()) {
    const project = path.join(base, String(index));
    const result = cli(["init", project, ...args]);
    assert.notEqual(result.status, 0);
    assert.ok(result.stderr.trim());
    assert.equal(fs.existsSync(project), false);
  }
  assert.throws(() => initProject(ROOT, ROOT), /separate project/);
});

test("one destination conflict aborts the whole init plan without overwriting anything", (t) => {
  const project = scratch(t);
  fs.writeFileSync(path.join(project, "README.md"), "Existing customer application\n");
  const result = cli(["init", project]);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /No files changed/);
  assert.deepEqual(fs.readdirSync(project), ["README.md"]);
  assert.equal(fs.readFileSync(path.join(project, "README.md"), "utf8"), "Existing customer application\n");
});

test("persona switching changes the active roster and skills, not tenant context or other agents", (t) => {
  const project = installed(t);
  configureEnvironment(project, TENANT);
  const beforeEnvironment = fs.readFileSync(path.join(project, ENV_FILE));
  const result = cli(["persona", "switch", "dlp"], project);
  assert.equal(result.status, 0, result.stderr);
  const catalog = loadCatalog(ROOT);
  assert.equal(readJson(path.join(project, CONFIG_FILE)).persona, "dlp");
  assert.deepEqual(readJson(path.join(project, ".squad", "skills.json")).skills.map((item) => item.id),
    catalog.personas.find((persona) => persona.id === "dlp").skills);
  assert.deepEqual(fs.readFileSync(path.join(project, ENV_FILE)), beforeEnvironment);
  assert.match(fs.readFileSync(path.join(project, ".squad", "team.md"), "utf8"), /purview-dlp/);
  assert.ok(fs.existsSync(path.join(project, ".github", "agents", "purview-audit.agent.md")));
  const beforeConfig = fs.readFileSync(path.join(project, CONFIG_FILE));
  assert.notEqual(cli(["persona", "switch", "unknown"], project).status, 0);
  assert.deepEqual(fs.readFileSync(path.join(project, CONFIG_FILE)), beforeConfig);
});

test("customized active files block persona switching without a partial config change", (t) => {
  const project = installed(t);
  fs.appendFileSync(path.join(project, ".squad", "team.md"), "\nCustom team instructions\n");
  const beforeState = fs.readFileSync(path.join(project, STATE_FILE));
  assert.throws(() => switchPersona(ROOT, project, "audit"), /conflicts/);
  assert.equal(readJson(path.join(project, CONFIG_FILE)).persona, "full-purview");
  assert.deepEqual(fs.readFileSync(path.join(project, STATE_FILE)), beforeState);
  assert.match(fs.readFileSync(path.join(project, ".squad", "team.md"), "utf8"), /Custom team instructions/);
});

test("environment commands validate before replacing metadata and never claim authentication", (t) => {
  const project = installed(t);
  const environment = path.join(project, ENV_FILE);
  const before = fs.readFileSync(environment);
  const invalid = cli(["env", "configure", "--tenant-id", "wrong"], project);
  assert.notEqual(invalid.status, 0);
  assert.match(invalid.stderr, /GUID/);
  assert.deepEqual(fs.readFileSync(environment), before);
  const saved = cli(["env", "configure", "--tenant-id", TENANT, "--cloud", "gcc-high"], project);
  assert.equal(saved.status, 0, saved.stderr);
  assert.match(saved.stdout, /does not authenticate/);
  assert.equal(readJson(environment).cloud, "gcc-high");
  assert.equal(cli(["env", "validate"], project).status, 0);
  const invalidEnvironment = { ...readJson(environment), approvalRequired: false };
  fs.writeFileSync(environment, JSON.stringify(invalidEnvironment));
  assert.notEqual(cli(["env", "validate"], project).status, 0);
  fs.writeFileSync(environment, "{broken");
  const broken = cli(["env", "validate"], project);
  assert.notEqual(broken.status, 0);
  assert.match(broken.stderr, /Cannot read JSON/);
});

test("template copy uses registered content, refuses overwrites and rejects traversal", (t) => {
  const project = installed(t);
  const template = loadCatalog(ROOT).templates[0];
  const destination = ".purview/drafts/artifact.md";
  copyTemplate(ROOT, project, template.id, destination);
  assert.deepEqual(fs.readFileSync(path.join(project, destination)), fs.readFileSync(path.join(ROOT, template.path)));
  assert.throws(() => copyTemplate(ROOT, project, template.id, destination), /already exists/);
  assert.throws(() => copyTemplate(ROOT, project, template.id, "../outside.md"), /inside the current project/);
  assert.throws(() => copyTemplate(ROOT, project, "../../.git/config", "stolen.md"), /Unknown template/);
  const list = cli(["template", "list", "--solution", "audit", "--json"], project);
  assert.equal(list.status, 0, list.stderr);
  assert.ok(JSON.parse(list.stdout).every((item) => item.solution === "audit"));
  const all = cli(["template", "list", "--solution", "full-purview", "--json"], project);
  assert.equal(all.status, 0, all.stderr);
  assert.equal(JSON.parse(all.stdout).length, loadCatalog(ROOT).templates.length);
});

test("junctions and symbolic-link destinations cannot redirect installs or template copies", (t) => {
  const base = scratch(t);
  const outside = path.join(base, "outside");
  fs.mkdirSync(outside);
  const link = path.join(base, "redirect");
  fs.symlinkSync(outside, link, process.platform === "win32" ? "junction" : "dir");
  assert.throws(() => initProject(ROOT, path.join(link, "project")), /symbolic link|junction/);
  const project = installed(t);
  fs.symlinkSync(outside, path.join(project, "redirect"), process.platform === "win32" ? "junction" : "dir");
  assert.throws(() => copyTemplate(ROOT, project, loadCatalog(ROOT).templates[0].id, "redirect/leak.md"), /symbolic link|junction/);
  assert.deepEqual(fs.readdirSync(outside), []);
});

test("update dry-run is read-only and real updates preserve local edits and private metadata", (t) => {
  const source = sourceCopy(t);
  const project = path.join(scratch(t), "installed");
  initProject(source, project);
  configureEnvironment(project, TENANT);
  const beforeEnvironment = fs.readFileSync(path.join(project, ENV_FILE));
  fs.appendFileSync(path.join(project, "README.md"), "\nLocal-only edit\n");
  fs.appendFileSync(path.join(source, "docs", "architecture.md"), "\nNew upstream guidance.\n");
  const beforeState = fs.readFileSync(path.join(project, STATE_FILE));
  const preview = updateProject(source, project, { dryRun: true });
  assert.ok(preview.updated.includes("docs/architecture.md"));
  assert.ok(preview.preserved.includes("README.md"));
  assert.deepEqual(fs.readFileSync(path.join(project, STATE_FILE)), beforeState);
  assert.doesNotMatch(fs.readFileSync(path.join(project, "docs", "architecture.md"), "utf8"), /New upstream guidance/);
  updateProject(source, project);
  assert.match(fs.readFileSync(path.join(project, "docs", "architecture.md"), "utf8"), /New upstream guidance/);
  assert.match(fs.readFileSync(path.join(project, "README.md"), "utf8"), /Local-only edit/);
  assert.deepEqual(fs.readFileSync(path.join(project, ENV_FILE)), beforeEnvironment);
  assert.equal(readJson(path.join(project, STATE_FILE)).files["docs/architecture.md"],
    hash(fs.readFileSync(path.join(source, "docs", "architecture.md"))));
});

test("upstream/local conflicts abort all update writes, including newly added source files", (t) => {
  const source = sourceCopy(t);
  const project = path.join(scratch(t), "installed");
  initProject(source, project);
  fs.appendFileSync(path.join(source, "docs", "architecture.md"), "\nUpstream change\n");
  fs.appendFileSync(path.join(project, "docs", "architecture.md"), "\nCustomer change\n");
  fs.writeFileSync(path.join(source, "docs", "new-guidance.md"), "# Newly shipped guidance\n");
  const beforeState = fs.readFileSync(path.join(project, STATE_FILE));
  assert.throws(() => updateProject(source, project), /No files changed/);
  assert.equal(fs.existsSync(path.join(project, "docs", "new-guidance.md")), false);
  assert.deepEqual(fs.readFileSync(path.join(project, STATE_FILE)), beforeState);
  assert.match(fs.readFileSync(path.join(project, "docs", "architecture.md"), "utf8"), /Customer change/);
});

test("doctor checks real installed content and effective privacy excludes", (t) => {
  const project = installed(t);
  const initialized = spawnSync("git", ["init", "--quiet", project], { encoding: "utf8" });
  assert.equal(initialized.status, 0, initialized.stderr);
  const result = cli(["doctor", "--json"], project);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const report = JSON.parse(result.stdout);
  assert.equal(report.ok, true);
  assert.equal(report.checks.find((check) => check.name === "Tenant context").status, "warn");
  assert.equal(report.checks.find((check) => check.name === "Private context ignore rules").status, "pass");
  assert.notEqual(cli(["doctor", "--strict", "--json"], project).status, 0);
  const activeFile = path.join(project, ".squad", "skills.json");
  const active = fs.readFileSync(activeFile);
  fs.writeFileSync(activeFile, JSON.stringify({ schemaVersion: 1, persona: "audit", skills: [] }));
  const wrongActive = cli(["doctor", "--json"], project);
  assert.notEqual(wrongActive.status, 0);
  assert.match(wrongActive.stdout, /Active skill selection/);
  fs.writeFileSync(activeFile, active);
  fs.unlinkSync(path.join(project, ".github", "agents", "purview-audit.agent.md"));
  const broken = cli(["doctor", "--json"], project);
  assert.notEqual(broken.status, 0);
  assert.match(broken.stdout, /Missing content/);
});
