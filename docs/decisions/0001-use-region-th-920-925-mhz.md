# ADR 0001: Use region TH (920–925 MHz), slot 16

| | |
|---|---|
| **Status** | Accepted — 2026-12-23 |
| **Decision makers** | Omair Aslam (Chair), Anwaar ul Hassan, Muhammad Abdullah Tariq, Asad Haqqui |
| **Supersedes** | Nothing (first radio plan). Nodes on other settings should migrate — see *Migration*. |
| **Related** | [0002 LongFast & hop limit](0002-longfast-preset-and-hop-limit.md) · [0003 Channel scheme](0003-channel-scheme-member-primary-public-secondary.md) · [Radio rules & PTA notes](../guides/radio-rules-and-pta-notes.md) |

## Context

Meshtastic's firmware has **no region entry for Pakistan**, and its "region by country" page had no row for
Pakistan when the chair's guide read the source in November 2026 *(verified)*. Every operator therefore has to pick a
foreign region whose frequencies happen to sit inside a band Pakistan's regulator allows.

What the community was saying before this decision:

- Threads on r/MeshtasticPK and a Lahore note on r/PakistaniTech reported that local nodes commonly use **EU_868**
  (869.4–869.65 MHz) and treated PTA's LoRaWAN rules as separate *(reported by users; not verified against a source)*.
- MeshAtlas's directory listed only **The Things Network Pakistan (LoRaWAN)** — not a Meshtastic mesh *(verified,
  Dec 2026)*.

What PTA's framework actually says *(read in full from the 2022 text, Dec 2026; v1.4 of 18 Dec 2025 would not load,
so changes in it come from secondary reports)*:

| Band in PTA table | Power limit | Range PTA lists | Notes |
|---|---|---|---|
| 865–868 MHz | under 20 mW ERP, stop if it interferes with mobile networks | 10 m | too weak for a mesh |
| 920–925 MHz | up to **200 mW ERP**, stop if it interferes | 100 m | highest licence-free allowance |

- SRDs inside these limits may be used **without a licence** on a secondary, non-interference, non-protection basis.
- **Type approval** is a written condition of licence-free use; hobby boards almost certainly lack it.
- LPWAN *networks* on 920–925 MHz may use 1 W EIRP but need a PTA licence (Rs 1,000 to apply, Rs 100,000 to start,
  Rs 5,000/year per base station for five years in the 2022 text).
- No official statement either way on **encrypted traffic** over SRD links.

Which Meshtastic regions fit those bands *(region ranges, ceilings and duty cycles read from the firmware's region
table, Dec 2026 — verified)*:

| Region | Range | Firmware ceiling | Duty cycle | Fits PTA? |
|---|---|---|---|---|
| **TH** | 920–925 MHz | 27 dBm | **10 % per hour** | yes |
| TW | 920–925 MHz | 27 dBm | none | yes |
| IN / NP_865 | 865–867 / 865–868 MHz | 30 dBm | none | band allowed, but 20 mW / 10 m — useless |
| EU_868 | 869.4–869.65 MHz | — | — | **no — outside every listed band** |
| US | 902–928 MHz, default 906.875 MHz | — | — | **no — overlaps the 900 MHz mobile band (880–915 / 925–960 MHz)** |

The boards sold in Pakistan as "868/915 MHz" (Heltec V3.4, RFM95 modules) tune to 920–925 MHz *(verified by the
chair's guide, Dec 2026)*. Boards sold as "915 MHz" may arrive pre-set to **US** *(inferred)*.

## Decision

**Every PAK-MESH node uses region `TH`, frequency slot `16` (923.875 MHz), with transmit power set by hand for the
antenna fitted.**

| Setting | Value | Why |
|---|---|---|
| Region | `TH` | Sits exactly inside PTA's 920–925 MHz band; its 10 % duty-cycle cap keeps our airtime low — the more cautious of the two regions that fit. |
| Frequency slot | `16` → 923.875 MHz | By our arithmetic the default public LongFast channel lands here on TH, so members can also hear non-members. Slot 20 is avoided: it ends at 925 MHz where a mobile band begins. *(inferred from the region table)* |
| Transmit power | 20 dBm stock antenna · 16 dBm @ 8 dBi · 13 dBm @ 11 dBi | Keeps ERP ≤ 200 mW after counting antenna gain. `0` means "firmware maximum", not zero — never leave it. |
| Override duty cycle | off | The 10 % cap is a feature. |
| Device role | `CLIENT` (handhelds) · `CLIENT_BASE` (rooftop relays) | Relays announce a fixed position and prefer the roof; everything else stays a plain client. |

Slot arithmetic for the record: slot *N* on TH with LongFast (250 kHz) is centred on `920.125 + 0.25 × (N − 1)` MHz.
Slot 16 → 920.125 + 3.75 = **923.875 MHz**. Unless the slot is set by hand the firmware derives it from the primary
channel's name, so two nodes with different primary channels sit on different frequencies with no error shown.

## Consequences

**Positive**

- One band, one slot, one preset → any member can hear any other member out of the box.
- We stay inside the highest licence-free allowance PTA lists, with a firmware-enforced duty-cycle cap.
- Members can still reach non-members on the public LongFast channel because slot 16 is where that channel lands.

**Negative / costs**

- Nodes previously set to EU_868 or US must be reflashed and reconfigured (see *Migration*).
- We depend on a foreign region (`TH`) — if a future firmware changes TH's boundaries or duty cycle, we must re-check.
- The regulatory questions below remain open regardless of which band we pick.

## Alternatives considered

- **EU_868 (868 MHz)** — what forum threads recommend. Rejected: 869.4–869.65 MHz is not inside any band in PTA's
  SRD table. "Everyone uses it" is not a licence.
- **US (915 MHz)** — rejected outright: it transmits inside Pakistan's licensed 900 MHz mobile band.
- **IN / NP_865** — inside a PTA band, but under 20 mW with a listed range of 10 m. Cannot carry a mesh.
- **TW** — identical frequencies to TH with no duty-cycle limit. Rejected as the less cautious choice; would be
  reconsidered only if the 10 % cap proves to be a real constraint for relays.
- **433 MHz hardware** — not an SRD row we can use; boards cannot tune to 920–925 MHz. Excluded at purchase.
- **MeshCore / Reticulum / custom firmware** — no region table and no built-in power or duty-cycle limits; every
  operator sets frequency and power by hand. More regulatory risk for the same band, and a smaller local community.
  Revisited in the chair's guide (Levels 5–6) as a later option.
- **Wait for PTA clarity before transmitting** — rejected as a group decision: the proof of concept is already
  successful and operates inside the published limits; the open questions are being pursued in parallel (below).

## Open questions (and what we're doing about them)

| Question | Status | Action |
|---|---|---|
| Does a private, non-commercial text mesh count as an SRD, or does it need anything more? | **open** | Ask PTA in writing; keep the reply on file. |
| Is encryption permitted on SRD links? | **open** | Include in the same letter. If the answer is no, Meshtastic can run unencrypted at the cost of all privacy. |
| Do hobby boards need type approval for personal use / small quantities? | **open** | Ask PTA's type-approval office; don't claim otherwise. |
| Do the "maximum allowable range" figures (100 m) bind a mesh that links homes kilometres apart? | **open** | Ask. Keep the network private and non-commercial meanwhile. |
| What did framework v1.4 (Dec 2025) change? | **partly inferred** | Obtain the full text; update this ADR and the PTA notes. |

Template letter and the full list of questions: [Radio rules and PTA notes](../guides/radio-rules-and-pta-notes.md).

## Migration (for a node on other settings)

1. In the app, **Region → TH**. The node stops transmitting until this is set if it was `UNSET`.
2. **Frequency slot → 16** (type the number).
3. **Transmit power →** a number from the table above for your antenna. Never `0`.
4. **Override duty cycle → off.** Leave "licensed operator" off.
5. Re-add the member channel with **Replace** (see [0003](0003-channel-scheme-member-primary-public-secondary.md)).
6. Confirm the frequency shown next to the slot is **923.875 MHz**.
7. If the board was ever set to `US`, do a **full erase** and reflash first — it wipes stale keys and pairings too.

## References

- Chair's guide, *Radio rules in Pakistan* — <https://omairaslam.com/lora/rules.html> (read Dec 2026)
- Chair's guide, *Meshtastic* (setup steps, presets) — <https://omairaslam.com/lora/level-2.html>
- PTA, *Regulatory Framework for Short Range Devices and Terrestrial IoT Services*, v1.4, 18 Dec 2025 —
  <https://www.pta.gov.pk/assets/media/2025-12-18-Revised-IoT-and-SRD-Framework-18-Dec-2025.pdf>
- MeshAtlas, *Community networks in Asia* — <https://blog.meshatlas.org/networks/community-networks-in-asia/>
- r/MeshtasticPK — <https://www.reddit.com/r/MeshtasticPK/> · r/PakistaniTech Lahore thread —
  <https://www.reddit.com/r/PakistaniTech/comments/1ktfq5a/anybody_operating_meshtastic_from_lahorepakistan/>

> Not legal advice. PTA is the authority; confirm current rules before transmitting.
