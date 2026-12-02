---
name: dspm-posture-baseline
description: "Build an evidence-linked Purview DSPM posture baseline and prioritized risk register without activating one-click recommendations or claiming complete estate coverage."
---

# Baseline posture before remediation

## Prerequisites

- [purview-context](../purview-context/SKILL.md) and [purview-evidence-handling](../purview-evidence-handling/SKILL.md).
- Approved read-only DSPM access and a business/data owner for each in-scope location.
- Current DSPM experience identified; missing access means offline use of the template only.

## Execution

1. Define an observation window, data domains, locations, and excluded populations. Record whether the tenant exposes current unified DSPM, DSPM (classic), or DSPM for AI (classic). Never merge their screens or metrics without labeling the difference.
2. With the operator, inspect available posture/objective/report surfaces in the Purview portal. Distinguish sample/demo data from actual tenant observations. Record each metric's definition, denominator, source, UTC capture, and filter scope.
3. Inventory the contributing signals actually configured: sensitivity labels/classification, DLP, IRM, audit, AI collection, and any partner sources. Label each **observed**, **not connected**, **permission-limited**, or **unknown**. A missing tile is not evidence that no risk exists.
4. Choose the top exposure hypotheses by business impact and observed evidence: broad access to sensitive content, missing protection, risky destinations, or investigation gaps. Do not equate unlabeled with non-sensitive or a DLP match with confirmed exfiltration.
5. Populate the [risk register](../../../templates/dspm/risk-register.md). Score impact and likelihood using the form's declared rubric; include confidence and uncertainty separately. Do not invent a Microsoft-calculated risk score.
6. Route each proposed action to an accountable specialist and service owner: Prism for classification/labels, Bastion for DLP, Veil for people-related signals, Trace for authorized impact analysis, Ledger for audit gaps.
7. Prepare a remediation sequence with prerequisites and measurable acceptance criteria. Leave one-click recommendations, partner connections, and proactive DSI insights untouched; each can change collection, policies, permissions, or cost.

## Evidence output

Produce a baseline receipt plus risk register containing metric definitions/denominators, restricted source references, observed UTC, coverage gaps, owner, proposed action, privacy/cost dependencies, target evidence, and review date. Separate documented product behavior from observed tenant state.

## Validation and escalation

Have the data owner confirm scope and two highest-priority risk hypotheses. Reconcile conflicting counts by filters, time window, ingestion, and permissions rather than choosing a favorable number. If sample data cannot be distinguished from tenant data, report the baseline as **not established**. Send remediations through [change control](../purview-change-control/SKILL.md); no rollback is needed for pure observation, but any actual change needs its own recovery plan.

## Sources

- [Current DSPM](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [DSPM activity permissions](https://learn.microsoft.com/en-us/purview/data-security-posture-management-permissions)
- [DSPM for AI (classic)](https://learn.microsoft.com/en-us/purview/dspm-for-ai)
