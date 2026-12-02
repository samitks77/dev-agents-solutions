# DSecOps Squad

**Your Microsoft Purview data security and compliance team, living in your repository.**

DSecOps means **Data Security Operations**. This starter kit brings the repository-native team approach of [SecOps Squad](https://github.com/gim-home/secops-squad-starter-kit) to Microsoft Purview: one coordinator, 11 solution specialists, 12 selectable personas, practical skills, reusable templates, private environment context, and a deployable CLI.

This is an independently authored community starter kit for **GitHub Copilot CLI and VS Code**. It is not a Microsoft product, a Copilot Studio deployment, or a replacement for Purview licensing, authorized administrators, investigators, privacy reviewers or counsel.

## Install and launch

**Published location:** [samitks77/dev-agents-solutions - solutions/dsecops-squad](https://github.com/samitks77/dev-agents-solutions/tree/main/solutions/dsecops-squad).
For prerequisites, first launch, practical examples, optional tenant connection, updates and troubleshooting, follow the [complete step-by-step run guide](docs/run-from-github.md).

Prerequisites: **Node.js 22+** and GitHub Copilot access. The team runs in GitHub Copilot CLI (`copilot`) or VS Code with Copilot agent support. Git is needed for repository downloads and optional project version control. PowerShell tenant automation additionally requires PowerShell 7.4+ and an approved ExchangeOnlineManagement 3.9.0+ module.

### Windows

On a fresh machine, clone the repository and enter this solution:

```powershell
git clone https://github.com/samitks77/dev-agents-solutions.git "$HOME\repos\dev-agents-solutions"
Set-Location "$HOME\repos\dev-agents-solutions\solutions\dsecops-squad"
```

If you already have the repository, use your existing checkout instead of cloning over it. From the solution folder or an extracted standalone source release:

```powershell
.\install.ps1 -InstallDir "$HOME\dsecops-squad" -Persona full-purview -InitializeGit
Set-Location "$HOME\dsecops-squad"
copilot --agent dsecops-squad
```

### macOS / Linux

```bash
git clone https://github.com/samitks77/dev-agents-solutions.git "$HOME/dev-agents-solutions"
cd "$HOME/dev-agents-solutions/solutions/dsecops-squad"
bash install.sh --dir "$HOME/dsecops-squad" --persona full-purview --git
cd "$HOME/dsecops-squad"
copilot --agent dsecops-squad
```

Installers create a standalone project with its own local CLI. They do not install global tools, copy the starter's Git history, add a remote, authenticate to a tenant, or enable policies. There are **no Node runtime dependencies**.

Prefer direct CLI setup? From this checkout:

```powershell
node .\cli\index.js init "$HOME\dsecops-squad" --persona full-purview
```

The destination must not have conflicting files. Repeating initialization with the same settings leaves the project unchanged. Use a new directory rather than overwriting an existing application's files.

**VS Code:** open the installed project, open Copilot Chat in agent mode, and select **dsecops-squad** from the agent selector. Profiles are in [.github/agents](.github/agents); skills are in [.github/skills](.github/skills). Host versions determine delegation support; the coordinator can use explicit sequential specialist roles when subagents are unavailable.

Keep the host's normal approval prompts enabled. Permission-bypass flags are not a substitute for policy-owner or legal approval.

## Meet the team

| Persona | Microsoft Purview solution | Primary responsibility |
| --- | --- | --- |
| `dspm` | Data Security Posture Management | Exposure assessment, coverage gaps and prioritized remediation |
| `information-protection` | Information Protection | Classification, sensitivity labels, publication and protection |
| `dlp` | Data Loss Prevention | Workload-aware prevention design, simulation and tuning |
| `insider-risk` | Insider Risk Management | Pseudonymized risk triage, proportionate escalation and privacy |
| `investigations` | Data Security Investigations | Incident data scoping, authorized AI analysis and risk mitigation |
| `security-copilot` | Security Copilot in Microsoft Purview | Grounded promptbooks, entitlement checks and output verification |
| `communication-compliance` | Communication Compliance | Scoped supervision, authorized human review and appeals |
| `compliance-manager` | Compliance Manager | Control ownership, evidence and improvement actions |
| `lifecycle-records` | Data Lifecycle Management and Records Management | Retention, record controls, holds and disposition governance |
| `ediscovery` | eDiscovery | Counsel-led cases, preservation, collection and chain of custody |
| `audit` | Audit | Event provenance, search planning and investigation timelines |
| `full-purview` | All 11 solutions | Coordinated end-to-end data security and compliance |

Switch focus without uninstalling the other specialists:

```powershell
.\dsecops-squad.cmd persona list
.\dsecops-squad.cmd persona switch information-protection
```

See the [personas guide](docs/personas.md), [solution boundaries](docs/solutions.md) and [complete skill catalog](SKILLS_CATALOG.md).

## Start with a real task

```text
Assess our data security posture using only the facts I provide.
Identify the missing evidence and produce a prioritized 30-day remediation plan.
```

```text
Design a sensitivity-label taxonomy and an Exchange DLP simulation pilot.
Keep all tenant changes as proposals until the policy owner approves.
```

```text
Coordinate a suspected data-exposure investigation. Keep people pseudonymized,
separate observed facts from hypotheses, and identify preservation decisions for counsel.
```

```text
Review our retention schedule and control evidence matrix. Flag conflicts,
missing owners and decisions that require legal approval. Do not delete anything.
```

GitHub Copilot hosts this team. **Security Copilot in Microsoft Purview is a separate service** with separate access, capacity, availability and licensing requirements.

## CLI

All commands also work as `node .\cli\index.js ...`. On macOS/Linux, use `./dsecops-squad.sh ...` in place of `.\dsecops-squad.cmd ...`.

| Command | Purpose |
| --- | --- |
| `init <directory> --persona <id>` | Install a standalone project; default is `full-purview` |
| `init <directory> --dry-run` | Preflight without creating files |
| `persona list` / `persona switch <id>` | Inspect or change the active focus |
| `skill list` / `skill show <id>` | Discover and read actual installed skills |
| `template list --solution <id>` | Find reusable solution artifacts |
| `template copy <id> <destination>` | Copy a template inside the project without overwriting files |
| `env show` / `env validate` | Inspect or validate private local context |
| `env configure --tenant-id <GUID> --cloud commercial` | Save tenant metadata; **not authentication** |
| `status` | Show focus and offline/configured state |
| `doctor` / `doctor --strict` | Check content, local configuration, tooling and effective Git ignores |
| `update --dry-run` / `update` | Apply the currently running kit version using tracked content hashes |

List, status, environment validation, doctor and update support `--json`. Run `--help` for syntax. See [deployment and upgrades](docs/deployment.md) for installing a newer kit before updating.

## Private customer context

Installation creates ignored `.purview/environment.json`. Offline mode (`tenantId: null`) is valid. Add only approved metadata such as tenant, cloud, residency, license inventory and policy owners.

```text
.github/agents/       Coordinator and 11 specialist agent profiles
.github/skills/       Shared workflows and solution-specific skills
.squad/              Active roster, routing, charters and sanitized shared decisions
.purview/            Private environment, managed-file hashes and local evidence (ignored)
personas/            Twelve focus guides
templates/           Reusable plans, matrices, schedules and case artifacts
scripts/             Connection, read-only inventory and DLP simulation helpers
cli/ and lib/        Dependency-free installation and management runtime
```

The kit ignores local context, evidence, exports, reports, session logs and common secret formats. **Gitignore is not a security boundary:** it does not protect already-tracked files, prevent forced commits, enforce access controls, or stop data sent to Copilot or Microsoft services. Minimize data, follow organizational AI policy, use approved evidence stores and review every commit. See [security and privacy](SECURITY.md).

## What is actually deployable?

- **The complete local team:** install, switch personas, discover skills, copy templates, validate context and launch Copilot.
- **Read-only commercial-tenant inventory:** explicitly authenticate an authorized operator, verify the connected tenant and collect selected configuration counts.
- **A commercial Exchange DLP simulation pilot:** offline `-WhatIf`, a maximum of 25 explicit pilot mailbox addresses, `TestWithoutNotifications`, alerts-only rules, explicit change approval and confirmation. No blocking or automatic enforcement.
- **Guided operational workflows for all 11 solutions:** portal-based steps are labeled as such. The kit does not invent universal Purview APIs or automatically configure products lacking a supported integration here.

This installs **an assistant team**, not a licensed Microsoft 365 tenant or a tenant-wide policy baseline. Licensing, feature/cloud availability, roles, data residency and tenant-specific behavior require verification. Live automation has not been validated against your tenant. See the [operations runbook](docs/operations.md) and [official sources](docs/sources.md).

## Validate, package and publish

```powershell
npm ci --ignore-scripts --no-audit --no-fund
npm run check
npm pack
```

The repository includes cross-platform CI, package-install smoke tests, PowerShell safety checks and a tag-triggered release workflow. The package is marked `private` to prevent accidental npm publication; local tarball installation still works.

The source is hosted inside [samitks77/dev-agents-solutions](https://github.com/samitks77/dev-agents-solutions). It is not published to the npm registry. Monorepo CI and release workflows run from the repository root; the bundled workflows are installed into standalone projects. See [deployment and upgrades](docs/deployment.md) and [contributing](CONTRIBUTING.md).

## Status and attribution

Version **0.1.0**: initial starter-kit release. Review all generated recommendations before production use.

Inspired by [SecOps Squad](https://github.com/gim-home/secops-squad-starter-kit) and [Squad](https://github.com/bradygaster/squad). Independently authored; see [NOTICE](NOTICE) and [MIT license](LICENSE).
