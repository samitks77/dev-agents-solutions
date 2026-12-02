# DLP simulation acceptance plan

**Synthetic planning form. Not approved. No blocking or enforcement is authorized.**

## Policy intent and scope

| Field | Initial safe value / required completion |
| --- | --- |
| Objective | Assess a narrowly defined sensitive-data sharing rule before considering enforcement |
| Location | Choose one supported location; example pilot is commercial Exchange only |
| Population | Explicit approved test-account aliases; no all-user scope |
| Detector | Owner selects and verifies a supported SIT/classifier/label condition with synthetic positive/negative fixtures |
| Conditions / counts / confidence | Record exact supported settings and threshold-boundary cases |
| Exclusions | Nonpilot account and approved business exception; record exact private scope |
| Proposed production action | Design only; requires a separate enforcement change |
| Current pilot mode | Not created; verify actual service-side simulation/test mode before activity |
| Notifications / alerts | Record supported behavior for the selected interface and mode |
| Owner approvals | DLP, business process, privacy if content is reviewed, change owner — all not approved |
| Observation window | Owner sets start/end UTC and latency investigation plan |

The bundled `Deploy-DlpPilot.ps1` helper is **commercial Exchange-only**, fixed `TestWithoutNotifications` with `GenerateAlert`, no blocking. It requires `ApproveChange`, `ChangeReference`, and normal `ShouldProcess` controls for a live write; offline `WhatIf` is not live validation. Do not infer this helper implements every modern portal simulation feature or deploys Endpoint DLP.

## Synthetic test ledger

Use only a fixture verified to satisfy the selected detector. A random fake number may not meet a detector's validation logic. Never send real sensitive data to force a match.

| Case | Action | Expected result | Actual / evidence / UTC |
| --- | --- | --- | --- |
| POS-01 | Pilot user sends approved synthetic match to approved test destination | Supported simulation/test detection; no pilot blocking | Not run |
| NEG-01 | Same user sends benign invented agenda | No target-condition match | Not run |
| BND-01 | Test items just below and at the configured count/confidence boundary | Results match documented configured semantics | Not run |
| EXC-01 | Approved exception path carries the synthetic fixture | Expected exclusion/exception behavior only | Not run |
| OUT-01 | Nonpilot identity performs the same benign test | No unintended pilot coverage or impact | Not run |
| OPS-01 | Reviewer correlates the test to the correct reporting surface | Policy/rule/source/time match, limits recorded | Not run |

## Local acceptance targets

These are **proposed organizational targets**, not Microsoft guarantees:

- All critical synthetic positive, boundary, exclusion, and nonblocking cases explained.
- At least 20 reviewed matches if the approved pilot produces that many; if fewer, report the actual denominator and limited confidence instead of inventing a rate.
- Proposed precision target 95% of reviewed matches judged policy-relevant by authorized humans; owner must approve or revise the target before testing.
- No unexplained false negatives among known synthetic positives; no unexpected business disruption.
- Supported workload behavior, scan window, reporting latency, and incomplete/unsupported items documented.

For current portal simulation, use its dedicated results/alerts surface; the checked documentation says simulation alerts do not appear in the ordinary DLP alerts console or Defender portal. Recheck current workload and interface behavior rather than promising universal alert parity.

## Endpoint appendix, only when separately scoped

Record device/OS/browser/management versions, onboarding/connectivity/heartbeat, licensed user-device targeting, explicit exclusions, and one test row per supported activity. An Exchange-only pilot does not cover clipboard, USB, print, or endpoint browser channels.

## Promotion and recovery

Decision begins **not run / not approved**. Compare actual results against the signed criteria. Keep enforcing policies untouched. Stop for unexpected blocking, wrong scope, unsupported behavior, or missing critical evidence. Disable/restore only the approved pilot via its authorized recovery plan.

A passing simulation is **not permission to enforce**. Broader scope, blocking, overrides, and notifications need a new change package, business acceptance, validation, and recovery limits.

Follow [the simulation skill](../../.github/skills/dlp-simulation-pilot/SKILL.md) and [current simulation documentation](https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-learn).
