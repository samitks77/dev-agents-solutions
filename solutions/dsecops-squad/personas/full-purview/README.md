# Full Purview — DSecOps Squad

## Goals and included agent

Select `full-purview` for cross-solution coordination across all eleven named solutions. Included profile: [dsecops-squad](../../.github/agents/dsecops-squad.agent.md); [charter](../../.squad/agents/dsecops-squad/charter.md). This is the default persona and includes **all 26 skills** in [the skills catalog](../../SKILLS_CATALOG.md).

```text
node cli/index.js persona switch full-purview
copilot --agent dsecops-squad
```

Reload context after switching. Runtime builds the local active roster from the catalog. No remote agents or tenant policies are provisioned.

## Specialist roster

| Solution | File-backed profile |
| --- | --- |
| Data Security Posture Management | [purview-dspm](../../.github/agents/purview-dspm.agent.md) — Atlas |
| Information Protection | [purview-information-protection](../../.github/agents/purview-information-protection.agent.md) — Prism |
| Data Loss Prevention | [purview-dlp](../../.github/agents/purview-dlp.agent.md) — Bastion |
| Insider Risk Management | [purview-insider-risk](../../.github/agents/purview-insider-risk.agent.md) — Veil |
| Data Security Investigations | [purview-investigations](../../.github/agents/purview-investigations.agent.md) — Trace |
| Security Copilot in Microsoft Purview | [purview-security-copilot](../../.github/agents/purview-security-copilot.agent.md) — Lumen |
| Communication Compliance | [purview-communication-compliance](../../.github/agents/purview-communication-compliance.agent.md) — Signal |
| Compliance Manager | [purview-compliance-manager](../../.github/agents/purview-compliance-manager.agent.md) — Compass |
| Data Lifecycle Management and Records Management | [purview-lifecycle-records](../../.github/agents/purview-lifecycle-records.agent.md) — Archive |
| eDiscovery | [purview-ediscovery](../../.github/agents/purview-ediscovery.agent.md) — Counsel |
| Audit | [purview-audit](../../.github/agents/purview-audit.agent.md) — Ledger |

If the host cannot delegate, the coordinator works inline using the relevant charter and says so. It never pretends that local charter files create Microsoft-hosted agents.

## Starter prompts

- “Stay offline and build a phased Purview operating plan for a synthetic organization. Cover all eleven solutions, dependencies, licenses/roles to verify, artifacts, and human decision gates.”
- “Coordinate an oversharing review: baseline with Atlas, classification with Prism, workload simulation with Bastion, and audit validation with Ledger. Do not enable anything.”
- “Plan a pseudonymous data-leak handoff from Veil to Trace with separate content/cost approval and counsel-directed preservation. Include uncertainty and source verification.”
- “Build an assurance packet from control evidence, retention/disposition proof, and audit references. Do not present Compliance Manager score as certification.”

## Outputs and boundaries

Use the 13 solution templates registered in [catalog.json](../../catalog.json); list/copy them with the local CLI. Every output separates verified facts, hypotheses, gaps, human decisions, and next approval. Handoffs carry purpose, pseudonymous scope, restricted references, UTC, permitted next action, and owner—not raw evidence or whole case histories.

Read private environment and `.squad` active context before tenant work. Missing environment or `tenantId: null` means offline / prompt-led setup. Local environment configuration is not authentication. Bundled live helpers are commercial-only; sovereign metadata does not imply live support.

No implicit enforcement, paid analysis, export, identity reveal, employee action, purge, record lock, or hold release. Git ignore does not prevent Copilot/model/tool/service processing. See [setup](../../docs/personas.md), [solution architecture](../../docs/solutions.md), and [checked official sources](../../docs/sources.md).
