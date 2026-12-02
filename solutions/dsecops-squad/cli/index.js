#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");
const { loadCatalog, findById } = require("../lib/catalog");
const { inside, jsonText } = require("../lib/files");
const { initProject, updateProject, switchPersona, copyTemplate } = require("../lib/project");
const { loadConfig, loadEnvironment, configureEnvironment } = require("../lib/config");
const { doctor } = require("../lib/doctor");
const pkg = require("../package.json");
const SOURCE_ROOT = path.resolve(__dirname, "..");

const HELP = `DSecOps Squad ${pkg.version} - human-directed Microsoft Purview specialists

Usage: dsecops-squad <command> [options]

  init [directory] [--persona <id>] [--tenant-id <GUID>] [--cloud <cloud>] [--dry-run]
  persona list [--json]
  persona switch <id>
  skill list [--json]
  skill show <id>
  template list [--solution <persona-id>] [--json]
  template copy <id> <destination-inside-project>
  env show [--json]
  env validate [--json]
  env configure --tenant-id <GUID> [--cloud <cloud>]
  status [--json]
  doctor [--strict] [--json]
  update [--dry-run] [--json]
  --help | --version

Default persona: full-purview (all 11 solutions).
No tenant authentication or service changes occur in this CLI.
After init: cd <directory> and run copilot --agent dsecops-squad
`;

function options(args, definitions, min, max = min) {
  const result = parseArgs({ args, options: definitions, strict: true, allowPositionals: true });
  if (result.positionals.length < min || result.positionals.length > max) {
    throw new Error("Incorrect command arguments. Run dsecops-squad --help.");
  }
  return result;
}

function list(items, json) {
  if (json) console.log(jsonText(items).trimEnd());
  else for (const item of items) console.log(`${item.id.padEnd(27)} ${item.name} - ${item.description}`);
}

function run(argv = process.argv.slice(2), cwd = process.cwd()) {
  if (argv.length === 0 || (argv.length === 1 && ["--help", "-h", "help"].includes(argv[0]))) {
    console.log(HELP);
    return 0;
  }
  if (argv.length === 1 && ["--version", "-v"].includes(argv[0])) {
    console.log(pkg.version);
    return 0;
  }
  const [command, ...args] = argv;
  if (args.includes("--help") || args.includes("-h")) {
    console.log(HELP);
    return 0;
  }
  if (command === "init") {
    const { values, positionals } = options(args, {
      persona: { type: "string" }, "tenant-id": { type: "string" }, cloud: { type: "string" },
      "dry-run": { type: "boolean" }, "no-interactive": { type: "boolean" },
    }, 0, 1);
    const result = initProject(SOURCE_ROOT, path.resolve(cwd, positionals[0] || "."), {
      persona: values.persona, tenantId: values["tenant-id"], cloud: values.cloud, dryRun: values["dry-run"],
    });
    console.log(result.alreadyInitialized ? `Already initialized: ${result.root}. Your files were not changed.` :
      `${result.dryRun ? "Dry run; would initialize" : "Initialized"} ${result.root} with ${result.persona} (${result.created.length} new files).`);
    if (!result.dryRun) console.log(`Next: cd "${result.root}"\n      copilot --agent dsecops-squad`);
    return 0;
  }
  if (command === "persona" || command === "skill" || command === "template") {
    const [action, ...rest] = args;
    const catalog = loadCatalog(SOURCE_ROOT);
    const collection = command === "persona" ? "personas" : command === "skill" ? "skills" : "templates";
    if (action === "list") {
      const { values } = options(rest, { json: { type: "boolean" }, ...(command === "template" ? { solution: { type: "string" } } : {}) }, 0);
      if (values.solution) findById(catalog, "personas", values.solution);
      list(values.solution && values.solution !== "full-purview" ?
        catalog.templates.filter((item) => item.solution === values.solution) : catalog[collection], values.json);
      return 0;
    }
    if (command === "persona" && action === "switch") {
      const { positionals } = options(rest, {}, 1);
      const result = switchPersona(SOURCE_ROOT, cwd, positionals[0]);
      console.log(`Active persona: ${result.persona}. All specialists remain installed for handoffs.`);
      return 0;
    }
    if (command === "skill" && action === "show") {
      const { positionals } = options(rest, {}, 1);
      console.log(fs.readFileSync(inside(SOURCE_ROOT, findById(catalog, "skills", positionals[0]).path), "utf8"));
      return 0;
    }
    if (command === "template" && action === "copy") {
      const { positionals } = options(rest, {}, 2);
      const result = copyTemplate(SOURCE_ROOT, cwd, positionals[0], positionals[1]);
      console.log(`Copied ${result.id} to ${result.destination}. Review and replace synthetic examples before use.`);
      return 0;
    }
    throw new Error(`Unknown ${command} command. Run dsecops-squad --help.`);
  }
  if (command === "env") {
    const [action, ...rest] = args;
    if (action === "show" || action === "validate") {
      const { values } = options(rest, { json: { type: "boolean" } }, 0);
      const environment = loadEnvironment(cwd);
      if (action === "show") console.log(jsonText(environment).trimEnd());
      else if (values.json) console.log(jsonText({ valid: true, mode: environment.tenantId ? "configured" : "offline" }).trimEnd());
      else console.log(`Environment is valid (${environment.tenantId ? "local tenant context; authentication not tested" : "offline mode"}).`);
      return 0;
    }
    if (action === "configure") {
      const { values } = options(rest, { "tenant-id": { type: "string" }, cloud: { type: "string" } }, 0);
      if (values["tenant-id"] === undefined && values.cloud === undefined) {
        throw new Error("Provide --tenant-id and/or --cloud. No tenant is discovered automatically.");
      }
      const environment = configureEnvironment(cwd, values["tenant-id"], values.cloud);
      console.log(`Saved local ${environment.cloud} context. This does not authenticate, grant permissions or configure Purview.`);
      return 0;
    }
    throw new Error("Unknown env command. Use env show, validate or configure.");
  }
  if (command === "status") {
    const { values } = options(args, { json: { type: "boolean" } }, 0);
    const catalog = loadCatalog(SOURCE_ROOT);
    const config = loadConfig(cwd, catalog);
    const environment = loadEnvironment(cwd);
    const result = { version: pkg.version, persona: config.persona, tenantId: environment.tenantId,
      cloud: environment.cloud, mode: environment.tenantId ? "configured" : "offline", authenticated: "not tested" };
    if (values.json) console.log(jsonText(result).trimEnd());
    else console.log(`DSecOps Squad ${result.version}\nPersona: ${result.persona}\nMode: ${result.mode}\nCloud: ${result.cloud}\nAuthentication: not tested`);
    return 0;
  }
  if (command === "doctor") {
    const { values } = options(args, { json: { type: "boolean" }, strict: { type: "boolean" } }, 0);
    const result = doctor(cwd, { strict: values.strict });
    if (values.json) console.log(jsonText(result).trimEnd());
    else for (const check of result.checks) console.log(`[${check.status.toUpperCase()}] ${check.name}: ${check.message}`);
    return result.ok ? 0 : 1;
  }
  if (command === "update") {
    const { values } = options(args, { json: { type: "boolean" }, "dry-run": { type: "boolean" } }, 0);
    const result = updateProject(SOURCE_ROOT, cwd, { dryRun: values["dry-run"] });
    if (values.json) console.log(jsonText(result).trimEnd());
    else {
      console.log(`${result.dryRun ? "Dry run" : "Updated from the currently installed kit"}: ${result.created.length} new, ${result.updated.length} updated, ${result.preserved.length} locally edited files preserved.`);
      if (result.preserved.length) console.log(`Preserved:\n${result.preserved.join("\n")}`);
    }
    return 0;
  }
  throw new Error(`Unknown command "${command}". Run dsecops-squad --help.`);
}

if (require.main === module) {
  try {
    process.exitCode = run();
  } catch (error) {
    console.error(`DSecOps Squad: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { run };
