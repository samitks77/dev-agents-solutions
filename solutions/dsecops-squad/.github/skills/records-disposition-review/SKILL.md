---
name: records-disposition-review
description: "Prepare a human-approved records disposition packet that verifies eligibility, holds, reviewer authority, irreversible deletion risk, and proof-of-disposition requirements."
---

# Review eligibility before authorizing disposition

## Prerequisites

- [purview-context](../purview-context/SKILL.md), approved retention schedule, and records/counsel ownership.
- Authorized disposition reviewer access and approved source-content review if needed.
- [Evidence-handling controls](../purview-evidence-handling/SKILL.md); no deletion authority implied.

## Execution

1. Open the [disposition approval packet](../../../templates/lifecycle-records/disposition-approval.md). Record the exact record series, label/schedule version, source scope, review batch, and reviewer roles using restricted references.
2. Validate eligibility from actual retention start/trigger and period, label/record state, distribution, and workload behavior. Treat missing event dates, disputed classification, and unexpected records as ineligible pending review.
3. Ask counsel to reconcile applicable eDiscovery/legal holds, pending matters, retention conflicts, and other preservation obligations. Do not assume a portal's pending-disposition list proves legal clearance.
4. Sample authorized items for correct series, duplicates, metadata, exceptions, and sensitive content handling. Record sample method/denominator and limitations; do not claim the sample proves every item is eligible.
5. Have designated reviewers decide retain longer, relabel through a supported approved path, escalate, or propose disposal. Record rationale, expiry/review dates, and separate approval for every proposed change.
6. Before deletion, present exact batch/version, item-count evidence, legal clearance, records-owner approval, exception exclusions, and **irreversibility**. Obtain specific execution authorization under [change control](../purview-change-control/SKILL.md).
7. If authorized humans execute disposition, record actual process results, errors, audit references, and proof-of-disposition artifacts available for that workload. A requested or queued action is not confirmed deletion.
8. Reconcile expected versus completed/failed/excluded items, preserve the approved evidence, and schedule exception review. Do not retry failed deletion broadly without understanding the failure and renewing authorization if scope changes.

## Evidence output

Eligibility calculation, schedule authority, hold/legal clearance reference, reviewer decisions, exact approved batch/version, excluded items, execution result, audit/proof references, outstanding failures, and custody/retention owner for the disposition evidence.

## Validation and escalation

Stop for missing legal clearance, ambiguous record status, incomplete scope, or inability to demonstrate what was approved. Deletion and regulatory-record restrictions may have no supported rollback; document that before approval. Do not remove holds, reduce retention, or use exceptional cleanup features to force eligibility.

## Sources

- [Records restrictions and disposition capabilities](https://learn.microsoft.com/en-us/purview/records-management)
- [Records reviewer permissions and setup](https://learn.microsoft.com/en-us/purview/get-started-with-records-management)
- [Retention behavior and workload differences](https://learn.microsoft.com/en-us/purview/retention)
