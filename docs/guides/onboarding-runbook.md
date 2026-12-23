# Onboarding runbook

**Audience:** the volunteer handling join requests this week.
**Goal:** an approved applicant is on the member channel and hearing traffic within a week of asking.

This is the maintainer's side of [ADR 0006](../decisions/0006-vetted-join-flow.md). The applicant's side is the
eight-step guide at <https://matx104.github.io/PAK-MESH/#start>.

## 0. Before your first shift

- [ ] You have the current **member-channel QR and share link** (from the chair). Never paste either into GitHub, the
      site, or a public chat.
- [ ] You have admin rights in the Discord server and are a WhatsApp group admin, so you can create invites.
- [ ] You've read [Etiquette and safety](etiquette-and-safety.md) — you'll be enforcing it gently.
- [ ] You've saved the reply template (below) as a snippet.

## 1. Triage the inbox (daily, 5 minutes)

FormSubmit emails arrive with the subject `New PAK-MESH join request`. Check:

| Signal | Action |
|---|---|
| Real name, sensible area, complete sentences | Approve — send the welcome pack. |
| "Completely new" + "None yet" for hardware | Approve; offer a 15-minute call before they buy anything. |
| Hardware says 433 MHz / "Ra-01" / "Ra-02" anywhere | Approve, but lead with the band warning — they need the 868/915 MHz variant. |
| Wants to host a rooftop relay | Approve; loop in whoever owns relay siting (see [Antennas and placement](antennas-and-placement-in-karachi.md)). Flag it in the maintainers' chat the same day. |
| gibberish, a link-only message, a foreign SEO pitch | Ignore. Do not reply. |
| Anything that reads like a business or an ISP | Forward to the chair before replying (we're private and non-commercial — see the PTA notes). |

**Target:** reply within **3 days**. If you can't, say so in the maintainers' chat so someone else does.

## 2. Send the welcome pack

Copy, fill the brackets, send by email (reply-to works — the form sets it to their address). If they left a WhatsApp
number, a short "sent you an email" nudge is welcome.

```
Subject: Welcome to PAK-MESH — your member channel and next steps

Hi [name],

Great to have you. PAK-MESH is a volunteer-run LoRa text mesh in Karachi; we're in a
successful proof-of-concept phase and you're joining the pilot cohort.

1. Chats
   WhatsApp (public group, also linked on the site): https://chat.whatsapp.com/IQjiNSfni8e1m86p2GLKcP
   Discord: [invite, if configured in js/config.js]

2. Member channel — scan this QR in the Meshtastic app and choose REPLACE (not Add)
   [attach QR]
   Share link (same thing): [link]
   Keep this private. It's what "member" means. Don't post it anywhere public.

3. Radio settings — every node on PAK-MESH uses exactly these
   Region TH · Frequency slot 16 (923.875 MHz) · Preset LongFast · Power 20 dBm
   (stock antenna; 16 dBm @ 8 dBi, 13 dBm @ 11 dBi) · Role CLIENT (relays CLIENT_BASE)
   · Override duty cycle OFF

4. The guide, in eight steps (about 15 minutes once you have a board):
   https://matx104.github.io/PAK-MESH/#start

5. Before you buy: get the 868/915 MHz variant. Never 433 MHz — it can't reach our band.
   Hardware notes: https://matx104.github.io/PAK-MESH/#hardware

You're in [area]. [If known: "There's a relay around [coarse area], so a window facing it
should hear us."] If you'd like a hand for the first flash, reply and we'll set up a call.

Two rules that keep everyone safe: no real names, numbers or addresses on the public
channel, and exact position only on the member channel.

— [your name], PAK-MESH
```

## 3. Add them to the registry

Once they're on air, add their node to `data/nodes.json` (schema in [Node registry](../community/node-registry.md)):
short name, role, **coarse area only**, status `active`. Ask them to confirm the entry — never guess a location.

## 4. First-week check-in (day 5–7)

A single message in the member chat: *"How's the node behaving? Hearing anything?"* Common fixes are in
[Troubleshooting](troubleshooting.md). If nothing works after one round, offer a screenshare.

## 5. Monthly drill

Once a month, the maintainers' chat posts a drill time. Everyone sends one message on the member channel and
acknowledges one. Log who participated; nudge who didn't. This is how we find dead relays before a real outage does.

## Handling problems

- **A member posts the QR publicly.** Ask them to delete it, then rotate the key ([ADR 0003 §Key rotation](../decisions/0003-channel-scheme-member-primary-public-secondary.md)).
- **A member uses a real name or exact position on the public channel.** DM them once, kindly, with the reason. Second
  time: the chair.
- **A member causes interference or breaks the radio plan deliberately.** Chair decides; see [Governance](../community/governance.md).
- **Someone wants to leave.** Remove from chats, remove their node from the registry with their consent, done. No key
  rotation needed unless they were removed for cause.

## Data handling

Form emails contain the applicant's details. Keep them in the maintainers' inbox only; don't copy them into docs,
issues, or the registry beyond short name + coarse area. If someone asks to be forgotten, delete the email and the
registry row.
