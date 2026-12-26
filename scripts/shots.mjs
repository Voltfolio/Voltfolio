// Drives the web preview like a user would, checks for errors, and makes captioned store screenshots.
// Usage: npm run web:build && npm run shots [-- outputFolder]
import { createRequire } from 'node:module';
import http from 'node:http';
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = 'dist-web', raw = process.argv[2] ?? '.shots', store = 'store/screenshots';
mkdirSync(raw, { recursive: true }); mkdirSync(store, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.png': 'image/png' };
// A stand-in for Gumroad, so the real licence code runs without real charges.
const good = 'AAAAAAAA-BBBBBBBB-CCCCCCCC-DDDDDDDD';
const fake = http.createServer((q, r) => { let body = ''; q.on('data', (d) => (body += d)); q.on('end', () => {
  if (q.url === '/v1/messages' && body.includes('scared')) { r.statusCode = 500; return r.end('{}'); }
  if (q.url === '/v1/messages') { r.setHeader('content-type', 'application/json'); return r.end(JSON.stringify({ content: [{ type: 'text', text: 'Compound growth means you earn money on your earlier earnings too.\n\nSay $100 grows 10% a year. After year one you have $110. In year two you earn 10% of $110, so you gain $11, not $10.\n\nWhat would year three add?' }] })); }
  const f = new URLSearchParams(body), ok = q.url === '/v2/licenses/verify' && f.get('product_id') === 'demo==' && f.get('license_key') === good;
  r.statusCode = ok ? 200 : 404; r.end(JSON.stringify(ok ? { success: true, purchase: { email: 'buyer@example.com', subscription_id: 'x==', refunded: false, chargebacked: false, subscription_ended_at: null, subscription_cancelled_at: null, subscription_failed_at: null } } : { success: false })); }); }).listen(0);
Object.assign(process.env, { ANTHROPIC_API_KEY: 'x', ANTHROPIC_BASE_URL: `http://localhost:${fake.address().port}`, GUMROAD_API_BASE: `http://localhost:${fake.address().port}`, GUMROAD_PRODUCT_ID: 'demo==', GUMROAD_URL: 'https://example.gumroad.com/l/voltfolio' });
const { default: api } = await import('../netlify/functions/api.mjs'), { study } = await import('../netlify/study.mjs');
const mem = new Map(), counts = { getWithMetadata: async (k) => mem.get(k) ?? null, setJSON: async (k, data) => { mem.set(k, { data, etag: 'x' }); return { modified: true }; } };
const srv = http.createServer(async (q, r) => {
  if (q.url === '/study-api' || q.url.startsWith('/api/')) { let b = ''; for await (const d of q) b += d; const a = await (q.url === '/study-api' ? (r2) => study(r2, counts) : api)(new Request(`http://${q.headers.host}${q.url}`, { method: q.method, body: b || undefined })); r.statusCode = a.status; r.setHeader('content-type', 'application/json'); return r.end(await a.text()); } let f = join(root, decodeURIComponent(q.url.split('?')[0])); if (!existsSync(f) || statSync(f).isDirectory()) f = join(root, 'index.html'); r.setHeader('content-type', types[extname(f)] ?? 'application/octet-stream'); r.end(readFileSync(f)); }).listen(0);
const url = `http://localhost:${srv.address().port}`;
const b = await chromium.launch(), errs = new Set();

async function session(seed, viewport = { width: 440, height: 956 }, scale = 3) {
  const ctx = await b.newContext({ viewport, deviceScaleFactor: scale });
  if (seed) await ctx.addInitScript((s) => { if (!localStorage.getItem('voltfolio.v1')) localStorage.setItem('voltfolio.v1', JSON.stringify(s)); }, seed);
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.add(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !m.location().url.endsWith('/study-api')) errs.add(m.text()); });
  return {
    p, shot: async (n) => { await p.waitForTimeout(450); await p.screenshot({ path: `${raw}/${n}.png` }); },
    tap: (n, o = {}) => p.getByRole('button', { name: n, ...o }).filter({ visible: true }).last().click(),
    go: async (path) => { await p.goto(url + path); await p.waitForTimeout(500); },
  };
}
const done = {}; const add = (c, n) => { for (let i = 1; i <= n; i++) done[`${c}-${i}`] = 3; };
add('earn', 5); add('zero', 1); add('scam', 4);
const seed = { v: 1, onboarded: true, goal: 'zero', xp: 860, streak: { count: 6, last: Math.floor(Date.now() / 864e5) }, daysLearned: 9, done, exams: { earn: 90, scam: 100 }, missed: ['zero-1:2'], games: { scam: 10, hold: 42 }, daily: 0, haptics: true, pro: false,
  sim: { seed: 2024, day: 120, cash: 10000, pos: {}, orders: [], fills: [], hist: [[120, 10000]], nextId: 1 } };

const flows = {
  async firstRun() {
    const { p, shot, tap, go } = await session();
    await go('/'); await shot('welcome'); await tap('Start learning, free'); await tap('Learn how investing works'); await tap('Next', { exact: true }); await shot('honest'); await tap('Start my first lesson'); await shot('lesson');
    for (let i = 0; i < 2; i++) await tap('Next', { exact: true });
    await tap('Start the quiz');
    for (let i = 0; i < 3; i++) { await p.locator('[role=button]:visible').filter({ hasNotText: /Next|result/ }).nth(1).click(); if (!i) await shot('answered'); await tap(/Next question|See your result/); }
    await shot('result'); await tap('Done for now'); await shot('home');
    await p.reload(); await p.waitForTimeout(700); if (!(await p.getByText('Courses').count())) errs.add('Progress was not saved');
  },
  async learn() {
    const { shot, tap, go } = await session(seed);
    await go('/'); await shot('1-learn'); await go('/lesson/zero-2'); await tap('Next', { exact: true }); await shot('2-lesson'); await go('/course/scam'); await shot('course'); await go('/play'); await shot('play');
    await go('/game/scam'); await shot('3-scam'); await tap('Scam', { exact: true }); await shot('scam-answer'); await go('/you'); await shot('6-you'); await go('/privacy'); await shot('privacy');
    for (const r of ['/exam/scam', '/daily', '/review', '/glossary', '/sources', '/nope']) await go(r);
  },
  async hold() {
    const { p, shot, tap, go } = await session(seed);
    await go('/game/hold'); await tap('Start the market'); await p.waitForTimeout(8000); await tap('Get out'); await p.waitForTimeout(3000); await tap('Get back in'); await p.waitForTimeout(12000); await shot('4-hold'); await p.waitForTimeout(16500); await shot('hold-end');
  },
  async trade() {
    const { p, shot, tap, go } = await session(seed);
    for (const [t, a] of [['VOLTX', '5000'], ['BOBAA', '1500'], ['HOMEY', '1500'], ['GRDLK', '1000']]) { await go('/stock/' + t); await p.getByLabel('Amount in dollars').fill(a); await tap('Buy', { exact: true }); await p.waitForTimeout(300); if (t === 'VOLTX') await shot('stock'); }
    await go('/trade'); for (let i = 0; i < 6; i++) await tap('+1 month'); await shot('5-simulator');
    await go('/stock/VOLTX'); await tap('Sell', { exact: true }); await tap('All', { exact: true }); await p.getByRole('button', { name: 'Sell', exact: true }).last().click(); await shot('sold');
  },
  async pro() {
    const { shot, tap, go, p } = await session(seed);
    await p.route('https://example.gumroad.com/**', (x) => x.fulfill({ contentType: 'text/html', body: 'Gumroad checkout' }));
    for (const [plan, want] of [['Yearly', 'yearly'], ['Monthly', 'monthly']]) { await go('/pro'); await p.getByText('$29.99').first().waitFor(); if (plan === 'Yearly') await shot('pro'); await p.getByRole('radio', { name: plan }).click(); await tap('Subscribe'); await p.waitForURL(`https://example.gumroad.com/l/voltfolio?${want}=true&wanted=true`); }
    await go('/pro'); await tap('I have a Pro key'); await p.getByLabel('Pro key').fill(good.replace('A', 'Z')); await tap('Unlock with this key'); await p.getByText('isn’t right').waitFor();
    await p.getByLabel('Pro key').fill(` ${good.toLowerCase()} `); await tap('Unlock with this key'); await p.getByText('Your Pro key').waitFor(); await shot('paid'); await p.reload(); await p.getByText('Your Pro key').waitFor();
    await go('/game/time'); await tap('Begin year 1'); await tap('Live year 2'); await shot('time'); for (let i = 3; i <= 10; i++) await tap(`Live year ${i}`, { exact: true }); await shot('time-end');
    const two = await session({ ...seed, pro: true }); await two.go('/pro'); await two.p.getByRole('button', { name: 'Subscribe' }).waitFor(); // no key, no Pro
    await go('/game/growth'); await tap('Lock it in'); await shot('growth');
    await go('/stock/ORBYT'); await tap('Limit order'); await p.getByLabel('Limit price').fill('1'); await p.getByLabel('Amount in dollars').fill('100'); await tap('Place order'); await shot('limit');
  },
  async study() {
    const free = await session(seed); await free.go('/study'); await free.shot('study-free');
    const { p, shot, tap, go } = await session({ ...seed, pro: true }); await p.addInitScript((k) => localStorage.setItem('voltfolio.prokey', k), good);
    await go('/lesson/zero-2'); await tap('Ask Volt'); await shot('study-age'); await tap(/13 or older/); await shot('study-start'); await tap('Explain this lesson more simply'); await p.getByText('year three').waitFor();
    await p.getByLabel('Your question').fill('Would it add $12.10?'); await p.getByLabel('Your question').press('Enter'); await p.getByText('Report this answer').nth(1).waitFor(); await shot('study-chat');
    await p.getByLabel('Your question').fill('they will share my pictures unless i pay. im scared'); await tap('Ask', { exact: true }); await p.getByText('get a person now').waitFor(); await p.getByText('couldn’t answer').waitFor(); await shot('study-help');
    for (const t of ['couldn’t answer just now', 'helpline']) if (!(await p.getByText(t).evaluate((e) => { const b = e.getBoundingClientRect(); return b.top >= 0 && b.bottom < innerHeight - 90; }))) errs.add(`Study chat didn’t scroll to: ${t}`);
    await tap('Back'); await p.getByRole('button', { name: 'Ask Volt' }).waitFor();
  },
  async lessons() {
    const { p, tap, go } = await session({ ...seed, pro: true }, undefined, 1); await p.addInitScript((k) => localStorage.setItem('voltfolio.prokey', k), good);
    for (const [l, k] of [['zero-3', 1], ['zero-5', 1], ['zero-6', 1], ['portfolio-3', 1], ['markets-2', 1], ['markets-4', 1], ['trading-2', 0], ['trading-3', 0], ['trading-3', 2], ['earn-5', 1]]) { await go('/lesson/' + l); for (let i = 0; i < k; i++) await tap('Next', { exact: true }); await p.waitForTimeout(150); await p.screenshot({ path: `${raw}/viz-${l}-${k}.png` }); }
  },
  async desktop() {
    const a = await session(null, { width: 1280, height: 860 }, 1);
    await a.go('/'); await a.p.waitForTimeout(500); await a.shot('wide-landing');
    for (const n of [1, 2, 3, 4]) { await a.p.mouse.move(600, 500); await a.p.mouse.wheel(0, 840); await a.shot(`wide-landing-${n}`); }
    const d = await session(seed, { width: 1280, height: 860 }, 1);
    for (const r of ['/', '/play', '/trade', '/you', '/course/zero', '/lesson/zero-2', '/pro', '/terms']) { await d.go(r); await d.shot(`wide${r.replace(/\W/g, '-')}`); }
    const m = await session(null, { width: 390, height: 844 }, 1); await m.go('/'); await m.p.waitForTimeout(400); await m.shot('phone-landing');
    const t = await m.p.evaluate(() => document.title); if (t !== 'Voltfolio') errs.add(`Page title is ${t}`);
  },
  async small() {
    const { p, go } = await session(seed, { width: 320, height: 568 }, 1);
    for (const r of ['/', '/play', '/trade', '/you', '/stock/BOBAA', '/course/trading', '/pro', '/game/scam', '/lesson/earn-3', '/study']) {
      await go(r); await p.locator('[role=heading]:visible').first().waitFor({ timeout: 15000 }); await p.waitForTimeout(500); await p.screenshot({ path: `${raw}/small${r.replace(/\W/g, '-')}.png` });
      const wide = await p.evaluate(() => [...document.querySelectorAll('div')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && e.innerText?.trim() && b.right > 322 && b.left >= 0 && b.left < 320; }).length);
      if (wide) errs.add(`${r}: ${wide} elements spill past a 320px screen`);
    }
  },
};
await Promise.all(Object.entries(flows).map(([n, f]) => f().catch((e) => errs.add(`${n}: ${e.message.split('\n').slice(0, 3).join(' ')}`))));

// Captioned App Store screenshots, 1320 x 2868 (6.9-inch).
const font = (f) => readFileSync(`node_modules/@expo-google-fonts/chakra-petch/700Bold/${f}`).toString('base64');
const caps = [['1-learn', 'Money skills in 3 minutes a day', '#E4FF52'], ['2-lesson', 'Watch your money compound', '#7FDDFF'], ['3-scam', 'Spot scams before they hit', '#FF8A6B'], ['5-simulator', 'Trade with $10,000 of play money', '#7CF0BF'], ['4-hold', 'Can you beat doing nothing?', '#C9B5FF'], ['6-you', 'Level up as you learn', '#FFD59A']];
await Promise.all(caps.map(async ([n, t, c], i) => {
  if (!existsSync(`${raw}/${n}.png`)) return;
  const p = await b.newPage({ viewport: { width: 1320, height: 2868 } });
  await p.setContent(`<style>@font-face{font-family:X;src:url(data:font/ttf;base64,${font('ChakraPetch_700Bold.ttf')})}body{margin:0;width:1320px;height:2868px;overflow:hidden;background:${c};color:#07181C}h1{font:700 120px/1.06 X;margin:130px 100px 0;height:270px}img{display:block;width:1080px;margin:90px auto 0;border:22px solid #07181C;border-bottom:0;box-sizing:border-box;border-radius:110px 110px 0 0}</style><h1>${t}</h1><img src="data:image/png;base64,${readFileSync(`${raw}/${n}.png`).toString('base64')}">`);
  await p.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
  await p.screenshot({ path: `${store}/${i + 1}.png` });
}));
await b.close(); srv.close(); fake.close();
console.log(errs.size ? [...errs].join('\n') : 'No errors'); process.exit(errs.size ? 1 : 0);
