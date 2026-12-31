// Build tanpa npm: esbuild + Tailwind v4 compile API dari paket lokal.
import { build } from '/opt/npm-tools/node_modules/esbuild/lib/main.js';
import { compile } from '/opt/npm-tools/node_modules/tailwindcss/dist/lib.mjs';
import fs from 'fs';
import path from 'path';

const root = path.dirname(new URL(import.meta.url).pathname);
const NM = '/opt/npm-tools/node_modules';

const res = await build({
  entryPoints: [path.join(root, 'src/main.tsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  write: false,
  jsx: 'automatic',
  target: 'es2020',
  nodePaths: [NM],
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'error',
});
let js = res.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

// kumpulkan kandidat kelas dari sumber
const files = [];
const walk = (p) => fs.readdirSync(p, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(p, e.name)) : /\.(tsx?|css)$/.test(e.name) && files.push(path.join(p, e.name))));
walk(path.join(root, 'src'));
const cands = new Set();
for (const f of files) for (const t of fs.readFileSync(f, 'utf8').split(/[\s"'`{}()<>,;]+/)) if (t && t.length < 80) cands.add(t);
// kelas arbitrer yang memuat tanda kurung/koma, mis. w-[min(380px,calc(100vw-32px))] dan accent-[var(--accent)]
for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(/[\w:-]+-\[[^\]\s"'`]*\([^\]\s"'`]*\]/g)) cands.add(m[0]);

const base = path.join(NM, 'tailwindcss');
const css = fs.readFileSync(path.join(root, 'src/index.css'), 'utf8');
const c = await compile(css, {
  base: path.join(root, 'src'),
  loadStylesheet: async (id, b) => {
    const p = id === 'tailwindcss' ? path.join(base, 'index.css') : path.resolve(b, id);
    return { path: p, base: path.dirname(p), content: fs.readFileSync(p, 'utf8') };
  },
});
const out = c.build([...cands]);

const head = `<title>Zii Textile Operasional</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap">
<style>${out}</style>`;
const body = `<div id="root"></div><script>${js}</script>`;
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/zii-textile.html'), head + '\n' + body);
fs.writeFileSync(path.join(root, 'dist/zii-textile-standalone.html'), `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">${head}</head><body>${body}</body></html>`);
console.log('ok', (js.length / 1024).toFixed(0) + 'KB js', (out.length / 1024).toFixed(0) + 'KB css');
