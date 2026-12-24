# Custom domain and email (runbook)

**Status:** proposal for the chair to approve. Nothing here has been bought or changed.
**Why:** `pak-mesh.pk` looks permanent on a poster, a QR code and a PTA letterhead. `matx104.github.io/PAK-MESH/`
ties the community's address to one person's GitHub account.

Everything below is a runbook for when the decision is "yes".

## 1. Choose and buy the domain

- `.pk` domains are sold through PKNIC-accredited registrars (e.g. any local registrar listing `.pk`). Expect roughly
  Rs 3,000–4,000 for the first two years for a `.pk`; `.com.pk`,`.net.pk`,`.org.pk` are alternatives. *(indicative —
  check current prices)*
- Suggested: **`pak-mesh.pk`** (matches the brand). Register in the name of the community's chair, with a shared
  recovery email. Record the renewal date in the maintainers' chat — domains lapse quietly.

## 2. Point it at GitHub Pages

With the domain's DNS on Cloudflare (free) or the registrar:

| Type | Name | Value | Notes |
|---|---|---|---|
| `A` | `@` (apex) | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` | GitHub Pages' anycast IPs |
| `CNAME` | `www` | `<owner>.github.io.` (here `matx104.github.io.`) | proxied off (DNS only) until HTTPS works |

Then in the repo: **Settings → Pages → Custom domain** → `pak-mesh.pk` → Save → wait for the check → **Enforce HTTPS**.
GitHub issues the certificate automatically (may take up to an hour).

Cloudflare users: set SSL/TLS mode to **Full** (not Flexible), or you'll get redirect loops.

## 3. Update the repo

```bash
node scripts/set-site-url.js https://pak-mesh.pk/
```

This rewrites the site URL everywhere it appears (canonical, Open Graph/Twitter tags, `js/config.js`, README, docs,
the QR code's target) and regenerates `assets/qr-site.svg` if `qrencode` is installed. Review the diff, commit, push.

Check the search of the old URL afterwards: `grep -rn "matx104.github.io/PAK-MESH" .` should only show history.

## 4. A real email address (free)

With the domain on Cloudflare: **Email → Email Routing** → create `hello@pak-mesh.pk` → forward to the maintainer's
personal inbox. Verify the destination address when Cloudflare asks.

Then:

- `js/config.js` → `contact.email`, and the FormSubmit endpoints (`https://formsubmit.co/ajax/hello@pak-mesh.pk`).
  **Re-activate FormSubmit for the new address** (one submission + click the emailed link).
- The email also appears in `index.html` (the no-JS fallback for the contact list and the form `action`), `README.md`,
  `CODE_OF_CONDUCT.md`, `SECURITY.md`, `docs/`. `scripts/set-site-url.js --email hello@pak-mesh.pk` rewrites those.

## 5. Verify

- `https://pak-mesh.pk/` loads; `https://www.pak-mesh.pk/` redirects to it; `http://` redirects to `https://`.
- The old `matx104.github.io/PAK-MESH/` URL redirects to the custom domain automatically (GitHub does this once the
  custom domain is set).
- Open Graph preview (paste the URL into a chat app) shows the PAK-MESH card.
- Scan the regenerated site QR with a phone.
- Submit the join form once; the email arrives at `hello@`.

## 6. Keep it healthy

- Renewal date in the maintainers' calendar, 30 days ahead.
- Registrar and DNS credentials in the chair's password manager with a documented recovery path (not in this repo).
- If the chair changes, transfer the domain — don't leave it with a former maintainer.

## References

- GitHub Docs: *Configuring a custom domain for your site* — <https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site>
- Cloudflare: *Email Routing* — <https://developers.cloudflare.com/email-routing/>
