#!/usr/bin/env node
/*
 * Accessibility audit (axe-core) across every route, theme and language. Serves the repo itself:
 *
 *   npm install --no-save playwright axe-core && npx playwright install chromium
 *   node scripts/a11y.js                # optional: pass a BASE_URL to test a deployed site
 *
 * Fails on any serious or critical violation. Moderate/minor findings are printed.
 */
const { chromium } = require('playwright');
const { startServer } = require('./serve');

const EXTERNAL_BASE = process.argv[2] || process.env.BASE_URL || null;
let BASE = EXTERNAL_BASE;
const AXE = require.resolve('axe-core/axe.min.js');

(async () => {
  const server = EXTERNAL_BASE ? null : await startServer();
  if (server) BASE = server.url;
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const findings = new Map(); // key -> { impact, help, where:Set, example }
  const record = (where, violations) => {
    for (const v of violations) {
      const key = v.id + ' :: ' + (v.nodes[0].target[0] || '');
      if (!findings.has(key)) findings.set(key, { impact: v.impact, help: v.help, where: new Set(), example: (v.nodes[0].failureSummary || v.nodes[0].html || '').replace(/\s+/g, ' ').slice(0, 200) });
      findings.get(key).where.add(where);
    }
  };
  const run = async (page) => {
    await page.addScriptTag({ path: AXE });
    return page.evaluate(async () => {
      const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] } });
      return r.violations;
    });
  };

  for (const width of [1280, 390]) {
    for (const lang of ['en', 'ur']) {
      for (const theme of ['dark', 'light']) {
        const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, bypassCSP: true, reducedMotion: 'reduce' }); /* axe is injected inline; the site honours reduced motion, so nothing is measured mid-animation; real visitors keep the CSP */
        const page = await ctx.newPage();
        await page.goto(BASE, { waitUntil: 'load' });
        await page.evaluate(([l, t]) => { if (l !== 'en') localStorage.setItem('pm-lang', l); else localStorage.removeItem('pm-lang'); localStorage.setItem('pm-theme', t); }, [lang, theme]);
        await page.reload({ waitUntil: 'load' });
        const routes = await page.evaluate(() => [...document.querySelectorAll('section.page')].map((s) => s.id));
        for (const r of routes) {
          await page.goto(BASE + '#' + r, { waitUntil: 'load' });
          await page.waitForTimeout(200);
          record(`${r} ${width}px ${lang}/${theme}`, await run(page));
        }
        // interactive states
        await page.goto(BASE + '#home', { waitUntil: 'load' });
        if (width < 700) { await page.click('#nav-toggle'); await page.waitForTimeout(150); record(`menu-open ${width}px ${lang}`, await run(page)); await page.keyboard.press('Escape'); }
        await page.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: '/', bubbles: true })));
        if (width < 700) { await page.click('#nav-toggle'); await page.waitForTimeout(100); await page.click('#mobile-search'); }
        else await page.click('#search-open');
        await page.waitForTimeout(200);
        record(`search-open ${width}px ${lang}`, await run(page));
        await page.fill('#search-input', 'mesh'); await page.waitForTimeout(250);
        record(`search-results ${width}px ${lang}`, await run(page));
        await page.keyboard.press('Escape');
        await ctx.close();
      }
    }
  }
  await browser.close();
  if (server) await server.close();

  const order = { critical: 0, serious: 1, moderate: 2, minor: 3 };
  const rows = [...findings.entries()].sort((a, b) => order[a[1].impact] - order[b[1].impact]);
  let blocking = 0;
  for (const [key, f] of rows) {
    const bad = order[f.impact] <= 1;
    if (bad) blocking++;
    console.log(`${bad ? 'FAIL' : 'WARN'} [${f.impact}] ${key}\n      ${f.help}\n      ${[...f.where].slice(0, 4).join(' | ')}${f.where.size > 4 ? ` (+${f.where.size - 4})` : ''}\n      ${f.example}`);
  }
  console.log(`\n${blocking ? 'FAILED' : 'PASSED'}: ${blocking} serious/critical findings, ${rows.length} total across ${128} states`);
  process.exit(blocking ? 1 : 0);
})().catch((e) => { console.error('a11y error:', e); process.exit(1); });
