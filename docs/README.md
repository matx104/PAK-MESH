# PAK-MESH knowledge base

The reasoning behind the mesh, the guides to run it, and the process to grow it — in markdown so anyone can fix it.
The public site is <https://matx104.github.io/PAK-MESH/>; the site summarises, this folder is the source of truth.

## How to read our labels

Every factual claim carries one of three labels:

| Label | Meaning |
|---|---|
| **verified** | A human read the primary source (the document, the firmware table, the store listing) on the date given. |
| **inferred** | Our reasoning from verified sources — arithmetic, interpolation, or application to Karachi. |
| **open** | Nobody knows yet. Usually a question for PTA. We say so instead of guessing. |

Regulatory content is **not legal advice**. PTA is the authority.

## Reading order

**New member** → [Start here (site)](https://matx104.github.io/PAK-MESH/#start) → [Etiquette and safety](guides/etiquette-and-safety.md) → [Emergency protocol](guides/emergency-protocol.md) → [Hardware on a budget](guides/hardware-on-a-budget.md) → [Troubleshooting](guides/troubleshooting.md)

**Maintainer** → [Onboarding runbook](guides/onboarding-runbook.md) → [Site data files](community/site-data-files.md) → [Governance](community/governance.md) → [Node registry](community/node-registry.md) → [Roadmap](community/roadmap.md)

**Want the reasoning** → [ADR 0001](decisions/0001-use-region-th-920-925-mhz.md) (the big one) → [0002](decisions/0002-longfast-preset-and-hop-limit.md) → [0003](decisions/0003-channel-scheme-member-primary-public-secondary.md) → [0004](decisions/0004-brand-pak-mesh-not-meshtastic-pakistan.md) → [0005](decisions/0005-static-site-on-github-pages.md) → [0006](decisions/0006-vetted-join-flow.md) → [0007](decisions/0007-mqtt-uplink-policy.md) (proposed)

**Growing the community** → [Outreach kit](community/outreach-kit.md) → [Chat setup](community/chat-setup.md) → [Directory listing checklist](community/directory-listing-checklist.md) → [Letter to PTA](community/pta-letter.md) → [Custom domain](community/custom-domain.md)

**Going deeper than this repo** → the chair's 31-chapter guide for Karachi: <https://omairaslam.com/lora/>

## Decisions (ADRs)

| # | Title | Status |
|---|---|---|
| 0001 | [Use region TH, 920–925 MHz, slot 16](decisions/0001-use-region-th-920-925-mhz.md) | accepted |
| 0002 | [LongFast preset, hop limit 3](decisions/0002-longfast-preset-and-hop-limit.md) | accepted |
| 0003 | [Channel scheme: member primary, public secondary](decisions/0003-channel-scheme-member-primary-public-secondary.md) | accepted |
| 0004 | [The name is PAK-MESH, not "Meshtastic Pakistan"](decisions/0004-brand-pak-mesh-not-meshtastic-pakistan.md) | accepted |
| 0005 | [A static single-page site on GitHub Pages](decisions/0005-static-site-on-github-pages.md) | accepted |
| 0006 | [A vetted join flow](decisions/0006-vetted-join-flow.md) | accepted (amended 2026-12-23: public WhatsApp group) |
| 0007 | [MQTT uplink policy (map presence)](decisions/0007-mqtt-uplink-policy.md) | **proposed** |

Superseding an ADR: copy the format, mark the old one `Status: superseded by NNNN`, leave it in place.

## Guides

| Guide | For |
|---|---|
| [Emergency protocol](guides/emergency-protocol.md) | every member — read before you need it |
| [Onboarding runbook](guides/onboarding-runbook.md) | maintainers handling join requests |
| [Hardware on a budget](guides/hardware-on-a-budget.md) | anyone about to spend money |
| [Antennas and placement in Karachi](guides/antennas-and-placement-in-karachi.md) | anyone placing a node or a relay |
| [Radio rules and PTA notes](guides/radio-rules-and-pta-notes.md) | the regulatory picture and the letter to PTA |
| [Etiquette and safety](guides/etiquette-and-safety.md) | every member |
| [Troubleshooting](guides/troubleshooting.md) | every member |

## Community

| Document | For |
|---|---|
| [Roadmap](community/roadmap.md) | where we are and what "done" means per phase |
| [Governance](community/governance.md) | roles, decisions, conflict, succession |
| [Node registry](community/node-registry.md) | the `data/nodes.json` schema and privacy rules |
| [Site data files](community/site-data-files.md) | schemas for news, events, firmware, gallery, tested hardware |
| [Chat setup (Discord)](community/chat-setup.md) | whoever runs the server |
| [Outreach kit](community/outreach-kit.md) | talks and workshops at universities and clubs |
| [Directory listing checklist](community/directory-listing-checklist.md) | getting listed in Meshtastic, MeshAtlas, Reddit |
| [Letter to PTA](community/pta-letter.md) | ready to send; awaiting the chair's signature |
| [Custom domain and email](community/custom-domain.md) | runbook for `pak-mesh.pk` |

## Reference

- [Sources](sources.md) — every reference, what it supports, when we last checked.
- [Contributing](../CONTRIBUTING.md) · [Code of Conduct](../CODE_OF_CONDUCT.md) · [Security](../SECURITY.md) · [AGENTS.md](../AGENTS.md)

## Contributing a page

1. Copy this skeleton:

```markdown
# Title

**Audience:** who this is for.
**One-line summary:** the takeaway.

## Body

> Claim *(label — source, date)*.

## References
```

2. Link it from this index (and from the site's Knowledge base section if it's for members).
3. Label every claim. Cite `sources.md` or add the source there.
4. No keys, QR codes, or precise locations. Ever.
5. Open a PR. Small edits can be made with GitHub's web editor. CI runs the static checks and the site checks on every PR.
