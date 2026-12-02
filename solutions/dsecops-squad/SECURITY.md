# Security and privacy

## Responsible operation

Use this kit only within an explicitly authorized scope. Keep normal Copilot tool approvals enabled. A model-generated recommendation, risk score, simulation result or Compliance Manager score is not approval, certification, legal advice or a finding about an employee's intent.

Tenant changes, sensitive exports, paid AI analysis, identity unmasking, legal preservation, disposition and other consequential decisions require the appropriate authorized human owner. The supplied scripts never delete content, remove holds, lock records, enable enforcement or make employment decisions.

## Protect customer data

- Keep tenant metadata and local working artifacts under ignored `.purview/`.
- Store production evidence in an approved restricted evidence system with proper retention, access controls and chain of custody; the kit does not provide that system.
- Minimize prompts and exports. Prefer pseudonymized references and synthetic examples.
- Do not commit credentials, raw communications, employee identities, customer documents, investigation exports or real legal-case details.
- Shared `.squad/decisions.md` and charters are intended for sanitized reusable knowledge only.
- Local `.gitignore` excludes common runtime and evidence paths. Already-tracked files and forced staging bypass those exclusions. Inspect staged changes before every commit.
- GitHub Copilot and any connected Microsoft services process submitted data under their applicable terms and your organization's configuration. Local storage does not mean data never leaves the device.
- This kit does not ship a tenant token cache, telemetry collector, automatically enabled MCP server or secrets in configuration.

## Supplied automation

Live PowerShell helpers are limited to commercial tenants, require a matching Security & Compliance REST session and honor service RBAC. They intentionally reject multiple or prefixed sessions. `Get-PurviewInventory.ps1` emits selected configuration counts only. The DLP helper creates a new narrow Exchange simulation, requires explicit change approval, and cannot switch to enforcement.

Offline tests use mocks. They do not establish your tenant's licensing, role sufficiency, service availability, policy propagation, security effectiveness or cloud parity. See [operations](docs/operations.md).

Install only reviewed source or releases from an authorized repository. Do not put credentials in clone URLs or blindly pipe a remote installer into a shell. The installer does not change execution policy or install global tools.

## Reporting a concern

Do not post customer evidence, secrets or exploitable details in a public issue. Contact the maintainers through the private reporting channel of the repository where you obtained this kit; if no private channel exists, ask an owner to establish one before sharing details. For Microsoft product vulnerabilities, follow [Microsoft Security Response Center guidance](https://www.microsoft.com/en-us/msrc).

No hosted security-reporting address is invented or provisioned by this starter kit.
