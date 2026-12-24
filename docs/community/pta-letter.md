# Letter to PTA — ready to send

**Status:** draft, awaiting the chair's sign-off. Full background: [Radio rules and PTA notes](../guides/radio-rules-and-pta-notes.md).

## Before sending

- [ ] Chair reads and signs. Use a real name, a postal address and a phone number PTA can reply to.
- [ ] Find the current submission route on <https://www.pta.gov.pk> (licensing / type approval / Spectrum directorate
      contact page) — use whatever "complaints / queries" or "licensing" address is listed on the day.
- [ ] Attach: the SRD framework PDF (both versions you have), the one-page description of PAK-MESH (below), and the
      radio settings from [ADR 0001](../decisions/0001-use-region-th-920-925-mhz.md).
- [ ] Send by a channel that leaves a record (email with delivery receipt, or a registered letter with a copy).
- [ ] Save the reply. If PTA has no objection to sharing it, add it under `docs/legal/` (redacting personal data).
- [ ] Update the *Open questions* tables in the PTA notes and ADR 0001 with the answers — or with "asked, awaiting
      reply (date)".

## One-page description (attach)

> **PAK-MESH** is a volunteer community in Karachi operating a small number of low-power LoRa radios running the
> open-source Meshtastic firmware. The radios exchange short text messages by relaying them between devices; they do
> not connect to any telephone network and carry no commercial traffic. Transmissions are on **920–925 MHz**, with
> transmit power set so that effective radiated power remains at or below **200 mW**, and a self-imposed duty-cycle
> limit of 10 % per hour. The community keeps written radio rules, a public knowledge base, and a code of conduct, and
> will adjust or cease operation on any instruction from the Authority.

## The letter

> Subject: Request for clarification — licence-free use of short-range LoRa devices for a private, non-commercial
> community text mesh (Regulatory Framework for SRDs and Terrestrial IoT Services, v1.4)
>
> Dear Sir/Madam,
>
> We write on behalf of PAK-MESH, a non-commercial volunteer community based in Karachi. We operate a small number of
> low-power LoRa short-range devices (open-source Meshtastic firmware) that relay short text messages between members.
> The devices operate on **920–925 MHz**, with transmit power configured so that effective radiated power does not
> exceed **200 mW**, and with a duty-cycle limit of 10 % per hour. The network is private, carries no commercial
> traffic, and is not connected to any public telecommunications network.
>
> We have read the Authority's Regulatory Framework for Short Range Devices and Terrestrial IoT Services and wish to
> ensure that our use is consistent with it. We would be grateful for clarification on the following:
>
> 1. Whether a private, non-commercial text-messaging mesh of this kind qualifies for licence-free use under the
>    short-range device provisions, or requires any authorisation under the framework.
> 2. Whether hobby-grade development boards and modules (for example Heltec, LilyGO, RAK and Seeed devices, and
>    RFM95-class modules) require type approval for personal use in small quantities; and whether a no-objection
>    certificate is required for the personal import of a few such boards.
> 3. Whether the "maximum allowable range" listed for the band applies to a mesh of such devices relaying between fixed
>    locations, and what compliance would require in that case.
> 4. Whether encrypted traffic is permitted over short-range device links of this kind.
> 5. Whether any of the trial or non-commercial provisions in version 1.4 of the framework apply to our activity, and
>    how we should register if so.
>
> We would be happy to provide any further technical detail, or to demonstrate the devices to the Authority. We will
> cease or adjust our operation in accordance with any instruction.
>
> Yours faithfully,
>
> [Name]
> [Role — e.g. Chair, PAK-MESH]
> [Postal address]
> [Phone] · [Email]
> [Date]

## After the reply

- Record the outcome in the PTA notes, ADR 0001 and this page.
- If the answer restricts encryption or requires approval, open a new ADR before changing anything on the mesh.
