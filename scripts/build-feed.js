#!/usr/bin/env node
/*
 * Builds news.xml (RSS 2.0) from data/news.json. Run after editing the news:
 *
 *   node scripts/build-feed.js
 *
 * CI fails if news.xml is not in sync with data/news.json.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CFG = fs.readFileSync(path.join(ROOT, 'js', 'config.js'), 'utf8');
const siteUrl = /siteUrl:\s*"([^"]+)"/.exec(CFG)[1];
const repoUrl = /repoUrl:\s*"([^"]+)"/.exec(CFG)[1];
const news = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'news.json'), 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (link) => (/^https?:/.test(link) ? link : siteUrl + (link || ''));
const mail = CFG.match(/email:\s*"([^"]+)"/)[1];
const latest = (news.reduce((m, n) => (n.date > m ? n.date : m), '1970-01-01')) + 'T00:00:00+05:00';

const items = news.map((n) => `    <item>
      <title>${esc(n.title)}</title>
      <link>${esc(abs(n.link))}</link>
      <guid isPermaLink="false">pakmesh-news-${esc(n.date)}-${esc(n.tag)}</guid>
      <pubDate>${new Date(n.date + 'T09:00:00Z').toUTCString()}</pubDate>
      <category>${esc(n.tag || 'news')}</category>
      <description>${esc(n.body)}</description>
    </item>`).join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PAK-MESH — news</title>
    <link>${esc(siteUrl)}</link>
    <atom:link href="${esc(siteUrl)}news.xml" rel="self" type="application/rss+xml"/>
    <description>${esc('Pakistan\'s community LoRa mesh in Karachi. Firmware updates, relays, drills and decisions.')}</description>
    <language>en</language>
    <lastBuildDate>${new Date(latest).toUTCString()}</lastBuildDate>
    <docs>${esc(repoUrl)}</docs>
${items}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(ROOT, 'news.xml'), xml);
console.log(`news.xml written with ${news.length} item(s)`);
