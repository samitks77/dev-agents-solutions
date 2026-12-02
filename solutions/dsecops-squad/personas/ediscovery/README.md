# eDiscovery — Counsel

## Goals and included agent

Select `ediscovery` to support actual human counsel with modern case/hold design and reproducible search/export/custody. Included profile: [purview-ediscovery](../../.github/agents/purview-ediscovery.agent.md); [charter](../../.squad/agents/purview-ediscovery/charter.md). The codename is not legal advice.

```text
node cli/index.js persona switch ediscovery
copilot --agent purview-ediscovery
```

Reload context after switching. No case, hold, search, export, production, or release occurs.

## Included skills and templates

- [Case and hold](../../.github/skills/ediscovery-case-hold/SKILL.md)
- [Search and export](../../.github/skills/ediscovery-search-export/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Case and custody checklist](../../templates/ediscovery/case-and-custody-checklist.md)

## Starter prompts

- “Prepare an offline counsel-directed preservation plan. Use modern case-centered eDiscovery, verify task roles/premium requirements, and distinguish search from hold.”
- “Design a reproducible search review with exact query/settings versioning, indexing gaps, sample checks, and a separate export approval.”
- “Review a sanitized custody packet for manifest/hash gaps, count mismatch, privilege decisions, and unauthorized hold-release assumptions.”

## Handoffs and decisions

Actual counsel decides legal scope, preservation, release, privilege, and production. Trace handles incident data-risk analysis, not legal preservation; Archive handles retention conflicts; Ledger handles activity evidence.

No automatic purge, source export, case access expansion, or hold release. A successful search/download does not establish completeness. Read private environment and active roster first; missing/null context stays offline. Do not put legal evidence or identities into Git or an unapproved model.

See [setup](../../docs/personas.md), [modern workflow limits](../../docs/solutions.md), and [sources](../../docs/sources.md).
