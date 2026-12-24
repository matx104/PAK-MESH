# Outreach kit

**Audience:** anyone giving a PAK-MESH talk or demo at a university society, radio club, makerspace or school.
**Goal of every session:** three people fill in the join form and one offers a rooftop.

Everything here is copy-paste ready. Keep the brand primary (**PAK-MESH**), say we're independent of Meshtastic LLC,
and be honest about the regulatory grey areas — students respect that more than hype.

## 1. The pitch (one paragraph, for emails and posters)

> PAK-MESH is a volunteer-run radio mesh in Karachi: small, cheap LoRa devices that pass text messages hop by hop with
> no mobile network and no internet. It works through load-shedding, it's open source, and it's built by people like
> you. We're in a successful proof-of-concept phase and looking for students who want to flash a board, host a relay,
> or write the documentation the next city will use. No experience needed; about Rs 6,250 to get on the air.

## 2. What we offer / what we ask

| We offer | We ask |
|---|---|
| A 20-minute talk + live demo (no network needed — that's the point) | A room and a faculty sponsor |
| A hands-on "flash your first node" workshop for 5–15 people | An announcement in the society's channels |
| Mentorship on the eight-step setup, by chat or screenshare | Optionally: a rooftop for a relay (building permission needed) |
| The knowledge base — decisions, guides, sources — free to reuse | Feedback: what confused you, what's missing |

## 3. The 20-minute demo script

| Time | What | Notes |
|---|---|---|
| 0–3 | **Why.** Load-shedding, monsoon flooding, dead spots. "What if you could text your family with no towers?" | Ask the room: who lost network in the last rains? |
| 3–8 | **Live demo.** Two nodes, two phones in **airplane mode with Bluetooth on**. Send a message across the room. Walk out of the room with one node; show it still arrives via the relay node on the table. | Test this exact setup the day before. Bring a third node as a relay and a fourth as a spare. |
| 8–13 | **How.** Chirps, slow = far, mesh = telephone game (2 min). Then the honest regulatory picture: PTA's 920–925 MHz band, 200 mW ERP, why not 868 MHz, the open questions (3 min). | Link the chair's guide for the physics. |
| 13–18 | **Joining.** The site, the eight-step guide, costs (Rs 3,025 DIY – Rs 6,250 Heltec), the join form. Show the form on screen. | QR code to `#join` on the last slide. |
| 18–20 | **Q&A.** | Seed a question: "How far does it go?" |

**Talk track for faculty:** open-source firmware and apps; LoRa PHY (spreading factor, link budget), mesh routing
(managed flooding, hop limits), duty-cycle regulation, spectrum policy; a real community service. No commercial
interest; no data collected.

## 4. Logistics checklist

- [ ] 3–4 nodes flashed on the stable firmware, configured with the radio plan, **batteries charged**
- [ ] 2 phones with the app installed and paired beforehand
- [ ] A laptop with [flasher.meshtastic.org](https://flasher.meshtastic.org) loaded, a **data** USB cable, for the
      workshop part
- [ ] Printed setup cards (the site's Start page has a "Print this card" button) and the emergency card
- [ ] A slide with the QR code to <https://matx104.github.io/PAK-MESH/#join> (the site ships one at
      `assets/qr-site.svg`)
- [ ] The join form works (FormSubmit activated) **before** the session
- [ ] Know where the nearest member/relay is, so "will it reach my house?" has an answer

## 5. Follow-up email (send within 24 h)

> Subject: Thanks for having us — PAK-MESH next steps
>
> Hi [name],
>
> Thanks for hosting yesterday. As promised: the setup guide is at <https://matx104.github.io/PAK-MESH/#start>
> and the join form (we send the chat invites and your member-channel QR) at <https://matx104.github.io/PAK-MESH/#join>.
>
> Before buying a board: get the **868/915 MHz** variant (Heltec V3 is the common starter, ≈ Rs 6,250). Never 433 MHz.
>
> If anyone can host a rooftop relay, reply here — roofs matter more than money.
>
> — [name], PAK-MESH

## 6. Workshop: "flash your first node" (90 minutes)

1. (10) The pitch + demo above.
2. (10) Hand out cards; everyone installs the app and opens the flasher.
3. (40) Flash, pair, set region TH, slot 16, power, name. Pairs help each other; one mentor per five people.
4. (15) Add the member channel (QR given on the day to those who've filled the form), send a message across the room.
5. (10) Walk test outside: who still hears the relay?
6. (5) Registry: collect short names and coarse areas; add to `data/nodes.json`.

## 7. Safety and legal notes to say out loud

- Not an emergency service. PTA is the authority; this is a hobby on a licence-free band with open questions.
- Buy the right band variant; never 433 MHz. Fit the antenna before power.
- Battery polarity matters — check +/− before plugging a cell.

## 8. Where to start in Karachi

University engineering and computer societies (NED, FAST-NUCES, IBA, Karachi University, UIT, SSUET, Hamdard,
DHA Suffa and others), amateur-radio and makerspace groups, and any housing society with a tall building and a
willing committee. Start with one; let the photos do the rest.

## References

[Directory listing checklist](directory-listing-checklist.md) · [Onboarding runbook](../guides/onboarding-runbook.md) ·
[Radio rules and PTA notes](../guides/radio-rules-and-pta-notes.md)
