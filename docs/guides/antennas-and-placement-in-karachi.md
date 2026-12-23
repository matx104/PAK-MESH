# Antennas and placement in Karachi

**Audience:** anyone placing a node, especially on a roof.
**One-line summary:** *height beats power.* A €3 node on a high roof outperforms a more powerful one at street level.

Range figures are **planning estimates** from the chair's guide *(inferred from published documentation and community
write-ups, not field tests in Karachi — treat as rough)*. Real coverage is decided by your street.

## What to expect (planning estimates)

| Link | Estimate |
|---|---|
| Handheld ↔ handheld, both at street level | ≈ 0.3–1.5 km |
| Roof node ↔ handheld in dense blocks | ≈ 1–2 km, sometimes 3 km |
| One end on a high roof with a clear view | perhaps 3–10 km |
| Each extra hop | multiplies reach — and traffic |

Karachi is dense, reinforced-concrete-heavy and flat with few tall natural features, so **building height** is the
variable you can actually control. *(inferred)*

## Placing a handheld node

- Window sill, upper floor, antenna vertical and clear of metal grills. A window facing your nearest relay beats a
  "better" room on the other side of the building.
- On your person: the radio on the outside of a bag, not in a pocket next to a phone.
- Don't lie the antenna flat against a metal surface; don't wrap the cable around the board.

## Placing a rooftop relay (role `CLIENT_BASE`)

1. **Get the owner's permission in writing** (a chat message is fine). Rooftop hosting is a gift; treat it as one.
2. **Role → `CLIENT_BASE`.** Relays advertise a fixed position and prefer elevated siting; handhelds stay `CLIENT`.
3. **Antenna:** 3 dBi omni on a short mast is the sweet spot. 8 dBi if you have clear line of sight over several km —
   and **set power to 16 dBm** (11 dBi → 13 dBm).
4. **Weatherproofing:** an outdoor box (the chair's guide has a build chapter) with the antenna connector sealed and a
   drip loop in the cable. Karachi's coastal air is hard on bare connectors — seal them *(general practice; inferred for
   Karachi)*.
5. **Power:** mains with a small UPS or a power bank that passes-through, or solar + cell. Test it during a real
   load-shedding slot.
6. **Lightning:** monsoon storms are real. Unplug the antenna lead during a storm if the mast isn't bonded; mount
   below the building's lightning rods, never as the highest point *(general safety practice — not engineering advice)*.
7. **Record it:** coarse area only, in `data/nodes.json`, with the owner's consent. No coordinates.

## Before you climb: a site survey that costs nothing

1. Put the node where you *think* it should go, with a power bank.
2. Walk the street with a second node and a phone; watch the Nodes list and signal (SNR/RSSI).
3. Move the first node a metre — window to window, sill to shelf — and repeat. Small moves matter more than antenna
   upgrades at this stage.
4. Use the Android app's **signal survey** (heatmap while you walk) if you have it.

## What *not* to do

- Don't raise transmit power to fix a placement problem — you'll exceed the ERP limit and still have a placement problem.
- Don't put a relay on a roof you haven't got permission for.
- Don't publish the relay's address. "Clifton" is fine; a pin is not.

## References

- Chair's guide: [Antennas and placement](https://omairaslam.com/lora/antennas.html) · [A rooftop or solar relay](https://omairaslam.com/lora/level-4.html) ·
  [An outdoor box](https://omairaslam.com/lora/outdoor-box.html) · [Power and batteries](https://omairaslam.com/lora/power.html)
- [ADR 0001 — region and power table](../decisions/0001-use-region-th-920-925-mhz.md)
