import assert from 'node:assert/strict';
import test from 'node:test';
const setup = { STRIPE_SECRET_KEY: 'sk', STRIPE_PRICE_YEARLY: 'price_y', STRIPE_PRICE_MONTHLY: 'price_m', PRO_KEY_SECRET: 'k'.repeat(32) };
const subs: Record<string, string> = { sub_ok: 'active', sub_late: 'past_due', sub_gone: 'canceled' };
const sessions: Record<string, object> = {
  cs_ok: { mode: 'subscription', status: 'complete', subscription: 'sub_ok' }, cs_open: { mode: 'subscription', status: 'open', subscription: null }, cs_gone: { mode: 'subscription', status: 'complete', subscription: 'sub_gone' },
};
globalThis.fetch = (async (u: string) => {
  const p = String(u).split('/v1/')[1], id = p.split('/').pop()!;
  const o = p.startsWith('subscriptions/') ? subs[id] && { id, status: subs[id], customer: 'cus' } : p.startsWith('checkout/sessions/') ? sessions[id] : p === 'checkout/sessions' ? { url: 'https://checkout' } : p.startsWith('billing') ? { url: 'https://portal' } : p.startsWith('prices/') ? { unit_amount: 500, currency: 'jpy' } : null;
  return new Response(JSON.stringify(o ?? { error: { message: 'none' } }), { status: o ? 200 : 404 });
}) as typeof fetch;
const load = async () => (await import('../netlify/functions/api.mjs' as string)).default as (r: Request) => Promise<Response>;
const call = async (n: string, body?: unknown) => { const r = await (await load())(new Request(`https://x.test/api/${n}`, body === undefined ? {} : { method: 'POST', body: JSON.stringify(body) })); return { status: r.status, body: await r.json() as Record<string, any> }; };

test('refuses to run without payment settings', async () => { assert.equal((await call('prices')).status, 503); Object.assign(process.env, setup); assert.equal((await call('prices')).status, 200); });
test('only a finished, active subscription gets a key', async () => {
  const r = await call('claim', { session: 'cs_ok' }); assert.match(r.body.key, /^sub_ok\./);
  assert.deepEqual((await call('status', { key: r.body.key })).body, { active: true, valid: true });
  assert.equal((await call('claim', { session: 'cs_open' })).status, 402); assert.equal((await call('claim', { session: 'cs_gone' })).status, 402);
  assert.equal((await call('claim', { session: '../customers' })).status, 400); assert.equal((await call('claim', { session: ['cs_ok'] })).status, 200);
});
test('forged, altered or empty keys fail', async () => {
  const { key } = (await call('claim', { session: 'cs_ok' })).body;
  for (const k of ['sub_ok', 'sub_ok.', `sub_late.${key.split('.')[1]}`, key.slice(0, -1), '', null, {}]) { assert.equal((await call('status', { key: k })).body.active, false); assert.equal((await call('portal', { key: k })).status, 403); }
  assert.equal((await call('portal', { key })).body.url, 'https://portal');
});
test('access ends when the subscription does', async () => { const { key } = (await call('claim', { session: 'cs_ok' })).body; subs.sub_ok = 'canceled'; assert.equal((await call('status', { key })).body.active, false); subs.sub_ok = 'active'; });
test('bad requests are turned away', async () => {
  assert.equal((await call('checkout', { plan: 'constructor' })).status, 400); assert.equal((await call('checkout', { plan: 'year' })).status, 200);
  assert.equal((await call('checkout')).status, 405); assert.equal((await call('toString', {})).status, 404); assert.equal((await call('status', null)).body.active, false);
  assert.equal((await call('prices')).body.plans[0].price, '¥500');
});
