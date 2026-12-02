---
name: compliance-assessment-scope
description: "Define a defensible Compliance Manager assessment boundary, regulation version, responsibility split, and licensing/access prerequisites without treating the score as certification."
---

# Define what the assessment can and cannot attest

## Prerequisites

- [purview-context](../purview-context/SKILL.md), compliance sponsor, and relevant control owners.
- Counsel or an authorized regulatory expert to determine applicability.
- Reader access for baseline review; separate authorization before creating an assessment.

## Execution

1. State the assurance question, legal entity/jurisdiction, services, locations, business process, assessment period, and exclusions. Ask counsel to confirm applicable obligations; do not infer them from an industry name.
2. Identify the exact regulation/standard or custom internal framework version and the current Compliance Manager template reference. Verify whether the tenant's agreement includes the needed assessment and capabilities.
3. Reconcile existing assessments and groups to avoid creating overlapping scopes that obscure ownership. A visible template is not proof every feature or premium assessment is licensed.
4. Divide controls into Microsoft-managed, customer-managed, and shared responsibility. For shared controls, identify the customer portion and the evidence expected for that portion.
5. Build an owner/RACI matrix and assessment-scoped access plan using the current Reader, Contribution, Assessor, and Administration capabilities. Keep implementation and testing responsibilities distinguishable.
6. Define evidence freshness, sample selection, test method, exceptions, residual risk acceptance, and review dates in the [control matrix](../../../templates/compliance-manager/control-evidence-matrix.csv).
7. Explain the current score baseline and what the intended report will claim. Score movement measures progress in improvement actions, not a certificate, legal compliance, or independent audit opinion.
8. If an assessment must be created or access changed, prepare a [change package](../purview-change-control/SKILL.md). Otherwise deliver an offline assessment design and a list of tenant checks not performed.

## Evidence output

Assessment boundary statement, framework/template version, license/access verification, responsibility matrix, control-owner map, evidence/testing rules, exclusions, and approved report language. Include an explicit “not certification or legal advice” statement.

## Validation and escalation

Have the sponsor and regulatory expert approve the same boundary. Challenge any control marked out of scope without rationale and any Microsoft-managed evidence used to claim a customer process works. Stop for ambiguous obligations, inaccessible templates, or unassigned shared controls. A draft can be revised; do not delete existing assessments or evidence as a cleanup shortcut.

## Sources

- [Compliance Manager concepts and scoring](https://learn.microsoft.com/en-us/purview/compliance-manager)
- [Setup, licensing boundaries, and assessment access](https://learn.microsoft.com/en-us/purview/compliance-manager-setup)
