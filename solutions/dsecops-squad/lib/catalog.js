"use strict";

const fs = require("node:fs");
const { readJson, isObject, isRelativeFile, inside, assertNoLinks } = require("./files");

const SOLUTIONS = [
  "dspm", "information-protection", "dlp", "insider-risk", "investigations",
  "security-copilot", "communication-compliance", "compliance-manager",
  "lifecycle-records", "ediscovery", "audit",
];
const ID = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

function loadCatalog(root) {
  const catalog = readJson(inside(root, "catalog.json"));
  const errors = [];
  if (!isObject(catalog) || catalog.schemaVersion !== 1) {
    throw new Error("Unsupported catalog: expected schemaVersion 1.");
  }
  for (const kind of ["personas", "skills", "templates"]) {
    if (!Array.isArray(catalog[kind]) || catalog[kind].length === 0) {
      errors.push(`${kind} must be a nonempty array.`);
      continue;
    }
    const ids = new Set();
    for (const item of catalog[kind]) {
      if (!isObject(item) || !ID.test(item.id || "")) {
        errors.push(`${kind}: invalid entry ID.`);
        continue;
      }
      if (ids.has(item.id)) errors.push(`${kind}: duplicate ID ${item.id}.`);
      ids.add(item.id);
      for (const field of ["name", "description"]) {
        if (typeof item[field] !== "string" || !item[field].trim()) {
          errors.push(`${kind}/${item.id}: ${field} is required.`);
        }
      }
    }
  }
  if (errors.length) throw new Error(`Invalid catalog:\n${errors.join("\n")}`);
  const personaIds = catalog.personas.map((persona) => persona.id);
  if ([...SOLUTIONS, "full-purview"].some((id) => !personaIds.includes(id)) ||
      personaIds.length !== SOLUTIONS.length + 1) {
    errors.push("The catalog must cover all 11 Purview solutions plus full-purview.");
  }
  const skillIds = new Set(catalog.skills.map((skill) => skill.id));
  const agents = new Set();
  for (const persona of catalog.personas) {
    if (!ID.test(persona.agent || "") || agents.has(persona.agent)) {
      errors.push(`Invalid or duplicate agent for ${persona.id}.`);
    }
    agents.add(persona.agent);
    if (!Array.isArray(persona.skills) || persona.skills.length === 0 ||
        persona.skills.some((id) => !skillIds.has(id)) ||
        new Set(persona.skills).size !== persona.skills.length) {
      errors.push(`Invalid skill references for ${persona.id}.`);
    }
    if (!Array.isArray(persona.sources) || persona.sources.length === 0 ||
        persona.sources.some((url) => typeof url !== "string" ||
          !/^https:\/\/(?:learn\.microsoft\.com|docs\.github\.com|www\.microsoft\.com)\//.test(url))) {
      errors.push(`Official HTTPS sources are required for ${persona.id}.`);
    }
  }
  const full = catalog.personas.find((persona) => persona.id === "full-purview");
  if (full && catalog.skills.some((skill) => !full.skills.includes(skill.id))) {
    errors.push("full-purview must include every registered skill.");
  }
  for (const skill of catalog.skills) {
    if (skill.path !== `.github/skills/${skill.id}/SKILL.md`) {
      errors.push(`Invalid skill path for ${skill.id}.`);
    }
  }
  for (const template of catalog.templates) {
    if (!isRelativeFile(template.path) || !template.path.startsWith("templates/") ||
        !SOLUTIONS.includes(template.solution)) {
      errors.push(`Invalid template path or solution for ${template.id}.`);
    }
  }
  if (errors.length) throw new Error(`Invalid catalog:\n${errors.join("\n")}`);
  return catalog;
}

function findById(catalog, collection, id) {
  const item = catalog[collection].find((entry) => entry.id === id);
  if (!item) {
    throw new Error(`Unknown ${collection.replace(/s$/, "")} "${id}". Use ${collection === "personas" ? "persona" : collection === "templates" ? "template" : "skill"} list.`);
  }
  return item;
}

function validateContent(root, catalog = loadCatalog(root)) {
  const errors = [];
  const requireFile = (file) => {
    const target = inside(root, file);
    assertNoLinks(target);
    if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
      errors.push(`Missing content: ${file}`);
      return null;
    }
    return fs.readFileSync(target, "utf8");
  };
  for (const persona of catalog.personas) {
    const profile = requireFile(`.github/agents/${persona.agent}.agent.md`);
    if (profile !== null) {
      if (!profile.startsWith("---\n") && !profile.startsWith("---\r\n")) {
        errors.push(`Missing agent frontmatter: ${persona.agent}`);
      }
      if (!new RegExp(`^name:\\s*["']?${persona.agent}["']?\\s*$`, "m").test(profile) ||
          !/^description:\s*\S+/m.test(profile)) {
        errors.push(`Invalid agent name or description: ${persona.agent}`);
      }
    }
    if (persona.id !== "full-purview") requireFile(`.squad/agents/${persona.agent}/charter.md`);
    requireFile(`personas/${persona.id}/README.md`);
  }
  for (const skill of catalog.skills) {
    const text = requireFile(skill.path);
    if (text !== null && (!new RegExp(`^name:\\s*["']?${skill.id}["']?\\s*$`, "m").test(text) ||
        !/^description:\s*\S+/m.test(text))) {
      errors.push(`Invalid skill frontmatter: ${skill.id}`);
    }
  }
  for (const template of catalog.templates) {
    const text = requireFile(template.path);
    if (text !== null && template.path.endsWith(".json")) {
      try {
        JSON.parse(text);
      } catch (error) {
        errors.push(`${template.path}: ${error.message}`);
      }
    }
  }
  for (const id of SOLUTIONS) {
    if (!catalog.templates.some((template) => template.solution === id)) {
      errors.push(`No reusable template for ${id}.`);
    }
  }
  return errors;
}

module.exports = { SOLUTIONS, loadCatalog, findById, validateContent };
