import assert from 'node:assert/strict';
import test from 'node:test';
const day = 864e5, at = (n: number) => new Date(Date.now() + n * day).toISOString();
const key = (c: string) => Array(4).fill(c.repeat(8)).join('-');
const sales: Record<string, object> = {
  [key('A')]: {}, [key('B')]: { refunded: true }, [key('C')]: { subscription_cancelled_at: at(9) }, [key('D')]: { subscription_cancelled_at: at(-1) }, [key('E')]: { subscription_ended_at: at(-1) },
  [key('F')]: { subscription_failed_at: at(-1) }, [key('G')]: { chargebacked: true }, [key('H')]: { disputed: true }, [key('J')]: { disputed: true, dispute_won: true },
};
let down = false; const sent: URLSearchParams[] = [];
globalThis.fetch = (async (_: string, init: RequestInit) => {
  const f = init.body as URLSearchParams; sent.push(f);
  if (down) return new Response('oops', { status: 500 });
  const s = sales[f.get('license_key')!];
  return new Response(JSON.stringify(s ? { success: true, purchase: { email: 'a@b.c', subscription_id: 'ab==', refunded: false, chargebacked: false, ...s } } : { success: false }), { status: s ? 200 : 404 });
}) as typeof fetch;
const call = async (n: string, body?: unknown) => { const h = (await import('../netlify/functions/api.mjs' as string)).default; const r: Response = await h(new Request(`https://x.test/api/${n}`, body === undefined ? {} : { method: 'POST', body: JSON.stringify(body) })); return { status: r.status, body: await r.json() as Record<string, any> }; };

test('Pro stays off sale until the product is set', async () => { process.env.GUMROAD_URL = ''; const { SHOP } = await import('../netlify/shop.mjs' as string); if (!SHOP.url) assert.equal((await call('prices')).status, 503); Object.assign(process.env, { GUMROAD_URL: 'https://v.gumroad.com/l/p', GUMROAD_PRODUCT_ID: 'id==' }); });
test('each plan opens the right checkout', async () => { const { plans } = (await call('prices')).body; assert.deepEqual(plans.map((p: any) => [p.period, p.price, p.url]), [['year', '$29.99', 'https://v.gumroad.com/l/p?yearly=true&wanted=true'], ['month', '$4.99', 'https://v.gumroad.com/l/p?monthly=true&wanted=true']]); });
test('only paid-up keys unlock Pro', async () => {
  for (const [c, active] of [['A', true], ['B', false], ['C', true], ['D', false], ['E', false], ['F', false], ['G', false], ['H', false], ['J', true]] as const) assert.deepEqual((await call('status', { key: key(c) })).body, { active, valid: true }, c);
  assert.equal((await call('status', { key: ` ${key('A').toLowerCase()} ` })).body.active, true);
  assert.equal(sent.at(-1)!.get('product_id'), 'id=='); assert.equal(sent.at(-1)!.get('increment_uses_count'), 'false');
});
test('made-up keys fail, and junk never reaches Gumroad', async () => {
  assert.deepEqual((await call('status', { key: key('Z') })).body, { active: false, valid: false });
  const n = sent.length; for (const k of ['', 'abc', null, {}, [key('A')]]) assert.equal((await call('status', { key: k })).body.valid, false); assert.equal((await call('status', null)).body.valid, false); assert.equal(sent.length, n);
  assert.equal((await call('portal', { key: key('Z') })).status, 403); assert.equal((await call('portal', { key: key('A') })).body.url, 'https://gumroad.com/subscriptions/ab%3D%3D/manage');
});
test('an outage is an error, not a "no"', async () => { down = true; assert.equal((await call('status', { key: key('A') })).status, 502); down = false; });
test('bad requests are turned away', async () => { assert.equal((await call('status')).status, 405); assert.equal((await call('toString', {})).status, 404); });
