# Emergency protocol

**Audience:** every member. Read it once now; during an outage there will be no time to read anything.
**One-line summary:** *life first, short messages, scheduled check-ins, one coordinator per area.*

> PAK-MESH is **not** an emergency service. If you can reach **15** (police), **1122** (rescue) or **115** (Edhi),
> call them first. The mesh is for when nothing else works, and for neighbours helping neighbours.

## Why we need a protocol at all

The mesh has two hard limits that bite exactly when everyone wants to talk *(verified — firmware limits; see
[ADR 0001](../decisions/0001-use-region-th-920-925-mhz.md) and [ADR 0002](../decisions/0002-longfast-preset-and-hop-limit.md))*:

1. **Duty cycle.** Region TH stops a node after **10 % airtime per hour** — about six minutes of transmitting. A
   flood of chatter can silence a node for the rest of the hour, including when it matters.
2. **Slow air.** LongFast carries about 1 kbit/s. Every message is repeated by every node up to three hops. Two hundred
   people "just checking in" at once is a jam, not a check-in.

So the protocol is mostly about **when not to send**.

## Message formats (keep them Latin and short)

| Purpose | Format | Example |
|---|---|---|
| Check in | `CHK <SHORT> <AREA> OK` or `CHK <SHORT> <AREA> NEED <thing>` | `CHK CLF3 CLIFTON NEED WATER` |
| Power status | `PWR <AREA> ON\|OFF <HH:MM>` | `PWR GULSHAN OFF 1840` |
| Mobile network | `NET <AREA> UP\|DOWN` | `NET CLIFTON DOWN` |
| Roads / flooding | `ROAD <NAME> BLOCKED\|CLEAR` | `ROAD SHAHRAH-E-FAISAL BLOCKED` |
| Relay health (relay owners) | `RELAY <NAME> UP\|DOWN` | `RELAY KHI-CLF-01 DOWN` |
| Broadcast info (coordinators) | `INFO <text>` | `INFO WATER TANKER AT MASJID X 1900` |
| Area summary (coordinators) | `SUM <AREA> <n>/<m> OK <k> NEED` | `SUM CLIFTON 6/8 OK 2 NEED` |
| Missed check-in (coordinators) | `MISS <SHORT> <AREA>` | `MISS CLF3 CLIFTON` |

`<SHORT>` is your node's 4-character short name (the one in the registry). `<AREA>` is your coarse area.

**Traffic priority, highest first:** (1) distress / medical, (2) safety check-ins, (3) infrastructure status,
(4) personal chat — keep (4) off the channel during an incident.

**Rules for content**

- No names of injured or missing people, no addresses, no phone numbers on the public channel.
- Mark anything you haven't seen yourself `UNCONFIRMED`. Rumours cost airtime and trust.
- Urdu is welcome but each letter costs two bytes (≈100 characters per message). Short Latin codes stretch the air.
- Need an acknowledgement? Ask for one. "Acknowledged" on a channel only means a neighbour relayed it.
- Important messages: send twice, about ten minutes apart.

## The hour: scheduled check-ins

Find your slot by the **first letter of your node's short name**:

| Minutes past the hour | Who transmits |
|---|---|
| :00 – :10 | short names starting A – F |
| :10 – :20 | G – M |
| :20 – :30 | N – S |
| :30 – :40 | T – Z |
| :40 – :60 | **Coordinators only** — summaries, replies, `INFO`. Everyone else listens. |

- Send your `CHK` once inside your slot. If nothing changed since last hour, you may stay silent.
- Relay owners (`CLIENT_BASE`) send `RELAY` status at :40 and otherwise stay off the air — their airtime is the mesh's.
- Coordinators post `SUM` at :45 and `INFO` as needed.

**Missed check-in.** After **two** missed slots, the coordinator posts `MISS <SHORT> <AREA>` and tries other means:
phone if the mobile network is back, or a visit by a nearby member **if it is safe**. Nobody drives through flood water
for a missed radio check-in.

## Before an incident

- [ ] Power bank charged (for node *and* phone); tested with the board attached.
- [ ] Node configured (TH · slot 16 · LongFast) with the member channel as primary.
- [ ] Printed card next to the node: settings, the formats above, your slot letter, your coordinator.
- [ ] Household plan agreed: who messages whom, in which slot, what "OK" means.
- [ ] Relay owners: UPS or solar tested during a real load-shedding slot; antenna and box weatherproofed; someone has
      physical access.
- [ ] Take part in the **monthly drill**. It is the rehearsal for this page.

## Special situations

- **A node hits the duty-cycle limit.** It goes quiet until the next hour. Nothing is broken. Send less.
- **Someone has a node but not the member channel.** Coordinators may post `INFO` on the public `LongFast` channel
  too, briefly, so non-members with stock nodes hear it.
- **A relay is down.** Handhelds fall back to one-hop neighbours. Move to a window facing the next-nearest relay.
- **Phone battery dead but node alive.** Nothing to do without the app unless you have a device with buttons
  (Canned Message module — see the chair's guide). Keep the phone charged first.

## After an incident

Post a short log in the member chat: who took part, which check-ins arrived and when, what failed. The maintainers
fold lessons into this page and the next drill.

## References

- [Etiquette and safety](etiquette-and-safety.md) · [Troubleshooting](troubleshooting.md) ·
  [Roadmap](../community/roadmap.md) (monthly drill)
- Chair's guide: [An emergency plan](https://omairaslam.com/lora/emergency-plan.html) · [Power and batteries](https://omairaslam.com/lora/power.html)
