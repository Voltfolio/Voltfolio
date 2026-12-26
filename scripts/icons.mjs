// Draws the app icon, splash and adaptive icons. Run: node scripts/icons.mjs (needs playwright).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const bot = (body, face) => `<path d="M54 2L42 16H50L46 26" stroke="${body}" stroke-width="5" fill="none"/><path d="M22 26H86L94 36V78L84 88H16L6 78V42Z" fill="${body}"/><path d="M22 40H78L84 46V68L78 74H22L16 68V46Z" fill="${face}"/><path d="M28 60L35 51L42 60M58 60L65 51L72 60" stroke="${body}" stroke-width="6" fill="none"/>`;
const svg = (size, bg, scale, body, face, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">${bg ? `<rect width="100" height="100" fill="${bg}"/>` : ''}${extra}<g transform="translate(${50 - 50 * scale} ${50 - 47 * scale}) scale(${scale})">${bot(body, face)}</g></svg>`;
const V = '#E4FF52', D = '#07181C';
const line = `<path d="M0 92L18 80L30 86L48 64L60 72L82 40L100 26V100H0Z" fill="#7CF0BF"/>`;
const jobs = [
  ['assets/icon.png', 1024, svg(1024, V, 0.66, D, V, line), false],
  ['assets/splash-icon.png', 512, svg(512, '', 0.9, V, D), true],
  ['assets/android-icon-foreground.png', 1024, svg(1024, '', 0.44, D, V), true],
  ['assets/android-icon-monochrome.png', 1024, svg(1024, '', 0.44, '#fff', 'transparent').replace(/<path d="M22 40[^>]*>/, '').replace(/stroke="#fff" stroke-width="6"/, 'stroke="#000" stroke-width="6"'), true],
  ['assets/favicon.png', 96, svg(96, V, 0.72, D, V), false],
];
const b = await chromium.launch();
for (const [path, s, code, omitBackground] of jobs) {
  const p = await b.newPage({ viewport: { width: s, height: s } });
  await p.setContent(`<style>body{margin:0}svg{display:block}</style>${code}`);
  await p.screenshot({ path, omitBackground });
}
await b.close();
