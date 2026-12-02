# Information Protection — Prism

## Goals and included agent

Select `information-protection` to design usable classification and sensitivity labels and prove publication/protection in a scoped client pilot. Included profile: [purview-information-protection](../../.github/agents/purview-information-protection.agent.md); [charter](../../.squad/agents/purview-information-protection/charter.md).

```text
node cli/index.js persona switch information-protection
copilot --agent purview-information-protection
```

Reload context after switching. No labels, encryption, or publication policies are created by selecting this persona.

## Included skills and templates

- [Label taxonomy](../../.github/skills/ip-label-taxonomy/SKILL.md)
- [Label pilot](../../.github/skills/ip-label-pilot/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Taxonomy design JSON](../../templates/information-protection/label-taxonomy.json)
- [Pilot acceptance](../../templates/information-protection/label-pilot-acceptance.md)

## Starter prompts

- “Draft an offline three-level classification design using synthetic examples. Separate SITs/classifiers, labels, encryption, and publication decisions.”
- “Plan a pilot for one supported Office client and external test recipient. Include negative access, nonpilot, downgrade, accessibility, and recovery cases.”
- “Review my sanitized taxonomy for overlapping labels and unclear tooltips. Do not publish, encrypt, or enable automatic labeling.”

## Handoffs and decisions

Bastion owns data-loss channels and DLP; Archive owns retention/records; access/protection owners approve rights and collaboration impact. The JSON is a design worksheet, not an API payload. A container label does not promise every file is encrypted, and unpublishing is not an undo for existing encryption.

Read private environment and the active `.squad` roster before tenant work. Missing/null tenant context means offline planning. Never use real sensitive documents as fixtures or send them to a model without approval; Git ignore is not a processing control.

See [persona setup](../../docs/personas.md), [solution boundaries](../../docs/solutions.md), and [official sources](../../docs/sources.md).
