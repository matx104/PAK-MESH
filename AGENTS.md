# AGENTS.md

Guidance for AI coding agents (and anyone else) working in this repository.

## What this is

PAK-MESH is a community Meshtastic mesh in Karachi, Pakistan. This repo holds (1) the
public website served by GitHub Pages and (2) the community knowledge base. There is no
build step, no framework, no dependencies, no analytics.

## Repository map

```
index.html          the entire site — every section is a page inside this one file
css/styles.css      design system (dark default, light toggle, mobile-first)
js/config.js        EDIT FIRST: links, contact email, chat invites, map centre
js/app.js           hash router, theme, copy buttons, setup-progress tracker, join form, registry
docs/               knowledge base: decisions/ (ADRs), guides/, community/, sources.md, README.md (index)
data/nodes.json     public node registry — areas, never coordinates
assets/             logo, favicon, QR codes, social preview
.github/            issue templates, PR template
```

## Hard constraints

- **Single `index.html`.** Do not split the site into multiple HTML pages. A new
  section is a `<section class="page" id="route">` with a matching entry in `ROUTES`
  in `js/app.js` and a nav link.
- **Hash routes without a slash** (`#start`, `#radio`, `#join`). The section `id`
  equals the route name so the page still works with JavaScript disabled (sections
  stack into one long document).
- **Relative asset paths only** (`css/styles.css`). The site is served under the
  `/PAK-MESH/` subpath on GitHub Pages.
- **No external scripts, fonts, trackers or CDN imports.** Vendor nothing unless it is
  a local file in `assets/` or `js/`.
- **Settings in `js/config.js` only.** Email, invites, map centre. Never hard-code
  them in HTML. (Links to knowledge-base documents use full GitHub URLs because
  GitHub Pages does not render markdown.)
- **Text before JavaScript.** Any content a visitor needs must be in the HTML, not
  injected by JS. JS may enhance (copy buttons, progress, form submit, registry table).

## Content rules

- Cite sources; label claims **verified / inferred / open** (see `docs/README.md`).
- Regulatory content is not legal advice and must say so, and point to PTA.
- Never commit channel keys, private-channel QR codes, credentials or precise locations.
- Keep the brand primary: "PAK-MESH", never "Meshtastic Pakistan". *Meshtastic* is a
  trademark of Meshtastic LLC; we are independent. See `docs/decisions/0004-brand-pak-mesh-not-meshtastic-pakistan.md`.
- Changes to the community radio standard require an ADR and a migration note.

## Verify before finishing

```bash
python3 -m http.server 8080          # open http://localhost:8080/
```

- Every nav route renders; `document.title` updates; active nav item highlights.
- Phone width (~390 px): menu opens/closes, nothing overflows horizontally.
- Light/dark toggle works and persists.
- No console errors.
- `data/nodes.json` is valid JSON.
- If Playwright is available, take screenshots of `#home`, `#start`, `#join` at 390 px
  and 1280 px and read the console log.

## Git

Default branch `main`. Conventional, imperative commit messages. Do not force-push.
GitHub Pages is served from `main` / root.
