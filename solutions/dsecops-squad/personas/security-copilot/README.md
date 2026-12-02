# Security Copilot in Microsoft Purview — Lumen

## Goals and included agent

Select `security-copilot` to verify service readiness and evaluate source-supported AI assistance. Included profile: [purview-security-copilot](../../.github/agents/purview-security-copilot.agent.md); [charter](../../.squad/agents/purview-security-copilot/charter.md).

```text
node cli/index.js persona switch security-copilot
copilot --agent purview-security-copilot
```

Reload context after switching. This is a **GitHub Copilot** profile guiding the separately entitled/capacity-governed **Microsoft Security Copilot** service, not that service itself.

## Included skills and templates

- [Service readiness](../../.github/skills/security-copilot-readiness/SKILL.md)
- [Source verification](../../.github/skills/security-copilot-source-verification/SKILL.md)
- Shared: [context](../../.github/skills/purview-context/SKILL.md), [onboarding](../../.github/skills/purview-onboarding/SKILL.md), [change control](../../.github/skills/purview-change-control/SKILL.md), [evidence handling](../../.github/skills/purview-evidence-handling/SKILL.md)
- [Source-verification promptbook](../../templates/security-copilot/source-verification-promptbook.md)

## Starter prompts

- “Build an offline readiness matrix for embedded DLP assistance. Separate Security Copilot entitlement/capacity, platform roles, source permissions, privacy settings, and underlying licenses.”
- “Adapt the promptbook for a synthetic canary and an absent-reference negative control. Do not enable a plugin or consume capacity.”
- “Using sanitized claim/source-verification results, separate confirmed, refuted, and unresolved claims. Do not turn recommendations into actions.”

## Handoffs and decisions

Source-specific findings return to Bastion, Veil, Signal, Atlas, Trace, or Counsel. Service owners approve settings; budget owners approve capacity/usage; privacy approves processing. Included or provisioned capacity depends on agreement and rollout—no universal extra-purchase or unlimited-usage promise.

Read private environment and roster first; absent/null tenant context stays offline. Do not paste raw evidence into GitHub Copilot. Prompts/responses can be stored/processed; actual settings vary by provisioning model and Git ignore is not a processing boundary.

See [setup](../../docs/personas.md), [solution map](../../docs/solutions.md), and [working official sources](../../docs/sources.md).
