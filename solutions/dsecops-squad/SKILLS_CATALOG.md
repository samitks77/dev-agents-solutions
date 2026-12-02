# DSecOps Squad skills catalog

**26 practical GitHub Copilot skills: 4 shared and 22 solution-specific.** [catalog.json](catalog.json) is the runtime source of truth. Every specialist persona includes the four shared skills and its two domain skills; `full-purview` includes all 26. Profiles are in [.github/agents](.github/agents); selection is explained in [the persona guide](docs/personas.md).

Skills are instructions, not proof of tenant access or deployed policies. All tenant work begins with active `.squad` persona and private `.purview/environment.json` verification. Missing environment or a null tenant ID means offline / prompt-led setup. Explicit approvals apply to writes, content access, export, paid analysis, identity reveal, and irreversible actions.

## Shared skills — included in every persona

| Skill ID | Use when | Evidence output |
| --- | --- | --- |
| [purview-context](.github/skills/purview-context/SKILL.md) | Establish persona, tenant/cloud, scope, authority, and model/tool boundary | Context receipt and blocked unknowns |
| [purview-onboarding](.github/skills/purview-onboarding/SKILL.md) | Prepare licensed, least-privilege, read-only readiness | Capability/role/entitlement matrix and gap backlog |
| [purview-change-control](.github/skills/purview-change-control/SKILL.md) | Review any proposed service-side change or consequential action | Exact-scope approvals, baseline, acceptance, recovery limits |
| [purview-evidence-handling](.github/skills/purview-evidence-handling/SKILL.md) | Acquire, review, export, transform, or hand off evidence | Provenance, pseudonymization, custody, access/retention controls |

## Data security workflows

| Solution | Skill ID | Practical result |
| --- | --- | --- |
| DSPM | [dspm-posture-baseline](.github/skills/dspm-posture-baseline/SKILL.md) | Experience-aware baseline and prioritized risk register |
| DSPM | [dspm-ai-exposure-review](.github/skills/dspm-ai-exposure-review/SKILL.md) | Observed AI/source coverage and testable oversharing hypotheses |
| Information Protection | [ip-label-taxonomy](.github/skills/ip-label-taxonomy/SKILL.md) | Owner-reviewed classifier/label/protection/publication design |
| Information Protection | [ip-label-pilot](.github/skills/ip-label-pilot/SKILL.md) | Synthetic client, rights, external-access, and recovery acceptance |
| DLP | [dlp-simulation-pilot](.github/skills/dlp-simulation-pilot/SKILL.md) | Workload-specific simulation evidence and separate enforcement gate |
| DLP | [dlp-endpoint-readiness](.github/skills/dlp-endpoint-readiness/SKILL.md) | User/device/OS/browser/activity readiness and canary matrix |
| Insider Risk Management | [irm-program-design](.github/skills/irm-program-design/SKILL.md) | Privacy basis, approved indicators, role separation, reveal governance |
| Insider Risk Management | [irm-pseudonymized-triage](.github/skills/irm-pseudonymized-triage/SKILL.md) | Corroborated sequence, benign explanations, human escalation |
| Data Security Investigations | [dsi-investigation-scope](.github/skills/dsi-investigation-scope/SKILL.md) | Content/geography/storage/DSI-compute authorization before processing |
| Data Security Investigations | [dsi-analysis-validation](.github/skills/dsi-analysis-validation/SKILL.md) | Source-verified AI findings, sample limits, and usage reconciliation |
| Security Copilot in Purview | [security-copilot-readiness](.github/skills/security-copilot-readiness/SKILL.md) | Separate service entitlement/capacity/source/privacy checks |
| Security Copilot in Purview | [security-copilot-source-verification](.github/skills/security-copilot-source-verification/SKILL.md) | Human-run promptbook claim ledger and synthetic negative control |

## Data compliance workflows

| Solution | Skill ID | Practical result |
| --- | --- | --- |
| Communication Compliance | [cc-policy-calibration](.github/skills/cc-policy-calibration/SKILL.md) | Supported scope/classifier/language calibration for human review |
| Communication Compliance | [cc-review-appeal](.github/skills/cc-review-appeal/SKILL.md) | Contextual review, second review, organizational challenge/corrections |
| Compliance Manager | [compliance-assessment-scope](.github/skills/compliance-assessment-scope/SKILL.md) | Defensible assessment boundary and shared-responsibility model |
| Compliance Manager | [compliance-evidence-mapping](.github/skills/compliance-evidence-mapping/SKILL.md) | Evidence freshness, reproducible tests, exceptions, human approval |
| Lifecycle and Records | [lifecycle-retention-design](.github/skills/lifecycle-retention-design/SKILL.md) | Approved schedule design, clocks, hold conflicts, irreversible risks |
| Lifecycle and Records | [records-disposition-review](.github/skills/records-disposition-review/SKILL.md) | Exact-batch eligibility, legal clearance, approval, disposition proof |
| eDiscovery | [ediscovery-case-hold](.github/skills/ediscovery-case-hold/SKILL.md) | Counsel-directed case/preservation with per-source hold verification |
| eDiscovery | [ediscovery-search-export](.github/skills/ediscovery-search-export/SKILL.md) | Query versions, review/export scope, integrity/custody, completeness |
| Audit | [audit-coverage-validation](.github/skills/audit-coverage-validation/SKILL.md) | Event/actor path validation, canary, latency/retention/retrieval gaps |
| Audit | [audit-timeline-reconstruction](.github/skills/audit-timeline-reconstruction/SKILL.md) | Traceable UTC timeline with actor distinctions and uncertainty |

## Use locally

From the installed project directory:

```text
node cli/index.js skill list
node cli/index.js skill show purview-context
node cli/index.js persona list
node cli/index.js template list
node cli/index.js template copy dspm-risk-register .purview/risk-register.md
```

Windows `.\dsecops-squad.cmd` and macOS/Linux `./dsecops-squad.sh` are equivalent installed entry points. Copying a template does not deploy a policy. Runtime selects the active roster from the manifest; these charters do not register hosted agents.

Read [solution licensing/permission boundaries](docs/solutions.md) and [official sources checked 2026-12-02](docs/sources.md). Current feature status, tenant/cloud support, price, capacity, and retention need verification. Bundled live helpers are commercial-only. Git ignore does not prevent Copilot/model/service processing of supplied context.
