---
name: irm-program-design
description: "Design a privacy-led Insider Risk Management program with approved indicators, pseudonymization, separated duties, and HR/legal gates before monitoring begins."
---

# Design the program before enabling signals

## Prerequisites

- [purview-context](../purview-context/SKILL.md), an accountable program sponsor, privacy officer, HR, counsel, and security representatives.
- An approved business purpose and jurisdiction/worker-consultation requirements.
- IRM license, role, region, audit, and connector prerequisites listed as verified or blocked.

## Execution

1. Define the risk scenario and an acceptable-use charter: what harm is being addressed, what population and time period are relevant, and which employee inferences are forbidden. Do not select protected characteristics or use the program for productivity ranking.
2. Obtain counsel/privacy review of legal basis, notices, consultation requirements, proportionality, data minimization, cross-border processing, retention, and employee challenge procedures before collection.
3. Map each proposed IRM policy template to its triggering event, approved indicators, dependencies, and expected false-positive contexts. HR connectors, priority-user groups, custom indicators, and new collection are separate decisions, not default prerequisites to turn on.
4. Create a separation-of-duties matrix for policy administration, pseudonymous alert triage, content investigation, identity reveal, employee-facing action, and audit oversight. Verify the current IRM role definitions and actual assignments with the administrator.
5. Keep pseudonymization enabled unless a documented, case-specific reveal workflow is approved. Record who can request, approve, perform, and audit a reveal, and where the identity mapping may be stored.
6. Design a limited pilot and calibration procedure using synthetic or explicitly authorized historical metadata. Define useful-alert criteria, legitimate business explanations, minimum evidence for escalation, reviewer workload, and review/appeal ownership.
7. Prepare a [change package](../purview-change-control/SKILL.md) for any actual policy, connector, indicator, or setting activation. Explicitly exclude Adaptive Protection or automatic enforcement unless separately scoped and approved.
8. Schedule governance reviews for purpose drift, access recertification, indicator validity, false positives, retention, and reviewer quality.

## Evidence output

Deliver a program charter, approved indicator/dependency matrix, privacy assessment reference, RACI/separation matrix, identity-reveal process, pilot acceptance criteria, monitoring review cadence, and pending approvals. Use the governance section of the [triage template](../../../templates/insider-risk/pseudonymized-triage.md) for case handoff requirements.

## Validation and escalation

Tabletop one legitimate bulk-download scenario and one suspected leak using pseudonyms. If reviewers cannot distinguish a signal from a finding or cannot explain who authorizes identity reveal, the program is not ready. Stop for missing legal basis, unverifiable user entitlement, unsupported geography, or unapproved data sources. Rollback of a pilot does not remove previously collected data; retention/deletion needs a separate reviewed process.

## Sources

- [IRM privacy, principles, and workflow](https://learn.microsoft.com/en-us/purview/insider-risk-management)
- [IRM setup, customer investigation duty, and billing dependencies](https://learn.microsoft.com/en-us/purview/insider-risk-management-configure)
