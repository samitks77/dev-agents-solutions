---
name: audit-timeline-reconstruction
description: "Reconstruct a bounded UTC activity timeline from authorized Purview Audit evidence, preserving raw provenance, actor distinctions, uncertainty, and retrieval limitations."
---

# Build a timeline that can be challenged

## Prerequisites

- [purview-context](../purview-context/SKILL.md), approved incident/matter question, and authorized audit access.
- A coverage assessment or explicit record of unknown coverage/latency/retention.
- [Evidence-handling controls](../purview-evidence-handling/SKILL.md) and a restricted source store.

## Execution

1. Define the hypothesis, UTC interval, actor/object aliases, workloads, and exact operations relevant to the question. Obtain approval for identity-sensitive joins or content export separately.
2. Version the bounded search/filter and retrieval settings. Record the selected interface, query/process reference, operation meanings from current documentation, and known row/pagination limits.
3. Have the authorized operator acquire evidence with source timestamps, retrieval UTC, query/version, result counts, process completion state, errors, and custody. Preserve raw records separately from derived tables.
4. Normalize times to UTC while retaining the original value/timezone. Distinguish event time from ingestion/retrieval time and label uncertain ordering; do not silently sort by a field with unknown semantics.
5. Deduplicate only with a documented stable record key or a reviewed composite. Preserve duplicates and derivation rules in the restricted record; similar events are not automatically duplicate evidence.
6. Correlate actor/object references cautiously. Distinguish interactive user, delegate, service principal, application, and system activity; an account reference does not prove which human acted or why.
7. Populate the [timeline report](../../../templates/audit/timeline-and-coverage-report.md) with observed actions, source references, confidence, gaps, and alternative explanations. Separate access/download/share activity from proof of exfiltration or motive.
8. Review contradictory events, missing intervals, delayed ingestion, expired retention, incomplete exports, and unsupported workloads. Hand domain interpretation to the relevant specialist without expanding scope.

## Evidence output

Query ledger, raw evidence/integrity references, normalized timeline with event and retrieval UTC, deduplication rules, actor-type mapping, completeness checks, corroborated findings, unresolved hypotheses, and human reviewer.

## Validation and escalation

Trace every consequential timeline row back to an original record and reproduce the time conversion. Record ties/uncertainty rather than inventing causal order. Stop for missing raw records, unexplained count mismatch, ambiguous actor identity, or an unapproved join. Amend derived timelines with provenance; never alter original events or imply that absent audit data proves inactivity.

## Sources

- [Audit coverage and capabilities](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
- [Audit authorization and prerequisites](https://learn.microsoft.com/en-us/purview/audit-get-started)
