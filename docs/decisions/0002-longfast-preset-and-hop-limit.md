# ADR 0002: LongFast preset, hop limit 3

| | |
|---|---|
| **Status** | Accepted — 2026-12-23 |
| **Depends on** | [0001 Region TH, slot 16](0001-use-region-th-920-925-mhz.md) |
| **Revisit trigger** | see *When we revisit* |

## Context

A Meshtastic **modem preset** is a named bundle of bandwidth, spreading factor (SF), coding rate and preamble. Every
node on a channel must use the same preset or they simply cannot decode each other. Slower presets (higher SF) reach
further but hold the air for longer per packet, so as a mesh grows, collisions rise.

Presets available on our firmware line *(figures from the chair's guide, read Dec 2026 — verified)*:

| Preset | Bandwidth / SF | Data rate | Link budget |
|---|---|---|---|
| **LongFast (default)** | 250 kHz / SF11 | ≈ 1.07 kbps | 153 dB |
| MediumSlow | 250 kHz / SF10 | ≈ 1.95 kbps | 150.5 dB |
| MediumFast | 250 kHz / SF9 | ≈ 3.52 kbps | 148 dB |
| ShortFast | 250 kHz / SF7 | ≈ 10.9 kbps | 143 dB |
| ShortTurbo | 500 kHz / SF7 | ≈ 21.9 kbps | 140 dB |

Each SF step is worth about 2.5 dB of reach. Link budgets assume 22 dBm; subtract the difference if you transmit less
(most of us set 20 dBm, so −2 dB). Meshtastic's own guidance, as summarised in the guide, is to leave LongFast once a
mesh passes **about 60 nodes**, favouring MediumFast or MediumSlow for dense city meshes.

**Hop limit**: the number of relays a message may use. Default 3, maximum 7; 3 relays = four radio links end to end.

Karachi-specific constraints *(inferred)*: dense reinforced-concrete construction, street-level range of roughly
0.3–1.5 km between handhelds, and a membership measured in tens, not hundreds. Airtime is also capped by TH's 10 %
hourly duty cycle, so a preset that hogs airtime costs more here than in regions without a cap.

## Decision

- **Preset: `LongFast`** on every node, including rooftop relays.
- **Hop limit: `3`** (the default). Do not raise it without a decision record.
- **Bandwidth, coding rate, preamble**: whatever the preset sets — do not override individually.

## Reasoning

1. **Compatibility beats optimisation at our size.** LongFast is the firmware default, so a newcomer who flashes a board
   and sets region TH is already on our preset before they touch anything else. Every deviation is a support ticket.
2. **Range is our binding constraint, not capacity.** With tens of nodes, the air is mostly idle; the 3 dB extra reach
   over MediumFast is worth more than the unused capacity.
3. **Duty cycle.** TH's 10 % cap already bounds our aggregate airtime; a faster preset would not buy us much and
   would shrink coverage.
4. **Hop limit 3** is enough for the pilot (handheld → relay → handheld → relay) and limits the cost of flooding. Every
   extra hop multiplies traffic for the whole mesh.

## Consequences

- New nodes need zero preset configuration — the default is right.
- A node set to any other preset (e.g. ShortTurbo, which is 500 kHz wide) is invisible to the mesh, with no error shown.
- Public LongFast traffic from non-members on slot 16 is mutually readable, which helps discovery.

## When we revisit

Open a new ADR that supersedes this one if **any** of these holds for two consecutive monthly drills:

- More than ~60 active nodes in one district.
- Median delivery time for a 2-hop message exceeds ~30 s, or acknowledged-rate on channel messages falls below ~70 %
  during a drill.
- Members routinely hit the duty-cycle limit during normal use (a sign we need *slower*, not faster — MediumSlow is the
  next step down in airtime cost at SF10).

Changing the preset requires **a coordinated migration**: pick a date, announce in the member chat, switch relays first,
then handhelds. Nodes that miss the switch are invisible until they update.

## References

- Chair's guide, *Meshtastic* — preset table and hop behaviour: <https://omairaslam.com/lora/level-2.html>
- Chair's guide, *How LoRa works, simply* — SF/range trade-off: <https://omairaslam.com/lora/how-it-works.html>
