# Contributing

Thanks for helping build the mesh. This repo is deliberately low-tech: static HTML,
one stylesheet, one script, markdown docs. No build tools, no package manager.

## Ways to contribute

| You want to… | Do this |
|---|---|
| Fix a typo or a broken link | Edit the file on GitHub.com and open a pull request. |
| Add or correct a knowledge-base page | Add a markdown file under `docs/`, link it from `docs/README.md`, open a PR. |
| Change the community radio standard | Open an issue first. Radio changes need a decision record (ADR) and a mesh-wide migration plan. |
| Register your node | Add an entry to `data/nodes.json` (see `docs/community/node-registry.md`). |
| Change contact links or invites | Edit `js/config.js` only. Nothing else needs to change. |
| Report a problem with the site | Open an issue with the "Site problem" template. |

## Content rules (non-negotiable)

1. **Cite sources.** Every factual claim about regulations, frequencies, prices or
   firmware behaviour links to a primary source or to `docs/sources.md`.
2. **Label certainty.** Mark claims as **verified** (we read the primary source),
   **inferred** (our reasoning from sources) or **open** (nobody knows yet).
3. **No secrets.** Never commit channel keys, QR codes for private channels, admin
   keys, MQTT credentials, or anyone's home address. Keys are shared person-to-person.
4. **No precise locations.** `data/nodes.json` uses areas ("Clifton", "Gulshan-e-Iqbal
   Block 7"), never coordinates. See `SECURITY.md`.
5. **No real names on the public channel.** Docs must keep saying this; it is the
   most common privacy mistake new members make.
6. **Not legal advice.** Regulatory content carries a disclaimer and points to PTA.

## Site conventions

- **One `index.html`.** A new section = a new `<section class="page" id="route-name">`
  plus a route entry in `js/app.js` (`ROUTES`) and a nav link. Nothing else.
- **Relative paths only.** The site is served under `/PAK-MESH/` on GitHub Pages, so
  write `css/styles.css`, never `/css/styles.css`.
- **No external scripts, fonts or trackers.** Everything is local. External links are
  fine; external dependencies are not.
- **Text before JS.** Every section must be readable with JavaScript disabled
  (the page degrades to one long document).
- **Settings live in `js/config.js`.** Links, email, invites, map centre. Do not
  hard-code them elsewhere.

## Checking your change

```bash
python3 -m http.server 8080        # then open http://localhost:8080/
```

- Click every nav item on a phone-width window (≈ 390 px) and a desktop window.
- If you touched the join form, test it once — the first real submission triggers a
  one-time activation email to the maintainers.
- If you touched `data/nodes.json`, paste it into a JSON validator.

## Decision records

Anything that changes how the mesh operates gets an ADR in `docs/decisions/`:

```
NNNN-short-title.md
Status: proposed | accepted | superseded
Context → Decision → Consequences → Alternatives considered → References
```

Propose in an issue, reach agreement in the chat, then merge the ADR and update
`docs/README.md`.

## Licence

By contributing you agree that your contributions are licensed under the MIT License.
