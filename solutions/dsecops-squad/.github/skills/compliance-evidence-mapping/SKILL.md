---
name: compliance-evidence-mapping
description: "Map Compliance Manager improvement actions to fresh, scoped evidence and reproducible human tests while separating implementation, test results, exceptions, and score changes."
---

# Test control claims against evidence

## Prerequisites

- [purview-context](../purview-context/SKILL.md) and an approved assessment boundary.
- Control owners, an authorized assessor, and [evidence-handling controls](../purview-evidence-handling/SKILL.md).
- Approved access to the actual evidence; a status export alone is not sufficient.

## Execution

1. Start a private copy of the [control evidence matrix](../../../templates/compliance-manager/control-evidence-matrix.csv). Reconcile control and improvement-action references to the exact assessment/framework version.
2. For each action, state the claim to test: configuration exists, operation occurred over a period, or a process is effective. Match evidence type to the claim; a policy document does not establish operational effectiveness.
3. Record responsibility and provenance: Microsoft-managed evidence, customer evidence, or both for a shared control. Identify any inherited assurance scope and its limits rather than assuming it covers the whole organization.
4. Review evidence freshness, relevant population/period, completeness, access control, and transformations. Link restricted evidence, not employee data or exports in Git.
5. Execute the documented sample/test method with the authorized assessor. Record population size, sample selection rationale, exceptions, actual result, and uncertainty. Distinguish **implemented**, **tested**, and **effective**.
6. Compare automated testing signals with manual evidence. Identify the configured testing source and coverage; do not override a contradictory manual finding because the portal grants points.
7. Ask the human owner to approve any status, evidence upload, reassignment, or exception in Compliance Manager as a separate authorized write. A prepared CSV is not an import payload and does not change action status.
8. Produce an assurance report with verified strengths, untested controls, expired evidence, open exceptions, residual-risk owner, and next review. Explain score deltas separately from control-effectiveness conclusions.

## Evidence output

Completed matrix plus a test record containing claim, evidence reference/date, scope, method, population/sample, actual result, exceptions, assessor, approval, and retest date. Include a correction trail when earlier evidence was found insufficient.

## Validation and escalation

Sample-check one passing, one failing, and one untested control against source evidence. Reject score-only evidence, expired attestations, or self-attestation represented as independent testing. Escalate disputed applicability to counsel/compliance leadership and failures to the control owner. Do not erase failed tests to improve the score; preserve and amend them.

## Sources

- [Controls, shared responsibility, and improvement actions](https://learn.microsoft.com/en-us/purview/compliance-manager)
- [Roles and automated testing sources](https://learn.microsoft.com/en-us/purview/compliance-manager-setup)
