"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const available = spawnSync("pwsh", ["-NoLogo", "-NoProfile", "-Command", "$PSVersionTable.PSVersion.ToString()"],
  { encoding: "utf8", timeout: 10000 });

test("PowerShell parses and enforces preview, approval, tenant and privacy boundaries",
  { skip: available.status !== 0 ? "Optional PowerShell 7.4+ is not installed." : false, timeout: 120000 }, () => {
    const result = spawnSync("pwsh", ["-NoLogo", "-NoProfile", "-NonInteractive", "-File",
      path.join(__dirname, "powershell.checks.ps1"), "-SourceRoot", ROOT,
      "-TemporaryRoot", fs.realpathSync(os.tmpdir())],
    { encoding: "utf8", timeout: 110000, maxBuffer: 1024 * 1024 });
    assert.equal(result.status, 0, result.stderr || result.stdout || result.error?.message);
    assert.match(result.stdout, /PowerShell safety checks passed/);
  });
