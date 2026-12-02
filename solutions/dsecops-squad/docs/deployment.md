# Deployment, packaging and upgrades

The canonical source is [solutions/dsecops-squad in samitks77/dev-agents-solutions](https://github.com/samitks77/dev-agents-solutions/tree/main/solutions/dsecops-squad). For the complete fresh-machine sequence, use the [run guide](run-from-github.md).

## Deploy locally from source

Use the [README quick start](../README.md). Local installation requires Node.js 22+ but no dependency download or global package installation.

Windows:

```powershell
.\install.ps1 -SourcePath (Get-Location).Path -InstallDir "$HOME\dsecops-squad" -Persona full-purview -InitializeGit
```

macOS/Linux:

```bash
bash install.sh --source "$PWD" --dir "$HOME/dsecops-squad" --persona full-purview --git
```

The optional Git flag initializes local version control without committing or adding a remote. The destination contains a complete working kit and its runtime, not a link back to the source checkout. Initialization refuses conflicting files and never removes the source repository.

For CI or offline copying:

```powershell
node .\cli\index.js init "$HOME\dsecops-preview" --persona dlp --dry-run
node .\cli\index.js init "$HOME\dsecops-preview" --persona dlp
```

## Install a tarball

From the source repository:

```powershell
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm pack
npm install --global .\dsecops-squad-starter-kit-0.1.0.tgz --ignore-scripts --no-audit --no-fund
dsecops-squad init "$HOME\dsecops-squad" --persona full-purview
```

The global installation in this example is optional and operator-initiated. The installers do not change global npm configuration or PATH. `private: true` prevents npm registry publication, not tarball creation or installation. An npm shrinkwrap is shipped so `npm ci` also works in a freshly installed project.

To create a portable source ZIP before publishing, including hidden agent/skill directories:

```powershell
.\scripts\New-SourceArchive.ps1 -OutputPath "$HOME\dsecops-squad-starter-kit-0.1.0.zip"
```

The archive uses the npm source allowlist plus the root ignore rules, not a recursive copy of customer runtime directories. Extract it and run its installer.

## Repository downloads

Clone the existing repository, not a new or nonexistent standalone repository. The installers support both a standalone kit and the published monorepo layout. An explicit repository install is supported after downloading and reviewing the installer:

```powershell
.\install.ps1 -RepositoryUrl "https://github.com/samitks77/dev-agents-solutions.git" -Ref main -InstallDir "$HOME\dsecops-squad"
```

```bash
bash install.sh --repository "https://github.com/samitks77/dev-agents-solutions.git" --ref main --dir "$HOME/dsecops-squad"
```

This source repository is public. Private forks rely on the operator's Git authentication; never put tokens in URLs. Prefer downloading and inspecting scripts over piping remote code directly into a shell. Never force-stage local customer context or publish a working tenant's evidence.

## Create a release

The [monorepo release workflow](https://github.com/samitks77/dev-agents-solutions/blob/main/.github/workflows/dsecops-squad-release.yml) uses a solution-specific `dsecops-squad-v*` tag so other solutions' releases remain independent. It validates the kit and creates a GitHub release with a standalone source ZIP, npm tarball and both installers. It does not publish to npm or contact a Purview tenant.

```powershell
git tag dsecops-squad-v0.1.0
git push origin dsecops-squad-v0.1.0
```

Only maintainers should create release tags, after the corresponding changes and checks are on `main`. The release job needs repository content-write permission; CI has read-only permissions.

The workflows bundled under this solution's own `.github/workflows/` are standalone templates installed into your generated project. In a separate standalone repository, its release workflow uses `v0.1.0` instead. GitHub only executes workflows in the repository-root `.github/workflows/` directory, so the monorepo has dedicated root-level wrappers.

## Upgrade without losing context

Obtain and validate a newer trusted checkout or tarball first. **Run that newer CLI from the existing project directory**:

```powershell
Set-Location "$HOME\dsecops-squad"
node "$HOME\repos\dev-agents-solutions\solutions\dsecops-squad\cli\index.js" update --dry-run
node "$HOME\repos\dev-agents-solutions\solutions\dsecops-squad\cli\index.js" update
.\dsecops-squad.cmd doctor
```

Alternatively, upgrade an operator-installed global package and run `dsecops-squad update` inside the project. Running the project's own unchanged CLI cannot fetch a newer release; `update` intentionally has no network or Git-merge behavior.

Unchanged upstream content preserves local edits. When both sides changed a managed file, the whole update is refused before writing. Reconcile deliberately and restore the old managed version only from your own reviewed backup before retrying. Never delete the install-state file as an overwrite workaround. Retired managed files are left in place for operator review.

## Verification levels

- `npm run check`: registry integrity, local links, JavaScript syntax, CLI behavior, package installation and mocked PowerShell safety behavior.
- `doctor`: installed content, valid local context, prerequisite availability and effective ignore rules when inside a Git repository.
- `doctor --strict`: warnings are failures, including intentionally offline tenant context.
- Live acceptance: authorized operator authentication, actual roles, product availability, distribution state and synthetic policy matching. These cannot be established by offline CI.
