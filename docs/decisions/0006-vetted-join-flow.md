# ADR 0006: A vetted join flow

| | |
|---|---|
| **Status** | Accepted — 2026-12-23 |
| **Related** | [0003 Channel scheme](0003-channel-scheme-member-primary-public-secondary.md) · [Onboarding runbook](../guides/onboarding-runbook.md) |

## Context

The member channel key (ADR 0003) is only as good as the membership. An open invite link makes "member" meaningless
and makes key rotation constant. At the same time, the community is small and friendly, and nobody wants a bouncer at
the door. We need the lightest process that still lets a volunteer *see* who is joining and *help* them succeed.

Pakistan's context matters: WhatsApp is the default group chat for most people, Discord for hobbyists; many newcomers
will have never flashed a board; and spam bots flock to any public form.

## Decision

**The join form on the site is the single front door.** Chat invites and the member-channel QR are sent *after* a
volunteer has read the request.

What the form asks (and why):

| Field | Why |
|---|---|
| Name, email (required) | Who and how to reply. |
| City + area/neighbourhood | Lets us guess who might hear them and which relay to point them at. Coarse only. |
| WhatsApp number (optional) | Many people prefer it; never published. |
| Experience level | Shapes the reply — a first-timer gets an offer of a call. |
| Hardware owned/planned | Catches "I bought a 433 MHz board" before it becomes a sad afternoon. |
| Ways to help (optional) | Surfaces rooftop hosts, translators, developers without a second form. |
| Free text | Roof height, interests, questions. |
| Consent | States it's a volunteer community, not an emergency service, and how data is used. |

**What an approved applicant receives** (template in the runbook): the chat invites, the member-channel QR with
"scan with **Replace**", the settings card (TH · slot 16 · LongFast · 20 dBm · CLIENT), a link to the eight-step
guide, and an offer of help.

## Reasoning

- **Two minutes of volunteer time buys key hygiene.** Compared with rotating a leaked key across the whole mesh,
  reading a form is cheap.
- **The form doubles as triage.** Area and hardware fields turn a cold message into a warm hand-off.
- **It's still welcoming.** Nobody is interviewed; the reply is an invitation. The vetting is "is this a person who
  wants to join a radio mesh?" — a bar bots fail and humans clear.
- **Honeypot + validation + a third-party filter** keep spam out of the maintainer's inbox without a CAPTCHA wall.

## Consequences

- Approval latency depends on volunteers (target: within a few days; stated on the page).
- Submissions go through FormSubmit to the maintainers' email; nothing is stored on the site. Applicants are told so.
- The form is the only way to get the member QR. The public LongFast channel remains open to anyone for discovery.
- The GitHub issue templates are for site problems and suggestions — explicitly *not* for join requests.

## Amendment — 2026-12-23: a public WhatsApp group

A public WhatsApp group invite (`chat.whatsapp.com/…`) is linked from the site's Join page and footer via
`js/config.js`. It is the **open front door for chat** — anyone may join it. This does not change what is gated:
the **member-channel QR code is still only sent through the join form**. Discord, when configured, follows the same
rule. The group should be treated as semi-public: no keys, no precise locations, no personal data in it.

## Alternatives considered

- **Open Discord/WhatsApp invite on the site.** Rejected: key would be public within days; spam.
- **Discord as the only door.** Rejected: excludes the WhatsApp majority and non-hobbyists.
- **Automatic approval (bot sends QR on form submit).** Rejected for now: no triage, bots get keys. Could be added
  later for low-risk applicants once the community is larger.
- **Paid membership.** Rejected: volunteer, non-commercial — this also keeps us inside the SRD framework's
  non-commercial framing.

## References

- [Onboarding runbook](../guides/onboarding-runbook.md) — the maintainer's side of this flow
- [SECURITY.md](../../SECURITY.md) — what may never be published
