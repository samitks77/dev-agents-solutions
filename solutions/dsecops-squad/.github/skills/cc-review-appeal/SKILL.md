---
name: cc-review-appeal
description: "Support authorized Communication Compliance reviewers with contextual, pseudonymized adjudication and an organizational second-review and appeal trail without automated personnel decisions."
---

# Review context and preserve a challenge path

## Prerequisites

- [purview-context](../purview-context/SKILL.md), authorized policy/case access, and a trained human reviewer.
- [Evidence-handling controls](../purview-evidence-handling/SKILL.md), an approved purpose, and HR/legal/privacy escalation rules.
- An organizational second-review/appeal process; do not assume every portal provides a built-in appeal feature.

## Execution

1. Open the [review and appeal record](../../../templates/communication-compliance/review-and-appeal.md) with a case alias, matched policy/classifier version, reviewer authorization, and source references. Keep identities pseudonymized where possible.
2. Verify what triggered the match and whether the source and classifier are supported for that language/channel. A label such as “potential violation” is a machine signal, not a finding about a person.
3. Have the authorized reviewer examine only permitted context necessary to interpret the message: conversation sequence, quoted content, business purpose, translation uncertainty, and evidence completeness. Do not widen monitoring to get more context without approval.
4. Record alternative explanations, supporting and contradicting facts, and a human rationale. Classify the review outcome using the organization's categories, explicitly separating false positive, insufficient evidence, and substantiated policy concern.
5. Require second human review for a consequential conclusion or disputed interpretation. Route privileged, protected, or jurisdiction-sensitive material to counsel rather than describing it in general chat.
6. Propose only a proportionate next action. User notification, message removal, identity reveal, legal escalation, and employee-facing measures require their specific authorized owners and approval; no automated discipline or inferred character judgments.
7. Record how an eligible person can request reconsideration under organizational policy, who reviews independently, response deadlines set by the owner, and how corrections are linked to the original decision. Do not automatically contact a subject or expose a confidential investigation.
8. Preserve the audit/custody trail, correction history, final human decision, and retention instructions. Report aggregate quality metrics without naming employees.

## Evidence output

Provide a contextual review record with source references, signal versus finding, alternative explanations, uncertainty, first and second reviewers, approved action reference, reconsideration status, and final closure authority. Public summaries contain no message text or identity mapping.

## Validation and escalation

Confirm that the result would remain understandable if the classifier label were hidden: evidence and policy rationale must carry the decision. Escalate bias concerns, conflicts of interest, lack of language expertise, or retaliation risk. Correct records with an attributable amendment rather than overwriting them; do not claim a removed message or employee consequence can simply be rolled back.

## Sources

- [Communication Compliance separation of duties and privacy](https://learn.microsoft.com/en-us/purview/communication-compliance)
- [Setup and authorization prerequisites](https://learn.microsoft.com/en-us/purview/communication-compliance-configure)
