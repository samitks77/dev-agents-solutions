# Authorized Purview operations

## Scope and prerequisites

The CLI manages local files only. Live helpers in [scripts](../scripts) support **commercial tenants** and a narrow documented PowerShell surface. Sovereign clouds are represented in local context for planning; these helpers explicitly reject them. Validate feature availability, licensing, role assignments, residency and organization-specific approvals before service access.

Use PowerShell 7.4+ and an approved ExchangeOnlineManagement 3.9.0+ version. If your organization permits module installation:

```powershell
Install-Module ExchangeOnlineManagement -Scope CurrentUser
```

The kit never installs the module automatically. Review module requirements and release notes; the minimum version is not a claim that every future module/service combination has been tested.

## 1. Configure context, not credentials

Inside the installed project:

```powershell
.\dsecops-squad.cmd env configure --tenant-id "11111111-2222-4333-8444-555555555555" --cloud commercial
.\dsecops-squad.cmd env validate
```

Replace the synthetic GUID with your authorized tenant ID. Edit ignored `.purview/environment.json` to record approved license inventory, policy owners and residency constraints. Do not add tokens, secrets, message bodies, raw employee identifiers or unsupported configuration fields.

Tenant configuration does not authenticate, discover permissions, purchase licenses or enable any service.

## 2. Connect explicitly

Open a **fresh PowerShell session**, then dot-source the connection helper so that subsequent commands use the same authenticated session:

```powershell
. .\scripts\Connect-Purview.ps1 -UserPrincipalName "authorized-operator@tenant.example"
```

Replace the synthetic account. Microsoft handles interactive authentication. The helper validates the returned Security & Compliance REST endpoint and tenant ID before allowing further operations. It refuses ambiguous or prefixed sessions. If the wrong tenant was selected, stop, close that PowerShell session and reconnect correctly.

For separately approved eDiscovery PowerShell work requiring a search-only session:

```powershell
. .\scripts\Connect-Purview.ps1 -UserPrincipalName "authorized-operator@tenant.example" -EnableSearchOnlySession
```

This is not a search, hold or export authorization. Current eDiscovery commands have additional module, role and service constraints; use the [eDiscovery persona](../personas/ediscovery/README.md).

## 3. Read-only configuration inventory

```powershell
.\scripts\Get-PurviewInventory.ps1
```

The helper counts sensitivity labels, label publication policies, DLP policies, retention policies and retention labels through documented `Get-*` commands. It writes one JSON report under `.purview/evidence/` and never overwrites an existing report.

Missing commands, insufficient roles, service errors or a tenant mismatch fail explicitly. No partial success report is written. The report contains counts and scope metadata, not content, policy names or user identities. It is **not** a DSPM scan, full tenant discovery, policy-effectiveness evaluation or compliance assessment.

## 4. Preview the DLP simulation offline

No module or tenant session is needed for `-WhatIf`. A fresh offline project can run:

```powershell
.\scripts\Deploy-DlpPilot.ps1 -ConfigPath .\templates\automation\dlp-exchange-pilot.json -WhatIf
```

This validates the configuration and prints a plan only. The sample uses a reserved `.invalid` address and cannot be used for live creation.

Copy it into the private directory before editing:

```powershell
Copy-Item .\templates\automation\dlp-exchange-pilot.json .\.purview\dlp-pilot.json
```

Replace the sample with 1-25 explicitly approved pilot mailbox addresses and a sensitive information type present in your tenant. Only four fields are accepted: `schemaVersion`, `policyName`, `exchangeLocations` and `sensitiveInformationType`. Organization-wide scopes, duplicate mailbox addresses and wildcard addresses are rejected.

## 5. Create a non-blocking simulation only after approval

First obtain the policy owner's approval and a change reference. Connect as above, preview the private configuration and then execute:

```powershell
.\scripts\Deploy-DlpPilot.ps1 -ConfigPath .\.purview\dlp-pilot.json -WhatIf
.\scripts\Deploy-DlpPilot.ps1 -ConfigPath .\.purview\dlp-pilot.json -ApproveChange -ChangeReference "CHG-REPLACE-WITH-APPROVAL"
```

The live helper:

1. Requires an explicitly configured commercial tenant and matching session.
2. Resolves the sensitive information type and rejects an existing policy name.
3. Prompts through PowerShell `ShouldProcess` with high confirmation impact.
4. Creates a new Exchange-only policy in **`TestWithoutNotifications`** mode, explicitly passing null locations for other supported workloads rather than relying on service defaults.
5. Creates a sensitive-information detection rule with **`GenerateAlert` only**: no blocking, encryption or notification actions.
6. Reads back the policy to verify the simulation mode.

Policy propagation, supported alert behavior, workload coverage and actual matching must be tested in your tenant with approved synthetic data. A successful command is not proof of enforcement, complete distribution or regulatory compliance. This helper cannot enable enforcement.

### Failure and rollback boundaries

If policy creation succeeds but rule creation or verification fails, the helper throws an explicit error. A partial simulation policy may remain. It does **not** silently delete it or pretend that the operation was rolled back.

Inspect the named policy and its distribution state with its owner. An approved operator can decide whether to disable or remove that newly created pilot using current product guidance. Existing production policies are never overwritten. Retention, legal holds, record locks, user unmasking and content deletion are outside these helpers.

## Documented API boundaries

There is no universal `/purview` Microsoft Graph management endpoint for all these solutions. PowerShell, Microsoft Graph APIs and the Purview portal have different supported surfaces and permissions. DSPM, IRM, DSI, Communication Compliance, Compliance Manager and Security Copilot workflows in this kit are guided artifacts unless a specific supported integration is explicitly documented.

Check the [solution guide](solutions.md) and current official references before authoring tenant-specific automation.

## Microsoft references

- [Connect to Security & Compliance PowerShell](https://learn.microsoft.com/en-us/powershell/exchange/connect-to-scc-powershell?view=exchange-ps)
- [Get-ConnectionInformation properties](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/get-connectioninformation?view=exchange-ps)
- [New-DlpCompliancePolicy](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/new-dlpcompliancepolicy?view=exchange-ps)
- [New-DlpComplianceRule](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/new-dlpcompliancerule?view=exchange-ps)
- [Purview permissions](https://learn.microsoft.com/en-us/purview/purview-permissions)

References checked 2026-12-02. Consult the current pages for changing service behavior.
