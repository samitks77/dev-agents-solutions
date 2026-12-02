"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
  } catch (error) {
    throw new Error(`Cannot read JSON at ${file}: ${error.message}`, { cause: error });
  }
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isRelativeFile(file) {
  return typeof file === "string" && file.length > 0 &&
    !file.includes("\\") && !file.includes(":") && !file.includes("\0") &&
    !path.posix.isAbsolute(file) && path.posix.normalize(file) === file &&
    !file.split("/").some((part) => part === ".." || part === "." || part === "");
}

function inside(root, file) {
  if (!isRelativeFile(file)) throw new Error(`Unsafe relative path: ${file}`);
  return path.join(root, ...file.split("/"));
}

function assertNoLinks(target) {
  let current = path.resolve(target);
  while (true) {
    try {
      if (fs.lstatSync(current).isSymbolicLink()) {
        throw new Error(`Refusing to follow a symbolic link or junction: ${current}`);
      }
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
}

function walk(root, relative = "") {
  const directory = relative ? inside(root, relative) : root;
  assertNoLinks(directory);
  return fs.readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const file = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isSymbolicLink()) throw new Error(`Unexpected symbolic link: ${file}`);
      if (entry.isDirectory()) return walk(root, file);
      if (!entry.isFile()) throw new Error(`Not a regular file: ${file}`);
      return [file];
    });
}

function hash(content) {
  return crypto.createHash("sha256").update(content).digest("hex");
}

function writeFile(file, content, { create = false, executable = false } = {}) {
  assertNoLinks(file);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  if (create) {
    fs.writeFileSync(file, content, { flag: "wx", mode: executable ? 0o755 : 0o644 });
    return;
  }
  const temporary = `${file}.${crypto.randomUUID()}.tmp`;
  try {
    fs.writeFileSync(temporary, content, { flag: "wx", mode: executable ? 0o755 : 0o644 });
    fs.renameSync(temporary, file);
  } finally {
    if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
  }
}

function jsonText(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

module.exports = { readJson, isObject, isRelativeFile, inside, assertNoLinks, walk, hash, writeFile, jsonText };
