# Hardware on a budget

**Audience:** someone about to spend money.
**Rule one:** buy the **868/915 MHz** variant of everything. Never 433 MHz (Ra-01, Ra-02, "433" boards) — it cannot
tune to our 920–925 MHz band.

Prices are Pakistani rupees checked **14–22 December 2026** and US dollars from Nov–Dec 2026, from the chair's guide
*Buying in Pakistan* and *Shops for parts* *(verified Dec 2026)*. They **will** drift; re-check before you quote them.

## Starter boards

| Board | Approx. price | Why / why not | Flash as |
|---|---|---|---|
| **Heltec V3 (V3.4)** — listed as "ESP32 LoRa SX1276 868/915 MHz with OLED" | **Rs 6,250** at Digilog · $15–30 imported | **The one to buy.** OLED screen, biggest community, pocketable. The listing says SX1276 but the V3.4 that arrives uses the newer SX1262 — both run our mesh. | `Heltec V3` |
| Seeed XIAO ESP32S3 + Wio-SX1262 kit | $9.90 at launch | Cheapest entry. No screen → pairing PIN `123456`. | `XIAO ESP32S3 WIO SX1262` |
| Seeed XIAO nRF52840 + Wio-SX1262 kit | $13–16 | Weeks on a small cell. No Wi-Fi, no screen. Best for a node you carry daily. | `XIAO nRF52840 + Wio-SX1262` |
| Heltec V4 | $25–40 | Solar input for a rooftop. Can transmit above our limit — **set the power by hand**. | `Heltec V4` |
| Elecrow ThinkNode M2 | $21.90 · $43.90 cased | Ready-made outdoor node. Reference price; this guide buys in Pakistan. | `ThinkNode M2` |
| **DIY: ESP32 + RFM95** | ≈ **Rs 3,025** in local parts | Cheapest on air. Needs soldering. Great relays. | `DIY V1` |

RAK and LilyGO make well-supported boards too (RAK WisBlock, LilyGO T-Deck / T-Echo / T-Beam); most are imports. The
full supported list is <https://meshtastic.org/docs/hardware/devices/>.

## Avoid

| Avoid | Why |
|---|---|
| 433 MHz anything | Wrong band. |
| Heltec V2.x, old T-Beam V1.x and other **SX127x-era boards** for a *new* purchase | Still supported, no longer recommended by the project. |
| **nRF52832** boards | The 2.8 firmware line is reported to drop them *(reported; verify before buying)*. |
| ESP32 boards for a phone-paired node that must run **days** on battery | They draw more; use nRF52. (As a relay with Bluetooth off, a Heltec V3 sips — see the chair's *Longest battery life* chapter.) |
| Boards that arrive **pre-set to US** | "915 MHz" stock may transmit on Pakistan's mobile band. Full-erase and reflash before first use. |

## Budget tiers (December 2026)

| Tier | What | Approx. total |
|---|---|---|
| Two people, ready-made | 2 × Heltec V3.4 from Digilog | **Rs 12,500** |
| Two people, DIY | 2 × ESP32 + RFM95 | ≈ Rs 6,050 |
| Household starter (the chair's plan) | 3 × Heltec V3.4 + cables/power banks you own | ≈ **Rs 19,000** |
| Household starter, home-made | 3 × DIY nodes | ≈ Rs 9,100 |
| Starter + imported 3 dBi roof antenna | above + antenna ≈ Rs 4,450–4,800 incl. estimated tax, + Rs 650 adapter | ≈ Rs 23,450–23,800 |

## Antennas

- The stock rubber-duck (~2 dBi) is fine to start. Set 20 dBm.
- A **3 dBi roof antenna** is the first upgrade that matters. No shop here had a roof antenna for this band in stock
  in Dec 2026 — the chair's guide imports one (≈ Rs 4,450–4,800). An 8 dBi tuned one was unavailable on 22 Dec 2026.
- **Higher gain → lower power.** 8 dBi → 16 dBm; 11 dBi → 13 dBm (see [ADR 0001](../decisions/0001-use-region-th-920-925-mhz.md)).
- Fit the antenna **before** power; transmitting into no antenna can damage the radio.
- Skip Ra-01/Ra-02 modules even as spares — they're 433 MHz parts.

## Power

- A **USB power bank** is enough for a handheld and survives load-shedding. Check it stays on with the board attached
  (some cut off at low current).
- **Lithium cell polarity:** plugs of the same shape are often wired the other way round. Match red/black to the +/−
  marks on the board *before* plugging in. A reversed cell destroys the board.
- For a rooftop: solar + cell, or a Heltec V4 with its solar input. Details in the chair's *Buying in Pakistan*.

## Importing

Declare radio equipment accurately and don't ask a seller to describe it as something else. Type approval for hobby
boards is a grey area (see [Radio rules and PTA notes](radio-rules-and-pta-notes.md)); finished radios are more likely
to be held at customs than bare modules *(inferred, unconfirmed)*. Ask PTA's type-approval office before ordering if
you're unsure.

## Where to read more

- Chair's guide: [Buying in Pakistan](https://omairaslam.com/lora/buy-pk.html) · [Shops for parts](https://omairaslam.com/lora/shops.html) ·
  [Cheapest, easiest and best buys](https://omairaslam.com/lora/best-buys.html) · [Choosing a board](https://omairaslam.com/lora/choose-board.html) ·
  [A cheaper DIY node](https://omairaslam.com/lora/diy-node.html) · [Parts and tools list](https://omairaslam.com/lora/parts-list.html)
- Site: <https://matx104.github.io/PAK-MESH/#hardware>
