# DSPM baseline and risk register

**Reusable planning form. Example rows are synthetic, not tenant findings. Default state: not approved; no remediation authorized.**

## Baseline receipt

| Field | Complete privately |
| --- | --- |
| Business objective | Reduce unintended access to sensitive collaboration content |
| Mode | Offline design until environment and read-only access are verified |
| Environment / persona | Private environment reference; `dspm` |
| Experience | Record observed unified DSPM / DSPM (classic) / DSPM for AI (classic); currently unverified |
| UTC window and capture | Owner records actual observation window/capture UTC |
| Locations / exclusions | Start with one owner-approved collaboration location; exclude all other locations |
| Metric definitions | Record each metric, denominator, filter, source, and refresh uncertainty |
| Data / privacy / budget owners | Assign human roles privately; no names in committed copies |
| Approval | Not approved; observation and each remediation require appropriate authority |

## Coverage ledger

| Signal/source | Connection and scope evidence | Last observed UTC | Content-view authority | Coverage status |
| --- | --- | --- | --- | --- |
| Sensitivity labels / classification | Not observed; confirm workload and classifier coverage | Not observed | Not granted by this form | Unknown |
| DLP activity / policies | Not observed; check workload and simulation versus production | Not observed | Metadata only until separately authorized | Unknown |
| AI activity / apps and agents | Not observed; verify collection mechanism and supported surfaces | Not observed | Prompt/response bodies excluded | Unknown |
| IRM / audit / partner sources | Check each separately; do not assume connected | Not observed | Case/role restrictions apply | Unknown |

## Local prioritization rubric

This is an **organizational planning rubric**, not a Microsoft score:

- Impact 1 = limited low-sensitivity scope; 2 = meaningful internal disruption; 3 = sensitive/high-value business exposure; 4 = potentially material exposure requiring counsel/incident review.
- Likelihood 1 = hypothetical only; 2 = plausible access path; 3 = corroborated risky activity; 4 = repeated corroborated activity.
- Priority = impact × likelihood, used only to order review. Confidence is separately low/medium/high with a reason. Do not assign observed likelihood from an empty dashboard.

| Risk ID | Observed fact / evidence reference | Hypothesis and counterevidence | Impact / likelihood / confidence | Treatment owner and proposal | Approval / acceptance |
| --- | --- | --- | --- | --- | --- |
| SYN-RISK-001 | Synthetic: a test document is broadly shared; no tenant evidence collected | Sensitive content might be reachable by unintended users; owner may have approved access | Unscored / unscored / unverified | Access owner + Prism: confirm intended audience and classification first | Not approved; accept only after scoped access tests and owner review |
| SYN-RISK-002 | Synthetic: no recent AI signals supplied; no tenant evidence collected | Missing telemetry, not proof of no AI use | Unscored / unscored / unverified | Atlas + audit owner: verify supported collection and canary plan | Not approved; do not enable collection or proactive DSI implicitly |

## Treatment decision

For each real row record the exact scope/version, official source/check date, supporting and contradicting evidence, proposed control, privacy/entitlement/cost dependencies, human approvers, supported recovery limits, and next review date.

Acceptance must include:

- [ ] Data owner confirms intended access and business impact.
- [ ] Positive and excluded-user/location tests are defined.
- [ ] Before/after measures have the same definition, denominator, filters, and time basis.
- [ ] Missing sources, sample data, permission limits, and ingestion gaps remain visible.
- [ ] Any service change has a separate approved change record; prepared recommendations are not marked deployed.

Use [the baseline skill](../../.github/skills/dspm-posture-baseline/SKILL.md) and [AI review skill](../../.github/skills/dspm-ai-exposure-review/SKILL.md). Recheck [current DSPM documentation](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about) before use.
