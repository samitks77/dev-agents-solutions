---
name: purview-change-control
description: "Prepare explicit approvals, bounded scope, cost and privacy gates, validation, and recovery limits for a Purview change before any service-side write."
---

# Authorize one bounded change

## Prerequisites

- A current [context receipt](../purview-context/SKILL.md) and a human service owner.
- Read-only baseline evidence and the exact official documentation for the proposed operation.
- Ability to distinguish a proposal, a human-guided portal step, and an executable tool operation.

## Execution

1. Describe the desired outcome and **one change unit**: tenant/cloud reference, exact policy/case or object references, locations, users/devices, exclusions, start/end time, and intended mode. Reject implicit “all users” scope.
2. Capture the before state without secrets or content. Record existing policy interactions, holds, dependencies, and the last observation UTC. Identify what cannot be restored.
3. Verify current licensing, permissions, interface, and workload support. For an API/cmdlet, require its documented operation/version/authentication model; do not invent a general Purview endpoint. A portal-only step remains a human-guided step.
4. Classify consequences: read of sensitive content, export, identity reveal, metered processing, enforcement, deletion, record restrictions, hold release, or permission change. Obtain the relevant owner, privacy, security, budget, records, and counsel approvals **separately where applicable**.
5. Define a pilot with positive and negative acceptance cases, expected policy propagation, observability, success/failure thresholds, and a stop owner. For DLP start with simulation; enabling simulation itself is a configuration change.
6. Define recovery **before execution**. A rollback must name the supported action, scope, operator, prerequisites, and validation. If deletion, regulatory-record labeling, Preservation Lock, or another action cannot be undone, state **no supported rollback** and require a specific risk acceptance; never provide a pretend undo.
7. Present the exact proposed operation and impact. Wait for explicit approval of that version/scope. Do not infer consent from a request for a plan, a template, or a previous pilot.
8. After an authorized operator executes, record actual start/end UTC, result/error reference, changed objects, and deviations. Verify service-side state, affected and excluded scopes, and an audit/configuration reference. Do not call a prepared file “deployed.”
9. Stop or use the preapproved recovery path when acceptance fails. Reapproval is required for scope expansion, a new mode, higher cost, or materially changed behavior.

## Evidence output

The private change record must contain:

```text
change-id | purpose | exact scope/exclusions | before-state reference
official operation source + checked UTC | entitlement/role verification
privacy/counsel/cost approvals | approved version/hash | execution owner/window
expected state | acceptance cases | stop condition | rollback limits
actual result references | after-state/audit reference | closeout decision
```

In chat, summarize only the approved non-sensitive fields and pending decision.

## Validation and escalation

Check all approvals apply to the same scope/version, not just the same title. A `WhatIf`/preview does not prove a later live change is safe, authorized, or reversible. An Azure budget alert is not guaranteed enforcement of a spend cap. If preservation conflicts with remediation, stop and involve counsel/records owners before any purge or release.

## Sources

- [Permissions and role boundaries](https://learn.microsoft.com/en-us/purview/purview-permissions)
- [DLP simulation](https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-learn)
- [Irreversible Preservation Lock restrictions](https://learn.microsoft.com/en-us/purview/retention-preservation-lock)
- [Records restrictions](https://learn.microsoft.com/en-us/purview/records-management)
