"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const pwsh = spawnSync("pwsh", ["-NoLogo", "-NoProfile", "-Command", "$PSVersionTable.PSVersion.ToString()"],
  { encoding: "utf8", timeout: 10000 });

test("PowerShell installer creates an independent offline project and works twice without changing context",
  { skip: pwsh.status !== 0 ? "Optional PowerShell is not installed." : false, timeout: 120000 }, (t) => {
    const temporary = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), "dsecops-install-"));
    t.after(() => fs.rmSync(temporary, { recursive: true, force: true }));
    const project = path.join(temporary, "operator project");
    const args = ["-NoLogo", "-NoProfile", "-NonInteractive", "-File", path.join(ROOT, "install.ps1"),
      "-SourcePath", ROOT, "-InstallDir", project, "-Persona", "audit", "-InitializeGit"];
    const first = spawnSync("pwsh", args, { encoding: "utf8", timeout: 50000 });
    assert.equal(first.status, 0, first.stderr || first.stdout || first.error?.message);
    assert.ok(fs.existsSync(path.join(project, ".git")));
    const environmentPath = path.join(project, ".purview", "environment.json");
    const environment = fs.readFileSync(environmentPath);
    const second = spawnSync("pwsh", args, { encoding: "utf8", timeout: 50000 });
    assert.equal(second.status, 0, second.stderr || second.stdout);
    assert.deepEqual(fs.readFileSync(environmentPath), environment);
    const status = spawnSync(process.execPath, [path.join(project, "cli", "index.js"), "status", "--json"],
      { cwd: project, encoding: "utf8" });
    assert.equal(status.status, 0, status.stderr);
    assert.equal(JSON.parse(status.stdout).persona, "audit");
    const remote = spawnSync("git", ["remote", "-v"], { cwd: project, encoding: "utf8" });
    assert.equal(remote.stdout.trim(), "");
  });

test("Bash installer creates a usable project from a checkout",
  { skip: process.platform === "win32" ? "Executed separately with Git Bash on Windows; native Bash runs in Linux/macOS CI." : false, timeout: 90000 }, (t) => {
    const temporary = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), "dsecops-shell-"));
    t.after(() => fs.rmSync(temporary, { recursive: true, force: true }));
    const project = path.join(temporary, "operator project");
    const result = spawnSync("bash", [path.join(ROOT, "install.sh"), "--source", ROOT, "--dir", project, "--persona", "dlp", "--git"],
      { encoding: "utf8", timeout: 60000 });
    assert.equal(result.status, 0, result.stderr || result.stdout || result.error?.message);
    const status = spawnSync(path.join(project, "dsecops-squad.sh"), ["status", "--json"], { cwd: project, encoding: "utf8" });
    assert.equal(status.status, 0, status.stderr);
    assert.equal(JSON.parse(status.stdout).mode, "offline");
    assert.equal(JSON.parse(status.stdout).persona, "dlp");
  });
