import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(process.argv[2] || path.dirname(fileURLToPath(import.meta.url)));
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.jpg':'image/jpeg', '.png':'image/png', '.svg':'image/svg+xml', '.xml':'application/xml; charset=utf-8', '.txt':'text/plain; charset=utf-8' };
const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const candidates = [root, path.join(root, 'public')];
    let file;
    for (const base of candidates) {
      let candidate = path.resolve(base, '.' + pathname);
      if (candidate !== base && !candidate.startsWith(base + path.sep)) continue;
      try {
        const info = await stat(candidate);
        if (info.isDirectory()) candidate = path.join(candidate, 'index.html');
        if ((await stat(candidate)).isFile()) { file = candidate; break; }
      } catch { /* Try the next asset location. */ }
    }
    if (!file && !path.extname(pathname)) file = path.join(root, 'index.html');
    if (!file) { res.writeHead(404); res.end('Not found'); return; }
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options':'nosniff' });
    res.end(body);
  } catch { res.writeHead(404, {'Content-Type':'text/plain'}); res.end('Not found'); }
});
const port = Number(process.env.PORT || 4173);
server.listen(port, '127.0.0.1', () => console.log(`Adersh auerved life running at http://localhost:${port}`));
