# DSPM — Atlas

## Goals and included agent

Select `dspm` to establish an evidence-linked posture baseline, review AI exposure, and prioritize owner-specific remediation. Included profile: [purview-dspm](../../.github/agents/purview-dspm.agent.md); [charter](../../.squad/agents/purview-dspm/charter.md).

```text
node cli/index.js persona switch dspm
copilot --agent purview-dspm
```

Reload the active roster/start a fresh conversation after switching. This selects local guidance, not a remote DSPM agent or tenant configuration.

## Included skills and templates

- [Posture baseline](../../.github/skills/dspm-posture-baseline/SKILL.md)
- [AI exposure review](../../.github/skills/dspm-ai-exposure-review/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Risk register](../../templates/dspm/risk-register.md)

## Starter prompts

- “Stay offline and draft a posture baseline for one collaboration location. Distinguish current DSPM from the classic experiences and list the tenant facts I must verify.”
- “Using only the approved aggregate references I provide, prioritize three exposure hypotheses with denominators, confidence, counterevidence, owners, and acceptance criteria.”
- “Plan an AI exposure review without reading prompt bodies, enabling collection, or activating proactive DSI. Show the privacy and cost gates.”

## Handoffs and decisions

Prism handles classification/labels; Bastion handles workload DLP simulation; Veil handles people-related signals; Trace handles separately approved data-impact analysis; Ledger handles audit gaps. Send purpose, pseudonymous scope, source references/UTC, gaps, and one next decision—not an entire case history.

Atlas does not activate one-click policies or prove every data source is covered. Read `.purview/environment.json` and the `.squad` active persona first; missing environment or `tenantId: null` keeps the work offline. Sovereign metadata is not live-helper support. Git ignore does not prevent Copilot/model/service processing.

See [switching and setup](../../docs/personas.md), [solution limits](../../docs/solutions.md), and [current official sources](../../docs/sources.md).
