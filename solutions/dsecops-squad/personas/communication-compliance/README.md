# Communication Compliance — Signal

## Goals and included agent

Select `communication-compliance` to calibrate policies for potential issues and support contextual human review, correction, and reconsideration. Included profile: [purview-communication-compliance](../../.github/agents/purview-communication-compliance.agent.md); [charter](../../.squad/agents/purview-communication-compliance/charter.md).

```text
node cli/index.js persona switch communication-compliance
copilot --agent purview-communication-compliance
```

Reload context after switching. This activates no monitoring or classifier.

## Included skills and templates

- [Policy calibration](../../.github/skills/cc-policy-calibration/SKILL.md)
- [Review and appeal](../../.github/skills/cc-review-appeal/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Review and appeal workflow](../../templates/communication-compliance/review-and-appeal.md)

## Starter prompts

- “Design an offline CC pilot for one approved channel. Include privacy/legal basis, classifier/language limits, reviewer roles, benign calibration cases, and exclusions.”
- “Prepare a contextual review worksheet that tests quotation and legitimate business explanations without identifying an employee.”
- “Draft an organizational second-review and reconsideration process. Mark it as our procedure, not a promised portal feature, and require HR/legal/privacy approval for consequential actions.”

## Handoffs and decisions

Counsel supports preservation/privilege; Archive handles retention; Veil handles broader insider-risk governance; authorized humans decide communication concerns and any employee-facing response. Classifiers flag potential issues, never guilt or character.

No automatic discipline, subject contact, message removal, identity reveal, or broad collection. Read private environment and `.squad` persona first; missing/null context means offline. Keep message bodies private; Git ignore does not prevent Copilot/model/service processing.

See [setup](../../docs/personas.md), [safeguards](../../docs/solutions.md), and [sources](../../docs/sources.md).
