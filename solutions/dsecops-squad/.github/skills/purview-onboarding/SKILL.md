---
name: purview-onboarding
description: "Prepare offline-first Purview setup, verify licensing and least-privilege prerequisites, and plan a bounded read-only readiness check without enabling policies."
---

# Onboard without silently enabling services

## Prerequisites

- A named organizational sponsor and a selected solution persona.
- [Context check](../purview-context/SKILL.md) completed, including an explicit offline status if no environment exists.
- Access to the current service description; tenant admin involvement for facts that cannot be checked offline.

## Execution

1. Interview the sponsor for the business outcome, cloud/region, intended workloads, data classes, target population, privacy requirements, and deployment constraints. Use aliases in shared notes.
2. List needed capabilities, not a blanket “Purview license.” For each capability record the benefiting users/shared locations, subscription/service-plan evidence, add-ons or billing dependencies, and who will verify entitlement. Do not quote prices.
3. From the solution's setup and permission pages, create a task-to-role matrix: read configuration, view sensitive content, manage settings, export, and administer billing. Separate solution RBAC, Entra roles, Exchange roles, and case membership.
4. For missing local environment, guide the operator through the installed project's commands:
   ```text
   node cli/index.js persona list
   node cli/index.js persona switch <id>
   node cli/index.js env configure --tenant-id <GUID> --cloud commercial
   node cli/index.js env validate
   node cli/index.js doctor
   ```
   Replace placeholders privately. Commercial is an example, not a sovereign-cloud fallback. Local validation is not authentication or live discovery.
5. Plan a read-only readiness observation in the approved portal/connection path. Specify the exact settings or metadata to inspect and exclude raw content, full-tenant exports, role changes, one-click setup, and metered analysis.
6. Obtain approval before that observation. The authorized operator checks the signed-in tenant and records actual results with UTC/source references. An unavailable feature is **blocked**, not automatically licensed or activated.
7. Convert gaps into a readiness backlog with owner, dependency, privacy/cost impact, approval needed, and acceptance evidence. Enablement belongs in a separate [change package](../purview-change-control/SKILL.md).

## Evidence output

Produce a readiness matrix:

| Capability / workload | Entitlement evidence | Minimum role / scope | Source and observed UTC | Status | Owner / next gate |
| --- | --- | --- | --- | --- | --- |
| Synthetic Exchange DLP simulation | Not yet observed | Configuration-reader task; exact role to verify | Current DLP setup source; no tenant observation | Blocked pending verification | DLP admin |

Include a connection plan, a list of unperformed checks, and an explicit statement that no policies, billing, connectors, or hosted agents were provisioned by creating the local squad.

## Validation and recovery

Read-only onboarding succeeds when every prerequisite has a verifiable reference or a blocking owner. Do not treat an empty inventory as successful setup. If an operator accidentally enabled a service, stop, record the actual change, assess privacy/cost impact, and ask its owner for a supported recovery plan; do not blindly delete generated settings.

## Sources

- [Purview service description](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)
- [Purview permissions](https://learn.microsoft.com/en-us/purview/purview-permissions)
- [Solution-specific setup links](../../../docs/sources.md)
