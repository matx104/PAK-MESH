# Site data files

Everything in `data/` is plain JSON that the site reads at load time. Edit the file, commit, done — no code changes.
All files must stay valid JSON (`python3 -m json.tool data/<file>` to check); CI checks this.

| File | Read by | Purpose |
|---|---|---|
| `nodes.json` | Map page → *Node registry* | Public node list. Rules and schema in [Node registry](node-registry.md). |
| `news.json` | News page | Short, dated updates. |
| `events.json` | News page → *Upcoming* | Events with optional `.ics` download. |
| `firmware.json` | Start page badge | Which firmware line the mesh is on. |
| `gallery.json` | Team page → *Member builds* | Photos of member setups, with consent. |
| `hardware.json` | Hardware page → *Tested by members* | Field results, separate from the guide's list. |

Rules for all of them: no keys, QR codes, credentials, exact coordinates or personal data. Coarse areas only.

## `news.json`

Newest first. `link` is a site route (`#start`) or a full URL; omit to show no link.

```json
{ "date": "2026-12-23", "tag": "site", "title": "Site and knowledge base are live", "body": "One or two sentences.", "link": "#start" }
```

## `events.json`

```json
{
  "id": "monthly-drill",            // unique, used for the calendar entry
  "title": "Monthly mesh drill",
  "date": "2027-01-09",             // YYYY-MM-DD, or null for "date to be announced"
  "start": "20:00", "end": "21:00", // 24h, Pakistan time
  "location": "Member channel (radio)",
  "recurrence": "monthly",          // "monthly" adds a repeat rule to the .ics; or null
  "description": "One or two sentences."
}
```

If `date` is `null`, the page shows "Date to be announced" and no calendar button.

## `firmware.json`

Set after checking <https://github.com/meshtastic/firmware/releases>: the newest release **not** marked alpha or
pre-release is `stable`; the newest alpha goes in `alpha` so members know what to avoid.

```json
{ "stableLine": "2.7", "stable": "2.7.26", "stableDate": "2026-06-24", "alpha": "2.8.3", "alphaDate": "2026-11-30", "checked": "2026-12-23", "source": "https://github.com/meshtastic/firmware/releases", "note": "Flash the newest release NOT marked alpha/prerelease." }
```

## `gallery.json`

Photo of a node, a window install, a rooftop relay, a workshop. **Consent is mandatory**: the owner must agree to the
photo being public, and no face, house number, street sign or screen with a real name/position may be visible.
Put the image under `assets/gallery/` (≤ 1600 px wide, JPEG or WebP, ≤ 300 KB).

```json
{
  "image": "assets/gallery/window-node-clifton.jpg",
  "alt": "A Heltec V3 on an upper-floor window sill, antenna vertical",
  "caption": "Window node, 6th floor, Clifton — reaches two relays",
  "by": "CLF3",                     // node short name, never a real name
  "area": "Clifton",                // coarse
  "date": "2026-12-23"
}
```

## `hardware.json`

"What happened when a member actually used this in Karachi." `result` is `works`, `partial` or `fails`.

```json
{
  "board": "Heltec V3.4", "radio": "SX1262", "firmwareLine": "2.7.x stable",
  "antenna": "stock rubber-duck (~2 dBi) at 20 dBm", "result": "works",
  "verifiedBy": "Chair's LoRa guide, December 2026", "notes": "One or two sentences."
}
```

Use the **"Hardware test report"** issue template to submit a result without editing JSON yourself.

## Removing your data

Ask a maintainer (join form or chat) and your row is deleted at the next commit. The Git history keeps older versions;
say so if that matters to you and a maintainer can rewrite history for that file.
