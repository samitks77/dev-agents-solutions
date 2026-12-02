# Architecture

## Two layers, deliberately separated

The **local team layer** consists of GitHub Copilot custom agent profiles, Agent Skills, charters, a solution catalog, personas and reusable artifacts. It needs no tenant access to produce proposals and synthetic exercises.

The **service operations layer** is opt-in. The supplied PowerShell helpers use Security & Compliance PowerShell for documented operations only. No MCP server, secret, application registration, Graph permission or tenant mutation is silently provisioned.

Security Copilot in Purview is represented by a domain specialist and source-verification workflows, not an embedded Security Copilot runtime or a promise of service access.

## File-backed discovery

[catalog.json](../catalog.json) is the runtime's single registry. It maps:

- Twelve persona IDs to actual agent file names, skill IDs and official sources.
- Skill IDs to `.github/skills/<id>/SKILL.md`.
- Reusable template IDs to real files and owning solutions.

The CLI validates references before installation. It generates an active team roster, routing table and skill selection under `.squad/`. All agents remain installed for cross-solution handoffs. A persona changes focus, not authorization or service permissions.

Copilot discovers repository-local agents and skills through its supported conventions. Charters add domain context; they do not create remote agents. Host permissions and capabilities still apply.

## Safe local lifecycle

Initialization computes and preflights the entire copy plan before writing. Conflicting existing files abort the operation. Private environment context is generated separately from distributable files.

`.purview/install-state.json` records SHA-256 digests of managed content. Updating from a newer running kit:

1. Verifies the source catalog and local environment.
2. Plans creates and updates without network fetches.
3. Preserves local edits when upstream content is unchanged.
4. Aborts before writing if both upstream and local content changed.
5. Keeps customer configuration and evidence out of the managed update plan.
6. Never removes orphaned files or merges unrelated Git histories.

Writes use exclusive creation for new files and same-directory replacement for existing managed files. Symbolic links and junctions in destination paths are rejected. Preflight is not a multi-file filesystem transaction: an I/O failure during application can leave a partial update, which is reported rather than hidden.

## Security boundaries

- The human operator owns approval, scoping and consequential decisions.
- Authentication lives in the Microsoft-supported PowerShell session, not a local token cache implemented by this kit.
- Live helpers require exactly one unprefixed commercial Security & Compliance REST session whose tenant ID matches the local context.
- Configuration counts do not prove policy effectiveness, complete coverage or compliance.
- No script exports content, unmasks employees, changes record locks, removes holds or deletes evidence.
- The DLP helper cannot enable enforcement or target `All`; it creates a new, narrow, non-blocking simulation only.

See [operations](operations.md), [security](../SECURITY.md) and [solution boundaries](solutions.md).
