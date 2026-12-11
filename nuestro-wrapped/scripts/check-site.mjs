import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const refs = new Set();
for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) refs.add(match[1]);
for (const match of js.matchAll(/['"](assets\/[^'"\n]+)['"]/g)) refs.add(match[1]);
for (const ref of refs) {
  if (/^(https?:|data:|#)/.test(ref)) continue;
  assert(!ref.startsWith('/'), `La ruta debe ser relativa: ${ref}`);
  const target = path.resolve(root, ref);
  assert(target.startsWith(root + path.sep), `Ruta fuera del sitio: ${ref}`);
  assert(fs.existsSync(target) && fs.statSync(target).size > 0, `Archivo faltante o vacío: ${ref}`);
}
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'IDs HTML duplicados');
assert(html.includes('id="wrapped" hidden'), 'El contenido debe iniciar cerrado');
assert(html.includes('href="entry.css"'), 'Faltan estilos de la entrada');
assert(fs.existsSync(path.join(root, '.nojekyll')));
console.log(`Sitio verificado: ${refs.size} referencias, rutas relativas y archivos completos.`);
