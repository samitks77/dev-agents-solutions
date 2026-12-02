---
name: dsi-investigation-scope
description: "Scope a Data Security Investigations incident and obtain explicit data-access, geography, storage, and DSI compute authorization before adding content or starting AI processing."
---

# Bound the incident and its cost before processing

## Prerequisites

- [purview-context](../purview-context/SKILL.md), incident owner, privacy/counsel contact, and budget owner.
- DSI setup/permissions and investigation membership verified for the intended operator.
- A preservation decision: DSI is **not** a legal hold or a substitute for preserving original evidence.

## Execution

1. Complete the [scope/cost authorization](../../../templates/investigations/scope-and-cost-authorization.md). Define incident question, trigger source, UTC period, locations, pseudonymous subjects, exact inclusions/exclusions, and the decision the analysis should inform.
2. Determine how the investigation will be initiated: manual draft or a supported incident/case handoff. Verify the tenant's available workflow rather than assuming Defender, IRM, or DSPM integrations exist everywhere.
3. Review DSI storage and AI billing with the budget owner. Use the current in-product estimator for the proposed size/analysis only after access is authorized. Record estimate source/time, units, assumptions, storage duration, and expected expansion conditions; do not invent rates.
4. Verify approved AI processing geography and any worldwide fallback choice, data residency obligations, billing configuration, DSI compute availability, and who can change capacity. DSI compute units and Security Copilot SCUs are not assumed interchangeable.
5. In an authorized draft/search workflow, narrow queries and inspect permitted statistics or samples. Search, preview, export, and adding scope are separate permissions/processing decisions; do not promise a draft has no cost or data movement without checking the current workflow.
6. Obtain explicit approvals for the precise content scope, privacy boundary, storage duration, AI operations, and maximum **authorized** spend/usage. Record monitoring thresholds and a human stop owner. Budget alerts are not hard spending caps.
7. Stop before adding items until those approvals exist: current DSI guidance says adding items triggers automatic vectorization/processing. Obtain renewed approval for new locations, categories, larger scope, or extended retention.
8. Keep DSPM proactive AI insights off unless separately approved as a recurring analysis with ongoing cost, collection, and review responsibilities. A one-time incident approval does not authorize recurring processing.

## Evidence output

Provide the scope manifest/query version, estimated versus authorized data/usage, current billing-source reference, processing geography decision, DSI role/membership check, legal preservation reference, approvals, stop thresholds, and storage closeout review date. All estimates remain estimates.

## Validation and escalation

Have the incident owner and budget owner review the same version. Block if source support, metering, geography, or preservation is unresolved. If processing began prematurely, stop new additions, notify owners, record actual usage, and preserve evidence; do not delete the investigation solely to hide cost or activity. Investigation deletion and source remediation require separate reviewed decisions.

## Sources

- [DSI scope and purpose](https://learn.microsoft.com/en-us/purview/data-security-investigations)
- [DSI setup and automatic vectorization](https://learn.microsoft.com/en-us/purview/data-security-investigations-get-started)
- [Current storage and DSI compute billing](https://learn.microsoft.com/en-us/purview/data-security-investigations-billing)
