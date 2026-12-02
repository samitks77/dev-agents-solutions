# Records disposition approval packet

**Restricted organizational form. Not approved. No deletion, relabeling, retention reduction, lock, or hold release is authorized.**

## Batch identity and eligibility

| Field | Required evidence |
| --- | --- |
| Batch / series alias | Example `SYN-DISP-001`; no real item names in tracked copies |
| Schedule / label version | Approved authority and actual private configuration references |
| Exact batch manifest / version | Restricted item list, count, workload, and acquisition UTC |
| Retention calculation | Start trigger/date, period, workload semantics, event evidence, expiry calculation |
| Record status | Standard label / ordinary record / regulatory record; actual state verified |
| Distribution / processing | Successful, pending, failed, or unsupported states separately |
| Exclusions | Missing dates, disputed classification, active matters, errors, or unapproved data |
| Legal/hold review | Counsel's current scope-specific clearance reference; no clearance initially |
| Privacy/data review | Permitted content access, residency, and processing boundary |

## Eligibility checks

- [ ] Correct record series and approved schedule authority.
- [ ] Actual start event/date is supported, complete, and attributable.
- [ ] Period calculation is reproduced from actual workload semantics.
- [ ] Existing retention, eDiscovery/legal holds, pending matters, and exceptions reconciled by counsel.
- [ ] Ordinary versus regulatory record restrictions understood; no unsupported label-removal assumption.
- [ ] Reviewer access and separation of duties verified.
- [ ] Sample methodology, actual denominator, and known unsampled risk recorded.
- [ ] Exact proposed batch/version excludes all unresolved items.

An item appearing in a pending-disposition view is not proof of legal eligibility.

## Reviewer decision ledger

| Item/series reference | Decision proposal | Rationale / evidence | Human reviewer | Next gate |
| --- | --- | --- | --- | --- |
| Synthetic record; no item acquired | Retain pending authority | No approved legal schedule or hold clearance exists | Not assigned | Counsel and records owner review |

Allowed proposals: retain longer, supported relabel/change, escalate, or dispose. Every actual change needs its own approved operation.

## Explicit approvals

| Owner | Approval scope | Initial state |
| --- | --- | --- |
| Records owner | Exact series/batch/version and eligibility calculation | Not approved |
| Counsel | Preservation/hold conflicts and legal clearance | Not approved |
| Data/privacy owner | Content access and disposal implications | Not approved |
| Independent disposition reviewer | Contextual item/batch review | Not approved |
| Change/execution owner | Exact irreversible operation and stop plan | Not approved |

**Irreversibility:** Permanent deletion may have no supported rollback. Preservation Lock and regulatory-record restrictions cannot be treated as reversible. Do not remove holds or use exceptional cleanup to force eligibility.

## Execution and proof, only after approval

Record actual operator, start/end UTC, approved operation/version, process reference, expected count, completed/failed/excluded counts, errors, audit reference, and proof-of-disposition artifact where supported. A queued/requested operation is not confirmed deletion.

Reconcile failures before any retry; preserve the original authorization and correction history. Store evidence under an approved schedule and assign a review date for exceptions.

Follow [disposition review](../../.github/skills/records-disposition-review/SKILL.md), [records guidance](https://learn.microsoft.com/en-us/purview/records-management), and [Preservation Lock restrictions](https://learn.microsoft.com/en-us/purview/retention-preservation-lock).
