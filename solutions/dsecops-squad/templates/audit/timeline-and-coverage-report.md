# Audit coverage and UTC timeline report

**Reusable evidence-report form. All examples below are synthetic. No audit query or canary has run; no tenant conclusion is established.**

## Scope and authority

| Field | Required value |
| --- | --- |
| Question | Synthetic: reconstruct whether approved test activity can be observed |
| Environment / persona | Private verified environment reference; `audit` |
| Authorization | Read/search approval; separate export or identity-join approval where needed |
| Workloads / actor types | Explicit scope; distinguish users, delegates, service principals, applications, and system events |
| UTC period | Record start/end and the service's actual boundary semantics |
| Exclusions | All unapproved sources/actors/content; no broad identity expansion |
| Retention / evidence store | Approved policy and restricted source references |

## Coverage matrix

| Workload / documented activity | Audit state / actor entitlement | Retention evidence | Canary ground truth UTC | First observed UTC | Gaps / reviewer |
| --- | --- | --- | --- | --- | --- |
| Synthetic test-file activity; exact documented event to be verified | Not observed | Not observed; no universal period assumed | Not performed | Not observed | Coverage unverified |

Record current licensing/service plans, event settings, chosen retrieval interface/permissions, actual retention policies, and supported fields. A canary establishes only an observed path/time, not a latency SLA or complete coverage.

## Query and acquisition ledger

| Query/version | Source/interface and filters | Retrieval UTC / process state | Result/export counts | Limit/pagination/error checks | Raw/custody reference |
| --- | --- | --- | --- | --- | --- |
| Synthetic design v1 | No query submitted | Not run | No results acquired | Not checked | No evidence acquired |

Keep exact filters, process identifiers, counts, time conversions, documented operation meanings, and unprocessed/failed sources in the restricted record. Permission to search does not automatically authorize export.

## Derived timeline

The following rows illustrate report structure only; they are **not actual service events**.

| Event UTC | Ingest/retrieval UTC | Actor / object alias and type | Observation | Original reference | Confidence / interpretation |
| --- | --- | --- | --- | --- | --- |
| 2026-12-01T10:00:00Z (synthetic) | Not observed | user-01 / test-file-01; synthetic user | Example ground-truth edit intended for a canary | None; synthetic fixture | No tenant claim |
| 2026-12-01T10:05:00Z (synthetic) | Not observed | reviewer-01; synthetic reviewer | Example planned bounded search | None; synthetic plan | Not executed |

For actual rows, retain original timestamps/timezones, normalization rules, source record keys, and derivation references. Similar rows are not automatically duplicates. Preserve raw evidence; do not overwrite it with normalized data.

## Findings and uncertainty

| Claim | Observed fact / reference | Alternative explanation | Coverage limit | Human result |
| --- | --- | --- | --- | --- |
| Synthetic canary is observable | No observation | Delay, query scope, permissions, unsupported event, or missing telemetry remain possible | All tenant checks unperformed | Unverified |

Never infer exfiltration, intent, or a particular human solely from an account/object reference. “No rows” is not proof of no activity.

## Acceptance and handoff

- [ ] Every consequential row traces to a raw source reference.
- [ ] UTC conversions and event-versus-retrieval ordering are reproducible.
- [ ] Queries/processes complete; truncation/pagination/export counts reconciled.
- [ ] Duplicate rules and source failures are recorded without deleting original evidence.
- [ ] Coverage, latency, retention, actor attribution, and expired-log limitations remain explicit.
- [ ] Authorized human reviews the findings; domain interpretation and preservation route to their owners.

Stop for unexplained count mismatch, missing raw evidence, unknown time semantics, or unapproved identity joins. Do not disable auditing, reduce retention, or promise recovery of expired logs.

Follow [coverage validation](../../.github/skills/audit-coverage-validation/SKILL.md), [timeline reconstruction](../../.github/skills/audit-timeline-reconstruction/SKILL.md), and [official Audit overview](https://learn.microsoft.com/en-us/purview/audit-solutions-overview).
