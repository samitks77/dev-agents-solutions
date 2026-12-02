# Personas and switching

Personas choose a local working focus. They are not Microsoft roles, licenses, tenant isolation boundaries, or remote agent deployments. All twelve are defined in [catalog.json](../catalog.json). Each specialist includes the four shared skills and its two domain skills. `full-purview` includes every skill.

| Persona ID | Focus | Agent name | Guide |
| --- | --- | --- | --- |
| `dspm` | Data Security Posture Management | `purview-dspm` (Atlas) | [Start](../personas/dspm/README.md) |
| `information-protection` | Information Protection | `purview-information-protection` (Prism) | [Start](../personas/information-protection/README.md) |
| `dlp` | Data Loss Prevention | `purview-dlp` (Bastion) | [Start](../personas/dlp/README.md) |
| `insider-risk` | Insider Risk Management | `purview-insider-risk` (Veil) | [Start](../personas/insider-risk/README.md) |
| `investigations` | Data Security Investigations | `purview-investigations` (Trace) | [Start](../personas/investigations/README.md) |
| `security-copilot` | Security Copilot in Microsoft Purview | `purview-security-copilot` (Lumen) | [Start](../personas/security-copilot/README.md) |
| `communication-compliance` | Communication Compliance | `purview-communication-compliance` (Signal) | [Start](../personas/communication-compliance/README.md) |
| `compliance-manager` | Compliance Manager | `purview-compliance-manager` (Compass) | [Start](../personas/compliance-manager/README.md) |
| `lifecycle-records` | Data Lifecycle Management and Records Management | `purview-lifecycle-records` (Archive) | [Start](../personas/lifecycle-records/README.md) |
| `ediscovery` | eDiscovery | `purview-ediscovery` (Counsel) | [Start](../personas/ediscovery/README.md) |
| `audit` | Audit | `purview-audit` (Ledger) | [Start](../personas/audit/README.md) |
| `full-purview` | All eleven solutions | `dsecops-squad` | [Start](../personas/full-purview/README.md) |

## Initialize and select

From a checkout with Node.js 22 or later:

```text
node cli/index.js init <directory> --persona full-purview
```

Replace `<directory>` with the intended destination. From the installed project directory:

```text
node cli/index.js persona list
node cli/index.js persona switch dlp
node cli/index.js status
node cli/index.js skill list
node cli/index.js skill show dlp-simulation-pilot
node cli/index.js template list
node cli/index.js template copy dlp-simulation-acceptance .purview/dlp-acceptance.md
node cli/index.js doctor
```

The installed launchers also accept these commands: `.\dsecops-squad.cmd` on Windows or `./dsecops-squad.sh` on macOS/Linux. `node cli/index.js` is the cross-platform form. A template copy is a local planning artifact, not policy deployment.

Runtime generates the active roster from the catalog in `.squad`; do not hand-edit a roster to simulate remote provisioning. Switching changes the active local context, not service-side permissions or policies. Start a fresh conversation or explicitly reload the active roster after switching so an existing Copilot session does not continue under stale instructions.

## Offline first, tenant work second

```text
node cli/index.js env show
node cli/index.js env configure --tenant-id <GUID> --cloud commercial
node cli/index.js env validate
```

Replace `<GUID>` privately with the intended tenant ID. These commands manage local configuration; they do not prove authentication or cloud feature availability. Do not commit the generated config or `.purview/environment.json`. The default environment has `tenantId: null`, which keeps tenant work offline.

Local cloud metadata supports `commercial`, `gcc`, `gcc-high`, `dod`, and `china`. The bundled live helpers are **commercial-only**. Other-cloud metadata supports offline planning, not live helper parity; do not reuse commercial URLs for a sovereign tenant. The environment also records organization, data-residency assertions, licenses, policy owners, approval requirements, and notes. Treat these as operator-supplied metadata to verify, not service discovery.

Missing environment means the agents can help offline with synthetic designs and prompt-led setup, but cannot truthfully report tenant discovery. Git ignore does not stop Copilot/model/service processing of supplied context.

Launch the coordinator in a host that supports custom agents:

```text
copilot --agent dsecops-squad
```

Keep interactive permission prompts enabled. You can select a specialist by its exact agent name using the host's supported selector. If delegation is unavailable, the coordinator works inline under the specialist charter and clearly identifies that mode.

## Handoff packet

Send only purpose, active persona, tenant/cloud verification reference, UTC scope, pseudonymous entities, evidence references, known gaps, permitted next action, pending approvals, and the receiving file-backed agent name. Do not pass an entire case history or evidence export. Use [solution boundaries](solutions.md) before crossing from DSI to eDiscovery, from monitoring to enforcement, or from pseudonymous review to identity disclosure.
