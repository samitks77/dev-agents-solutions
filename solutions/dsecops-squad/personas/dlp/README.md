# Data Loss Prevention — Bastion

## Goals and included agent

Select `dlp` to design workload-specific simulation acceptance and verify Endpoint DLP readiness before enforcement. Included profile: [purview-dlp](../../.github/agents/purview-dlp.agent.md); [charter](../../.squad/agents/purview-dlp/charter.md).

```text
node cli/index.js persona switch dlp
copilot --agent purview-dlp
```

Reload active context after switching. Persona selection does not deploy or enforce a policy.

## Included skills and templates

- [Simulation pilot](../../.github/skills/dlp-simulation-pilot/SKILL.md)
- [Endpoint readiness](../../.github/skills/dlp-endpoint-readiness/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Simulation acceptance plan](../../templates/dlp/simulation-acceptance-plan.md)

## Starter prompts

- “Prepare an offline commercial Exchange-only simulation plan with synthetic match/nonmatch, threshold, exception, and out-of-scope tests. No blocking.”
- “Assess Endpoint DLP prerequisites for a small test cohort from sanitized metadata. Separate user/device targeting, onboarding, OS/browser support, and activity coverage.”
- “Review these approved pilot-result references against our signed acceptance targets. Recommend go/adjust/stop without changing enforcement.”

## Handoffs and decisions

Prism owns detectors/labels; endpoint owners own onboarding; business owners accept usability; Veil handles employee-sensitive signals; Trace handles separately authorized content impact. Send exact workload/mode/scope, evidence references, failures, and next approval.

The bundled live helper is commercial Exchange-only, `TestWithoutNotifications` plus `GenerateAlert`, no blocking; it is not Endpoint DLP deployment or universal portal parity. Simulation acceptance is not enforcement authorization.

Read private environment and active roster first. Missing/null tenant context keeps work offline. Use synthetic data, not genuine sensitive content; Git ignore does not prevent model/service processing.

See [setup](../../docs/personas.md), [workload limits](../../docs/solutions.md), and [sources](../../docs/sources.md).
