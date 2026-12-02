---
name: dlp-simulation-pilot
description: "Design and evaluate a workload-specific DLP simulation with synthetic positive and negative cases, business-impact thresholds, and a separate enforcement gate."
---

# Accept a DLP simulation before considering enforcement

## Prerequisites

- [purview-context](../purview-context/SKILL.md), business/process owners, and DLP role/license verification.
- An approved data-class definition and synthetic test material known to satisfy the selected detector.
- [Change approval](../purview-change-control/SKILL.md) before creating or modifying a simulation policy.

## Execution

1. Translate the policy intent into location, population, conditions, detector confidence/count, exclusions, proposed action, notification, and exception requirements. Start with one location, such as a commercial Exchange-only pilot, not every available location.
2. Check the current location-specific condition/action support and policy interactions. Distinguish Endpoint DLP from Exchange/SharePoint/Teams rules; reject a universal rule design that assumes identical semantics.
3. Complete the [simulation acceptance plan](../../../templates/dlp/simulation-acceptance-plan.md). Define synthetic match, nonmatch, threshold-boundary, exception, and out-of-scope cases. Add quantitative **local acceptance targets**, sample size, observation window, and business-owner criteria.
4. Record the approved baseline and intended simulation state. Have the authorized operator create the scoped policy through a supported workflow or separately reviewed automation. Do not replace an existing enforcing policy or enable enforcement.
5. Verify the actual service-side policy scope, exclusions, simulation mode, and any user-notification setting before generating test activity. A script preview is not proof of the live state.
6. Execute synthetic cases and correlate each to the simulation result with UTC and policy/rule references. Use the simulation results/alerts surface; do not expect simulation alerts in the ordinary DLP alerts console or Defender portal based on the checked documentation.
7. Evaluate matches and sampled business impact. Distinguish expected detection, false positives, false negatives, unprocessed/unsupported items, and ingestion delays. Simulation evaluation differs by workload; do not call it a full historical scan.
8. Produce a go/adjust/stop recommendation. Require explicit security and business approval of a **new enforcement change package** before any mode promotion.

## Evidence output

Policy-intent statement, supported-feature/role/license references, baseline and scope receipt, synthetic-case ledger, observed versus expected results, match quality and denominator, unresolved coverage, business signoff, and precise next gate.

## Validation and recovery

Fail acceptance if an excluded identity/location matches unexpectedly, a required case is unobserved after the agreed investigation, or the policy is not in the approved mode. Disable or restore **only the approved pilot** via the preauthorized recovery path. Never solve a failed simulation by weakening a production detector or disabling other policies. Retain the report under evidence policy; current simulation retention/limits need rechecking before relying on them.

## Sources

- [DLP scope and lifecycle](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [Simulation behavior and separate alert surfaces](https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-learn)
