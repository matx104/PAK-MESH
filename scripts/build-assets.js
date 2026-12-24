#!/usr/bin/env node
/*
 * Regenerates derived images from assets/logo.svg:
 *   assets/icon-192.png, assets/icon-512.png, assets/icon-maskable-512.png,
 *   assets/logo-180.png, assets/favicon-32.png, assets/og.png (1200x630 social preview)
 * Requires playwright with a Chromium build. Usage:
 *   npm install --no-save --no-save playwright && npx playwright install chromium
 *   node scripts/build-assets.js [executablePath]
 */
const fs = require('fs');
const path = require('path');
let chromium;
try { ({ chromium } = require('playwright')); }
catch (e) { console.error('playwright is not installed. See the header comment.'); process.exit(1); }

const ROOT = path.join(__dirname, '..');
const A = path.join(ROOT, 'assets');
const logo = fs.readFileSync(path.join(A, 'logo.svg'), 'utf8');
const sized = (s) => logo.replace(/width="64" height="64"/, `width="${s}" height="${s}"`);
const MASK_BG = '#0B6B3A';

const og = `<!doctype html><html><body style="margin:0;width:1200px;height:630px;background:#0a0f0d;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;color:#e7efe9;overflow:hidden;position:relative">
<div style="position:absolute;inset:-200px -100px;background:radial-gradient(60% 70% at 75% 30%, rgba(34,197,94,.28), transparent 70%)"></div>
<div style="position:absolute;left:80px;top:110px;display:flex;align-items:center;gap:28px">
  <div style="width:120px;height:120px">${sized(120)}</div>
  <div style="font-size:84px;font-weight:800;letter-spacing:-.02em">PAK-MESH</div>
</div>
<div style="position:absolute;left:84px;top:280px;font-size:40px;color:#9fb2a8;line-height:1.3">Pakistan's community LoRa mesh.<br>Off-grid text messaging that hops node to node across Karachi.</div>
<div style="position:absolute;left:84px;top:470px;display:flex;gap:14px">
  <span style="padding:10px 18px;border-radius:999px;border:1px solid rgba(34,197,94,.5);background:#0d2a1a;color:#4ade80;font-weight:700;font-size:22px">● Live · proof of concept</span>
  <span style="padding:10px 18px;border-radius:999px;border:1px solid #2a3b34;background:#0f1614;color:#9fb2a8;font-weight:700;font-size:22px">923.875 MHz · LongFast</span>
  <span style="padding:10px 18px;border-radius:999px;border:1px solid #2a3b34;background:#0f1614;color:#9fb2a8;font-weight:700;font-size:22px">matx104.github.io/PAK-MESH</span>
</div></body></html>`;

async function shot(browser, html, w, h, file) {
  const pg = await browser.newPage({ viewport: { width: w, height: h } });
  await pg.setContent(html);
  await pg.waitForTimeout(200);
  await pg.screenshot({ path: file, clip: { x: 0, y: 0, width: w, height: h } });
  await pg.close();
}

(async () => {
  const candidates = [process.argv[2], process.env.CHROMIUM_PATH, undefined].filter(Boolean);
  let browser = null;
  for (const executablePath of candidates) {
    try { browser = await chromium.launch(executablePath ? { executablePath } : {}); break; } catch (e) {}
  }
  if (!browser) browser = await chromium.launch();
  await shot(browser, og, 1200, 630, path.join(A, 'og.png'));
  for (const [s, n] of [[192, 'icon-192.png'], [512, 'icon-512.png'], [180, 'logo-180.png'], [32, 'favicon-32.png']]) {
    await shot(browser, `<body style="margin:0">${sized(s)}</body>`, s, s, path.join(A, n));
  }
  // Maskable: full-bleed brand background with the mark at 80% inside the safe zone.
  await shot(browser, `<body style="margin:0;background:${MASK_BG}"><div style="position:absolute;left:10%;top:10%;width:80%;height:80%">${sized(512)}</div></body>`, 512, 512, path.join(A, 'icon-maskable-512.png'));
  await browser.close();
  console.log('assets rebuilt from assets/logo.svg');
})().catch((e) => { console.error(e); process.exit(1); });
