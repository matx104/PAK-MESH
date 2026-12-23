# ADR 0003: Channel scheme — member channel primary, public channel secondary

| | |
|---|---|
| **Status** | Accepted — 2026-12-23 |
| **Depends on** | [0001 Region TH, slot 16](0001-use-region-th-920-925-mhz.md) |
| **Related** | [Etiquette and safety](../guides/etiquette-and-safety.md) · [SECURITY.md](../../SECURITY.md) |

## Context

Meshtastic channels are encrypted with a shared 256-bit key derived from the channel name plus an optional PSK. The
**default public channel** (`LongFast`) uses a key everyone on earth shares — it is, in effect, unencrypted. Node
names, positions and telemetry are broadcast on the **primary** (first) channel by default. Two nodes on different
primary channel names also land on different frequency slots unless the slot is set by hand *(verified — chair's
guide, Dec 2026)*.

We need: (a) a private space for members, (b) a way for non-members to find us, (c) a scheme a newcomer cannot get
wrong in the first ten minutes.

## Decision

1. **Primary channel = the PAK-MESH member channel.** Encrypted with a random key created once by the maintainers.
   Delivered as a **QR code / share link** to each approved member — never published.
2. **Members scan the QR with *Replace*, not *Add***, so the member channel becomes primary on every node and node
   info, position and telemetry stay under the member key.
3. **Secondary channel (optional) = the default public `LongFast` channel**, for hearing and being heard by
   non-members. Nothing private ever goes there.
4. **Frequency slot is set by hand to 16** on every node (see ADR 0001) so the public channel is reachable too.
5. **Location precision** is set per channel: exact position only on the member channel; low or off on the public
   channel.

## Reasoning

- **Why primary, not secondary?** Whatever is primary carries your node's identity and telemetry. If the public
  channel is primary, every member's node name and position are broadcast to anyone with the default key. Making the
  member channel primary closes that leak by default rather than by instruction.
- **Why Replace instead of Add?** Adding the member channel leaves the public channel primary (see above). Replace is
  the one-tap path to the secure layout; it's also what the app's "Share channels as Replace or Add" feature is for.
- **Why keep the public channel at all?** Discovery. A curious newcomer with a stock node on TH slot 16 will hear our
  public traffic and can be pointed to the join form. Without it we're invisible.
- **Why never publish the key?** A published key is a public channel with extra steps. The vetted join flow
  ([ADR 0006](0006-vetted-join-flow.md)) is what makes "member" mean anything.
- **Why hand-set slot 16?** Because the member channel's name would otherwise derive a different slot from
  `LongFast`, splitting the mesh silently.

## Consequences

- Newcomers need the QR before they can hear member traffic — by design; the join form is the front door.
- Removing a member means **rotating the member key**: create a new channel, distribute a new QR, everyone scans with
  Replace. Plan for a short window of confusion. Rotations are announced with a date.
- Typing the channel name by hand does **not** reproduce the key — only the QR or the share link does.
- Node IDs are always sent unencrypted; so is the existence of traffic. Members are told not to rely on secrecy of
  *presence*.
- QR codes carry radio settings too, so members are told to scan only codes from the maintainers.

## Alternatives considered

- **Public channel only.** Rejected: no privacy for positions or names; defeats the "no real names" rule by omission.
- **Member channel only, public removed.** Rejected for now: kills discovery. May be revisited if the public channel
  becomes noisy.
- **Publish the member key on the site behind a "I agree" click.** Rejected: nothing stops a crawler; a vetted flow
  costs a volunteer two minutes per applicant and keeps the key meaningful.
- **Secondary member channel + primary public, with a rule "don't share position".** Rejected: rules lose to defaults.

## Key rotation procedure

1. Create a new channel in the app (random key). Name it under 12 characters.
2. Export the QR and the share link. Do **not** commit either to this repo.
3. Announce in the member chat and by email: "Rotate by <date>. Scan with Replace."
4. On the date, switch relays first, then confirm handhelds report hearing the relay.
5. Members who miss the window re-request via the join form.

## References

- Chair's guide, *Meshtastic*, steps 7–12 — <https://omairaslam.com/lora/level-2.html>
- Chair's guide, *Privacy and security* — <https://omairaslam.com/lora/privacy.html>
