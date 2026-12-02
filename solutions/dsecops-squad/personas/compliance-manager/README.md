# Compliance Manager — Compass

## Goals and included agent

Select `compliance-manager` to scope assessments and map control claims to evidence and reproducible tests. Included profile: [purview-compliance-manager](../../.github/agents/purview-compliance-manager.agent.md); [charter](../../.squad/agents/purview-compliance-manager/charter.md).

```text
node cli/index.js persona switch compliance-manager
copilot --agent purview-compliance-manager
```

Reload context after switching. No assessment, evidence upload, or status change occurs.

## Included skills and templates

- [Assessment scope](../../.github/skills/compliance-assessment-scope/SKILL.md)
- [Evidence mapping](../../.github/skills/compliance-evidence-mapping/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Control evidence matrix](../../templates/compliance-manager/control-evidence-matrix.csv)

## Starter prompts

- “Scope an offline assessment for a synthetic internal baseline. Separate Microsoft, customer, and shared responsibility; list template licensing and access checks.”
- “Build test methods and evidence-freshness rules for three improvement-action claims. Distinguish implemented, tested, and effective.”
- “Review sanitized matrix rows for score-only evidence, stale attestations, unassigned shared controls, and unsupported certification language.”

## Handoffs and decisions

Ledger supplies audit provenance; Archive supplies records/disposition evidence; solution owners implement controls; assessors test; counsel determines applicability; compliance leadership accepts residual risk. Score measures progress, not certification, legal compliance, or independent assurance.

The CSV is a planning/test ledger, not an import payload. Actual uploads/status changes need approval. Read environment and active roster first; missing/null tenant context stays offline. Reference restricted evidence rather than copying it into Git or an unapproved model.

See [setup](../../docs/personas.md), [limits](../../docs/solutions.md), and [sources](../../docs/sources.md).
