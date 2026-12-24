# Chat setup (Discord)

**Audience:** whoever creates and administers the PAK-MESH Discord server.
**Principle:** the public chat is the front door; the member-channel QR code is not in it. Keys go by DM, from a
maintainer, after the join form ([ADR 0006](../decisions/0006-vetted-join-flow.md)).

The WhatsApp group is the open day-to-day chat today. Discord is for voice screenshares during setup, longer
threads, and the non-expiring invite the Meshtastic local-groups listing wants ([checklist](directory-listing-checklist.md)).

## 1. Create the server

- Server name: **PAK-MESH** (not "Meshtastic Pakistan" — [ADR 0004](../decisions/0004-brand-pak-mesh-not-meshtastic-pakistan.md)).
- Icon: `assets/logo-512.png` from this repo.
- Description: *"PAK-MESH — Pakistan's community LoRa mesh, based in Karachi. Independent community; not affiliated
  with Meshtastic LLC."*

## 2. Channels

| Channel | Purpose | Who can post |
|---|---|---|
| `#welcome` | Rules, how to join, link to the site | maintainers |
| `#announcements` | Firmware updates, drill dates, key rotations (date + instructions) | maintainers |
| `#setup-help` | "It says UNSET", pairing, flashing — the busy one | everyone |
| `#nodes-and-coverage` | "Heard you from Clifton, SNR −8" | everyone |
| `#relay-hosts` | Siting, power, weatherproofing | relay hosts + maintainers |
| `#site-and-docs` | GitHub notifications for the repo; doc fixes | everyone |
| `#off-topic` | Everything else | everyone |

Voice: `Setup screenshare` (one), `Monthly drill` (one).

## 3. Roles

| Role | Given to | Permissions |
|---|---|---|
| **Member** | Anyone who has joined (auto via onboarding) | Post in member channels |
| **Node operator** | Has a node on the registry | Nothing extra — a badge |
| **Relay host** | Hosts a `CLIENT_BASE` relay | Access to `#relay-hosts` |
| **Maintainer** | Handles join requests, docs | Manage channels, messages, roles |

Keep the role list short. Badges are motivation; permissions are risk.

## 4. Onboarding gate

- Turn on **Community** features → **Onboarding** with one question: *"Have you read the rules? (yes)"* and the
  `#welcome` rules: no keys, no precise locations, no real names on the public radio channel, Code of Conduct applies.
- **Membership Screening** is enough. Don't gate the Discord behind the join form — the join form gates the *member
  channel*, not the chat.
- The invite link on the site must be **non-expiring** (`#welcome` → Edit invite link → "Set this link to never expire").
  Paste it into `js/config.js` (`channels.discord`); the site shows Discord automatically.

## 5. Sharing the member-channel QR

- **Never in a channel.** Always a DM, from a maintainer, after the welcome-pack step of the
  [onboarding runbook](../guides/onboarding-runbook.md).
- If a QR leaks: delete it, then rotate the key ([ADR 0003](../decisions/0003-channel-scheme-member-primary-public-secondary.md)).

## 6. Bots (optional, keep it light)

- **GitHub → Discord** webhook into `#site-and-docs` (repo Settings → Webhooks → Discord). Free, no bot user.
- Avoid moderation bots that read message content. Discord's built-in AutoMod (blocked words, mention spam) is enough.

## 7. Moderation

- Follow the [Code of Conduct](../../CODE_OF_CONDUCT.md) ladder: correction → warning → temporary ban → permanent ban.
- Slow-mode in `#setup-help` during an incident (see the [Emergency protocol](../guides/emergency-protocol.md)).
- Removal from Discord ≠ removal from the member channel; the chair decides both.

## 8. Checklist

- [ ] Server created, named PAK-MESH, icon set
- [ ] Channels and roles as above
- [ ] Community + onboarding + membership screening on
- [ ] Non-expiring invite created → `js/config.js` → site deploy
- [ ] GitHub webhook into `#site-and-docs`
- [ ] AutoMod on
- [ ] `#welcome` rules written, with a link to the join form and the eight-step guide
