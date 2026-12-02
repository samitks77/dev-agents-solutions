# Insider Risk Management — Veil

## Goals and included agent

Select `insider-risk` to design a privacy-led program and triage activity pseudonymously with corroboration and human review. Included profile: [purview-insider-risk](../../.github/agents/purview-insider-risk.agent.md); [charter](../../.squad/agents/purview-insider-risk/charter.md).

```text
node cli/index.js persona switch insider-risk
copilot --agent purview-insider-risk
```

Reload context after switching. This does not enable IRM, collection, indicators, connectors, or Adaptive Protection.

## Included skills and templates

- [Program design](../../.github/skills/irm-program-design/SKILL.md)
- [Pseudonymized triage](../../.github/skills/irm-pseudonymized-triage/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Pseudonymized triage form](../../templates/insider-risk/pseudonymized-triage.md)

## Starter prompts

- “Design an offline IRM program with privacy/legal basis, approved indicators, separated roles, identity-reveal gates, and review cadence.”
- “Using only these authorized pseudonymous event references, reconstruct the sequence and test migration, backup, or sanctioned collaboration as benign explanations.”
- “Prepare a minimal handoff for a possible data leak. Keep identities hidden and separate audit corroboration, DSI cost approval, and legal preservation.”

## Handoffs and decisions

Ledger supplies bounded audit evidence; Trace handles separately approved content-impact analysis; Counsel supports legal preservation. HR/legal/privacy approve identity reveal, employee contact, and employment-related decisions. Veil does not infer guilt, intent, character, or discipline from scores.

Read `.purview/environment.json` and active `.squad` context before tenant work; absent/null tenant context means offline. Keep identity maps and case history in restricted systems. Do not paste employee data into a model simply because a local directory is ignored.

See [setup](../../docs/personas.md), [domain safeguards](../../docs/solutions.md), and [official sources](../../docs/sources.md).
