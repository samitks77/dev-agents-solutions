---
name: audit-coverage-validation
description: "Validate Purview Audit event coverage, actor licensing, ingestion delay, retention, and query/export completeness with a bounded authorized canary instead of assuming logs are complete."
---

# Prove an event path before relying on it

## Prerequisites

- [purview-context](../purview-context/SKILL.md), audit owner, and authorized read/search access.
- A benign synthetic activity approved by its workload owner.
- Current workload/event documentation, license/service-plan evidence, and privacy boundaries.

## Execution

1. Define the evidence question as workload, exact documented activity, actor type, UTC period, and required fields. Distinguish user, service-principal, application, and system events; their retention/coverage can differ.
2. Verify auditing state, relevant workload settings, actor license/service plans, retention policies/add-ons if relevant, and the chosen retrieval surface. Do not assume all tenants, events, or users receive one universal retention period.
3. Check least-privilege access: Audit Reader/View-Only Audit Logs for the supported search/export task, plus separate Exchange or Graph permissions if that interface needs them. Changing audit state is not a read-only check.
4. Have the workload owner perform the benign synthetic canary and record ground truth UTC, actor/object aliases, and expected documented event. Do not disable/re-enable auditing or generate sensitive content.
5. Search an explicitly bounded UTC window and record filters, timezone conversions, query/process reference, retrieval time, and source. If absent, wait/requery according to the agreed investigation plan and documented latency, not a fabricated instant-availability SLA.
6. Compare actual fields and event meaning to the expected canary. Measure observed ingestion delay with its limits; one canary is not a service-level guarantee.
7. Check row limits, asynchronous process completion, pagination/export counts, duplicate records, and unsupported or missing events. Record the oldest available evidence only as observed, not as proof of the configured retention promise.
8. Report ready/limited/blocked per event path and assign gap owners. Propose a separate [change package](../purview-change-control/SKILL.md) if settings, licensing, or retention must change.

## Evidence output

Use the [audit report](../../../templates/audit/timeline-and-coverage-report.md) for a coverage matrix: documented event, actor entitlement, audit state, retention evidence, canary ground truth, first observed UTC, query/count reconciliation, gaps, and reviewer.

## Validation and escalation

Fail a completeness claim when queries are truncated, processing is incomplete, or a required canary remains unexplained. “No rows” is not “no activity.” Escalate unavailable events, unexpected audit disablement, retention gaps, and access limitations. Do not change retention to conceal a gap or promise recovery of expired logs.

## Sources

- [Audit Standard/Premium and retrieval surfaces](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
- [Audit setup, permissions, and workload-specific requirements](https://learn.microsoft.com/en-us/purview/audit-get-started)
