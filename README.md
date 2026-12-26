# PAK-MESH

**Pakistan's community LoRa mesh. Based in Karachi. Live, volunteer-run, and open to new nodes.**

🌐 Site: **https://matx104.github.io/PAK-MESH/** (English / اردو, installs as an offline-capable web app)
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
3. **Ask to join**: <https://matx104.github.io/PAK-MESH/#join> — we reply with the
   member-channel QR code and a settings card for your node. The WhatsApp group is open:
   <https://chat.whatsapp.com/IQjiNSfni8e1m86p2GLKcP>

You do not need a radio to join the chat. You do need one (about Rs 3,000–6,500) to
talk over the air. See `docs/guides/hardware-on-a-budget.md`.

**Outage?** The [emergency protocol](https://matx104.github.io/PAK-MESH/#emergency) says
what to send, when, and in what format. Read it once before you need it.

## What is in this repo

| Path | What it is |
|---|---|
| `index.html` | The whole site. Every section is a page inside one file (hash-routed: `#start`, `#radio`, `#emergency`, `#join`…), in English and Urdu (12 of 13 pages fully translated; the knowledge-base index stays English because the documents it links to are English). |
| `css/styles.css` | Design system. Dark by default, light toggle, Urdu/RTL rules, mobile-first, no frameworks. |
| `js/config.js` | **Edit this first.** Links, contact email, chat invites, map centre. |
| `js/app.js` | Router, theme, language toggle, search, copy buttons, progress tracker, join form, news/events, registry, service worker registration. |
| `sw.js`, `manifest.webmanifest` | Makes the site installable and the guide readable offline. |
| `404.html`, `robots.txt`, `sitemap.xml`, `news.xml` | Branded not-found page, crawler files, RSS feed (generated from `data/news.json`). |
| `data/` | JSON the site reads: `news`, `events`, `firmware`, `nodes` (registry), `gallery`, `hardware` (tested). |
| `docs/` | The knowledge base: 7 decision records, 7 guides, 9 community docs, sources. |
| `scripts/` | `verify-site.js` (205 end-to-end checks), `a11y.js` (axe-core), `check-links.py` (JSON/links/secrets), `build-feed.js` (RSS), `build-assets.js`, `optimize-images.py`, `set-site-url.js`. |
| `.github/` | CI workflow, issue templates (site, docs, proposal, hardware test), PR template. |

No build step. No dependencies to serve. No analytics. Push to `main` and GitHub Pages serves it.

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
900 MHz mobile band. Long answer: ADR 0001.

## What is left to do

[`TODO.md`](TODO.md) lists the open tasks and who each one needs (maintainers, the chair, members), with links to the GitHub issues.

## Knowledge base

Start at [`docs/README.md`](docs/README.md). Highlights:

- **Decisions** — why we chose the band, preset, channel scheme, name, platform and join
  flow; a proposed MQTT-uplink policy.
- **Guides** — emergency protocol, onboarding runbook, hardware on a budget, antennas in
  Karachi, PTA notes with a ready-to-send letter, etiquette, troubleshooting.
- **Community** — roadmap with exit criteria, governance, node registry, site data files,
  Discord setup, outreach kit, directory checklist, custom-domain runbook.
- **Sources** — every reference we relied on, what it supports, when we last checked it.

Every claim is labelled **verified / inferred / open**.

## Checking your change

```bash
python3 scripts/check-links.py                   # JSON, internal links, secret patterns
npm install --no-save playwright axe-core && npx playwright install chromium
node scripts/verify-site.js                      # 205 checks: every route, theme, language, search, form, offline, CSP, 404
node scripts/a11y.js                             # axe-core across every route, theme and language (serves the repo itself)
```

No separate server needed — the scripts serve the repo on a local port. GitHub Actions
runs all three on every pull request and on `main`, a monthly external link check, and
checks that `news.xml` matches `data/news.json` (run `node scripts/build-feed.js` after
editing the news). Editing only markdown or JSON? The static check is enough.

Other scripts: `scripts/build-assets.js` regenerates icons and the social preview from
`assets/logo.svg`; `scripts/optimize-images.py` shrinks them (needs Pillow);
`scripts/set-site-url.js` rewrites the site URL and contact email everywhere (for a custom domain).

## Founders

| | |
|---|---|
| **Omair Aslam** | Chair · Lead — [LoRa guide for Karachi](https://omairaslam.com/lora/) |
| **Anwaar ul Hassan** | Vice Chair · Vice President |
| **Muhammad Abdullah Tariq** | Founder — site & knowledge base |
| **Asad Haqqui** | Founder |

## Licence

MIT for code and text. Reuse with attribution. See [`LICENSE`](LICENSE).
