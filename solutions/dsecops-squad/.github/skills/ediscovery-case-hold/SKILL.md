---
name: ediscovery-case-hold
description: "Prepare a counsel-directed modern Purview eDiscovery case and preservation plan, verify hold scope and distribution, and keep hold release behind a separate legal approval."
---

# Preserve with counsel and verify the actual hold

## Prerequisites

- [purview-context](../purview-context/SKILL.md), authorized counsel, and a matter owner.
- Verified eDiscovery entitlements, operator roles, and case membership.
- Restricted matter/evidence system and an approved preservation purpose.

## Execution

1. Start the [case/custody checklist](../../../templates/ediscovery/case-and-custody-checklist.md) with a matter alias, counsel instruction reference, legal scope, relevant people/groups/sources, and UTC date boundaries. Avoid allegations and real names in tracked artifacts.
2. Use the modern Purview eDiscovery case-centered workflow available in the tenant. Determine which standard/premium features are required; do not assume classic custodian/collection screens or permissions apply unchanged.
3. Check separation between case creation/access, search/preview, hold management, review sets, export, and administrator-wide access. A portal admin or case participant is not automatically authorized for every action.
4. Ask counsel to approve the exact preservation scope, query if applicable, source locations, exclusions, and duration/review cadence. Distinguish preservation duty from a search question and from DSI analysis.
5. Prepare a [change package](../purview-change-control/SKILL.md) for case/hold creation. Have the authorized operator execute only the approved workflow; do not create an empty case and claim preservation is complete.
6. Verify hold distribution/status per source and record pending, successful, failed, inaccessible, or unsupported locations. Escalate failures promptly; search hits are not proof a hold is effective.
7. Record existing retention/hold interactions, source availability, offboarding dependencies, and review/notification duties directed by counsel. Do not delete identities or release locations as ordinary account cleanup.
8. Establish periodic hold validation and a **separate counsel-approved release procedure** with exact scope and risk review. No automatic release on case closure, deadline expiry, or local file deletion.

## Evidence output

Matter authorization, scope manifest, entitlement/role/case-access check, approved hold/version, per-source distribution result with UTC, failures, notification references if applicable, next review date, and counsel owner.

## Validation and escalation

Reconcile source counts against counsel's approved scope and explicitly list failures. Block a “preserved” status if required locations remain unverified. If a mistaken hold was created, ask counsel for a supported correction; do not treat release as harmless rollback. Verify documented API support per operation; current permissions guidance does not support blanket app-only eDiscovery PowerShell.

## Sources

- [Modern eDiscovery and holds](https://learn.microsoft.com/en-us/purview/edisc)
- [eDiscovery roles, case boundaries, and interface limitations](https://learn.microsoft.com/en-us/purview/edisc-permissions)
