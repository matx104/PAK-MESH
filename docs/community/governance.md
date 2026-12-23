# Governance

PAK-MESH is a volunteer community. This page is deliberately short: enough structure to make decisions stick, not
enough to need a lawyer.

## Roles

| Role | Held by | Responsible for |
|---|---|---|
| **Chair · Lead** | Omair Aslam | Radio plan, external representation (PTA, Meshtastic project, MeshAtlas), final call on contested decisions and on removals. |
| **Vice Chair · Vice President** | Anwaar ul Hassan | Acts for the chair; runs the monthly drill; owns the relay-siting list. |
| **Founder** | Muhammad Abdullah Tariq | Site, knowledge base, join-form inbox, registry. |
| **Founder** | Asad Haqqui | Outreach and member support. |
| **Maintainers** (any member) | appointed by the chair | Handle join requests ([runbook](../guides/onboarding-runbook.md)), edit docs, run relays. |

Role changes are announced in the member chat and recorded here by PR.

## How decisions are made

1. **Small stuff** (typo, link, price update, FAQ answer): anyone; open a PR.
2. **Operational stuff** (relay siting, onboarding tweaks, drill schedule): the responsible maintainer decides; mention
   it in the maintainers' chat.
3. **Radio-standard stuff** (band, slot, preset, hop limit, channel scheme, key rotation): needs a **decision record**
   in `docs/decisions/` (see [0001](../decisions/0001-use-region-th-920-925-mhz.md) for the format) and the chair's
   agreement. Changes ship with a **migration note** and a announced date.
4. **Community stuff** (removing a member, code-of-conduct enforcement, money): chair decides, after hearing the
   founders. Documented in the maintainers' chat; nothing personal goes in the repo.

**Consent, not votes.** We discuss in the chat until nobody objects; the chair calls it. If two founders disagree with
the chair, the decision waits a week and is re-discussed.

## Decision record format

```
NNNN-short-title.md
Status: proposed | accepted | superseded
Context → Decision → Reasoning → Consequences → Alternatives considered → References
```

Every ADR carries the **verified / inferred / open** labels from the [KB index](../README.md).

## Meetings

- **Monthly drill** (radio): one scheduled hour; everyone sends and acknowledges.
- **Monthly maintainers' check-in** (chat or voice, 30 min): join-request queue, relay health, open ADRs, roadmap
  exit criteria.

## Money

There is none, by design. If that changes (a shared relay, a domain), it gets its own page here with a ledger, and it
stays **non-commercial** — see the [PTA notes](../guides/radio-rules-and-pta-notes.md).

## Conflict

1. Assume good faith; talk privately first.
2. Code-of-conduct issues follow the [enforcement ladder](../../CODE_OF_CONDUCT.md).
3. Radio-plan disagreements: write the ADR, cite the source, let the labels do the arguing.
4. If a member must be removed: chair decides; the member is told why, privately; the key is rotated
   ([ADR 0003](../decisions/0003-channel-scheme-member-primary-public-secondary.md)).

## Succession

If the chair is unreachable for 60 days, the vice chair acts as chair. If no founder is active for 90 days, the
maintainers elect a chair from among themselves in the member chat and record it here.

## References

[Code of Conduct](../../CODE_OF_CONDUCT.md) · [Security & privacy](../../SECURITY.md) · [Roadmap](roadmap.md)
