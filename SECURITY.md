# Security & privacy

## Reporting a vulnerability

Found a problem with the site or repo? Please **do not** open a public issue.
Use GitHub's private vulnerability reporting on this repository, or email
**muhammad.atx@gmail.com** with the subject `PAK-MESH security`.

## Operational safety rules

The mesh is only as safe as its weakest node. These apply to everyone.

| Never publish | Why | Where it belongs |
|---|---|---|
| Member-channel keys or QR codes | Anyone with the key reads everything on the channel. | In person, or in the member chat after someone has joined. |
| Exact home coordinates / node positions | Public channels are readable by anyone with the default key. | Coarse areas only, in `data/nodes.json`. |
| Admin keys, MQTT credentials, Wi-Fi passwords | Give control of your node or network to a stranger. | Your own password manager. |
| Other people's names, numbers or addresses | Consent. | Nowhere in this repo. |

## What is and is not private on the mesh

- **Default public channel (`LongFast`)** — effectively public. Node names, positions
  and telemetry sent on it are readable by anyone. Assume everything on it is public.
- **Member channel** — encrypted with a shared key. Every member holds the key, so it
  is as trustworthy as the membership. Remove someone = rotate the key.
- **Direct messages** — end-to-end encrypted to one node.
- **Node IDs** — always sent unencrypted.

Background: `docs/guides/etiquette-and-safety.md` and the privacy chapter of the
[chair's LoRa guide](https://omairaslam.com/lora/privacy.html).

## Scope

In scope: this website, this repository, the community's public configuration guidance.
Out of scope: Meshtastic firmware itself (report to the upstream project), third-party
services we link to.
