// Serves demo-app/ on http://127.0.0.1:3100, the app the sample tests run against.
// Playwright starts it through `webServer` in playwright.config.ts; run `npm run app` to open it yourself.

import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../demo-app/', import.meta.url));
const port = Number(process.env.PORT ?? 3100);
const environment = process.env.TEST_ENV || 'qa';
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };

createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/sign-out') {
    // Demo difference between environments: the sign-out API fails on stg.
    if (environment !== 'stg') return res.writeHead(204).end();
    res.writeHead(500, { 'Content-Type': 'application/json', 'x-trace-id': randomUUID() });
    return res.end(JSON.stringify({ error: 'SessionStoreUnavailable', message: 'Could not end the session' }));
  }
  const path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const file = join(root, path.endsWith('/') ? `${path}index.html` : path);
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`Demo app on http://127.0.0.1:${port}`));
