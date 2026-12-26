// Packs dist-web into one self-contained HTML file that runs from any address.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const root = 'dist-web', out = process.argv[2] ?? join(root, 'single.html');
const files = readdirSync(root, { recursive: true }).map(String);
let html = readFileSync(join(root, 'index.html'), 'utf8');
const assets = files.filter((f) => /\.(ttf|png)$/.test(f));
html = html.replace(/<link rel="icon"[^>]*>/, '').replace(/<link rel="(manifest|apple-touch-icon)"[^>]*>/g, '').replace('<title>Voltfolio</title>', `<title>Voltfolio</title>
<meta name="claude:search" content="Voltfolio, a mobile app that teaches teenagers how to earn, invest and trade, playable in the browser. Short illustrated lessons with quizzes and exams, four games, and a practice stock market with made-up companies. Bright angular panels on a dark ground. Similar in format to a language-learning app, but for money.">
<script>
// This copy lives at an address it doesn't control, so keep screen changes out of the address bar.
for (const k of ['pushState', 'replaceState']) { const f = history[k].bind(history); history[k] = (s, t) => { try { f(s, t); } catch {} }; }
</script>`);
html = html.replace(/<script src="\/([^"]+)" defer><\/script>/g, (_, src) => {
  let js = readFileSync(join(root, src), 'utf8');
  for (const a of assets) if (js.includes('/' + a)) js = js.split('/' + a).join(`data:${a.endsWith('ttf') ? 'font/ttf' : 'image/png'};base64,${readFileSync(join(root, a)).toString('base64')}`);
  return `<script>${js.replace(/<\/script/gi, '<\\/script')}</script>`;
});
writeFileSync(out, html); console.log(out, (html.length / 1e6).toFixed(1) + ' MB');
