---
name: dspm-ai-exposure-review
description: "Review observed AI app and agent exposure in Purview DSPM, distinguish classic experiences, and map oversharing hypotheses to scoped human-approved controls."
---

# Review AI exposure, not hypothetical universal coverage

## Prerequisites

- [purview-context](../purview-context/SKILL.md), approved AI-use purpose, and privacy review for interaction metadata.
- A DSPM baseline or an explicit offline planning scope.
- Approved content-view permission **in addition** to dashboard permission if prompts/responses must be examined.

## Execution

1. Ask which AI surface is in scope: Microsoft 365 Copilot, agents, browser-based AI, or a connected application. Record actual service names and the tenant's current versus classic DSPM experience.
2. Build an observation matrix: app/agent pseudonym, observed activities, collection mechanism, onboarded devices/connectors if relevant, supported workload, license/billing evidence, last signal UTC, and unobserved gaps. No signal does not mean no AI use.
3. In the approved read-only portal view, inspect AI observability, apps/agents, activity, and data-risk assessment surfaces **only where available**. Do not enable collection or read prompt bodies merely to populate the matrix.
4. Trace a small approved sample from an exposure metric to a source item/reference. Distinguish broad sharing permissions, observed AI interaction, and confirmed unauthorized disclosure; none proves the others.
5. Test the hypothesis against intended access: can an authorized pilot user access the synthetic sample through the intended experience, and is a negative-control user excluded? Real-content access tests require separate owner approval; do not broaden permissions to force a test.
6. Recommend controls at the correct layer: remove unnecessary sharing through its owner, improve classification/labels with Prism, simulate workload-supported DLP with Bastion, or propose lifecycle controls with Archive. Identify usability and legitimate collaboration impact.
7. If deeper content analysis is needed, hand Trace a pseudonymous scope proposal and cost gate. Do not enable proactive DSI AI insights or recurring analysis; the current documentation describes ongoing storage/compute implications.

## Evidence output

Attach an AI exposure section to the [risk register](../../../templates/dspm/risk-register.md): coverage matrix, hypothesis, observed evidence, counterevidence, source/permission gaps, affected data owner, proposed control, approval needs, and expected verification result.

## Validation and escalation

Validate that each “exposed” claim has an access or activity reference and each “protected” claim names an actually configured control and supported surface. If a classic page describes a capability differently, verify current task mapping with the administrator instead of presenting it as deployed. Escalate unapproved collection, sensitive prompt access, or unknown metering to privacy and cost owners. Revert no source configuration as part of this read-only review.

## Sources

- [Current DSPM AI observability and objectives](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [DSPM permissions for AI content](https://learn.microsoft.com/en-us/purview/data-security-posture-management-permissions)
- [Classic DSPM for AI](https://learn.microsoft.com/en-us/purview/dspm-for-ai)
- [DSI billing](https://learn.microsoft.com/en-us/purview/data-security-investigations-billing)
