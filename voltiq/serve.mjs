import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// Ce serveur ne fournit que les fichiers statiques nécessaires aux modules ES.
const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };
const server = createServer(async (request, response) => {
  try {
    // Résout chaque URL dans le dossier du site et bloque toute sortie de ce dossier.
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const file = resolve(root, relative);
    if (!file.startsWith(resolve(root) + sep) && file !== resolve(root, 'index.html')) throw new Error('outside root');
    const body = await readFile(file);
    // Désactive le cache durant les modifications locales pour voir les changements immédiatement.
    response.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
    response.end(body);
  } catch {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Fichier introuvable');
  }
});
server.listen(4173, '127.0.0.1', () => console.log('VOLTIQ ouvert sur http://127.0.0.1:4173 — Ctrl+C pour arrêter'));
