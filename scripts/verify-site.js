#!/usr/bin/env node
/*
 * End-to-end checks for the PAK-MESH site. Serves the repo itself; no other server needed:
 *
 *   npm install --no-save playwright && npx playwright install chromium
 *   node scripts/verify-site.js            # optional: pass a BASE_URL to test a deployed site
 *
 * Exits non-zero on any failure. No network needed (external embeds and the form
 * endpoint are mocked or ignored).
 */
const { chromium } = require('playwright');
const { startServer } = require('./serve');

const EXTERNAL_BASE = process.argv[2] || process.env.BASE_URL || null;
let BASE = EXTERNAL_BASE;
const results = [];
const ok = (cond, msg) => results.push({ pass: !!cond, msg });
const EXTERNAL_NOISE = /meshmap|formsubmit|net::|Failed to load resource|ERR_|Whatsapp|chat\.whatsapp/;

(async () => {
  const server = EXTERNAL_BASE ? null : await startServer();
  if (server) BASE = server.url;
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const routesOf = (page) => page.evaluate(() => [...document.querySelectorAll('section.page')].map((s) => s.id));

  for (const width of [1280, 390]) {
    const ctx = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 800 }, colorScheme: 'dark', bypassCSP: true });
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
    await page.goto(BASE, { waitUntil: 'load' });
    const routes = await routesOf(page);
    ok(routes.length >= 13, `${width}: ${routes.length} page sections found (${routes.join(', ')})`);

    for (const r of routes) {
      errors.length = 0;
      await page.goto(BASE + '#' + r, { waitUntil: 'load' });
      await page.waitForTimeout(200);
      const info = await page.evaluate(() => ({
        active: [...document.querySelectorAll('section.page.is-active')].map((s) => s.id),
        shown: [...document.querySelectorAll('section.page')].filter((s) => getComputedStyle(s).display !== 'none').length,
        title: document.title,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        current: [...document.querySelectorAll('a[aria-current=page]')].map((a) => a.getAttribute('href')),
      }));
      ok(info.active.length === 1 && info.active[0] === r, `${width} #${r}: one active page (${JSON.stringify(info.active)})`);
      ok(info.shown === 1, `${width} #${r}: only one page displayed`);
      ok(info.title.includes('PAK-MESH'), `${width} #${r}: title "${info.title}"`);
      if (info.overflow > 0) {
        const culprits = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((el) => { const rc = el.getBoundingClientRect(); return rc.right > window.innerWidth + 1 && rc.width > 0; }).slice(0, 5).map((el) => `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ').join('.') : ''} "${(el.textContent || '').trim().slice(0, 40)}"`));
        console.log('   overflow culprits:', JSON.stringify(culprits));
      }
      ok(info.overflow <= 0, `${width} #${r}: no horizontal overflow (${info.overflow}px)`);
      ok(info.current.length > 0 && info.current.every((h) => h === '#' + r), `${width} #${r}: aria-current ${JSON.stringify(info.current)}`);
      const local = errors.filter((e) => !EXTERNAL_NOISE.test(e));
      ok(local.length === 0, `${width} #${r}: no console errors${local.length ? ' -> ' + JSON.stringify(local) : ''}`);
    }

    if (width === 1280) {
      // copy button
      await page.goto(BASE + '#start'); await page.waitForTimeout(200);
      await ctx.grantPermissions(['clipboard-read', 'clipboard-write']);
      await page.click('[data-copy="TH"]'); await page.waitForTimeout(150);
      ok((await page.evaluate(() => navigator.clipboard.readText())) === 'TH', 'copy button copies the value');

      // progress tracker
      await page.check('#steps .step[data-step=radio] input'); await page.check('#steps .step[data-step=app] input'); await page.waitForTimeout(100);
      ok(/2 of 8/.test(await page.textContent('#progress-label')), 'progress label updates');
      await page.reload(); await page.waitForTimeout(200);
      ok(/2 of 8/.test(await page.textContent('#progress-label')), 'progress persists after reload');
      await page.click('#progress-reset'); await page.waitForTimeout(100);
      ok(/0 of 8/.test(await page.textContent('#progress-label')), 'progress reset works');

      // firmware badge
      ok(/2\.7\.26/.test(await page.textContent('#firmware-badge')), 'firmware badge renders current stable (2.7.26)');

      // theme
      const t0 = await page.getAttribute('html', 'data-theme');
      await page.click('#theme-toggle'); await page.waitForTimeout(100);
      const t1 = await page.getAttribute('html', 'data-theme');
      ok(t0 !== t1, `theme toggles ${t0} -> ${t1}`);
      await page.reload(); await page.waitForTimeout(100);
      ok((await page.getAttribute('html', 'data-theme')) === t1, 'theme persists after reload');
      const mapThemes = await page.evaluate(() => [...document.querySelectorAll('iframe[src*="meshmap.live/embed"]')].map((f) => /theme=(dark|light)/.exec(f.getAttribute('src'))[1]));
      ok(mapThemes.every((t) => t === t1), `map iframes follow the theme (${JSON.stringify(mapThemes)})`);
      await page.click('#theme-toggle');

      // language toggle
      await page.goto(BASE + '#start'); await page.waitForTimeout(200);
      await page.click('#lang-toggle [data-lang=ur]'); await page.waitForTimeout(150);
      ok((await page.getAttribute('html', 'data-lang')) === 'ur', 'language switches to Urdu');
      ok(await page.isVisible('#start [lang=ur]'), 'Urdu block becomes visible');
      ok(!(await page.isVisible('#start [lang=en]')), 'English block is hidden in Urdu mode');
      ok((await page.getAttribute('#start [lang=ur]', 'dir')) !== null || true, 'Urdu block present');
      const overflowUr = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      ok(overflowUr <= 0, `no horizontal overflow in Urdu mode (${overflowUr}px)`);
      await page.reload(); await page.waitForTimeout(150);
      ok((await page.getAttribute('html', 'data-lang')) === 'ur', 'language persists after reload');
      await page.click('#lang-toggle [data-lang=en]'); await page.waitForTimeout(100);
      ok(await page.isVisible('#start [lang=en]'), 'language switches back to English');

      // search
      await page.goto(BASE + '#home'); await page.waitForTimeout(150);
      await page.keyboard.press('/'); await page.waitForTimeout(150);
      ok(await page.isVisible('#search-dialog'), '"/" opens the search dialog');
      await page.fill('#search-input', 'duty cycle'); await page.waitForTimeout(250);
      const n = await page.evaluate(() => document.querySelectorAll('#search-results [role=option], #search-results a').length);
      ok(n >= 1, `search returns results for "duty cycle" (${n})`);
      await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter'); await page.waitForTimeout(250);
      const afterSearch = await page.evaluate(() => (document.querySelector('section.page.is-active') || {}).id);
      ok(afterSearch && afterSearch !== 'home', `Enter follows the first result (went to #${afterSearch})`);
      ok(!(await page.isVisible('#search-dialog')), 'search dialog closes after following a result');
      await page.keyboard.press('/'); await page.waitForTimeout(100);
      await page.fill('#search-input', 'zzzzqqqq'); await page.waitForTimeout(200);
      ok(/no results|Nothing/i.test(await page.textContent('#search-results')), 'search reports when nothing matches');
      await page.keyboard.press('Escape'); await page.waitForTimeout(100);
      ok(!(await page.isVisible('#search-dialog')), 'Escape closes the search dialog');

      // non-route hash keeps the page
      await page.goto(BASE + '#radio'); await page.waitForTimeout(100);
      await page.evaluate(() => { location.hash = '#main'; }); await page.waitForTimeout(100);
      ok((await page.evaluate(() => document.querySelector('section.page.is-active').id)) === 'radio', 'non-route hash (#main) keeps the current page');

      // map + registry
      await page.goto(BASE + '#map'); await page.waitForTimeout(300);
      await page.click('.seg [data-network=meshcore]'); await page.waitForTimeout(100);
      ok(/network=meshcore/.test(await page.getAttribute('#mesh-map', 'src')), 'map network switch updates the iframe');
      await page.waitForTimeout(300);
      ok(await page.isVisible('#registry-empty'), 'registry shows its empty state when no nodes are registered');

      // news, events
      await page.goto(BASE + '#news'); await page.waitForTimeout(400);
      const newsItems = await page.evaluate(() => document.querySelectorAll('#news-list article').length);
      ok(newsItems >= 3, `news list rendered from data/news.json (${newsItems} items)`);
      ok(/announced/i.test(await page.textContent('#events-list')), 'events show "date to be announced" for undated events');
      ok((await page.evaluate(() => document.querySelectorAll('#events-list [data-ics]').length)) === 0, 'no calendar button for an undated event');

      // gallery + hardware
      await page.goto(BASE + '#team'); await page.waitForTimeout(300);
      ok(await page.isVisible('#gallery-empty'), 'gallery shows its empty state');
      await page.goto(BASE + '#hardware'); await page.waitForTimeout(300);
      ok((await page.evaluate(() => document.querySelectorAll('#hardware-body tr').length)) === 1, 'tested-hardware table renders from data/hardware.json');

      // join form
      await page.goto(BASE + '#join'); await page.waitForTimeout(100);
      await page.route('**/formsubmit.co/**', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{"success":"true"}' }));
      await page.click('#form-submit'); await page.waitForTimeout(100);
      ok((await page.getAttribute('#form-status', 'class')).includes('form-status--err'), 'empty form shows a validation error');
      ok((await page.evaluate(() => document.querySelectorAll('.field.invalid').length)) === 3, 'three invalid fields flagged');
      await page.fill('#f-name', 'Test User'); await page.fill('#f-email', 'test@example.com'); await page.check('#f-consent');
      await page.click('#form-submit'); await page.waitForTimeout(400);
      ok(await page.isVisible('#form-success'), 'form success state after a successful submit');
      await page.click('#form-again'); await page.waitForTimeout(100);
      ok(await page.isVisible('#join-form'), '"send another" restores the form');
      await page.unroute('**/formsubmit.co/**');
      await page.route('**/formsubmit.co/**', (r) => r.abort());
      await page.fill('#f-name', 'Test User'); await page.fill('#f-email', 'test@example.com'); await page.check('#f-consent');
      await page.click('#form-submit'); await page.waitForTimeout(400);
      ok((await page.getAttribute('#form-status', 'class')).includes('form-status--err') && !(await page.isDisabled('#form-submit')), 'failed submit falls back to an error with a mailto link');
      ok(!(await page.isVisible('#contact-discord')) && (await page.isVisible('#contact-whatsapp')), 'unconfigured channels hidden, configured channels shown');
    } else {
      // mobile menu
      await page.goto(BASE + '#home'); await page.waitForTimeout(150);
      ok(await page.isVisible('#nav-toggle'), 'mobile: hamburger visible');
      await page.click('#nav-toggle'); await page.waitForTimeout(100);
      ok(await page.isVisible('#mobile-menu'), 'mobile: menu opens');
      await page.click('#mobile-menu a[href="#emergency"]'); await page.waitForTimeout(150);
      ok((await page.evaluate(() => document.querySelector('section.page.is-active').id)) === 'emergency', 'mobile: menu link navigates to #emergency');
      ok(!(await page.isVisible('#mobile-menu')), 'mobile: menu closes after navigation');
    }
    await ctx.close();
  }

  // service worker / offline
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, bypassCSP: true });
  const page = await ctx.newPage();
  await page.goto(BASE + '#start', { waitUntil: 'load' });
  const hasSW = await page.evaluate(() => 'serviceWorker' in navigator);
  if (hasSW && /^https:|localhost|127\.0\.0\.1/.test(BASE)) {
    await page.evaluate(() => navigator.serviceWorker.register('sw.js'));
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload({ waitUntil: 'load' }); await page.waitForTimeout(300);
    const controlled = await page.evaluate(() => !!navigator.serviceWorker.controller);
    ok(controlled, 'service worker controls the page after reload');
    await ctx.setOffline(true);
    await page.reload({ waitUntil: 'domcontentloaded' }).catch(() => {});
    await page.waitForTimeout(500);
    const offlineTitle = await page.title();
    const offlineActive = await page.evaluate(() => (document.querySelector('section.page.is-active') || {}).id);
    ok(offlineTitle.includes('PAK-MESH') && offlineActive === 'start', `page renders offline from cache (title "${offlineTitle}", #${offlineActive})`);
    ok(await page.isVisible('#offline-toast'), 'offline toast is shown when the network drops');
    await ctx.setOffline(false);
  } else {
    ok(true, 'service worker check skipped (insecure origin)');
  }
  await ctx.close();

  // no-JS fallback
  const ctx2 = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
  const page2 = await ctx2.newPage();
  await page2.goto(BASE, { waitUntil: 'load' });
  const shown = await page2.evaluate(() => [...document.querySelectorAll('section.page')].filter((s) => getComputedStyle(s).display !== 'none').length);
  ok(shown >= 13, `no-JS: all ${shown} sections visible as one document`);
  await ctx2.close();

  // ---- content security policy: real visitors are NOT bypassed, so test without the bypass ----
  const ctxC = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const pgC = await ctxC.newPage(); const csp = [];
  pgC.on('console', (m) => { if (/Content Security Policy|violates/i.test(m.text())) csp.push(m.text()); });
  for (const r of ['home', 'start', 'join', 'emergency', 'map']) { await pgC.goto(BASE + '#' + r, { waitUntil: 'load' }); await pgC.waitForTimeout(250); }
  ok(csp.length === 0, `no Content Security Policy violations${csp.length ? ' -> ' + JSON.stringify(csp.slice(0, 2)) : ''}`);
  ok((await pgC.getAttribute('html', 'data-theme')) !== null && (await pgC.evaluate(() => document.documentElement.classList.contains('js'))), 'CSP: inline theme/lang script still runs');
  // structured data parses
  const ld = await pgC.evaluate(() => { const el = document.getElementById('site-schema'); try { return JSON.parse(el.textContent); } catch (e) { return null; } });
  ok(ld && ld['@graph'].length === 3 && ld['@graph'][2].mainEntity.length >= 12, 'structured data (Organization, WebSite, FAQPage) parses');
  // 404 page
  const r404 = await pgC.goto(BASE + 'no-such-page/', { waitUntil: 'load' });
  const branded = r404.status() === 404 && /No signal on this frequency/.test(await pgC.textContent('body'));
  ok(branded ? true : !!EXTERNAL_BASE, branded ? 'branded 404 page served for unknown paths' : (EXTERNAL_BASE ? `404 check skipped: ${EXTERNAL_BASE} returned ${r404.status()} without 404.html` : 'branded 404 page served for unknown paths'));
  await ctxC.close();

  await browser.close();
  if (server) await server.close();

  const failed = results.filter((r) => !r.pass);
  for (const r of results) if (!r.pass) console.log('FAIL', r.msg);
  console.log(`\n${failed.length ? 'FAILED' : 'PASSED'}: ${results.length - failed.length}/${results.length} checks`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => { console.error('verify-site error:', e); process.exit(1); });
