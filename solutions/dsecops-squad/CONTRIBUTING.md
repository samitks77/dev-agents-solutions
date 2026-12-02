# Contributing

1. Use Node.js 22+ and a separate branch.
2. Install the locked, dependency-free package with `npm ci --ignore-scripts --no-audit --no-fund`.
3. Keep changes focused. Add tests for changed behavior and update directly related documentation.
4. Run `npm run check` and review staged files for private context or evidence.
5. Submit a pull request with the scope, checks run, product sources and unverified live-service assumptions.

## Add a solution skill or template

Register real files in [catalog.json](catalog.json). Each skill lives at `.github/skills/<id>/SKILL.md`, has a matching `name` and a descriptive trigger, and documents prerequisites, steps, outputs, validation and appropriate approvals.

Personas reference existing skill IDs and an actual custom-agent file name. `full-purview` includes all registered skills. Templates must identify their owning solution and use synthetic, non-secret examples.

Do not copy proprietary policy packs or customer configurations. Prefer original procedures with links to current official Microsoft documentation. Do not fabricate API endpoints, cmdlets, licensing, GA dates, retention guarantees or sovereign-cloud support. Label portal-guided workflows and preserve product-specific boundaries.

## Automated checks

- Content validation checks catalog integrity, all 11 solutions, file-backed profiles, skill frontmatter, JSON and local Markdown links.
- Runtime tests exercise full installation, safe switching, environment validation, template copying and managed updates.
- Package tests install an actual npm tarball into an isolated temporary prefix and initialize a project from that installed package.
- PowerShell checks use mock cmdlets to test offline previews, scope restrictions, tenant matching, approval gates, failure reporting and count-only inventory.
- CI covers Node.js 22/24 on Windows, Linux and macOS. PowerShell behavior tests run when `pwsh` is available; live service validation is an operator responsibility.

## Durable context

Read the [team roster](.squad/team.md), [routing](.squad/routing.md) and [shared decisions](.squad/decisions.md). Keep shared decisions sanitized; put customer-specific notes in ignored local context instead.
