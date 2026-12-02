---
name: cc-policy-calibration
description: "Calibrate a narrowly scoped Communication Compliance policy and classifier for authorized human review, with language/context testing and privacy safeguards."
---

# Calibrate what reviewers will actually receive

## Prerequisites

- [purview-context](../purview-context/SKILL.md), compliance owner, privacy/HR/legal approval, and designated reviewers.
- Verified licenses, supported geography, channel/classifier/language, audit readiness, and source collection.
- [Change approval](../purview-change-control/SKILL.md) before configuring any monitoring policy.

## Execution

1. Define the policy purpose in terms of **potential communications requiring human review**, not detection of guilty employees. Specify approved channels, population, direction, time window, exclusions, and local consultation/notice requirements.
2. Select the least intrusive supported condition set: sensitive information types, approved keywords, or supported classifiers. Record classifier/language limitations and contextual risks such as quotation, educational discussion, sarcasm, or translation.
3. Separate policy configuration permissions from designated reviewer/investigator access. Keep pseudonymization, auditability, restricted content review, and escalation authority documented.
4. Build a benign synthetic calibration set with known policy-relevant, nonrelevant, quoted/context-dependent, multilingual where supported, and exclusion cases. Do not generate abusive material or use real employee messages for convenience.
5. In the [review workflow](../../../templates/communication-compliance/review-and-appeal.md), define expected routing, sample sizes, reviewer throughput, local quality targets, false-positive review, and challenge/reconsideration ownership.
6. Have the authorized operator configure only the approved pilot policy through the supported portal path. Do not claim a DLP-style simulation mode exists for every CC policy; verify the available evaluation/pilot method.
7. Compare actual policy matches against the known set and reviewer adjudication. Capture channel/language-specific misses and spurious matches. Policy insight counts are not necessarily equal to future alerts under a newly scoped policy.
8. Adjust only through the approved pilot change path and re-evaluate. Broad rollout requires compliance/privacy signoff, reviewer readiness, retention handling, and a separate scope decision.

## Evidence output

Produce the versioned policy-intent statement, supported-feature/entitlement references, synthetic-set manifest, expected/observed match ledger, reviewer agreement results, excluded-population test, known blind spots, and promote/adjust/stop recommendation.

## Validation and escalation

Acceptance requires contextual review quality, not just classifier hit counts. Stop for unexpected identity/content access, insufficient reviewer capacity, unsupported languages, or any proposed automatic employee judgment. Recover by the authorized pilot policy action only; disabling a policy does not erase previously collected messages or service records.

## Sources

- [Communication Compliance principles and designated review](https://learn.microsoft.com/en-us/purview/communication-compliance)
- [Setup, subscriptions, collection, and policy insight differences](https://learn.microsoft.com/en-us/purview/communication-compliance-configure)
