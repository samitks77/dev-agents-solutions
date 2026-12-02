#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { loadCatalog, validateContent, SOLUTIONS } = require("../lib/catalog");
const { walk, inside, isRelativeFile } = require("../lib/files");

function validate(root) {
  const catalog = loadCatalog(root);
  const errors = validateContent(root, catalog);
  if (catalog.skills.length < 26) errors.push("Expected at least two skills per solution plus four shared workflows.");
  for (const id of ["purview-context", "purview-onboarding", "purview-change-control", "purview-evidence-handling"]) {
    if (!catalog.skills.some((skill) => skill.id === id)) errors.push(`Missing shared skill: ${id}`);
  }
  for (const id of SOLUTIONS) {
    if (catalog.personas.find((persona) => persona.id === id).skills.length < 3) {
      errors.push(`Incomplete skill selection for ${id}.`);
    }
  }
  const files = [
    ...["cli", "lib", "scripts", "test", "docs", "personas", "templates", ".github", ".squad"].flatMap((directory) => walk(root, directory)),
    ...["README.md", "SKILLS_CATALOG.md", "SECURITY.md", "CONTRIBUTING.md", "catalog.json",
      "package.json", "npm-shrinkwrap.json", "dsecops-squad.config.schema.json", "purview.environment.schema.json"],
  ].filter((file) => !/^\.squad\/(?:log\/|orchestration-log\/|decisions\/inbox\/|agents\/[^/]+\/history\.md$)/.test(file));
  for (const file of files) {
    const text = fs.readFileSync(inside(root, file), "utf8");
    try {
      if (file.endsWith(".json")) JSON.parse(text);
      if (file.endsWith(".js")) new vm.Script(text, { filename: file });
    } catch (error) {
      errors.push(`${file}: ${error.message}`);
    }
    if (!file.endsWith(".md")) continue;
    for (const match of text.matchAll(/\[[^\]]*\]\((<[^>]+>|[^)\s]+)(?:\s+["'][^)]*)?\)/g)) {
      const link = match[1].replace(/^<|>$/g, "");
      if (/^(?:https?:|mailto:|#)/i.test(link)) continue;
      let linked;
      try {
        linked = decodeURIComponent(link.split("#")[0].split("?")[0]);
      } catch (error) {
        errors.push(`${file}: invalid link ${link}: ${error.message}`);
        continue;
      }
      if (!linked) continue;
      const absolute = path.resolve(path.dirname(inside(root, file)), linked);
      const relative = path.relative(root, absolute).split(path.sep).join("/");
      if (!relative && fs.statSync(root).isDirectory()) continue;
      if (!isRelativeFile(relative)) {
        errors.push(`${file}: link escapes the kit: ${link}`);
      } else if (relative.startsWith(".purview/") || relative === "dsecops-squad.config.json" || relative === ".squad/skills.json") {
        continue;
      } else if (!fs.existsSync(absolute)) {
        errors.push(`${file}: missing local link: ${link}`);
      }
    }
  }
  return { errors, personas: catalog.personas.length, skills: catalog.skills.length, templates: catalog.templates.length, files: files.length };
}

if (require.main === module) {
  try {
    const result = validate(path.resolve(__dirname, ".."));
    if (result.errors.length) {
      console.error(`Validation failed:\n${result.errors.slice(0, 60).join("\n")}`);
      if (result.errors.length > 60) console.error(`...and ${result.errors.length - 60} more errors.`);
      process.exitCode = 1;
    } else {
      console.log(`Validated ${result.personas} personas, ${result.skills} skills, ${result.templates} templates and ${result.files} source files.`);
    }
  } catch (error) {
    console.error(`Validation failed: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = { validate };
