'use strict';

const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const publicFiles = new Set(['index.html', 'styles.css', 'app.js', 'site-config.js', '.nojekyll']);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

const args = process.argv.slice(2);
let port = 4173;
if (args.length) {
  if (args.length !== 2 || args[0] !== '--port' || !/^\d+$/.test(args[1])) {
    console.error('Usage: node scripts/serve.cjs [--port 4173]');
    process.exit(1);
  }
  port = Number(args[1]);
  if (!Number.isSafeInteger(port) || port < 1 || port > 65535) {
    console.error('The port must be between 1 and 65535.');
    process.exit(1);
  }
}

function respond(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return respond(res, 405, 'Method not allowed');
  }
  try {
    const rawPath = (req.url || '/').split('?')[0];
    const decoded = decodeURIComponent(rawPath);
    if (!decoded.startsWith('/') || decoded.includes('\\') || /[\u0000-\u001f\u007f]/.test(decoded)) {
      return respond(res, 400, 'Invalid path');
    }
    const relative = decoded === '/' ? 'index.html' : decoded.slice(1);
    const segments = relative.split('/');
    if (segments.some(segment => segment === '..' || segment === '.' || !segment)) {
      return respond(res, 404, 'Not found');
    }
    const allowedAsset = segments[0] === 'assets' && segments.length > 1 && segments.every(segment => !segment.startsWith('.'));
    if (!publicFiles.has(relative) && !allowedAsset) return respond(res, 404, 'Not found');
    const target = path.resolve(root, relative);
    const realTarget = await fs.realpath(target);
    const realWebsiteRoot = await fs.realpath(root);
    const fromWebsiteRoot = path.relative(realWebsiteRoot, realTarget);
    if (!fromWebsiteRoot || fromWebsiteRoot.startsWith('..') || path.isAbsolute(fromWebsiteRoot)) {
      return respond(res, 404, 'Not found');
    }
    const allowedRoot = allowedAsset ? path.join(root, 'assets') : root;
    const realRoot = await fs.realpath(allowedRoot);
    const fromRoot = path.relative(realRoot, realTarget);
    if (!fromRoot || fromRoot.startsWith('..') || path.isAbsolute(fromRoot)) {
      return respond(res, 404, 'Not found');
    }
    const stat = await fs.stat(realTarget);
    if (!stat.isFile()) return respond(res, 404, 'Not found');
    const body = await fs.readFile(realTarget);
    res.writeHead(200, {
      'Content-Type': types[path.extname(realTarget).toLowerCase()] || 'application/octet-stream',
      'Content-Length': body.length,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch (error) {
    if (error instanceof URIError) return respond(res, 400, 'Invalid path');
    respond(res, error.code === 'ENOENT' || error.code === 'ENOTDIR' ? 404 : 500, 'Not found');
  }
});

server.on('error', error => {
  console.error(`Preview could not start: ${error.message}`);
  process.exitCode = 1;
});
server.listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}/`));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close());
