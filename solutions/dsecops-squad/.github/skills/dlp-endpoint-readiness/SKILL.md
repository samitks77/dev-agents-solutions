---
name: dlp-endpoint-readiness
description: "Assess Endpoint DLP device, user, OS, browser, connectivity, and activity readiness before a supported scoped simulation; do not assume M365 policy coverage extends to endpoints."
---

# Verify the endpoint path end to end

## Prerequisites

- [purview-context](../purview-context/SKILL.md) and an endpoint-management owner.
- Approved read-only device/configuration access; separate change approval for onboarding or policy changes.
- Licensed test users/devices and permission to perform benign synthetic file activities.

## Execution

1. Choose a small device cohort by OS/version, management method, browser, and real usage pattern. Use device aliases; verify current support rather than assuming every Windows/macOS/server/virtualized environment works.
2. Check Endpoint DLP licensing and targeting rules for the **combination of users and devices**. Record explicit exclusions for unlicensed/unsupported user-device cases where required by current guidance.
3. Observe onboarding status, last device heartbeat/activity, service connectivity/proxy, required device permissions, browser components, and management health. A device in an inventory list is not proof that each DLP channel works.
4. Build a capability matrix for each intended activity: clipboard, print, removable storage, network share, restricted browser upload, or application access. Verify OS/browser/VDI-specific support and action behavior; mark untested paths unknown.
5. Use the [DLP acceptance plan](../../../templates/dlp/simulation-acceptance-plan.md) with an **Endpoint** cohort appendix. Require a separate supported simulation policy; do not reuse an Exchange-only pilot or onboard the entire fleet.
6. Have the authorized operator perform benign activities using synthetic classified files on the pilot devices. Correlate timestamps, actor/device aliases, rule references, and event channels in the approved reporting surface.
7. Compare device-origin evidence with service observations, including delayed/missing records, offline operation questions, and user experience. Verify that excluded users/devices remain outside scope.
8. Hand the endpoint owner a readiness decision with remediation tasks for unsupported channels, stale devices, permissions, and connectivity. Enforcement or file-evidence collection requires a separate privacy/change gate.

## Evidence output

Produce a cohort readiness matrix with OS/browser versions, enrollment method, user/device eligibility, last observed signal, activity support source, canary result, gaps, and owner. Include no raw file content, personal browsing history, or persistent device identifiers in public output.

## Validation and recovery

Stop for unexplained device silence, unexpected enforcement, unsupported signed-in users, or mismatched scope. Do not disable organization-wide protections, onboard unsupported systems, or collect matching-file copies just to troubleshoot. Recovery changes belong to the endpoint owner and the approved pilot plan; offboarding can reduce protection and is not an implicit rollback.

## Sources

- [Endpoint DLP getting started and targeting cautions](https://learn.microsoft.com/en-us/purview/endpoint-dlp-getting-started)
- [DLP location differences](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [DLP simulation](https://learn.microsoft.com/en-us/purview/dlp-simulation-mode-learn)
