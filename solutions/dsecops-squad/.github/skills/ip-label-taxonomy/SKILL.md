---
name: ip-label-taxonomy
description: "Design a usable sensitivity-label taxonomy and classifier mapping that separates detection, protection, publication, and container settings before any label creation."
---

# Design classification and protection deliberately

## Prerequisites

- [purview-context](../purview-context/SKILL.md), data owners, and an approved business classification policy.
- Read-only configuration access if reconciling existing labels; otherwise use synthetic examples.
- Exact workload/client and licensing questions captured, including automatic-labeling features.

## Execution

1. Interview owners for data classes, intended audiences, collaboration needs, legal constraints, and exceptions. Use plain-language examples without actual customer data.
2. Inventory existing sensitivity labels, hierarchy/order, scopes, publication policies, protection settings, and relevant retention labels as **distinct** objects. Do not create duplicates based only on display names.
3. Map detection methods to data classes: built-in/custom sensitive information types for patterns, trainable classifiers for contextual examples, or owner judgment. Record expected false positives/negatives and a synthetic test corpus. A classifier is not a sensitivity label.
4. Adapt the [taxonomy JSON](../../../templates/information-protection/label-taxonomy.json) as a **design document, not an API payload**. For each label, specify user-facing name/tooltip, intended sensitivity, item/container scope, owner, allowed audience, visual marking, and whether encryption is proposed.
5. For encryption proposals, separately document recipient rights, external/guest scenarios, offline access, accessibility, authorized recovery, and client/workload support. Do not set organization-wide encryption or assume a container label encrypts its files.
6. Design publication by pilot group and label-policy settings: availability, default/mandatory behavior if supported, downgrade justification, and user education. Creating a label does not publish it; publishing it does not retroactively label all content.
7. Review taxonomy comprehension with representative users and owners. Resolve ambiguous labels and cross-tenant collaboration requirements before handing a versioned design to the label-pilot workflow.

## Evidence output

Deliver the versioned taxonomy, classifier-to-class mapping, synthetic positive/negative examples, existing-object reconciliation, publication plan, permission/license evidence, unresolved decisions, and owner approvals. Keep proposed encryption and publication explicitly **not approved** until authorized.

## Validation and escalation

Ask two representative users to choose labels for the same synthetic examples and record disagreements. Check hierarchy, tooltips, and actual client support. Legal determines classification obligations; the agent does not infer a legal retention period from a sensitivity class. Any creation, publication, or protection change goes through [change control](../purview-change-control/SKILL.md); encryption already applied to content may not be undone by unpublishing a label.

## Sources

- [Information Protection capabilities and classification](https://learn.microsoft.com/en-us/purview/information-protection)
- [Create, configure, and publish sensitivity labels](https://learn.microsoft.com/en-us/purview/get-started-with-sensitivity-labels)
