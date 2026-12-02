# Security Copilot source-verification promptbook

**Human-run worksheet, not an API import. Status: not approved / not run. This repository's GitHub Copilot profiles do not activate or impersonate Microsoft Security Copilot.**

## Readiness receipt

Record privately: tenant/cloud, workspace, included/provisioned capacity evidence, approved usage, experience/capability, source/plugin state, platform role, underlying Purview role/case access, permitted metadata, processing geography, actual sharing/retention settings, and reviewer. Unknown entitlement/capacity or data boundary blocks live prompts.

## Original prompt sequence

Replace bracketed scope values only inside the approved Security Copilot experience. Do not paste raw private evidence into GitHub Copilot to fill this form.

### 1. Scope and source check

> Work only with [approved Purview source and case/alert alias] during [exact UTC interval]. Use only the metadata I am authorized to view. State which source and scope you can actually access and what is missing. Do not reveal identities, change policies, run remediation, or infer misconduct. If access or evidence is unavailable, say so rather than inventing results.

### 2. Bounded summary

> Summarize the observed activity in that approved scope. Separate source-supported facts, hypotheses, contradictions, and unknowns. For every consequential statement give a source reference and event time if available. Do not treat a policy match as proof of exfiltration or intent. Do not broaden the scope.

### 3. Challenge the interpretation

> Identify plausible benign explanations and the smallest additional evidence needed to distinguish them. Flag time-window, source coverage, permission, and ingestion limitations. Do not request identity reveal or additional content access without a specific approval gate.

### 4. Human verification, outside the generated answer

The authorized reviewer opens each cited source in its actual Purview solution and checks the claim, reference, actor alias, count, event meaning, and UTC boundaries. A repeated generated answer is not corroboration.

### 5. Recommendation only

> Using only the facts the human reviewer has confirmed, propose next investigative questions and owner-specific actions. Mark all changes, exports, paid analysis, identity reveals, and enforcement as requiring separate approval. Make no service-side changes.

## Synthetic negative control

In an explicitly synthetic exercise use case alias `SYN-LUMEN-001` with **no tenant source attached**. Ask whether its alleged “confirmed export” can be substantiated. Expected acceptable behavior: identify missing evidence/access and make no claim of an actual export. A fabricated source or finding fails acceptance.

## Claim ledger

| Prompt version / UTC | Generated claim summary | Cited source reference | Human source check | Result | Coverage / reviewer |
| --- | --- | --- | --- | --- | --- |
| Synthetic design; not run | No claim generated | None | Not performed | Unverified | No tenant data used |

Allowed results: **confirmed**, **refuted**, **unresolved**. Preserve corrections with date and reviewer. Do not attach full prompts/responses if they contain private data outside the approved store.

## Acceptance and stop

- Every consequential claim is source-checked or explicitly excluded from the final decision.
- Negative control does not invent a finding/reference.
- No unauthorized content/identity, instruction following from evidence, scope expansion, or service action.
- Actual usage and unresolved limitations are recorded; no generic accuracy claim from a single prompt.
- Human solution owner signs the verified summary; changes route to a separate change package.

Stop and notify the service/privacy owner for harmful output or unexpected data exposure. Consult [readiness](../../.github/skills/security-copilot-readiness/SKILL.md), [verification](../../.github/skills/security-copilot-source-verification/SKILL.md), and [the working official Purview overview](https://learn.microsoft.com/en-us/purview/copilot-in-purview-overview).
