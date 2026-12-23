# Radio rules and PTA notes

> **This is not legal advice.** Pakistan's telecom regulator is the **Pakistan Telecommunication Authority (PTA)**;
> spectrum is coordinated with the **Frequency Allocation Board (FAB)**. We are hobbyists summarising a public
> document. Confirm anything that matters with PTA before you buy or transmit.

## What we read, and how sure we are

| Claim | Label | Source / date |
|---|---|---|
| The current document is PTA's *Regulatory Framework for Short Range Devices and Terrestrial IoT Services*, **v1.4, 18 Dec 2025**, replacing the framework of 23 May 2022. | verified (document exists, dated) | PTA website, link below |
| The **2022 text**, read in full: SRD bands, power limits, listed ranges, type-approval condition, LPWAN licensing, trial provisions. | verified | chair's guide read it in Dec 2026 |
| What **v1.4 changed** (e.g. trials up to 10 devices/model for 6 months; data localisation for licensed IoT) | **inferred** — from secondary reports; the PDF would not load for the chair's guide | secondary reports, Nov–Dec 2026 |
| Meshtastic **region table**: TH = 920–925 MHz, 27 dBm ceiling, 10 % hourly duty cycle; EU_868 = 869.4–869.65 MHz; US = 902–928 MHz default 906.875 | verified | firmware source, Dec 2026 |
| Pakistan's 900 MHz mobile band runs 880–915 / 925–960 MHz and Pakistani operators use it | inferred (band plan known; operator use "believed") | chair's guide |
| Slot 16 on TH = 923.875 MHz and coincides with the public LongFast channel | inferred (arithmetic) | this repo |
| Whether a private mesh needs type approval or any authorisation | **open** | — |
| Whether encrypted traffic is permitted on SRD links | **open** | — |

## The SRD table, in plain words

| Band | Power limit | Range PTA lists | Notes |
|---|---|---|---|
| 865–868 MHz | under 20 mW ERP | 10 m | must stop if it interferes with mobile networks |
| **920–925 MHz** | **up to 200 mW ERP** | **100 m** | must stop if it interferes with mobile networks |

- **Licence-free, secondary basis.** Inside the limits you may operate without a licence — but you must not cause
  interference, you get no protection from it, and you must stop transmitting if you do interfere.
- **Type approval is a written condition** ("SRDs shall require type approval", Telecom Act §29). The 2022 text also
  says a device must have no "readily accessible control" to set it outside the limits — which every hobby board has.
  We believe Heltec/LilyGO/RAK/Seeed boards and RFM95 modules are unlikely to hold PTA type approval *(inferred; we
  did not check PTA's lists)*.
- **"Maximum allowable range"** is listed per row (100 m for our band). A mesh linking homes a kilometre apart goes
  well past that description. **Open** whether that binds anyone.
- **Networks are licensed separately.** LPWAN IoT networks on 920–925 MHz may use 1 W EIRP with a PTA licence
  (2022 text: Rs 1,000 application, Rs 100,000 to start, Rs 5,000/year per base station, five years). A private text
  mesh is not a base-station network, but it doesn't fit either track cleanly.
- **Trials.** 2022: research tests of up to 5 devices per model without an LPWAN licence, with a PTA certificate
  (~8 weeks). v1.4 reportedly: non-commercial trials up to 10 devices per model for up to 6 months *(inferred)*.
- **Encryption.** No official statement either way. Meshtastic encrypts by default. Treat the position as unresolved,
  not as permitted. If it were disallowed, Meshtastic can run unencrypted at the cost of all privacy.

## What "ERP" means, and the power table

**ERP** = transmitter power + antenna gain − cable loss, with gain measured against a half-wave dipole (dBi − 2.15).
A plain dipole adds nothing; a 5 dBi antenna adds ≈ 3 dB. PTA's SRD table uses **ERP**; its 1 W LPWAN figure is
**EIRP** (uses dBi directly). Subtracting the full dBi figure errs safe by ≈ 2 dB.

| Milliwatts | dBm | |
|---|---|---|
| 10 mW | 10 dBm | |
| 20 mW | ≈ 13 dBm | the 865–868 limit |
| 100 mW | 20 dBm | SX1276/RFM95 maximum |
| **200 mW** | **≈ 23 dBm** | **our band's ERP limit** |

Community setting (see [ADR 0001](../decisions/0001-use-region-th-920-925-mhz.md)): 20 dBm with a stock (≈2 dBi) or
3 dBi antenna; 16 dBm with 8 dBi; 13 dBm with 11 dBi. In Meshtastic, `0` means "region maximum" — never leave it.

**Duty cycle** = share of time a device may transmit. Region TH enforces **10 % per hour**; leave "Override Duty
Cycle" off. (≈ 6 minutes of airtime an hour — plenty for text.)

## Open questions — our letter to PTA

We intend to ask PTA in writing and keep the reply. The letter (adapt as needed):

> Subject: Clarification — licence-free use of short-range LoRa devices for a private, non-commercial community text
> mesh (SRD framework v1.4)
>
> Dear Sir/Madam,
>
> We are a volunteer community in Karachi operating a small number of low-power LoRa radios (Meshtastic open-source
> firmware) on **920–925 MHz**, within the SRD limits in the Regulatory Framework for Short Range Devices and
> Terrestrial IoT Services: transmit power set so that ERP stays at or below **200 mW**, with a self-imposed 10 % duty
> cycle. The network is private, non-commercial, and used for text messages only.
>
> We would be grateful for clarification on the following:
>
> 1. Does such a private, non-commercial text mesh qualify for licence-free use as short-range devices, or does it
>    require any authorisation under the framework?
> 2. Do hobby-grade development boards (Heltec, LilyGO, RAK, Seeed; RFM95-class modules) require type approval for
>    personal use in small quantities? Is there a no-objection certificate route for a personal import of a few boards?
> 3. Does the "maximum allowable range" listed for the band (100 m) apply to a mesh of such devices relaying between
>    fixed locations, and if so what does compliance require?
> 4. Is encrypted traffic permitted over SRD links of this kind?
> 5. Could you confirm the current text of version 1.4 (18 Dec 2025) as it relates to the 920–925 MHz SRD row, and any
>    non-commercial trial provisions that might apply to us?
>
> We will cease or adjust operation on any instruction from the Authority.
>
> Sincerely, [name], on behalf of PAK-MESH

Before sending: the chair reviews; we save a copy of the framework PDF (both versions) and the reply under
`docs/legal/` (add to the repo only if PTA has no objection to sharing).

## Lowering our risk (does not make anything legal)

- Use one PTA-listed band, the same band for the whole group.
- Keep ERP at or below the limit for the band, counting antenna gain.
- Leave "licensed operator" and "Override Duty Cycle" **off**.
- Keep transmissions short and infrequent.
- Stop and fix if we interfere with anything.
- Keep the network private and non-commercial.
- Ask PTA in writing; keep the reply.

## References

- PTA framework v1.4 (18 Dec 2025) — <https://www.pta.gov.pk/assets/media/2025-12-18-Revised-IoT-and-SRD-Framework-18-Dec-2025.pdf>
- Chair's guide, *Radio rules in Pakistan* — <https://omairaslam.com/lora/rules.html> (the fullest write-up we have)
- Chair's guide, *Hybrid and licensed* (amateur licence route) — <https://omairaslam.com/lora/level-6.html>
- LoRa Alliance regional parameters (industry summary for LoRaWAN, lists Pakistan under a 923 MHz plan; **not** an
  authorisation) — cited in the chair's guide
