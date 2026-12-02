---
name: lifecycle-retention-design
description: "Design a workload-aware Data Lifecycle Management and Records Management schedule that separates policies, item labels, record restrictions, holds, and deletion risks."
---

# Translate an approved schedule into a safe design

## Prerequisites

- [purview-context](../purview-context/SKILL.md), records owner, counsel, data owners, and an approved business/legal schedule.
- Read-only retention/hold metadata access or an explicit offline design scope.
- Current workload licensing, storage impact, and retention/records permission checks.

## Execution

1. Inventory record series, nonrecord content, approved schedule authority, jurisdictions, workloads, owners, trigger events, retention requirements, and permitted end actions. Never invent legal durations from generic examples.
2. Populate the [retention/disposition schedule](../../../templates/lifecycle-records/retention-disposition-schedule.csv). Keep synthetic example rows separate from actual approved schedules.
3. Choose container-level retention policy versus item-level retention label based on the requirement and supported workload. Distinguish sensitivity labels, Exchange MRM/archive tags, and retention labels; they solve different problems.
4. For each row, specify the retention clock and trigger, static/adaptive scope if supported, retain/delete behavior, publication or auto-application method, record status, disposition review, and source of legal approval.
5. Reconcile existing policies, retention labels, eDiscovery holds, preservation state, and workload-specific behavior with counsel. Do not use a simplistic precedence rule to override a hold or assume deletion occurs immediately on expiry.
6. Treat Preservation Lock, regulatory-record status, and permanent deletion as exceptional risk decisions. Do not enable them in a pilot. Record **no supported rollback** wherever applicable; do not suggest a label can always be removed.
7. Model storage growth, delayed deletion, event-source reliability, supported clients/locations, and entitlement. For AI locations, verify any billing prerequisites separately.
8. Design a synthetic test location and acceptance cases for inclusion/exclusion, clock calculation, edit/delete behavior, distribution, and hold interaction. Any actual policy or label write needs [change control](../purview-change-control/SKILL.md).

## Evidence output

Schedule, existing-policy/hold conflict map, workload support references, trigger calculation examples, storage estimate assumptions, approval dependencies, pilot plan, and irreversible-action register. Mark each duration as counsel-approved or unapproved, not “industry standard.”

## Validation and escalation

Have records/counsel approve every retention clock, end action, and exception. Test event-triggered calculations on synthetic dates; an absent or duplicate event must have an owner-defined response. Stop for unresolved holds, conflicting authority, unverified workload semantics, or a request to apply a lock without specific acceptance of irreversibility. Existing data deletion is not an acceptable test rollback.

## Sources

- [Retention policies and labels](https://learn.microsoft.com/en-us/purview/retention)
- [Data Lifecycle Management setup](https://learn.microsoft.com/en-us/purview/get-started-with-data-lifecycle-management)
- [Records Management setup and permissions](https://learn.microsoft.com/en-us/purview/get-started-with-records-management)
- [Preservation Lock restrictions](https://learn.microsoft.com/en-us/purview/retention-preservation-lock)
