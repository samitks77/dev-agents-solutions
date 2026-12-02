# Data Security Investigations — Trace

## Goals and included agent

Select `investigations` to bound incident data analysis, authorize storage/compute, and validate AI-assisted findings with source evidence. Included profile: [purview-investigations](../../.github/agents/purview-investigations.agent.md); [charter](../../.squad/agents/purview-investigations/charter.md).

```text
node cli/index.js persona switch investigations
copilot --agent purview-investigations
```

Reload context after switching. Selecting this persona creates no DSI investigation and purchases no capacity.

## Included skills and templates

- [Scope and cost authorization](../../.github/skills/dsi-investigation-scope/SKILL.md)
- [Analysis validation](../../.github/skills/dsi-analysis-validation/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Scope/cost form](../../templates/investigations/scope-and-cost-authorization.md)

## Starter prompts

- “Stay offline and scope a synthetic exposed-project-document incident. Include source exclusions, preservation, DSI roles, geography, storage, compute, and stop gates.”
- “Prepare an authorization packet before adding any items. Distinguish estimated usage from approved spend and explain why budget alerts are not hard caps.”
- “Review these authorized analysis references for unsupported AI claims, sample limits, contradictions, and source-level human verification. No remediation.”

## Handoffs and decisions

Counsel owns preservation, privilege, and production; Veil owns IRM governance; incident/data owners approve scope and mitigation; privacy approves processing; the budget owner approves storage/DSI compute. DSI is **not eDiscovery** or a legal hold.

Adding scope starts automatic vectorization/processing under current guidance. DSI compute billing is not assumed to be Security Copilot SCUs. Recurring DSPM insights, purge, source changes, or investigation deletion require separate approval.

Read private environment and active roster first; missing/null context means offline. Do not reproduce secrets or exposed personal data. Git ignore does not prevent model/service processing.

See [setup](../../docs/personas.md), [solution limits](../../docs/solutions.md), and [sources](../../docs/sources.md).
