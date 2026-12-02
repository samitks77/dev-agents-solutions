# Audit — Ledger

## Goals and included agent

Select `audit` to validate event paths and build bounded, reproducible UTC timelines with explicit coverage limits. Included profile: [purview-audit](../../.github/agents/purview-audit.agent.md); [charter](../../.squad/agents/purview-audit/charter.md).

```text
node cli/index.js persona switch audit
copilot --agent purview-audit
```

Reload context after switching. No live search, export, audit-state, or retention change occurs.

## Included skills and templates

- [Coverage validation](../../.github/skills/audit-coverage-validation/SKILL.md)
- [Timeline reconstruction](../../.github/skills/audit-timeline-reconstruction/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Timeline/coverage report](../../templates/audit/timeline-and-coverage-report.md)

## Starter prompts

- “Prepare an offline benign canary for one documented workload event. List audit state, actor license, role, latency, retention, and query-limit checks.”
- “Using approved pseudonymous event references, reconstruct a UTC timeline. Preserve original timestamps, distinguish event/retrieval time, and avoid causal assumptions.”
- “Challenge this sanitized audit report for truncation, duplicate handling, actor attribution, expired coverage, and unsupported ‘no activity’ conclusions.”

## Handoffs and decisions

Domain specialists interpret event meaning in context; Counsel handles preservation; Veil/Signal handle people-related review; Compass handles assurance use. Source/workload owners verify event generation. No rows is not proof no activity occurred.

Audit does not guarantee all events, content, fixed retention, or immediate ingestion. Read private environment and active roster first; missing/null context stays offline. Search permission is not blanket export/join authority. Keep raw records private; Git ignore is not a processing boundary.

See [setup](../../docs/personas.md), [Audit limits](../../docs/solutions.md), and [sources](../../docs/sources.md).
