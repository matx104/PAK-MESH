# Directory listing checklist

**Goal:** when someone searches "Meshtastic Pakistan", they find PAK-MESH.
Pakistan currently has **no officially listed Meshtastic local group** *(verified against the Meshtastic local-groups
page guidance as summarised Dec 2026 — the page itself would not load for us; MeshAtlas lists only TTN Pakistan for
LoRaWAN, verified Dec 2026)*. Getting listed is Phase 2/3 work but the prerequisites are cheap — start now.

## Prerequisites (do these first)

- [x] A public website — <https://matx104.github.io/PAK-MESH/>
- [x] A public repository with the radio plan and the knowledge base — this repo
- [x] A name that doesn't imply official sponsorship — "PAK-MESH" ([ADR 0004](../decisions/0004-brand-pak-mesh-not-meshtastic-pakistan.md))
- [x] A one-line description: *"PAK-MESH — an independent community Meshtastic mesh in Karachi, Pakistan. Region TH,
      slot 16 (923.875 MHz), LongFast."*
- [x] A **WhatsApp group invite** — <https://chat.whatsapp.com/IQjiNSfni8e1m86p2GLKcP> (public; listed on the site)
- [ ] A **non-expiring Discord invite** — pending; add to `js/config.js` when it exists
- [ ] Evidence of current activity: a monthly drill log or a screenshot of a node list with timestamps.

## 1. Meshtastic local groups page

Source: <https://meshtastic.org/docs/community/local-groups/>

- [ ] Re-read the page's current rules (trademark, naming, link requirements). They may have changed since Dec 2026.
- [ ] Prepare the entry: name **PAK-MESH**, city/country **Karachi, Pakistan**, website, chat invite (non-expiring),
      radio settings line.
- [ ] Submit **either** by a docs pull request to the Meshtastic docs repository **or** by asking on the official
      Meshtastic Discord (<https://discord.gg/meshtastic>) — per the page's instructions.
- [ ] If submitting a PR: follow their contributing guide; keep the entry format identical to neighbours' (e.g. the
      India entries); mention "independent community, not affiliated with Meshtastic LLC".
- [ ] Record the outcome in this file and in `docs/sources.md`.

## 2. MeshAtlas directory

Source: <https://blog.meshatlas.org/networks/community-networks-in-asia/>

MeshAtlas currently lists **The Things Network Pakistan (LoRaWAN)** only. Their "Corrections and additions" asks for:
name, country and service area, technology, public website or community page, known radio configuration, and evidence
of current activity.

- [ ] Send: *PAK-MESH · Pakistan · Karachi (pilot: multiple districts) · Meshtastic ·
      <https://matx104.github.io/PAK-MESH/> · TH, slot 16 (923.875 MHz), LongFast · drill log attached.*
- [ ] Ask them to note that Pakistan now has a Meshtastic community in addition to LoRaWAN.

## 3. Reddit — r/MeshtasticPK

Source: <https://www.reddit.com/r/MeshtasticPK/>

- [ ] Post a short introduction: who we are, the radio plan with the PTA reasoning, the site link, how to join.
- [ ] Ask the moderators to pin it (or to add the link to the sidebar).
- [ ] Reply in the r/PakistaniTech Lahore thread pointing to the plan.

## 4. The maps

- [ ] Decide (chair) whether one **beacon** node may uplink to the public MQTT feed so the map shows presence. Position
      coarse; no member nodes uplink without explicit consent.
- [ ] MeshMap.live, Meshtastic node map (liamcottle) — nothing to submit; presence is automatic via MQTT.

## 5. Later

- [ ] Wikipedia: a "Meshtastic" article mention is not appropriate until we're notable; don't.
- [ ] Local press / university radio clubs — Phase 3.

## Trademark reminder

Keep branding primary: **PAK-MESH**. Never "Meshtastic Pakistan" or "Meshtastic Karachi" as a group name or link
text. *Meshtastic* is a registered trademark of Meshtastic LLC; we are independent.

## References

See [docs/sources.md](../sources.md) for URLs and last-checked dates.
