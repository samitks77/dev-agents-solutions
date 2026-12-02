"use strict";

const { readJson, isObject, inside, assertNoLinks, writeFile, jsonText } = require("./files");
const { findById } = require("./catalog");

const CONFIG_FILE = "dsecops-squad.config.json";
const ENV_FILE = ".purview/environment.json";
const CLOUDS = ["commercial", "gcc", "gcc-high", "dod", "china"];
const GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function validateEnvironment(value) {
  const errors = [];
  if (!isObject(value)) return ["Environment must be a JSON object."];
  if (value.schemaVersion !== 1) errors.push("schemaVersion must be 1.");
  if (value.tenantId !== null && (typeof value.tenantId !== "string" || !GUID.test(value.tenantId))) {
    errors.push("tenantId must be a GUID or null for offline work.");
  }
  if (!CLOUDS.includes(value.cloud)) errors.push(`cloud must be one of: ${CLOUDS.join(", ")}.`);
  if (typeof value.organization !== "string") errors.push("organization must be a string.");
  for (const field of ["dataResidency", "licenses", "policyOwners"]) {
    if (!Array.isArray(value[field]) || value[field].some((item) => typeof item !== "string" || !item.trim())) {
      errors.push(`${field} must be an array of nonempty strings.`);
    }
  }
  if (value.approvalRequired !== true) errors.push("approvalRequired must remain true.");
  if (typeof value.notes !== "string") errors.push("notes must be a string.");
  const allowed = new Set(["$schema", "schemaVersion", "tenantId", "cloud", "organization",
    "dataResidency", "licenses", "policyOwners", "approvalRequired", "notes"]);
  for (const key of Object.keys(value)) {
    if (!allowed.has(key)) errors.push(`Unknown environment property: ${key}. Do not store credentials here.`);
  }
  if ("$schema" in value && typeof value.$schema !== "string") errors.push("$schema must be a string.");
  return errors;
}

function newEnvironment(tenantId = null, cloud = "commercial") {
  const value = {
    $schema: "../purview.environment.schema.json",
    schemaVersion: 1,
    tenantId,
    cloud,
    organization: "",
    dataResidency: [],
    licenses: [],
    policyOwners: [],
    approvalRequired: true,
    notes: "Local context only. Verify tenant, roles, licensing, availability and residency before service access. Never store credentials.",
  };
  const errors = validateEnvironment(value);
  if (errors.length) throw new Error(errors.join("\n"));
  return value;
}

function loadConfig(root, catalog) {
  const file = inside(root, CONFIG_FILE);
  assertNoLinks(file);
  const config = readJson(file);
  if (!isObject(config) || config.schemaVersion !== 1 ||
      Object.keys(config).some((key) => !["$schema", "schemaVersion", "persona"].includes(key)) ||
      ("$schema" in config && typeof config.$schema !== "string")) {
    throw new Error(`Invalid ${CONFIG_FILE}: expected schemaVersion 1 and a persona.`);
  }
  findById(catalog, "personas", config.persona);
  return config;
}

function loadEnvironment(root) {
  const file = inside(root, ENV_FILE);
  assertNoLinks(file);
  const environment = readJson(file);
  const errors = validateEnvironment(environment);
  if (errors.length) throw new Error(`Invalid ${ENV_FILE}:\n${errors.join("\n")}`);
  return environment;
}

function configureEnvironment(root, tenantId, cloud) {
  const environment = loadEnvironment(root);
  if (tenantId !== undefined) environment.tenantId = tenantId;
  if (cloud !== undefined) environment.cloud = cloud;
  const errors = validateEnvironment(environment);
  if (errors.length) throw new Error(errors.join("\n"));
  writeFile(inside(root, ENV_FILE), jsonText(environment));
  return environment;
}

module.exports = {
  CONFIG_FILE, ENV_FILE, CLOUDS, newEnvironment, validateEnvironment,
  loadConfig, loadEnvironment, configureEnvironment,
};
