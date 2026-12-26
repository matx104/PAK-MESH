# TODO

What is left, and who it needs. Each item links to its GitHub issue.
Last updated: 2026-12-26.

## Needs Abdullah / the maintainers

- [ ] **Set the first monthly drill date** — [#4](https://github.com/matx104/PAK-MESH/issues/4).
      Give a date; it goes in `data/events.json`, which turns on the "Add to calendar" button, plus a news item.
- [ ] **Answer join requests** — as they arrive, reply with the template in
      [`docs/guides/onboarding-runbook.md`](docs/guides/onboarding-runbook.md) and attach the member-channel QR.
- [ ] **Discord server** — deferred; [#9](https://github.com/matx104/PAK-MESH/issues/9).
      When ready, follow [`docs/community/chat-setup.md`](docs/community/chat-setup.md), then paste a
      non-expiring invite into `js/config.js` — the site shows Discord automatically.
- [ ] **Logo** — deferred. Replace `assets/logo.svg` (then run `node scripts/build-assets.js` to regenerate icons
      and the social preview). Same file paths, no code changes.

## Needs the chair (Omair Aslam)

- [ ] **MQTT uplink policy** — [#10](https://github.com/matx104/PAK-MESH/issues/10),
      [`docs/decisions/0007-mqtt-uplink-policy.md`](docs/decisions/0007-mqtt-uplink-policy.md) (proposed: one beacon
      relay reports an approximate position so the public map is not empty).
- [ ] **Custom domain** `pak-mesh.pk` and a `hello@` address — [#11](https://github.com/matx104/PAK-MESH/issues/11),
      runbook in [`docs/community/custom-domain.md`](docs/community/custom-domain.md).
- [ ] **Sign and send the PTA letter** — [#12](https://github.com/matx104/PAK-MESH/issues/12),
      [`docs/community/pta-letter.md`](docs/community/pta-letter.md).
- [ ] **Member-channel QR** — create it, keep it out of the repo, and send it to members per the runbook.

## Needs members

- [ ] **First member-build photo** — [#3](https://github.com/matx104/PAK-MESH/issues/3). No faces, house numbers or
      exact positions.
- [ ] **Hardware test reports** — [#5](https://github.com/matx104/PAK-MESH/issues/5), using the issue template.
- [ ] **Directory listings** (Meshtastic local groups, MeshAtlas, r/MeshtasticPK) —
      [#6](https://github.com/matx104/PAK-MESH/issues/6), checklist in
      [`docs/community/directory-listing-checklist.md`](docs/community/directory-listing-checklist.md).

## Done (so nobody redoes it)

- Urdu review and the remaining pages translated ([#1](https://github.com/matx104/PAK-MESH/issues/1),
  [#2](https://github.com/matx104/PAK-MESH/issues/2)) — 12 of 13 pages bilingual.
- WhatsApp group renamed to PAK-MESH ([#7](https://github.com/matx104/PAK-MESH/issues/7)).
- Join form verified end to end — a test submission reached the maintainers' inbox ([#8](https://github.com/matx104/PAK-MESH/issues/8)).

Finished something? Tick it here, close the issue, and update the date at the top.
