// Serves demo-app/ on http://127.0.0.1:3100, the app the sample tests run against.
// Playwright starts it through `webServer` in playwright.config.ts; run `npm run app` to open it yourself.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../demo-app/', import.meta.url));
const port = Number(process.env.PORT ?? 3100);
// Tells the page which environment it is "deployed" on (window.APP_ENV).
const appEnv = `<script>window.APP_ENV = ${JSON.stringify(process.env.TEST_ENV || 'qa')};</script>`;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };

createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const file = join(root, path.endsWith('/') ? `${path}index.html` : path);
  try {
    let body = await readFile(file);
    if (extname(file) === '.html') body = body.toString().replace('<head>', `<head>${appEnv}`);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`Demo app on http://127.0.0.1:${port}`));
