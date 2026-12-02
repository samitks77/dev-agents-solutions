---
name: ip-label-pilot
description: "Plan and evaluate a scoped sensitivity-label publication and protection pilot across supported clients, including external access and recovery limits."
---

# Prove label behavior in a bounded pilot

## Prerequisites

- [purview-context](../purview-context/SKILL.md) and an owner-reviewed taxonomy.
- [purview-change-control](../purview-change-control/SKILL.md) approval for any label/publication write.
- Licensed synthetic test accounts, supported clients, a pilot group, and an approved recovery contact.

## Execution

1. Copy the [pilot acceptance form](../../../templates/information-protection/label-pilot-acceptance.md) to the approved private work area. Record exact label references and existing publication policies without exposing tenant IDs.
2. Establish the baseline: which labels appear on each selected client, existing default/mandatory settings, existing encryption, and pilot/nonpilot membership. Identify overlapping policies before proceeding.
3. Separate three test tracks: label visibility/publication, item labeling/marking, and encryption/access. Add container tests only when relevant, explicitly distinguishing container settings from item protection.
4. Have the authorized operator apply only the approved pilot change using the supported portal workflow. Record actual state and propagation observations; do not claim a fixed distribution time.
5. Run synthetic cases for authorized internal access, excluded users, authorized and unauthorized external recipients, downgrade behavior, supported offline use, and assistive-technology readability. Never send real sensitive data as a test.
6. Where automatic labeling is proposed, verify its separate prerequisites and supported simulation/evaluation path. Record missed and spurious matches against the known corpus; do not turn it on because manual labeling passed.
7. Compare actual results with the acceptance form. Require business-owner signoff for collaboration impact and security-owner signoff for protection; “the label appears” alone is not protection validation.
8. Prepare a promote/adjust/stop recommendation. Any broader publication, mandatory setting, encryption change, or enforcement requires new approval.

## Evidence output

Return a client/workload test matrix, label/policy version references, test-account aliases, actual result UTC, restricted screenshots/configuration references, failed cases, and promotion decision. Record **not run** rather than filling an expected outcome as an observation.

## Validation and recovery

Verify a nonpilot account is unaffected and an unauthorized recipient cannot access the synthetic protected item as intended. Stop for unexpected access loss, label disappearance, unsupported clients, or ambiguous rights. Limit recovery to the approved pilot policy/settings; unpublishing does not remove existing labels or encryption. Rights recovery requires its authorized administrator and a verified supported process, not blanket decryption.

## Sources

- [Sensitivity-label setup, roles, licensing, and deployment](https://learn.microsoft.com/en-us/purview/get-started-with-sensitivity-labels)
- [Information Protection workload capabilities](https://learn.microsoft.com/en-us/purview/information-protection)
