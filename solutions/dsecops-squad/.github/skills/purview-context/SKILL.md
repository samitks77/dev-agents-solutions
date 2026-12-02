---
name: purview-context
description: "Establish the active Purview persona, private tenant and cloud context, authority, and offline boundaries before any tenant-related task."
---

# Establish trustworthy working context

## Prerequisites

- Read access to `catalog.json`, the active `.squad/team.md` and `.squad/routing.md`, and local `dsecops-squad.config.json`.
- User-provided business purpose. No tenant connection is required to run this skill.

## Execution

1. Read the active persona and roster. Resolve the persona to its exact catalog agent and skills. If the files disagree or are absent, do not infer a persona from the conversation; ask the user to confirm or use the local persona CLI.
2. Read **only** `.purview/environment.json` for environment metadata. Do not recursively ingest private evidence. Review `tenantId`, `cloud`, `organization`, `dataResidency`, `licenses`, `policyOwners`, `approvalRequired`, and `notes`; separately confirm approved workload scope and how/when the operator verified the metadata. These entries are assertions, not live discovery. Preserve the supported schema.
3. If environment is missing, `tenantId` is null, or context is invalid/ambiguous, declare **offline / prompt-led setup**. Offer [onboarding](../purview-onboarding/SKILL.md), use synthetic examples, and list the values the operator must verify. Do not report license discovery, policy inventory, or authentication. Local cloud metadata accepts commercial/gcc/gcc-high/dod/china; bundled live helpers are commercial-only, so other-cloud tasks remain offline planning unless independently supported and authorized.
4. Ask what is authorized now: offline planning, scoped read-only metadata, content review, export, paid analysis, or a separately approved write. Record the approving human role and scope privately. A persona and an authenticated session are not authorization.
5. Match the requested feature to the current official solution page. Record the experience/version, cloud/region support question, licensing/billing question, and exact permission question. Mark unobserved values **tenant verification required**.
6. Confirm the Copilot host/model/tool data boundary before handling private data. Prefer pseudonyms and evidence references. Git ignore does not prevent context from reaching a model or service.
7. Produce a context receipt and choose one next skill. Stay offline if any identity, cloud, purpose, or processing-boundary check is unresolved. Recheck context after a persona, account, cloud, or scope change.

## Evidence output

| Field | Required content |
| --- | --- |
| Mode | Offline design or authorized observation; never imply tenant execution |
| Active persona / agent | Catalog IDs plus roster/config consistency result |
| Environment | Private configuration reference, cloud, verification UTC; do not copy the tenant ID to public output |
| Purpose and bounds | Workloads, pseudonymous subjects, UTC window, exclusions |
| Authority | Human sponsor, permitted operation, approval reference, expiry |
| Data boundary | Approved host/tools, permitted data classes, restricted storage reference |
| Unknowns | Entitlement, roles, sources, availability, and blockers |
| Next step | Skill ID, owner, required approval |

Store the receipt only in an approved restricted location, optionally `.purview`, if the user requests persistence.

## Validation and escalation

Repeat back tenant/cloud as a private confirmation before connecting. A missing file is a configuration gap, not an empty tenant. Stop for wrong account, unexpected tenant data, excessive permissions, unapproved content access, or conflicting rosters. Route role changes to the identity/Purview administrator; do not grant them automatically.

## Sources

- [Purview permissions and service-specific boundaries](https://learn.microsoft.com/en-us/purview/purview-permissions)
- [Purview documentation and solution entry points](https://learn.microsoft.com/en-us/purview/)
- [Local source-check policy](../../../docs/sources.md)
