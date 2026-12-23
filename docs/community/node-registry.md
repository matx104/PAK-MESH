# Node registry

`data/nodes.json` is the public list of PAK-MESH nodes. It is rendered on the site's Map page and is our count of
record for the [roadmap](roadmap.md).

## Rules (non-negotiable)

- **Coarse area only.** A district or neighbourhood name ("Clifton", "Gulshan-e-Iqbal Block 7"). **Never** coordinates,
  street addresses, or building names.
- **Short name + optional long name.** No real names. The same names you use on the mesh.
- **Owner consent.** Only add a node once its owner has agreed (the onboarding runbook asks).
- **No keys, no QR, no admin details.** Ever. See [SECURITY.md](../../SECURITY.md).
- **Status is honest.** `active` means it participated in the last drill; otherwise `inactive`. `planned` for relays
  not yet on air.

## Schema

```json
[
  {
    "short": "CLF3",
    "name": "KHI-Clifton-03",
    "role": "CLIENT",
    "area": "Clifton",
    "city": "Karachi",
    "status": "active",
    "notes": "Window node, 6th floor"
  }
]
```

| Field | Required | Values |
|---|---|---|
| `short` | yes | ≤ 4 characters, unique in the file |
| `name` | yes | the node's long name |
| `role` | yes | `CLIENT` · `CLIENT_BASE` (relay) · `ROUTER` (only with a decision record) · `LOCATOR` / `TAK_TRACKER` / `SENSOR` |
| `area` | yes | coarse area name |
| `city` | yes | `Karachi` for now |
| `status` | yes | `active` · `inactive` · `planned` |
| `notes` | no | one short line; nothing identifying |

## Adding your node

1. Fork or edit `data/nodes.json` on GitHub (the web editor is fine).
2. Append an entry, keep the array sorted by `short`.
3. Run `python3 -m json.tool data/nodes.json` to check it parses.
4. Open a PR titled `registry: add <short>`. A maintainer merges after the monthly drill confirms activity — or ask a
   maintainer to add it for you via the join form.

## Removing / changing

Node sold, moved, or you'd like it forgotten: open a PR or message a maintainer. Rows are deleted, not blanked, so
the history stays tidy (the Git history still has it — say so in your request if that matters to you, and a maintainer
can rewrite if necessary).

## What the site does with it

`js/app.js` fetches the file at load and renders a table on the Map page. If the file is `[]`, the page shows an
empty state instead. Nothing else reads it.
