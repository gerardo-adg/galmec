// Preview-only helper: rewrites root-absolute links in a PREVIEW=1 build (build.format 'file')
// so the static site can be browsed from any folder. Not needed for the real deploy.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname, sep } from 'node:path';

const root = process.argv[2];
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(root);
const exists = new Set(files.map((f) => relative(root, f).split(sep).join('/')));

const target = (p) => {
  const [path, hash = ''] = p.split('#');
  const h = hash ? '#' + hash : '';
  if (path === '/' || path === '') return 'index.html' + h;
  const clean = path.replace(/^\//, '').replace(/\/$/, '');
  if (exists.has(clean)) return clean + h; // asset
  if (exists.has(clean + '.html')) return clean + '.html' + h;
  if (exists.has(clean + '/index.html')) return clean + '/index.html' + h;
  return clean + h;
};
for (const f of files) {
  const rel = relative(root, f).split(sep).join('/');
  const up = '../'.repeat(rel.split('/').length - 1) || '';
  if (f.endsWith('.html')) {
    let s = readFileSync(f, 'utf8');
    s = s.replace(/(href|src|action|data-full)="(\/(?!\/)[^"]*)"/g, (m, a, p) => `${a}="${up}${target(p)}"`);
    s = s.replace(/srcset="([^"]*)"/g, (m, v) => `srcset="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${up}`)}"`);
    writeFileSync(f, s);
  } else if (f.endsWith('.css')) {
    let s = readFileSync(f, 'utf8');
    s = s.replace(/url\(\/_astro\//g, 'url(./');
    writeFileSync(f, s);
  }
}
console.log('relativized', files.length, 'files');
