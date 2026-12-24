# Contributing

Thanks for helping build the mesh. This repo is deliberately low-tech: static HTML,
one stylesheet, two small scripts, JSON data files, markdown docs. No build tools, no
package manager for serving the site.

## Ways to contribute

| You want to… | Do this |
|---|---|
| Fix a typo or a broken link | Edit the file on GitHub.com and open a pull request. |
| Add or correct a knowledge-base page | Add a markdown file under `docs/`, link it from `docs/README.md`, open a PR. |
| Post a news item or schedule an event | Edit `data/news.json` or `data/events.json` — see `docs/community/site-data-files.md`. |
| Add your node to the registry | Add an entry to `data/nodes.json` (see `docs/community/node-registry.md`). |
| Report hardware you tested | Open an issue with the **Hardware test report** template. |
| Improve the Urdu translation | Switch the site to اردو, find the sentence, edit the `lang="ur"` twin or the `data-ur` attribute, open a PR. Native speakers welcome. |
| Change contact links or invites | Edit `js/config.js` only. Nothing else needs to change. |
| Change the community radio standard | Open an issue first. Radio changes need a decision record (ADR) and a mesh-wide migration plan. |

## Content rules (non-negotiable)

1. **Cite sources.** Every factual claim about regulations, frequencies, prices or
   firmware behaviour links to a primary source or to `docs/sources.md`.
2. **Label certainty.** Mark claims as **verified** (we read the primary source),
   **inferred** (our reasoning from sources) or **open** (nobody knows yet).
3. **No secrets.** Never commit channel keys, QR codes for private channels, admin
   keys, MQTT credentials, or anyone's home address. Keys are shared person-to-person.
4. **No precise locations.** `data/*.json` uses areas ("Clifton", "Gulshan-e-Iqbal
   Block 7"), never coordinates. Gallery photos: no faces, house numbers or street signs.
5. **No real names on the public channel.** Docs must keep saying this; it is the
   most common privacy mistake new members make.
6. **Not legal advice.** Regulatory content carries a disclaimer and points to PTA.
7. **Brand.** "PAK-MESH" is primary; *Meshtastic* appears only descriptively.

## Site conventions

- **One `index.html`.** A new section = a new `<section class="page" id="route-name">`
  with a `data-title`, plus a nav link with `data-route="route-name"`. The router
  discovers pages from the DOM; nothing else to register.
- **Relative paths only.** The site is served under `/PAK-MESH/` on GitHub Pages, so
  write `css/styles.css`, never `/css/styles.css`.
- **No external scripts, fonts or trackers.** Everything is local.
- **Text before JS.** Every section must be readable with JavaScript disabled.
- **Settings in `js/config.js`.** Links, email, invites, map centre. Never hard-code
  them elsewhere (the only exception: the email also appears in `index.html` so the
  form works without JS; `scripts/set-site-url.js --email` rewrites both).
- **Data in `data/*.json`.** News, events, firmware version, registry, gallery, tested
  hardware. Never typed into the HTML.
- **Two languages.** Prose is written twice: `<p class="i18n" lang="en">…</p>` and
  `<p class="i18n" lang="ur" dir="rtl">…</p>`; short UI strings use `data-en="…"` and
  `data-ur="…"`. Mark a fully translated section with `data-translated="yes"`. Keep
  technical terms (LoRa, firmware, region TH, slot) in Latin script inside Urdu.
- **Offline.** New core files go in the `CORE` list in `sw.js`.
- **Accessibility is a hard gate.** Every page has one `h1` (a hidden one on non-home pages), headings never skip
  levels, scrollable tables carry `tabindex="0"`, icon-only buttons carry `aria-label`, and text meets 4.5:1 in
  both themes. `scripts/a11y.js` fails the build otherwise.

## Checking your change

```bash
python3 scripts/check-links.py     # JSON, internal links, secrets
node scripts/verify-site.js        # with playwright installed; serves the repo itself
node scripts/a11y.js               # with playwright + axe-core installed
```

GitHub Actions runs all three on every PR. If you can't run them locally, the PR check will.
After editing `data/news.json`, run `node scripts/build-feed.js` so `news.xml` stays in sync.

Manual pass: click every nav item at phone width (~390 px) and desktop width; toggle
dark/light and English/اردو; if you touched the join form, remember the first real
submission to a new address triggers a one-time activation email.

## Decision records

Anything that changes how the mesh operates gets an ADR in `docs/decisions/`:

```
NNNN-short-title.md
Status: proposed | accepted | superseded
Context → Decision → Reasoning → Consequences → Alternatives considered → References
```

Propose in an issue, reach agreement in the chat, then merge the ADR and update
`docs/README.md`.

## Licence

By contributing you agree that your contributions are licensed under the MIT License.
