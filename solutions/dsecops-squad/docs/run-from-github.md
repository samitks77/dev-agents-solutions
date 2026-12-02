# Run DSecOps Squad from GitHub

This guide installs your own standalone **Microsoft Purview data security and compliance AI team**. You do not need a connected tenant to start. Installation does not deploy Purview licenses, enable tenant policies or give an agent administrator access.

Source: [samitks77/dev-agents-solutions](https://github.com/samitks77/dev-agents-solutions/tree/main/solutions/dsecops-squad).

## 1. Check prerequisites

In PowerShell:

```powershell
git --version
node --version
copilot --version
```

You need:

- Git for cloning and optional project version control.
- Node.js **22 or later**.
- GitHub Copilot CLI and GitHub Copilot access, or VS Code with Copilot agent support. Follow the [official Copilot CLI installation guidance](https://github.com/github/copilot-cli).
- Your organization's approval to use Copilot with the data you provide.

If a command is missing, install it through an approved method and open a fresh terminal. Azure CLI, a Purview tenant, ExchangeOnlineManagement and Security Copilot are **not prerequisites for offline setup**.

PowerShell 7.4+ is required only for the optional tenant scripts and offline DLP preview. The Windows installer itself supports PowerShell 5.1+. Follow organizational execution-policy rules rather than disabling them globally.

## 2. Get the source

For a fresh checkout:

```powershell
git clone https://github.com/samitks77/dev-agents-solutions.git "$HOME\repos\dev-agents-solutions"
Set-Location "$HOME\repos\dev-agents-solutions\solutions\dsecops-squad"
```

If that checkout already exists, do not clone over it. Update it using your normal safe Git workflow, then enter its `solutions\dsecops-squad` folder.

The repository contains several independent solutions. DSecOps Squad is self-contained in this folder.

## 3. Install your working team

From the source solution folder:

```powershell
.\install.ps1 -InstallDir "$HOME\dsecops-squad" -Persona full-purview -InitializeGit
```

The installer copies the complete kit into a separate directory, creates private offline context, initializes local Git and runs `doctor`. It does not commit, create a remote, install global packages, sign in to a tenant or alter policies.

If the destination has conflicting files, choose another empty directory. Do not remove customer files to make installation succeed. Repeating the same initialization preserves existing settings.

The source checkout is not your tenant working directory. Keeping them separate makes source updates and private customer context easier to manage.

## 4. Validate the installed project

```powershell
Set-Location "$HOME\dsecops-squad"
.\dsecops-squad.cmd doctor
.\dsecops-squad.cmd status
.\dsecops-squad.cmd env validate
```

Expected:

- Persona: `full-purview`.
- Mode: `offline`.
- Content: 12 personas, 26 skills and 13 registered solution templates.
- Tenant context: a warning explaining that no tenant is configured.

That offline warning is intentional. `doctor --strict` treats warnings as failures, so use ordinary `doctor` for an offline installation. Tool version checks do not prove Copilot authentication, product licensing or Purview access.

## 5. Launch Copilot

Stay in the installed project directory:

```powershell
copilot --agent dsecops-squad
```

If prompted, complete GitHub Copilot's normal sign-in flow using your licensed account. GitHub CLI authentication and Microsoft 365 authentication are separate from Copilot sign-in.

Try this first:

```text
Use synthetic examples only. Assess a Microsoft 365 data security program
across all 11 Purview solutions. Identify missing evidence, prioritize the
first 30 days, and propose artifacts and human approvals. Do not connect
to a tenant or change any policies.
```

The coordinator routes work to relevant specialists or uses explicit sequential roles if the host cannot delegate. It should distinguish facts, assumptions and proposed work, not claim that a real tenant assessment happened.

Keep normal tool approvals enabled. Do not add `--yolo` or blanket permission flags as a setup shortcut.

### VS Code alternative

Open the **installed project**, not the parent multi-solution repository, in VS Code:

```powershell
code "$HOME\dsecops-squad"
```

Or use File > Open Folder. In Copilot Chat, choose agent mode and select **dsecops-squad**. Profiles are repository-local, so selecting the correct standalone project matters. Host versions determine custom-agent and subagent support.

## 6. Choose a solution focus

```powershell
.\dsecops-squad.cmd persona list
.\dsecops-squad.cmd persona switch dlp
.\dsecops-squad.cmd skill list
```

Start a new Copilot session so it reads the updated focus:

```powershell
copilot --agent dsecops-squad
```

Example:

```text
Design an Exchange-only DLP simulation pilot for a small approved group.
Use synthetic test cases. Produce acceptance criteria and an approval
checklist; do not enable enforcement.
```

All specialists remain installed for handoffs. To return to the complete team:

```powershell
.\dsecops-squad.cmd persona switch full-purview
```

See the [persona guide](personas.md) for all 11 solution IDs and starter prompts.

## 7. Use the supplied artifacts

```powershell
.\dsecops-squad.cmd template list
.\dsecops-squad.cmd template list --solution dspm
.\dsecops-squad.cmd template copy dspm-risk-register .purview\drafts\posture-assessment.md
.\dsecops-squad.cmd template copy dlp-simulation-acceptance .purview\drafts\dlp-acceptance.md
```

The CLI creates parent directories and refuses to overwrite an existing destination. Replace synthetic examples only with approved, minimized information.

Ask Copilot:

```text
Read the draft posture assessment and DLP acceptance plan under
.purview/drafts. Help me complete them from the facts I provide. Clearly
mark every unknown. Do not infer employee intent or legal compliance.
```

Local `.purview/` files are ignored by Git, but that does not prevent Copilot from processing data you provide. Use approved evidence stores and follow organizational AI, privacy and residency requirements.

## 8. Preview the optional DLP helper offline

In PowerShell 7.4+, from the installed project:

```powershell
.\scripts\Deploy-DlpPilot.ps1 -ConfigPath .\templates\automation\dlp-exchange-pilot.json -WhatIf
```

Expected: `status: Planned`, `mode: TestWithoutNotifications`, one synthetic mailbox, and no service calls or changes. This is a configuration preview, not proof that a policy matches data. No Purview module or tenant login is needed.

The sample uses a reserved `.invalid` address and is rejected for live creation.

## 9. Connect a real tenant only when authorized

For commercial tenants, follow the [full operations runbook](operations.md). The sequence is:

1. Verify licensing, roles, data residency and the approved scope.
2. Save your actual tenant GUID in private local context.
3. Use an approved ExchangeOnlineManagement 3.9.0+ module in PowerShell 7.4+.
4. Open a fresh PowerShell session and explicitly connect the authorized operator.
5. Start with count-only, read-only inventory.

```powershell
$TenantId = Read-Host "Authorized tenant GUID"
.\dsecops-squad.cmd env configure --tenant-id $TenantId --cloud commercial
.\dsecops-squad.cmd env validate

$OperatorUpn = Read-Host "Authorized operator sign-in"
. .\scripts\Connect-Purview.ps1 -UserPrincipalName $OperatorUpn
.\scripts\Get-PurviewInventory.ps1
```

Install the approved module first if needed; the connection helper deliberately does not install it for you. The connected tenant must match local context. Inventory writes selected configuration counts to ignored `.purview/evidence/`; it does not export message bodies, identities or policy names.

Do not treat successful authentication or configuration counts as proof of compliance or policy effectiveness. Live simulation creation additionally requires approved real pilot addresses, a change reference, an explicit approval switch and confirmation. Use the operations runbook rather than improvising production commands.

Security Copilot in Purview needs separate access and entitlement; it is not included with this GitHub Copilot kit. Sovereign-cloud context is supported for planning, but these live PowerShell helpers are commercial-only. Legal holds, records disposition, employee identity disclosure and enforcement are not automated.

## 10. Update safely

Update the trusted source checkout using your normal Git workflow. Then run its newer CLI **from your existing installed project**:

```powershell
Set-Location "$HOME\dsecops-squad"
node "$HOME\repos\dev-agents-solutions\solutions\dsecops-squad\cli\index.js" update --dry-run
node "$HOME\repos\dev-agents-solutions\solutions\dsecops-squad\cli\index.js" update
.\dsecops-squad.cmd doctor
```

Updates preserve private context and unchanged-upstream local edits. When both you and the source changed the same managed file, the update stops before writing. Resolve deliberately; do not delete the install-state file or force-overwrite customer changes.

## macOS / Linux quick start

For a fresh checkout:

```bash
git clone https://github.com/samitks77/dev-agents-solutions.git "$HOME/dev-agents-solutions"
cd "$HOME/dev-agents-solutions/solutions/dsecops-squad"
bash install.sh --dir "$HOME/dsecops-squad" --persona full-purview --git
cd "$HOME/dsecops-squad"
./dsecops-squad.sh doctor
copilot --agent dsecops-squad
```

Use `./dsecops-squad.sh` instead of `.\dsecops-squad.cmd` for CLI examples.

## Troubleshooting

| Symptom | Action |
| --- | --- |
| `node`, `git` or `copilot` is not recognized | Install through an approved method and reopen the terminal. |
| Copilot cannot find `dsecops-squad` | Start it inside the installed standalone project; confirm `.github/agents/dsecops-squad.agent.md` exists and your host supports custom agents. |
| `doctor` warns about offline context | Expected until you explicitly configure an authorized tenant. |
| Initialization reports conflicts | Use a separate empty destination; do not overwrite existing application or customer files. |
| Template copy says destination exists | Choose a new artifact name or edit the existing draft intentionally. |
| Tenant/session mismatch or multiple sessions | Stop and open a fresh PowerShell session; authenticate to the correct authorized tenant. |
| A Purview cmdlet is unavailable | Check the module, role assignment and product availability; do not assume an empty or successful result. |
| An update reports conflicts | Reconcile local and source edits deliberately; private context should remain untouched. |

For solution limits, licensing gates and current product documentation, read the [solution guide](solutions.md) and [official sources](sources.md).
