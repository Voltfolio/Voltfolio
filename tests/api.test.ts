import assert from 'node:assert/strict';
import test from 'node:test';
const setup = { DODO_PAYMENTS_API_KEY: 'dodo_test_k', DODO_PRODUCT_YEARLY: 'pdt_y', DODO_PRODUCT_MONTHLY: 'pdt_m', PRO_KEY_SECRET: 'k'.repeat(32) };
const day = 864e5, sub = (status: string, product_id = 'pdt_y', next = 0) => ({ status, product_id, next_billing_date: new Date(Date.now() + next * day).toISOString(), customer: { customer_id: 'cus_1' } });
const subs: Record<string, ReturnType<typeof sub>> = { sub_ok: sub('active'), sub_late: sub('past_due'), sub_hold: sub('on_hold', 'pdt_y', 9), sub_failed: sub('failed', 'pdt_y', 9), sub_ending: sub('cancelled', 'pdt_m', 9), sub_gone: sub('cancelled', 'pdt_y', -1), sub_other: sub('active', 'pdt_else') };
const calls: { url: string; init?: RequestInit }[] = [];
let every = 'Month';
globalThis.fetch = (async (u: string, init?: RequestInit) => {
  calls.push({ url: String(u), init });
  const p = new URL(String(u)).pathname.slice(1), id = p.split('/')[1];
  // cks_ok -> pay_ok -> sub_ok, and so on. cks_open has no payment yet.
  const o = p === 'checkouts' ? { session_id: 'cks_new', checkout_url: 'https://checkout' } : p === 'checkouts/cks_open' ? { payment_id: null } : p.startsWith('checkouts/') ? { payment_id: id.replace('cks', 'pay') }
    : p.startsWith('payments/') ? { subscription_id: id === 'pay_once' ? null : id.replace('pay', 'sub') } : p.startsWith('subscriptions/') ? subs[id] : p.endsWith('customer-portal/session') ? { link: 'https://portal' }
    : p.startsWith('products/') ? { price: { type: 'recurring_price', price: 500, currency: 'JPY', payment_frequency_count: 1, payment_frequency_interval: id === 'pdt_y' ? 'Year' : every } } : null;
  return new Response(JSON.stringify(o ?? { message: 'none' }), { status: o ? 200 : 404 });
}) as typeof fetch;
const load = async () => (await import('../netlify/functions/api.mjs' as string)).default as (r: Request, c?: unknown) => Promise<Response>;
const call = async (n: string, body?: unknown, context?: unknown) => { const r = await (await load())(new Request(`https://x.test/api/${n}`, body === undefined ? {} : { method: 'POST', body: JSON.stringify(body) }), context); return { status: r.status, body: await r.json() as Record<string, any> }; };
const keyFor = async (s = 'cks_ok') => (await call('claim', { session: s })).body.key as string;

test('refuses to run without payment settings', async () => { assert.equal((await call('prices')).status, 503); Object.assign(process.env, setup); assert.equal((await call('prices')).status, 200); });
test('a test key never works on the public site, and each key goes to its own server', async () => {
  const live = { deploy: { context: 'production' } };
  assert.equal((await call('claim', { session: 'cks_ok' }, live)).status, 503); assert.equal((await call('prices', undefined, { deploy: { context: 'deploy-preview' } })).status, 200);
  assert.ok(calls.every((c) => c.url.startsWith('https://test.dodopayments.com/')));
  process.env.DODO_PAYMENTS_API_KEY = 'dodo_live_k'; assert.equal((await call('prices', undefined, live)).status, 200); assert.ok(calls.at(-1)!.url.startsWith('https://live.dodopayments.com/')); process.env.DODO_PAYMENTS_API_KEY = setup.DODO_PAYMENTS_API_KEY;
});
test('only a finished, active subscription to Pro gets a key', async () => {
  const key = await keyFor(); assert.match(key, /^sub_ok\./);
  assert.deepEqual((await call('status', { key })).body, { active: true, valid: true });
  for (const s of ['cks_open', 'cks_once', 'cks_gone', 'cks_hold', 'cks_failed', 'cks_other']) assert.equal((await call('claim', { session: s })).status, 402, s);
  for (const s of ['../customers', 'sub_ok', ['cks_ok'], null]) assert.equal((await call('claim', { session: s })).status, 400);
  assert.ok(await keyFor('cks_late')); assert.ok(await keyFor('cks_ending'));
});
test('forged, altered or empty keys fail', async () => {
  const key = await keyFor();
  for (const k of ['sub_ok', 'sub_ok.', `sub_late.${key.split('.')[1]}`, key.slice(0, -1), '', null, {}]) { assert.equal((await call('status', { key: k })).body.active, false); assert.equal((await call('portal', { key: k })).status, 403); }
  assert.equal((await call('portal', { key })).body.url, 'https://portal'); assert.equal(calls.at(-1)!.init?.method, 'POST');
});
test('access ends when the paid time does', async () => {
  const key = await keyFor(), active = async () => (await call('status', { key })).body.active;
  subs.sub_ok = sub('cancelled', 'pdt_y', 5); assert.equal(await active(), true); subs.sub_ok = sub('cancelled', 'pdt_y', -1); assert.equal(await active(), false);
  subs.sub_ok = sub('on_hold', 'pdt_y', 5); assert.equal(await active(), false); subs.sub_ok = sub('active');
});
test('checkout sends the right product and returns to this site', async () => {
  assert.deepEqual((await call('checkout', { plan: 'month' })).body, { url: 'https://checkout', session: 'cks_new' });
  assert.deepEqual(JSON.parse(String(calls.at(-1)!.init!.body)), { product_cart: [{ product_id: 'pdt_m', quantity: 1 }], return_url: 'https://x.test/api/return', cancel_url: 'https://x.test/pro' });
});
test('the way back from checkout drops the buyer’s email', async () => {
  for (const [status, paid] of [['active', 'yes'], ['failed', 'no']]) { const r = await (await load())(new Request(`https://x.test/api/return?subscription_id=sub_ok&status=${status}&email=a%40b.c`)); assert.equal(r.status, 303); assert.equal(r.headers.get('location'), `https://x.test/pro?paid=${paid}`); }
});
test('bad requests and mixed-up products are turned away', async () => {
  assert.equal((await call('checkout', { plan: 'constructor' })).status, 400);
  assert.equal((await call('checkout')).status, 405); assert.equal((await call('toString', {})).status, 404); assert.equal((await call('status', null)).body.active, false);
  assert.equal((await call('prices')).body.plans[0].price, '¥500'); every = 'Week'; assert.equal((await call('prices')).status, 502); every = 'Month';
});
