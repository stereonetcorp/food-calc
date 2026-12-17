// Готовит веб-файлы для упаковки в APK
import { mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync } from 'node:fs';

rmSync('www', { recursive: true, force: true });
mkdirSync('www', { recursive: true });
for (const f of ['index.html', 'manifest.json', 'sw.js']) copyFileSync(f, `www/${f}`);

let html = readFileSync('www/index.html', 'utf8');
html = html
  .replace(/<link rel="manifest"[^>]*>\s*/, '')
  .replace(/if\s*\("serviceWorker" in navigator\)[^\n]*\n/, '');
writeFileSync('www/index.html', html);

console.log('✅ www/ готов: index.html, manifest.json, sw.js');
