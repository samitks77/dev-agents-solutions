# Sensitivity-label pilot acceptance

**Planning form; synthetic cases only. Status: not approved. This form does not create, publish, apply, encrypt, or remove labels.**

## Change boundary

| Field | Required decision |
| --- | --- |
| Taxonomy / label references | Versioned approved design and actual private object references |
| Pilot audience | Explicit small group; record membership snapshot privately |
| Excluded audience | At least one internal nonpilot account alias |
| Workloads / clients | List exact supported clients/platform versions to test |
| Publication settings | Baseline and proposed availability/default/mandatory/downgrade behavior |
| Protection settings | Separate encryption/rights proposal and authorized recovery owner |
| Privacy / entitlement / roles | Evidence references, not assumed from portal visibility |
| Approvals | Data owner, protection owner, change owner; all not approved initially |

## Test matrix

All actual results start **not run**. Expected results describe the approved design, not guaranteed product behavior.

| Case | Synthetic fixture and action | Expected acceptance | Actual reference / UTC |
| --- | --- | --- | --- |
| PUB-01 | Pilot user opens label selector in each supported client | Only intended pilot labels/settings are available after observed distribution | Not run |
| PUB-02 | Nonpilot user opens selector | No unintended new label/policy behavior | Not run |
| ITEM-01 | Apply Internal to invented agenda | Correct label/markings; normal editing and screen-reader readability | Not run |
| RIGHTS-01 | Authorized recipient opens approved synthetic protected file | Intended rights work, including approved collaboration path | Not run |
| RIGHTS-02 | Unauthorized test recipient attempts to open same synthetic file | Access behavior matches the approved rights design | Not run |
| EXT-01 | Approved external test recipient opens synthetic file | Documented guest/cross-tenant flow works without widening rights | Not run |
| DOWN-01 | Authorized pilot user changes to lower label | Behavior/justification matches supported approved settings | Not run |
| REC-01 | Recovery owner rehearses supported recovery using synthetic content | Recovery is documented; no blanket decryption or assumed policy undo | Not run |

## Release criteria

- Every security-critical case passes with a source/configuration reference and human reviewer.
- Nonpilot and unauthorized-recipient cases pass; label visibility alone is not protection validation.
- Client limitations and failed accessibility/collaboration cases have accepted owners or block promotion.
- Auto-labeling, container labels, broader publication, and mandatory labeling remain separate decisions.
- Data and security owners approve the exact tested version before a broader change package.

## Stop and recovery

Stop for unexpected access loss, wrong recipients, unsupported clients, unexplained policy overlap, or unexpected scope. Recover only the approved pilot configuration with its owner. **Unpublishing a label does not remove existing labels or encryption.** Preserve evidence and use the authorized rights-recovery process if needed.

Final decision: **not approved / not tested** until privately completed. Follow [the pilot skill](../../.github/skills/ip-label-pilot/SKILL.md) and [official setup guidance](https://learn.microsoft.com/en-us/purview/get-started-with-sensitivity-labels).
