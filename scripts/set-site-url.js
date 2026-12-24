#!/usr/bin/env node
/*
 * Rewrite the site URL (and optionally the contact email) across the repo.
 *
 *   node scripts/set-site-url.js https://pak-mesh.pk/
 *   node scripts/set-site-url.js https://pak-mesh.pk/ --email hello@pak-mesh.pk
 *
 * Reads the current values from js/config.js, replaces them in every text file
 * (site, docs, scripts), and regenerates assets/qr-site.svg if `qrencode` is installed.
 * Review the diff before committing. See docs/community/custom-domain.md.
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const cfgPath = path.join(ROOT, 'js', 'config.js');
const cfg = fs.readFileSync(cfgPath, 'utf8');
const oldUrl = /siteUrl:\s*"([^"]+)"/.exec(cfg)[1];
const oldEmail = /email:\s*"([^"]+)"/.exec(cfg)[1];
const newUrl = process.argv[2];
const newEmail = (process.argv[3] === '--email' || process.argv[3] === '-e') ? process.argv[4] : null;

if (!newUrl || !/^https?:\/\/.+\/$/.test(newUrl)) {
  console.error('Usage: node scripts/set-site-url.js <https://example.com/> [--email you@example.com]  (URL must end with a slash)');
  process.exit(1);
}

const TEXT_EXT = new Set(['.html', '.md', '.js', '.json', '.css', '.yml', '.yaml', '.webmanifest', '.py']);
const SKIP = new Set(['.git', 'node_modules']);
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (TEXT_EXT.has(path.extname(e.name))) files.push(p);
  }
})(ROOT);

let changed = 0;
for (const f of files) {
  const before = fs.readFileSync(f, 'utf8');
  let after = before.split(oldUrl).join(newUrl);
  if (newEmail) after = after.split(oldEmail).join(newEmail);
  if (after !== before) { fs.writeFileSync(f, after); changed++; console.log('updated', path.relative(ROOT, f)); }
}
console.log(`\n${changed} files updated: ${oldUrl} -> ${newUrl}${newEmail ? ` and ${oldEmail} -> ${newEmail}` : ''}`);

const qr = path.join(ROOT, 'assets', 'qr-site.svg');
if (spawnSync('sh', ['-c', 'command -v qrencode'], { stdio: 'ignore' }).status === 0) {
  spawnSync('sh', ['-c', `qrencode -t SVG -o "${qr}" --foreground=0f1a15 --background=ffffff -s 8 -m 1 -l M "${newUrl}" && sed -i -e 's/width="[0-9.]*cm" height="[0-9.]*cm"/width="280" height="280"/' -e 's/<g id="QRcode">/<g id="QRcode" shape-rendering="crispEdges">/' -e 's/preserveAspectRatio="none"//' "${qr}"`], { stdio: 'inherit' });
  console.log('regenerated assets/qr-site.svg for', newUrl);
} else {
  console.log('qrencode not found — regenerate assets/qr-site.svg manually for', newUrl);
}
if (newEmail) console.log('Remember to re-activate FormSubmit for the new address (one submission + click the emailed link).');
