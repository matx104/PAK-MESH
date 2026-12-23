# Troubleshooting

**Symptom → likely cause → fix.** Ordered by how often we see it. Still stuck? <https://matx104.github.io/PAK-MESH/#join>

## Can't connect to the node at all

| Symptom | Likely cause | Fix |
|---|---|---|
| App can't find the node over Bluetooth | Node not powered / not in pairing mode / already paired to another phone | Power from a data cable or a battery that's actually charged; forget the device in your phone's Bluetooth settings and pair again. A **full erase** in the flasher wipes old pairings. |
| Asks for a PIN | Normal on first pairing | PIN is on the board's screen. Boards **without** a screen use `123456`. |
| Board shows nothing on the OLED | Wrong firmware for the board, or a dead USB cable | Reflash choosing the exact board model. Use a **data** USB cable — charge-only cables can't flash or power some boards. |
| Flasher can't see the board | Missing USB-serial driver | Install the CP210x (Heltec V3 / many ESP32 boards) or CH9102 driver; use Chrome or Edge; try another port. |

## Connected, but nothing moves

| Symptom | Likely cause | Fix |
|---|---|---|
| Node won't transmit; region shows `UNSET` | New nodes don't transmit until a region is set | LoRa settings → **Region: TH**. There's no "Pakistan" entry; TH is the region that fits a PTA band. |
| Two nodes in one room can't hear each other | **Different frequency slot** (default derives it from the primary channel name), different preset, or different region | Set **slot 16**, preset **LongFast**, region **TH** on both. Re-add the member channel with **Replace**. No error is shown when slots differ — check the frequency next to the slot: it should read **923.875 MHz**. |
| Node went quiet after a lot of traffic | TH's **10 % hourly duty cycle** | Expected. Leave Override off; it resumes within the hour. |
| Transmit power seems to do nothing / is "0" | `0` means "region maximum", not zero | Type a real number: **20 dBm** stock antenna (16 @ 8 dBi, 13 @ 11 dBi). |
| Messages send, nobody acknowledges | Out of range, or you're on the public channel that members don't watch | Check the Nodes list for anyone heard in the last hour; try a window or the roof; ask in the member chat for a scheduled test. |
| Position not showing | Precision is off for that channel, or 2.8-line defaults | Set location precision **per channel**. Exact only on the member channel. |
| Battery drains in a day | ESP32 board with Bluetooth on all the time | Normal for ESP32 handhelds. Dim/off the screen, or move to an nRF52 board for a carry node. Relays with Bluetooth off sip. |

## After a firmware update

| Symptom | Likely cause | Fix |
|---|---|---|
| All settings gone | You chose **full erase** | Expected — it resets keys, channels and pairings. Export config in the app *before* upgrading; re-scan the member channel with Replace afterwards. |
| Node number changed | Node IDs are derived from the public key; an erase or the 2.8 line changes it *(reported)* | Tell the registry maintainer; update your `data/nodes.json` row. |
| Mesh went deaf after updating to an alpha | Alphas change presets, defaults and storage format | Go back to the newest **stable**. Keep the whole mesh on the same stable line. |
| Can't hear the public channel any more | Slot reset to auto after the update | Set **slot 16** again by hand. |

## Power and hardware

| Symptom | Likely cause | Fix |
|---|---|---|
| Node resets randomly on battery | Weak power bank switching off at low current, or a sagging cell | Try a different bank; some stay on if you add a load. Check cell polarity and capacity. |
| Board died after plugging a lithium cell | **Reversed polarity** | Often fatal. Check +/− marks before every new cell. Plugs of the same shape are wired differently across brands. |
| Range much worse than expected | Antenna not fitted / lying flat / wrong variant; node inside a metal grille | Fit the antenna **before** power; vertical and clear; move to a window. Check you have the 868/915 MHz board and not 433. |
| Relay unreachable after rain | Water in the connector or box | Seal and drip-loop the cable; dry and retest. |

## Settings card (for quick comparison)

| Setting | Value |
|---|---|
| Region | `TH` |
| Frequency slot | `16` → 923.875 MHz |
| Preset | `LongFast` |
| Power | 20 dBm stock · 16 @ 8 dBi · 13 @ 11 dBi |
| Role | `CLIENT` · relays `CLIENT_BASE` |
| Hop limit | 3 |
| Override duty cycle | off |
| Channels | Primary: member (QR, Replace) · Secondary: public `LongFast` |

## References

- Chair's guide, *Meshtastic* setup steps — <https://omairaslam.com/lora/level-2.html>
- Chair's guide, *Power and batteries* / *Longest battery life* — <https://omairaslam.com/lora/power.html> · <https://omairaslam.com/lora/battery-life.html>
- [ADR 0001](../decisions/0001-use-region-th-920-925-mhz.md) · [ADR 0003](../decisions/0003-channel-scheme-member-primary-public-secondary.md)
