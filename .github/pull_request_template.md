<!-- Thanks! Keep the title imperative: "Add Urdu quick-start card", "Fix slot table on radio page". -->

## What this changes

<!-- One or two sentences. Link the issue or ADR if there is one. -->

## Checklist

- [ ] Every claim I added or changed carries a label (**verified / inferred / open**) and a source.
- [ ] No channel keys, QR codes, credentials or precise locations anywhere in this PR.
- [ ] Regulatory wording says "not legal advice" and points to PTA.
- [ ] If I touched `index.html`: every nav route still renders at ~390 px and ~1280 px, no horizontal overflow, no console errors (`python3 -m http.server 8080`).
- [ ] If I touched `data/nodes.json`: it parses (`python3 -m json.tool data/nodes.json`).
- [ ] If I changed the radio standard: there is an ADR in `docs/decisions/` and a migration note.
- [ ] Brand is "PAK-MESH"; *Meshtastic* appears only descriptively.
