# Roadmap

**Status:** Phase 0 complete; Phase 1 in progress (Dec 2026).
Each phase has **exit criteria** so "are we there yet?" has an answer. Targets are proposals by the founders — amend
via PR.

## Phase 0 — Proof of concept ✅ (complete)

| | |
|---|---|
| Goal | Prove a Meshtastic mesh works between founders' nodes in Karachi. |
| Exit criteria | Founders' nodes exchange messages on one radio plan; the plan is written up. |
| Outcome | **Successful.** Radio plan fixed (TH · slot 16 · LongFast), documented in [ADR 0001](../decisions/0001-use-region-th-920-925-mhz.md) and [ADR 0002](../decisions/0002-longfast-preset-and-hop-limit.md). |

## Phase 1 — Pilot cohort (now)

| | |
|---|---|
| Goal | 10–20 member nodes across several districts, 1–2 rooftop relays, a working onboarding flow. |
| Exit criteria | • ≥ 12 member nodes active in a monthly drill • ≥ 1 relay on air with > 24 h uptime • onboarding runbook executed ≥ 5 times with a median reply time < 3 days • join form live and activated • site and knowledge base public on GitHub Pages • letter to PTA sent |
| Workstreams | Onboarding (runbook), relay siting ([Antennas](../guides/antennas-and-placement-in-karachi.md)), site ([ADR 0005](../decisions/0005-static-site-on-github-pages.md)), directory presence ([Checklist](directory-listing-checklist.md)). |
| Risks | Volunteer bandwidth; a key leak (→ rotate); no rooftop hosts (→ ask in the join form, we do). |

## Phase 2 — City mesh

| | |
|---|---|
| Goal | Continuous coverage between major districts of Karachi; the mesh is useful on an ordinary day. |
| Exit criteria | • A handheld in each of ≥ 8 districts hears a relay • 2-hop delivery success ≥ 70 % in drills • ≥ 40 registered nodes • key-rotation procedure rehearsed once • preset decision reviewed against [ADR 0002 triggers](../decisions/0002-longfast-preset-and-hop-limit.md) |
| Workstreams | Relay grid; monthly drills with logged participation; node registry kept current; preset review; maybe a public MQTT-uplinked "beacon" node so the map shows *something*. |

## Phase 3 — National chapters

| | |
|---|---|
| Goal | Lahore and Islamabad run the same radio plan and knowledge base. |
| Exit criteria | • ≥ 1 relay and ≥ 5 nodes in each city • a local maintainer per city • a chapter section in this repo • listing on the Meshtastic local-groups page |
| Note | Same band, same slot, same preset. New cities don't need new decisions — they need rooftops. |

## Phase 4 — Resilience (horizon)

- Hybrid backhaul (a VPS hub while the internet is up — the chair's guide, Level 6).
- Delayed-delivery experiments (Reticulum on spare boards — Level 5).
- Printed/Urdu quick-start cards for offline onboarding.
- A "mesh status" beacon page on this site.

## How we track

- **Monthly drill** — participation and 1/2/3-hop success logged in the maintainers' chat; summary pasted into the
  roadmap's phase table.
- **Registry** — `data/nodes.json` is the count of record.
- **Site** — the join form's arrival rate (informal).

## Changing this roadmap

Open a PR. Phase goals and exit criteria need the chair's agreement; typos don't.
