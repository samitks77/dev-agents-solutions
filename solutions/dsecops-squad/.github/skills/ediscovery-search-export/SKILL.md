---
name: ediscovery-search-export
description: "Prepare reproducible modern eDiscovery searches, review/export scope, and chain-of-custody records with counsel approval and explicit indexing/completeness limits."
---

# Search reproducibly and export only what is approved

## Prerequisites

- [purview-context](../purview-context/SKILL.md), authorized matter/case, and counsel's search purpose.
- Verified search/preview/review/export permissions and standard/premium capability entitlements.
- Preservation handled separately and [evidence controls](../purview-evidence-handling/SKILL.md) in place.

## Execution

1. Record counsel's question, exact source scope, UTC interval, timezone conversions, inclusions, and exclusions in the [case checklist](../../../templates/ediscovery/case-and-custody-checklist.md).
2. Version the exact supported query as entered in the modern search experience, including conditions, locations, indexing options, and search settings. Validate supported syntax against the tenant's linked current documentation; do not invent a query or API field.
3. Have the authorized operator run the bounded search and capture statistics/process references, query version, observation UTC, inaccessible sources, partially/unindexed items, and errors. Estimated statistics are not a production count.
4. Review permitted samples for relevance and false negatives using counsel-approved control items or known terms. Refine iteratively with versioned changes; do not replace the record of an earlier query.
5. If premium review sets/analytics are needed, verify entitlement and supported processing options before adding content. Review set scope, privilege, redaction, and confidentiality decisions belong to counsel and trained reviewers.
6. Prepare a separate export authorization: exact search/review-set version, item scope, options, recipient, encryption/transfer destination, access controls, retention, and estimated size. Do not export merely to validate that searching works.
7. After authorized export, preserve original packages, manifests, reports, actual hashes, process references, timestamps, operator, and custody entries in the approved evidence system. Check errors and reconcile exported versus expected items and settings.
8. Produce a limitations-aware handoff: source coverage, query meaning, indexing gaps, duplicates/versions/attachments handling, privilege review status, incomplete processes, and counsel's next decision. Never claim completeness from a successful download alone.

## Evidence output

Query/change ledger, process references, source/result reconciliation, counsel approval, export manifest and integrity references, custody log, recipient acknowledgment, and unresolved coverage/privilege issues. Do not copy production documents or identifying manifests into Git or an unapproved model.

## Validation and escalation

Require another authorized reviewer to reproduce the query definition and trace an export to its approved version. Stop for unexpected sources, failed locations, unknown export options, missing custody, or unreviewed privilege. Reexports and broader queries need scope review; deletion of downloaded evidence requires approved retention handling, not a generic rollback.

## Sources

- [Modern search, statistics, review sets, and export](https://learn.microsoft.com/en-us/purview/edisc)
- [Case, search, export, and API authorization boundaries](https://learn.microsoft.com/en-us/purview/edisc-permissions)
