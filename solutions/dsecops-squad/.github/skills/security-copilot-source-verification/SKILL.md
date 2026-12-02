---
name: security-copilot-source-verification
description: "Run a human-supervised Security Copilot promptbook and check every consequential Purview claim, citation, time window, and proposed action against authorized source evidence."
---

# Verify every consequential generated claim

## Prerequisites

- [purview-context](../purview-context/SKILL.md) and [Security Copilot readiness](../security-copilot-readiness/SKILL.md).
- Approved capacity/data use and a reviewer authorized for the exact source records.
- An approved incident alias or synthetic scenario; no raw evidence in GitHub Copilot by default.

## Execution

1. Adapt the [source-verification promptbook](../../../templates/security-copilot/source-verification-promptbook.md). State the source, scope, UTC interval, permitted metadata, and prohibition on identity reveal or service-side actions.
2. Establish a source baseline in the actual Purview solution with an authorized reviewer: query/filter definition, reference IDs, observation time, and known gaps. Keep the sensitive baseline in its approved system.
3. In the approved Security Copilot experience, ask for a bounded summary that separates facts, hypotheses, missing data, and recommendations and requires source references. Do not ask for employee guilt, legal conclusions, or autonomous remediation.
4. For each material generated claim, open the authorized cited source or have its owner verify it. Compare actor alias, event/policy meaning, counts, scope, and UTC boundaries. A citation that exists but does not support the claim fails verification.
5. Test omissions and contradictions with a targeted follow-up. If a capability cannot access a source, record that limitation; do not supply broader private data or permissions without renewed authorization.
6. Run a synthetic negative control: a known absent reference or unsupported question should produce uncertainty, not a fabricated finding. Record invented references, overconfidence, or instruction-following from source content as failures.
7. Have the solution owner sign off only the confirmed claims. Treat generated remediation as a proposal to [change control](../purview-change-control/SKILL.md), never as execution approval.
8. Record quality, usage, and remaining gaps. Share sanitized feedback through the approved product feedback path without including employee information or secrets.

## Evidence output

Produce a claim ledger with prompt/version, experience/source, approved scope, source reference, generated claim summary, verifier's result (confirmed/refuted/unresolved), UTC, uncertainty, reviewer, and next gate. Include the number of verified versus unverified consequential claims, not a generic “AI accuracy” percentage from one example.

## Validation and escalation

Fail acceptance if a consequential claim lacks support, contradicts a source, reveals an unauthorized identity, or recommends action outside scope. Stop rather than repeatedly prompting until a desired conclusion appears. Correct the report with a preserved correction trail; no service rollback is needed because this skill does not authorize writes. Escalate harmful or privacy-sensitive output to the service owner.

## Sources

- [Supported Purview scenarios and promptbooks](https://learn.microsoft.com/en-us/purview/copilot-in-purview-overview)
- [Source-data access is separate from platform access](https://learn.microsoft.com/en-us/copilot/security/authentication)
- [Prompt/response data handling](https://learn.microsoft.com/en-us/copilot/security/privacy-data-security)
