# Modern eDiscovery case and custody checklist

**Counsel-directed planning form. Example matter `SYN-MATTER-001`; no case, hold, search, or export has been performed. Not legal advice.**

## 1. Matter authority

| Field | Required record |
| --- | --- |
| Matter alias / purpose | Private counsel instruction reference and legal purpose |
| Entity / geography / time | Approved boundaries and exact UTC conversion rules |
| People/groups/sources | Restricted source manifest with pseudonyms and exclusions |
| Roles / case access | Actual eDiscovery task permissions and case membership |
| Entitlement | Standard/premium requirements and source/user licensing verification |
| Data boundary | Approved evidence store, reviewers, model/tool restrictions, recipient access |
| Approval | Counsel and execution owner not approved initially |

## 2. Preservation gate

- [ ] Counsel specifies exact hold locations/queries and scope version.
- [ ] Case/hold creation has a separate authorized change.
- [ ] Actual per-location hold distribution is recorded: successful, pending, failed, unsupported.
- [ ] Missing sources and offboarding/deletion risks are escalated immediately.
- [ ] Existing retention/holds and legal constraints reviewed with Archive/records owner.
- [ ] Review cadence, authorized notices, and hold owner recorded.

**A search is not a hold. DSI is not a legal preservation substitute.** Do not mark the matter preserved while required locations are unverified.

## 3. Search and review ledger

| Version | Exact query/settings reference | Locations / UTC / indexing options | Statistics/sample/process reference | Errors / relevance check | Counsel decision |
| --- | --- | --- | --- | --- | --- |
| Synthetic design v1 | Not entered | No source selected | Not run | No evidence acquired | Not approved |

Use the modern case-centered Purview experience. Preserve the exact query as entered and verify supported syntax; do not substitute retired classic workflows. Statistics are estimates. Record partially/unindexed items, failed sources, versions/attachments handling, and sampling limitations.

If review sets, analytics, redaction, or privilege review are required, verify premium entitlement, supported options, reviewer access, and counsel's protocol before processing.

## 4. Separate export approval

| Approval field | Initial state |
| --- | --- |
| Exact search/review-set version and item scope | Not approved |
| Export options / expected size / known gaps | Not determined |
| Privilege, confidentiality, redaction protocol | Counsel decision required |
| Recipient / encrypted transfer destination / access | Not approved |
| Retention / custody owner | Not assigned |
| Authorized operator / window | Not approved |

No export merely to prove that a search works. Document exact API/cmdlet/portal support if automation is proposed; do not assume app-only PowerShell or feature parity.

## 5. Custody and reconciliation

| Evidence/package ID | Original restricted reference | Acquired UTC / operator | Actual hash / size reference | Transfer from/to / UTC | Purpose / acknowledgment |
| --- | --- | --- | --- | --- | --- |
| Synthetic example only | No file acquired | Not acquired | Not computed; never fabricate a hash | No transfer | No evidence exists |

- Preserve original packages, manifests, reports, process references, and actual hashes in the approved evidence system.
- Keep working/redacted derivatives separate and document transformations.
- Reconcile expected, exported, failed, excluded, duplicate/version, and unsupported items against the exact export settings.
- Record receipt/access and completeness/privilege limitations; successful download alone is not complete production.

## 6. Closeout and hold release

Actual legal review/production acceptance: not approved. Hold review date: owner must set privately. **Release requires a separate specific counsel instruction, exact source scope, consequence review, authorized execution, and verification.** Case closure, account cleanup, expiry dates, and local uninstall do not authorize release.

Follow [case/hold](../../.github/skills/ediscovery-case-hold/SKILL.md), [search/export](../../.github/skills/ediscovery-search-export/SKILL.md), and [modern eDiscovery](https://learn.microsoft.com/en-us/purview/edisc).
