/*
 * Minimal static server for the verification scripts, with the same behaviour GitHub Pages
 * has for missing paths: serve ./404.html with a 404 status. No dependencies.
 *
 *   const { startServer } = require('./serve');
 *   const s = await startServer();   // s.url, await s.close()
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

function startServer(root = path.join(__dirname, '..'), port = 0) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let file = path.normalize(path.join(root, urlPath));
      if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
      if (urlPath.endsWith('/')) file = path.join(file, 'index.html');
      let status = 200;
      if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        file = path.join(root, '404.html'); status = 404;
        if (!fs.existsSync(file)) { res.writeHead(404); return res.end('not found'); }
      }
      res.writeHead(status, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      fs.createReadStream(file).pipe(res);
    });
    server.on('error', reject);
    server.listen(port, '127.0.0.1', () => resolve({
      url: `http://127.0.0.1:${server.address().port}/`,
      close: () => new Promise((r) => server.close(r)),
    }));
  });
}

module.exports = { startServer };
