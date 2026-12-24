# ADR 0007: MQTT uplink policy (map presence)

| | |
|---|---|
| **Status** | **Proposed** — awaiting the chair's decision. Nothing is uplinked today. |
| **Related** | [0001 Region & power](0001-use-region-th-920-925-mhz.md) · [0003 Channel scheme](0003-channel-scheme-member-primary-public-secondary.md) · [Node registry](../community/node-registry.md) · [SECURITY.md](../../SECURITY.md) |

## Context

The public maps ([MeshMap.live](https://meshmap.live/), the [Meshtastic node map](https://meshtastic.liamcottle.net/))
only show nodes that forward their position to a public **MQTT** server over the internet. **Most PAK-MESH nodes do not
uplink**, so the map of Karachi looks empty even though the mesh is live. We say so on the site, but a blank map is a
poor first impression, and directory listings (Meshtastic, MeshAtlas) ask for *evidence of current activity*.

Meshtastic has a dedicated **map reporting** feature: a node can publish a position report at a chosen **precision**
(number of decimal places) and interval to MQTT, separately from normal traffic. The uplink goes via a phone or a
Wi-Fi-connected node with internet — it is not off-grid, and it moves data from the mesh to a third-party server.

Tensions:

- **Privacy.** Positions are the most sensitive thing we hold. [SECURITY.md](../../SECURITY.md) forbids publishing
  precise node locations.
- **Ethos.** The mesh's value is that it works without the internet. Uplinking doesn't change radio behaviour, but it
  normalises internet dependence for "status".
- **Discoverability.** A single dot on the map says "someone is here" to every curious visitor.
- **Regulatory.** Uplinking doesn't change what we transmit on 920–925 MHz. No new radio question is raised
  *(inferred)*.

## Decision (proposed)

1. **One beacon relay** owned by the maintainers may uplink a **map report** with precision reduced to about
   **2 decimal places (≈ 1 km)** at a modest interval, so the map shows *presence in Karachi*, not anyone's address.
2. **Members do not uplink by default.** A member may opt in for their own node, under the same precision cap, after
   saying so in the registry. Opting in is never a condition of membership.
3. **No channel traffic is uplinked.** Only position/map reports. No `Map Report` of telemetry beyond what the feature
   needs.
4. The beacon node is listed in `data/nodes.json` with `role: CLIENT_BASE`, `area` = city district only, and
   `notes: "public map beacon"` so everyone knows which node it is.
5. The site's map caption is updated to say: *"One PAK-MESH beacon reports its approximate position; member nodes do
   not."*

## Reasoning

- **One dot, zero exposure.** A 1 km-precision position in a city of 20 million tells a stranger nothing useful and a
  visitor everything they need.
- **Opt-in keeps consent real.** Members who want to appear can; nobody is mapped without saying so.
- **Traffic stays off the internet.** The encrypted member channel is the point of ADR 0003; uplinking it would undo it.
- **It answers the directories.** "Evidence of activity" becomes a screenshot of a map with a dot and a timestamp.

## Consequences (if accepted)

- The map page stops looking empty; expectations on the page are adjusted.
- One more device for maintainers to keep online (a relay that is also the beacon).
- We must confirm the app's exact precision setting before enabling it (see *Open questions*).
- If a future Meshtastic version changes what map reports contain, this ADR is revisited.

## Alternatives considered

- **No uplink at all (status quo).** Safest; costs us the map and the easy "evidence". Rejected as a permanent choice,
  kept as the default until the chair decides.
- **Every node uplinks at full precision.** Rejected outright: violates SECURITY.md.
- **Screenshot of a node list as evidence, no uplink.** Possible; weak evidence for a stranger. Kept as a fallback if
  the chair declines the beacon.

## Open questions

| Question | Status | How to resolve |
|---|---|---|
| Exact app name and range of the map-report precision setting | **open** | Check the current app's LoRa/Position settings; record here. |
| Whether map reports are encrypted so only the map service can read them | **inferred** (the feature is designed that way) | Confirm in the Meshtastic docs before enabling. |
| Minimum sensible interval that keeps the dot "fresh" without chatter | open | Try 15 min; adjust. |

## Migration (if accepted)

1. Maintain confirm the precision setting; update this ADR.
2. Maintain configure the beacon relay; add it to the registry with the `public map beacon` note.
3. Site: update the map caption (one line in `index.html`).
4. Announce in the member chat; members may opt in by PR to `data/nodes.json` (`"uplink": true`).

## References

- MeshMap.live about/sources — <https://meshmap.live/about/>
- Meshtastic documentation (MQTT and map reporting) — <https://meshtastic.org/docs/>
- [Directory listing checklist](../community/directory-listing-checklist.md)
