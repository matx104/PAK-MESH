# AGENTS.md

Guidance for AI coding agents (and anyone else) working in this repository.

## What this is

PAK-MESH is a community Meshtastic mesh in Karachi, Pakistan. This repo holds (1) the
public website served by GitHub Pages and (2) the community knowledge base. There is no
build step, no framework, no runtime dependencies, no analytics.

## Repository map

```
index.html          the entire site — every section is a page inside this one file (EN + UR)
css/styles.css      design system (dark default, light toggle, Urdu/RTL rules, mobile-first)
js/config.js        EDIT FIRST: links, contact email, chat invites, map centre
js/app.js           router, theme, language, search, copy buttons, progress tracker, form, data loaders
sw.js               service worker — offline guide (CORE list must include new core files)
manifest.webmanifest  installable web app
data/*.json         news, events, firmware, nodes (registry), gallery, hardware (tested)
docs/               knowledge base: decisions/ (ADRs), guides/, community/, sources.md, README.md (index)
scripts/            verify-site.js, a11y.js, serve.js, check-links.py, build-feed.js, build-assets.js, optimize-images.py, set-site-url.js
404.html            the only other HTML file (GitHub Pages serves it for unknown paths)
assets/             logo, icons, QR codes, social preview, gallery/
.github/            CI workflow, issue templates, PR template
```

## Hard constraints

- **Single `index.html`.** Do not split the site into multiple HTML pages (`404.html` is the one exception —
  it is GitHub Pages infrastructure, not a section). A new
  section is a `<section class="page" id="route" data-title="…">` with a matching nav
  link (`data-route="route"`). The router reads sections from the DOM.
- **Hash routes without a slash** (`#start`, `#radio`, `#join`). The section `id`
  equals the route name so the page still works with JavaScript disabled.
- **Relative asset paths only.** The site is served under `/PAK-MESH/` on GitHub Pages.
- **No external scripts, fonts, trackers or CDN imports.**
- **Settings in `js/config.js` only.** Email, invites, map centre. (Knowledge-base
  links use full GitHub URLs because Pages doesn't render markdown.)
- **Data in `data/*.json`**, never typed into HTML. Site loaders live in `app.js`.
- **Text before JavaScript.** Any content a visitor needs must be in the HTML.
- **Two languages.** Prose is duplicated as `.i18n[lang="en"]` / `.i18n[lang="ur"]`
  pairs; short UI strings use `data-en` / `data-ur`; fully translated sections carry
  `data-translated="yes"`. Keep Latin technical terms inside Urdu; wrap numbers that
  must not be bidi-reordered in `<span class="ltr">` or `.mono`/`code`.

## Content rules

- Cite sources; label claims **verified / inferred / open** (see `docs/README.md`).
- Regulatory content is not legal advice and must say so, and point to PTA.
- Never commit channel keys, private-channel QR codes, credentials or precise locations.
- Keep the brand primary: "PAK-MESH", never "Meshtastic Pakistan". See `docs/decisions/0004-…`.
- Changes to the community radio standard require an ADR and a migration note.

## Verify before finishing

```bash
python3 scripts/check-links.py     # JSON, internal links, secrets
node scripts/verify-site.js        # 205 checks, serves the repo itself: every route at 1280 + 390 px, EN + UR, search, form, offline, CSP, 404, no-JS
node scripts/a11y.js               # axe-core, every route/theme/language; fails on serious findings
```

CI runs all three on every PR. After editing `data/news.json` run `node scripts/build-feed.js` (CI fails if `news.xml` is stale). Manual checks if you prefer: every nav route renders;
`document.title` updates; phone width (~390 px) has no horizontal overflow; light/dark
and English/اردو toggles persist; no console errors; `data/*.json` is valid JSON.

## Git

Default branch `main`. Conventional, imperative commit messages. Do not force-push.
GitHub Pages is served from `main` / root. Pushing to `main` deploys.
