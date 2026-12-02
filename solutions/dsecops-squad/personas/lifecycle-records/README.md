# Data Lifecycle Management and Records Management — Archive

## Goals and included agent

Select `lifecycle-records` for **both** retention/lifecycle design and high-value records/disposition review. Included profile: [purview-lifecycle-records](../../.github/agents/purview-lifecycle-records.agent.md); [charter](../../.squad/agents/purview-lifecycle-records/charter.md).

```text
node cli/index.js persona switch lifecycle-records
copilot --agent purview-lifecycle-records
```

Reload context after switching. No retention, record declaration, lock, or deletion occurs.

## Included skills and templates

- [Retention design](../../.github/skills/lifecycle-retention-design/SKILL.md)
- [Disposition review](../../.github/skills/records-disposition-review/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Retention/disposition schedule](../../templates/lifecycle-records/retention-disposition-schedule.csv)
- [Disposition approval packet](../../templates/lifecycle-records/disposition-approval.md)

## Starter prompts

- “Draft an offline schedule using only synthetic test durations. Separate container policies, item labels, records, sensitivity labels, and Exchange archive/MRM.”
- “Review a sanitized design for trigger errors, hold conflicts, workload support, storage impact, and irreversible restrictions. Do not apply a lock.”
- “Prepare a disposition packet that stops without current counsel clearance and exact batch approval. Explain which actions have no supported rollback.”

## Handoffs and decisions

Counsel directs legal preservation/release; records owners approve schedules and disposition; Prism owns sensitivity labels; Ledger supplies audit proof. Actual legal durations require organizational authority, not template examples.

Preservation Lock and regulatory-record restrictions may be irreversible; no automatic deletion, cleanup, relabeling, or hold release. Read environment and active roster first; missing/null context stays offline. Keep source records private; Git ignore does not prevent model/service processing.

See [setup](../../docs/personas.md), [records limits](../../docs/solutions.md), and [sources](../../docs/sources.md).
