# Content and operating decisions

## 2026-12-02 — Local, human-directed squad

**Decision.** The twelve personas select local GitHub Copilot profiles and skills from `catalog.json`. Eleven specialist charters describe responsibilities; `dsecops-squad` coordinates. Files do not provision Microsoft-hosted agents, connect a tenant, grant permissions, or purchase capacity. When a host cannot delegate, the coordinator uses the relevant charter inline and labels that mode.

**Reason.** A standalone starter kit must work offline without pretending it discovered a tenant. The generated `.squad` active roster and ignored `dsecops-squad.config.json` (`schemaVersion: 1`, `persona`) carry persona context; `.purview/environment.json` carries private environment context. Missing, null-tenant, or contradictory context blocks tenant work but not synthetic planning. Local metadata supports commercial/gcc/gcc-high/dod/china; bundled live helpers are commercial-only.

## 2026-12-02 — Separate storage from processing boundaries

**Decision.** No customer evidence, session history, real identities, access tokens, or tenant configuration belongs in tracked content. Private evidence references can point to an organization-approved restricted store; `.purview` is optional local working storage subject to that organization's controls.

**Consequence.** Git ignore is not a DLP or model privacy control. GitHub Copilot, the selected model, tools, Security Copilot, and Purview can process supplied data under their respective settings and terms. Operators must approve those boundaries before supplying private information. Never claim that ignored files imply no data leaves the device.

## 2026-12-02 — Safe defaults and separate authorizations

**Decision.** Content defaults to offline design, read-only checks, synthetic fixtures, and simulation. Separate approvals are required for writes, licensing/capacity changes, paid processing, evidence export, identity reveal, enforcement, and irreversible operations.

**Consequence.** DLP simulation acceptance is not permission to enforce. Data Security Investigations (DSI) scope acceptance is not permission to incur unbounded compute or storage. Budget alerts are not guaranteed spending caps. No task implicitly enables DSPM proactive AI insights, broad collection, retention locks, regulatory records, purge, disposition, or hold release.

## 2026-12-02 — Preserve solution boundaries

**Decision.** Unified DSPM is distinguished from DSPM for AI (classic) and DSPM (classic). Detection/classification is distinguished from sensitivity labels, encryption, and label publication. Endpoint DLP is not interchangeable with Microsoft 365 workload DLP. DSI assesses exposed data; eDiscovery supports counsel-directed preservation, review, and production.

**Consequence.** Employee-related IRM and Communication Compliance findings remain pseudonymized where possible and require authorized human review, context, and appeal. Compliance Manager score measures implementation progress, not certification or a legal conclusion. Retention and records decisions must account for holds and irreversible restrictions.

## 2026-12-02 — Dated official sources, not durable availability promises

**Decision.** The [source index](../docs/sources.md) records official pages checked on 2026-12-02. Skills cite relevant source pages and require operators to verify the exact feature, tenant, cloud, role, billing model, and supported interface again before execution.

**Consequence.** No universal licensing bundle, price, audit retention period, cloud support, API parity, or GA status is inferred. Security Copilot has its own entitlement/capacity requirements, distinct from GitHub Copilot; included capacity may depend on the tenant's current agreement and rollout. DSI's documented storage and DSI compute billing must be checked separately. No fake Purview API or catch-all ARM resource is offered.
