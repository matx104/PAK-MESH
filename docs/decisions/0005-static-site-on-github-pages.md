# ADR 0005: A static single-page site on GitHub Pages

| | |
|---|---|
| **Status** | Accepted — 2026-12-23 |
| **Related** | [0006 Vetted join flow](0006-vetted-join-flow.md) · [AGENTS.md](../../AGENTS.md) |

## Context

We need a public site that (a) explains the community to a non-technical visitor, (b) walks a newcomer through node
setup, (c) hosts the knowledge base, (d) accepts join requests, and (e) can be maintained by volunteers with varying
technical skill — at zero cost, with no servers to patch.

Constraints: GitHub Pages serves project sites under a sub-path (`/PAK-MESH/`); it has no server-side code; the
maintainers are volunteers; the community is privacy-conscious and does not want analytics.

## Decision

- **One `index.html`.** Every section is a `<section class="page" id="route">`; a 40-line hash router shows one at a
  time. Each section has its own URL (`#start`, `#radio`, `#join`…) and page title.
- **Vanilla HTML/CSS/JS. No build step, no framework, no CDN, no analytics.** Push to `main` → live.
- **Relative asset paths only**, so the site works under `/PAK-MESH/` and in local preview.
- **Settings in `js/config.js`**: contact email, chat invites, map centre, repo URLs. Non-devs edit one file.
- **Join form via FormSubmit** (`formsubmit.co/ajax/<email>`): no account, no server, unlimited submissions, first
  submission triggers a one-time activation email. AJAX submit with inline success state; non-JS fallback posts
  natively; failure falls back to a prefilled `mailto:`.
- **Live map** embedded from `meshmap.live/embed/` (no API key), centred on Karachi.
- **Node registry** as a static JSON file (`data/nodes.json`) fetched at runtime; empty state handled.
- **Knowledge base as markdown in `docs/`**, linked from the site with absolute GitHub URLs (Pages doesn't render
  markdown). Reasoning lives in ADRs.

## Reasoning

- **Why not Jekyll/Hugo/Astro?** A generator adds a toolchain every future maintainer must install, for a site that is
  eleven sections long. The single biggest maintenance risk is "nobody can deploy it"; a static file has none.
- **Why hash routing and not real paths?** GitHub Pages can serve `start/index.html`, but that means duplicating the
  shell per page or generating it. Hash routes give each section a shareable URL and cost nothing. Downside: weaker
  per-page SEO — acceptable for a community site whose landing page is the entry point.
- **Why not a markdown-rendered KB on the site?** Keeping the KB as plain files on GitHub keeps the edit loop at
  "click edit, fix, commit", which matters more for correctness than pretty rendering. The site summarises and links.
- **Why FormSubmit and not Google Forms / Formspree / Netlify?** Google Forms can't be styled and screams
  "temporarily bypassed"; Formspree needs an account and caps at 50/month; Netlify isn't GitHub Pages. FormSubmit needs
  only an email address and matches the site's design. Trade-off: the destination address is visible in page source
  (FormSubmit's "invisible email" string can replace it after activation).
- **Why no-JS fallback at all?** Resilience is the point of the community. A site about off-grid comms that shows a
  blank page without JavaScript would be a poor advertisement.
- **Why embed meshmap.live instead of our own map?** Building a map is a project; embedding is one iframe. The map is
  a floor, not a ceiling, and we say so on the page.

## Consequences

- Adding a section = one `<section>` + one route entry + one nav link. No other ceremony.
- Per-page SEO is limited; mitigated by Open Graph tags, a canonical URL and a complete no-JS document.
- Form reliability depends on a third party; the `mailto:` fallback covers outages.
- Dark mode is default; light is a toggle; both persist via `localStorage`.
- Verification: a Playwright script walks every route at 1280 px and 390 px checking single-active-page, titles,
  `aria-current`, horizontal overflow and console errors; plus a no-JS pass. Run it before pushing.

## Alternatives considered

- **WordPress / Notion / Google Sites** — hosting cost or lock-in; no control over markup; analytics by default.
- **Multi-page static site** — more files to keep in sync; no real benefit at this size.
- **SPA framework (React/Vue)** — build step, bundle, CDN; overkill for eleven sections.
- **Netlify Forms** — requires leaving GitHub Pages.
- **GitHub Issues as the join form** — requires a GitHub account from every applicant; fine for bug reports, wrong
  for a public community.

## References

- GitHub Pages docs — <https://docs.github.com/pages/>
- FormSubmit documentation — <https://formsubmit.co/documentation> (AJAX: <https://formsubmit.co/ajax-documentation>)
- MeshMap.live embed guide — <https://meshmap.live/embed-guide/>
