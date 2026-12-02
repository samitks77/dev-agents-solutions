---
name: security-copilot-readiness
description: "Verify Microsoft Security Copilot entitlement, capacity, Purview source permissions, privacy settings, and experience availability separately from GitHub Copilot before use."
---

# Verify the service, not just the Copilot name

## Prerequisites

- [purview-context](../purview-context/SKILL.md) and an owner for Security Copilot plus the intended Purview solution.
- Approved tenant/cloud, data-processing purpose, and permission to inspect relevant settings.
- Offline mode if entitlement, capacity, or environment is unknown.

## Execution

1. Clarify that this repository runs in **GitHub Copilot** and can guide use of **Microsoft Security Copilot in Purview**; installing a profile does not activate that service or grant its data access.
2. Identify the desired experience and scenario: standalone promptbook, embedded DLP/IRM/CC assistance, eDiscovery review assistance, or DSPM insights. Verify the exact feature exists in the tenant/cloud and has the underlying Purview entitlement.
3. Ask the owner to verify current Security Copilot entitlement and capacity: included versus provisioned model, tenant rollout/provisioning status, workspace, capacity availability, usage controls, and cost responsibility. Included capacity may exist under an eligible agreement; do not assume everyone must purchase separately or has unlimited capacity.
4. Check platform owner/contributor access **and** the underlying source's task-specific permissions. Source access can be more restrictive than platform access, especially identity, sensitive content, cases, and investigation membership.
5. Inspect the Purview source/plugin state and available capabilities with the owner. Enabling a source or changing settings is a separate approved change, not a read-only readiness fix.
6. Review actual storage/processing geography, prompt/response retention, sharing preferences, Microsoft 365 data access choices, and host/tool boundaries. Defaults can differ by provisioning model; never state a universal sharing default.
7. Define a minimal synthetic canary prompt and expected response/source behavior. Obtain capacity/processing approval before executing it. Record source availability, permission errors, citations, and usage; no real user-risk query is needed for onboarding.
8. Produce ready/blocked findings per scenario, not an all-Purview readiness claim. Hand the approved canary to [source verification](../security-copilot-source-verification/SKILL.md).

## Evidence output

Readiness matrix: scenario, experience, entitlement/capacity reference, workspace/cloud, platform role, source role, source state, privacy approval, canary result/UTC, gaps, and owner. Keep tenant/account identifiers and private outputs out of tracked content.

## Validation and escalation

Block on unknown capacity or source permissions. Do not resolve an access error by granting broad administrator roles or enabling every plugin. Treat any unexpected private data in a canary as a privacy incident for the owner. A successful response proves only that scenario at that time, not complete source coverage or reliable future answers.

## Sources

- [Security Copilot in Purview](https://learn.microsoft.com/en-us/purview/copilot-in-purview-overview)
- [Security Copilot authentication and source RBAC](https://learn.microsoft.com/en-us/copilot/security/authentication)
- [Current inclusion eligibility and capacity](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)
- [Privacy and settings vary by provisioning model](https://learn.microsoft.com/en-us/copilot/security/privacy-data-security)
