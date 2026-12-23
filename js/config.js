/*
 * PAK-MESH site configuration.
 * This is the only place you need to edit to change links, contact details or the map.
 * Everything else (index.html, app.js) reads from window.PAKMESH.
 */
window.PAKMESH = {
  siteName: "PAK-MESH",
  repoUrl: "https://github.com/matx104/PAK-MESH",
  siteUrl: "https://matx104.github.io/PAK-MESH/",
  docsUrl: "https://github.com/matx104/PAK-MESH/tree/main/docs",

  contact: {
    email: "muhammad.atx@gmail.com",
    /*
     * FormSubmit (formsubmit.co) — no account needed. The FIRST real submission sends
     * a one-time activation email to the address above; click the link in it and the
     * form is live. FormSubmit then emails you an "invisible" random string you can put
     * here instead of the plain address if you prefer not to show it in the page source.
     */
    formEndpoint: "https://formsubmit.co/ajax/muhammad.atx@gmail.com",
    formFallbackEndpoint: "https://formsubmit.co/muhammad.atx@gmail.com"
  },

  /*
   * Community chat channels. Leave a value empty ("") and the site hides that channel.
   * Discord invites used on a public page should be non-expiring.
   */
  channels: {
    discord: "",
    whatsapp: "https://chat.whatsapp.com/IQjiNSfni8e1m86p2GLKcP",
    reddit: "https://www.reddit.com/r/MeshtasticPK/",
    telegram: ""
  },

  apps: {
    android: "https://play.google.com/store/apps/details?id=com.geeksville.mesh",
    ios: "https://apps.apple.com/app/id1586432531",
    web: "https://client.meshtastic.org",
    flasher: "https://flasher.meshtastic.org"
  },

  /* Live map (meshmap.live embed). Centre on Karachi by default. */
  map: {
    embedBase: "https://meshmap.live/embed/",
    lat: 24.8607,
    lon: 67.0011,
    zoom: 11,
    network: "meshtastic"
  },

  /* Public node registry rendered on the Map page. */
  registryUrl: "data/nodes.json"
};
