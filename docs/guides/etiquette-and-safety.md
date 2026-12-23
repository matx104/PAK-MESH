# Etiquette and safety

**Audience:** every member. Two minutes of reading that save everyone grief.
The [Code of Conduct](../../CODE_OF_CONDUCT.md) applies over the air exactly as it does online.

## The three privacy rules

1. **No real names, phone numbers or addresses on the public channel.** The default public `LongFast` channel is readable
   by anyone with the default key — which is everyone. Node names are broadcast on your primary channel; that's why the
   member channel is primary (ADR 0003) and why, on the public channel, you're `KHI-Clifton-03` and nothing else.
2. **Exact position only on the member channel.** Set location precision per channel: low or off on public, exact
   (if you want) on member. Node IDs are always visible; assume *presence* is never secret.
3. **Never share the member QR or share link outside the member chat.** Not in a screenshot, not in a public Discord,
   not "just to a friend" — send them to the join form instead.

## Channel etiquette

| Do | Don't |
|---|---|
| Keep messages short — ~200 bytes each (≈100 in Urdu script; emoji are 4 bytes). | Flood the channel; every packet is repeated by every node up to 3 hops. |
| Say who you are and your coarse area when you join the chat. | Post precise locations, even yours. |
| Ask for a reply if a message matters — delivery is best-effort. | Assume "acknowledged" means a human read it. A channel ack only means a neighbour relayed it. |
| Use direct messages for anything personal. | Run commercial traffic, advertising, or anything that looks like a service. We're private and non-commercial. |
| Switch off Range Test and other periodic modules when done. | Leave test modes running overnight. |
| Help the newcomer who obviously hasn't set their region. | Mock anyone for a "basic" question. |

## Emergency use — the honest version

- **PAK-MESH is not an emergency service.** Call **15** (police), **1122** (rescue) or **115** (Edhi) first.
- What the mesh is good for: "power's out here, is it out there too?", "road X is flooded", "I'm OK" when the mobile
  network is down, and coordinating neighbours.
- What it is not good for: anything where minutes matter and the recipient isn't already on the mesh.
- Pre-agree **check-in times** with the people you care about. Store-and-forward is a history replay, not guaranteed
  delivery.

## Firmware and settings discipline

- Same **stable** firmware line as the rest of the mesh; no alphas without a decision.
- Same radio plan — [TH · slot 16 · LongFast](../decisions/0001-use-region-th-920-925-mhz.md). A node on another
  setting is invisible to us and may be transmitting where it shouldn't.
- Leave **Override Duty Cycle** and **licensed operator** off.
- Scan QR codes only from the maintainers. QR codes carry radio settings too.

## Over the air, the Code of Conduct applies

Harassment, doxxing, spam and abuse are not made acceptable by radio. Reports go to any founder or to
**muhammad.atx@gmail.com** (see the Code of Conduct's enforcement ladder: correction → warning → temporary ban →
permanent ban). Removing someone from the member channel means a key rotation — the chair decides when.

## References

- Chair's guide: [Privacy and security](https://omairaslam.com/lora/privacy.html) · [An emergency plan](https://omairaslam.com/lora/emergency-plan.html)
- [ADR 0003 — channel scheme and key rotation](../decisions/0003-channel-scheme-member-primary-public-secondary.md)
- [SECURITY.md](../../SECURITY.md)
