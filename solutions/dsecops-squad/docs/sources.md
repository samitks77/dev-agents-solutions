# Official-source index

**Checked: 2026-12-02.** These pages were fetched from Microsoft Learn or GitHub Docs while authoring this content. The date describes documentation retrieval, not live tenant validation. Workflows here are original operational guidance, not copied product documentation.

## How to use this index

At execution time, record the page URL, access date, relevant section, exact feature, tenant cloud, and observed tenant capability. Reopen links if Microsoft changes navigation. Where documentation and the tenant disagree, stop at the affected gate and seek the product administrator or Microsoft support; do not guess an endpoint or silently substitute a classic workflow.

**Availability policy:** No blanket GA/preview or sovereign-cloud support claim is made for any solution. **Tenant verification required** for each feature, workload, region, license, capacity model, API version, and retention setting. An available overview page is not proof a feature is available in a particular tenant. Do not transpose commercial portal URLs to sovereign clouds.

## Shared platform and licensing

| Source | Use and verification boundary |
| --- | --- |
| [Microsoft Purview documentation](https://learn.microsoft.com/en-us/purview/) | Portfolio map and official solution entry points; not an entitlement list. |
| [Purview service description](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description) | Feature-level licensing and benefiting-user requirements. Check the customer's current agreement, add-ons, shared locations, and assigned service plans. No price is embedded in this kit. |
| [Permissions in the Purview portal](https://learn.microsoft.com/en-us/purview/purview-permissions) | Solution RBAC versus service-specific permissions; a portal role does not grant every workload permission. |
| [GitHub custom agent configuration](https://docs.github.com/copilot/reference/custom-agents-configuration) | Supported `name`/`description` frontmatter and host differences. Profiles deliberately do not hardcode a model or machine-specific tool list. |
| [GitHub agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) | Project skills under `.github/skills/<id>/SKILL.md`; availability depends on host/version. |

## Data security

| Solution | Fetched official references | What these establish / what still needs checking |
| --- | --- | --- |
| Data Security Posture Management | [Current DSPM](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about), [permissions by activity](https://learn.microsoft.com/en-us/purview/data-security-posture-management-permissions), [DSPM for AI (classic)](https://learn.microsoft.com/en-us/purview/dspm-for-ai) | Current unified DSPM has broader objectives and AI observability; classic experiences have separate documentation. Verify the actual experience, connected sources, collection policies, content-view permissions, and any paid integrations. One-click recommendations can create real policies. |
| Information Protection | [Overview](https://learn.microsoft.com/en-us/purview/information-protection), [sensitivity label deployment](https://learn.microsoft.com/en-us/purview/get-started-with-sensitivity-labels) | SITs/classifiers identify content; sensitivity labels and their configured protections are separate from publication policies. Verify client/workload support, encryption recipients, admin and benefiting-user licensing, and auto-labeling prerequisites. |
| Data Loss Prevention | [Overview](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp), [simulation mode](https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-learn), [Endpoint DLP getting started](https://learn.microsoft.com/en-us/purview/endpoint-dlp-getting-started) | Workload/action support differs. Simulation has a separate results surface and is not enforcement; the fetched page says simulation alerts do not flow to the Defender portal. Verify onboarding, OS/browser support, licensing, scope, reporting delay, and current simulation limits in the tenant. |
| Insider Risk Management | [Overview](https://learn.microsoft.com/en-us/purview/insider-risk-management), [setup](https://learn.microsoft.com/en-us/purview/insider-risk-management-configure) | Pseudonymization by default, separated roles, audit dependencies, and a requirement for customers to conduct their own investigation. Verify regional dependencies, approved indicators/connectors, licensing, privacy configuration, and any metered indicators. |
| Data Security Investigations | [Overview](https://learn.microsoft.com/en-us/purview/data-security-investigations), [setup/workflow](https://learn.microsoft.com/en-us/purview/data-security-investigations-get-started), [billing](https://learn.microsoft.com/en-us/purview/data-security-investigations-billing) | DSI analyzes impacted content, not legal preservation. Adding scope starts automatic vectorization. Current billing describes stored data plus DSI compute units. Verify membership, source support, processing geography, cost estimate, billing setup, and current controls before adding items. Proactive DSPM insights can incur ongoing costs. |
| Security Copilot in Microsoft Purview | [Working Purview overview](https://learn.microsoft.com/en-us/purview/copilot-in-purview-overview), [authentication](https://learn.microsoft.com/en-us/copilot/security/authentication), [inclusion and capacity eligibility](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion), [privacy and data security](https://learn.microsoft.com/en-us/copilot/security/privacy-data-security) | Security Copilot is distinct from GitHub Copilot. Platform roles alone do not grant source data access. Entitlement/capacity can be included or provisioned depending on agreement and rollout; verify in the tenant. Data handling defaults can differ by provisioning model. The short `copilot-in-purview` URL is not used. |

## Data compliance

| Solution | Fetched official references | What these establish / what still needs checking |
| --- | --- | --- |
| Communication Compliance | [Overview](https://learn.microsoft.com/en-us/purview/communication-compliance), [setup](https://learn.microsoft.com/en-us/purview/communication-compliance-configure) | Policies flag potential issues for designated reviewers; separation of configuration and review, pseudonymization, and auditability matter. Validate classifier/language/channel support, collection scope, licenses, legal basis, and any non-M365 AI billing. |
| Compliance Manager | [Overview](https://learn.microsoft.com/en-us/purview/compliance-manager), [setup and roles](https://learn.microsoft.com/en-us/purview/compliance-manager-setup) | Assessments, Microsoft/customer/shared controls, evidence, and risk-based score. Assessments and capabilities depend on licensing. Check assessment access, applicable regulation/version, testing sources, and whether evidence supports the specific control. Score is not certification. |
| Data Lifecycle Management and Records Management | [Lifecycle overview](https://learn.microsoft.com/en-us/purview/data-lifecycle-management), [records overview](https://learn.microsoft.com/en-us/purview/records-management), [retention behavior](https://learn.microsoft.com/en-us/purview/retention), [lifecycle setup](https://learn.microsoft.com/en-us/purview/get-started-with-data-lifecycle-management), [records setup](https://learn.microsoft.com/en-us/purview/get-started-with-records-management), [Preservation Lock](https://learn.microsoft.com/en-us/purview/retention-preservation-lock) | Container-level policies versus item labels, record restrictions, and disposition. Preservation Lock cannot be disabled or made less restrictive; regulatory-record labels cannot be removed once applied. Verify workload-specific retention interactions, holds, licensing, distribution, and supported rollback before acting. |
| eDiscovery | [Modern overview](https://learn.microsoft.com/en-us/purview/edisc), [permissions](https://learn.microsoft.com/en-us/purview/edisc-permissions) | Case-centered modern experience, integrated Content Search, holds, search, review sets, export, and premium distinctions. Verify source/user entitlements, case membership, separate roles, query behavior, indexing gaps, export options, and hold success. The fetched permissions page marks app-only eDiscovery PowerShell unsupported; verify documented Graph support per operation instead of inventing parity. |
| Audit | [Overview](https://learn.microsoft.com/en-us/purview/audit-solutions-overview), [setup and permissions](https://learn.microsoft.com/en-us/purview/audit-get-started) | Standard/Premium differences, audit roles, workload dependencies, and multiple retrieval surfaces. Validate actual event generation, ingestion latency, licensed users, non-user events, retention policies, and search/export completeness. No universal retention duration or complete-event guarantee is asserted here. |

## Recording a claim

Use this evidence shape for any material recommendation:

| Claim | Official section and checked UTC | Tenant observation reference and UTC | Confidence / remaining gap | Human owner |
| --- | --- | --- | --- | --- |
| Synthetic: a pilot policy is still in simulation | DLP simulation page, record current check time | Restricted configuration reference, observation not yet performed | Unverified until the operator supplies the policy state | DLP administrator |

Do not mark an unobserved tenant fact “verified” because a documentation page describes it. Do not copy sensitive source excerpts, employee information, or secrets into this index.
