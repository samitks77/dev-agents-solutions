---
name: irm-pseudonymized-triage
description: "Triage Insider Risk Management alerts pseudonymously, test benign explanations, and route evidence-based escalation without inferring intent or taking employee action."
---

# Triage signals while protecting people

## Prerequisites

- [purview-context](../purview-context/SKILL.md), approved IRM program, and authorized analyst/investigator access.
- [Evidence-handling controls](../purview-evidence-handling/SKILL.md) and a case-specific purpose/window.
- No assumption that the assistant may see raw messages, identities, or HR data.

## Execution

1. Open a [pseudonymized triage record](../../../templates/insider-risk/pseudonymized-triage.md). Use a case alias and subject token. Record alert/policy references privately, role authorization, UTC window, and current pseudonymization state.
2. Extract only permitted metadata: trigger, indicator sequence, severity supplied by the service, applicable policy scope, source delay, and data completeness. Do not reproduce protected content or identity-reveal controls in public output.
3. Reconstruct the sequence with event references. Separate a bulk download, external share, policy match, and actual confirmed disclosure. A risk score or sequence is not proof of intent or misconduct.
4. Test benign hypotheses: approved migration, backup, role change, accessibility tooling, delegated activity, synchronization, or sanctioned collaboration. Record what evidence would support or refute each hypothesis.
5. Compare available corroborating evidence against the program's escalation standard. Request Ledger's bounded audit references if authorized; note missing telemetry rather than treating it as exculpatory or incriminating.
6. Choose a **recommendation**: close as explained, seek limited additional evidence, or propose formal investigation. An authorized human makes and records the actual case decision in the service.
7. If identity reveal, HR contact, source-content review, DSI analysis, or eDiscovery preservation is needed, stop at the relevant approval gate. Hand Trace only the approved content scope/cost request; hand Counsel the preservation question. Do not unmask merely to write a more readable summary.
8. Assign follow-up owner, review date, retention handling, and an independent human review path for consequential findings.

## Evidence output

Return facts with references, alternative explanations, contradictions, coverage gaps, confidence, recommendation, required approvals, and human reviewer. Keep the identity mapping outside the report. Label every AI suggestion and unverified statement.

## Validation and escalation

Check that another authorized reviewer can reproduce the event sequence without learning the subject's identity. Remove language that presumes motive or recommends discipline. Stop for accidental identity exposure, missing auditability, excessive scope, or a proposed automated employee judgment; route to the privacy/HR/legal owner. No service changes, dismissal, or employee action is implicit in this skill.

## Sources

- [IRM alerts, triage, and privacy principles](https://learn.microsoft.com/en-us/purview/insider-risk-management)
- [IRM setup and independent customer investigation responsibility](https://learn.microsoft.com/en-us/purview/insider-risk-management-configure)
