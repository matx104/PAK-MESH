# PAK-MESH

**Pakistan's community LoRa mesh. Based in Karachi. Live, volunteer-run, and open to new nodes.**

🌐 Site: **https://matx104.github.io/PAK-MESH/**
📻 Radio plan: region **TH** · 920–925 MHz · slot **16** (923.875 MHz) · **LongFast**

PAK-MESH is a grassroots network of Meshtastic nodes — small, cheap LoRa radios that
pass short text messages hop-by-hop without mobile coverage or internet. It is run by
volunteers for resilience, learning and neighbourhood communication. The mesh is in a
**successful proof-of-concept phase** in Karachi and is now onboarding its first wider
cohort of node operators.

> PAK-MESH is an independent community. It is not affiliated with, endorsed by, or
> sponsored by Meshtastic LLC. *Meshtastic* is a registered trademark of Meshtastic LLC.
> Nothing here is legal advice — read `docs/guides/radio-rules-and-pta-notes.md`.

---

## New here? Three steps

1. **Read the 15-minute setup guide** on the site: <https://matx104.github.io/PAK-MESH/#start>
2. **Install the app** on your phone: [Android](https://play.google.com/store/apps/details?id=com.geeksville.mesh) · [iPhone](https://apps.apple.com/app/id1586432531)
3. **Ask to join**: <https://matx104.github.io/PAK-MESH/#join> — we reply with the chat
   invites, the member-channel QR code and a settings card for your node.

You do not need a radio to join the chat. You do need one (about Rs 3,000–6,500) to
talk over the air. See `docs/guides/hardware-on-a-budget.md`.

## What is in this repo

| Path | What it is |
|---|---|
| `index.html` | The whole site. Every section is a page inside one file (hash-routed: `#start`, `#radio`, `#join`…). |
| `css/styles.css` | Design system. Dark by default, light toggle, mobile-first, no frameworks. |
| `js/config.js` | **Edit this first.** Links, contact email, chat invites, map centre. |
| `js/app.js` | Router, theme, copy buttons, setup-progress tracker, join form, node registry. |
| `docs/` | The knowledge base: decisions (ADRs), guides, community process, sources. |
| `data/nodes.json` | Public node registry (short name, role, area). Never exact home coordinates. |
| `.github/` | Issue templates for join requests, help, node reports. |

No build step. No dependencies. No analytics. Push to `main` and GitHub Pages serves it.

## Community radio standard

Every node uses the same settings so everyone can hear everyone. Full reasoning:
`docs/decisions/0001-use-region-th-920-925-mhz.md`.

| Setting | Value |
|---|---|
| Region | `TH` (920–925 MHz) |
| Frequency slot | `16` → 923.875 MHz |
| Modem preset | `LongFast` (250 kHz / SF11) |
| Hop limit | `3` (default) |
| Transmit power | `20 dBm` with the stock antenna; less with a high-gain antenna |
| Role | `CLIENT` (rooftop relays: `CLIENT_BASE`) |
| Override duty cycle | **Off** |
| Channels | Primary: member channel (QR sent when you join). Secondary: default public `LongFast`. |

Why not `EU_868` or `US`? Short answer: PTA's licence-free table lists 920–925 MHz at
200 mW ERP; 869.4 MHz is not in any listed band, and the US region overlaps Pakistan's
900 MHz mobile band. Long answer: `docs/decisions/0001-use-region-th-920-925-mhz.md`.

## Knowledge base

Start at [`docs/README.md`](docs/README.md). It indexes:

- **Decisions (ADRs)** — why we chose the band, preset, channel scheme, name, and platform.
- **Guides** — setup runbook, radio rules and PTA notes, hardware on a budget, antennas
  and placement in Karachi, etiquette and safety, troubleshooting.
- **Community** — roadmap (PoC → pilot → city mesh), governance, node registry rules,
  directory-listing checklist.
- **Sources** — every reference we relied on, what it supports, when we last checked it.

Every claim in the knowledge base is labelled **verified**, **inferred** or **open**.

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080/
```

Any static server works. Opening `index.html` via `file://` also works for reading, but
the join form and the live map need `http(s)`.

## Contributing

Fix a typo with GitHub's web editor, or open a PR. Read [`CONTRIBUTING.md`](CONTRIBUTING.md)
for the content rules (cite sources, mark inference, never publish channel keys or home
coordinates). Behaviour expectations: [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

## Founders

| | |
|---|---|
| **Omair Aslam** | Chair · Lead — [LoRa guide for Karachi](https://omairaslam.com/lora/) |
| **Anwaar ul Hassan** | Vice Chair · Vice President |
| **Muhammad Abdullah Tariq** | Founder — site & knowledge base |
| **Asad Haqqui** | Founder |

## Licence

MIT for code and text. Reuse with attribution. See [`LICENSE`](LICENSE).
