# Sources

Everything the knowledge base relies on, what it supports, and when we last checked it. "Verified" means a human read
the page/document on the date shown. If a source changes, update the claim that cites it.

## Primary — our own chair's guide

| Source | Supports | Last checked |
|---|---|---|
| [Off-Grid LoRa Messaging — LoRa guide for Karachi](https://omairaslam.com/lora/) (Omair Aslam) | The whole ladder: physics, six levels, antennas, power, privacy, rules, buying, plans. Prices checked 14–22 Dec 2026. | 2026-12-23 |
| [How LoRa works, simply](https://omairaslam.com/lora/how-it-works.html) | Chirps, spreading factor, range estimates, managed flooding | 2026-12-23 |
| [Radio rules in Pakistan](https://omairaslam.com/lora/rules.html) | PTA SRD table (2022 text read in full), region mapping, power-by-antenna, open questions | 2026-12-23 |
| [Meshtastic](https://omairaslam.com/lora/level-2.html) (level 2) | Setup steps, presets table, hop limit, message size, QR Replace/Add, slot behaviour | 2026-12-23 |
| [A Karachi family path](https://omairaslam.com/lora/karachi-path.html) | Budget tiers, first-weekend plan | 2026-12-23 |
| Other chapters linked from the guide's index: [Buying in Pakistan](https://omairaslam.com/lora/buy-pk.html) · [Shops for parts](https://omairaslam.com/lora/shops.html) · [Best buys](https://omairaslam.com/lora/best-buys.html) · [Choosing a board](https://omairaslam.com/lora/choose-board.html) · [Antennas](https://omairaslam.com/lora/antennas.html) · [Privacy](https://omairaslam.com/lora/privacy.html) · [Emergency plan](https://omairaslam.com/lora/emergency-plan.html) · [Rooftop relay](https://omairaslam.com/lora/level-4.html) · [MeshCore & Reticulum](https://omairaslam.com/lora/level-5.html) · [Hybrid & licensed](https://omairaslam.com/lora/level-6.html) | As titled | pages exist in the guide's index, 2026-12-23 |

## Regulator

| Source | Supports | Last checked |
|---|---|---|
| [PTA — Regulatory Framework for Short Range Devices and Terrestrial IoT Services, v1.4 (18 Dec 2025)](https://www.pta.gov.pk/assets/media/2025-12-18-Revised-IoT-and-SRD-Framework-18-Dec-2025.pdf) | The framework itself. The chair's guide read the **2022** text in full; v1.4 would not load for it — our v1.4 statements are inferred from secondary reports. | linked 2026-12-23; **full text not read by us** |

## Meshtastic project

| Source | Supports | Last checked |
|---|---|---|
| [Meshtastic documentation](https://meshtastic.org/docs/) | General reference | 2026-12-23 (linked from the Play Store listing) |
| [Local groups](https://meshtastic.org/docs/community/local-groups/) | Directory rules, trademark guidance, how to submit | **would not load for our fetcher**; summarised from the founders' research, 2026-12 |
| [Supported devices](https://meshtastic.org/docs/hardware/devices/) | Board list | via founders' research |
| [Meshtastic — Google Play](https://play.google.com/store/apps/details?id=com.geeksville.mesh) | Android app: publisher (Meshtastic), 500K+ installs, guided setup, signal survey, "Share channels as Replace or Add"; official Discord `discord.gg/meshtastic`; discussion forum | listing read 2026-12-23 (app updated 27 Nov 2026) |
| [Meshtastic — App Store](https://apps.apple.com/app/id1586432531) | iOS app: publisher Meshtastic LLC, v2.7.30 (27 Nov 2026), iOS 17.5+, widgets | via iTunes lookup API, 2026-12-23 |
| [Web flasher](https://flasher.meshtastic.org) · [Web client](https://client.meshtastic.org) | Flashing and configuring from a browser | per the chair's guide |
| [Meshtastic firmware releases](https://github.com/meshtastic/firmware/releases) (GitHub API) | Newest non-prerelease firmware **2.7.26** (24 Jun 2026); 2.8.x all alpha, latest 2.8.3 (30 Nov 2026). Feeds `data/firmware.json`. | 2026-12-23 |
| [Wikipedia — Meshtastic](https://en.wikipedia.org/wiki/Meshtastic) | Background | via founders' research |

## Maps & directories

| Source | Supports | Last checked |
|---|---|---|
| [MeshMap.live](https://meshmap.live/) · [embed guide](https://meshmap.live/embed-guide/) · [about/sources](https://meshmap.live/about/) | Embedded live map (Meshtastic / MeshCore / Reticulum); embed parameters `network, lat, lon, zoom, theme, geolocate`; "reported nodes show presence, not coverage" | 2026-12-23 |
| [Meshtastic node map (liamcottle)](https://meshtastic.liamcottle.net/) | MQTT-uplinked Meshtastic nodes | via founders' research |
| [MeshAtlas — Community networks in Asia](https://blog.meshatlas.org/networks/community-networks-in-asia/) | Pakistan's only listed record is The Things Network Pakistan (LoRaWAN), Islamabad/Karachi/Lahore; their corrections process | 2026-12-23 |

## Community threads

| Source | Supports | Last checked |
|---|---|---|
| [r/MeshtasticPK](https://www.reddit.com/r/MeshtasticPK/) | Reports of local use of EU_868 (user claims; **not** verified against a source — see ADR 0001) | via founders' research |
| [r/PakistaniTech — "Anybody operating Meshtastic from Lahore?"](https://www.reddit.com/r/PakistaniTech/comments/1ktfq5a/anybody_operating_meshtastic_from_lahorepakistan/) | A single commenter's notes from Lahore | via founders' research |

## Services the site uses

| Source | Supports | Last checked |
|---|---|---|
| [FormSubmit documentation](https://formsubmit.co/documentation) · [AJAX](https://formsubmit.co/ajax-documentation) | Join-form backend: hidden fields (`_subject`, `_template`, `_captcha`, `_honey`), AJAX endpoint, unlimited submissions, invisible-email option | 2026-12-23 |

## How to cite

In a document, prefer a footnote-style link next to the claim with the label, e.g.:

> TH enforces a 10 % hourly duty cycle *(verified — firmware region table via the chair's guide, Dec 2026)*.
> Slot 16 coincides with the public LongFast channel *(inferred — arithmetic)*.

When you re-check a source, update the date here and fix any claim that no longer holds.
