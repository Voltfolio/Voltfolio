// The website's only server code: sells Voltfolio Pro through Dodo Payments and checks subscriptions.
// A buyer gets a signed "Pro key" (subscription id + signature). No database, and no personal data stored here.
// Needs: DODO_PAYMENTS_API_KEY, DODO_PRODUCT_YEARLY, DODO_PRODUCT_MONTHLY, PRO_KEY_SECRET (32+ random characters).
import { createHmac, timingSafeEqual } from 'node:crypto';

export const config = { path: '/api/:action' };
const env = (k) => process.env[k] ?? '';
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
// The key itself says which mode it is for. Anything that isn't clearly live goes to test mode.
const isLive = () => env('DODO_PAYMENTS_API_KEY').startsWith('dodo_live_');

async function dodo(path, body) { // null body: POST with nothing in it
  const base = env('DODO_API_BASE') || `https://${isLive() ? 'live' : 'test'}.dodopayments.com`;
  const r = await fetch(`${base}/${path}`, {
    method: body === undefined ? 'GET' : 'POST', body: body ? JSON.stringify(body) : undefined,
    headers: { authorization: `Bearer ${env('DODO_PAYMENTS_API_KEY')}`, ...(body && { 'content-type': 'application/json' }) },
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(`${r.status} ${data.message ?? 'Dodo Payments error'}`), { status: r.status });
  return data;
}
const sign = (id) => createHmac('sha256', env('PRO_KEY_SECRET')).update(id).digest('base64url').slice(0, 32);
const makeKey = (id) => `${id}.${sign(id)}`;
function readKey(key) {
  const [id, sig] = String(key ?? '').trim().split('.');
  if (!/^sub_\w+$/.test(id ?? '') || !sig) return null;
  const a = Buffer.from(sig), b = Buffer.from(sign(id));
  return a.length === b.length && timingSafeEqual(a, b) ? id : null;
}
// past_due keeps access while Dodo retries a failed payment. A cancelled plan runs to the end of the time already paid for.
const live = (sub) => ['active', 'past_due'].includes(sub.status) || (sub.status === 'cancelled' && Date.parse(sub.next_billing_date) > Date.now());
const products = () => ({ year: env('DODO_PRODUCT_YEARLY'), month: env('DODO_PRODUCT_MONTHLY') });

const actions = {
  async prices() {
    const plans = await Promise.all(Object.entries(products()).map(async ([period, id]) => {
      const { price: p } = await dodo(`products/${encodeURIComponent(id)}`);
      if (p.type !== 'recurring_price' || p.payment_frequency_count !== 1 || p.payment_frequency_interval.toLowerCase() !== period) throw new Error(`The ${period} product doesn't renew every ${period}`);
      const digits = new Intl.NumberFormat('en', { style: 'currency', currency: p.currency }).resolvedOptions().maximumFractionDigits;
      const amount = p.price / 10 ** digits;
      return { id: period, period, amount, currency: p.currency, price: new Intl.NumberFormat('en-US', { style: 'currency', currency: p.currency }).format(amount) };
    }));
    return json({ plans });
  },
  async checkout(body, origin) {
    const id = Object.hasOwn(products(), body.plan) && products()[body.plan];
    if (!id) return json({ error: 'Unknown plan' }, 400);
    const s = await dodo('checkouts', { product_cart: [{ product_id: id, quantity: 1 }], return_url: `${origin}/api/return`, cancel_url: `${origin}/pro` });
    return json({ url: s.checkout_url, session: s.session_id });
  },
  // Dodo adds the buyer's email to the return address. Stop here first, so it never reaches the page or its history.
  async return(body, origin, query) {
    return new Response(null, { status: 303, headers: { location: `${origin}/pro?paid=${query.get('status') === 'failed' ? 'no' : 'yes'}`, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });
  },
  // The buyer's browser holds the session id. The subscription id in the return address is never trusted on its own.
  async claim(body) {
    if (typeof body.session !== 'string' || !/^cks_\w+$/.test(body.session)) return json({ error: 'Bad session' }, 400);
    const { payment_id: pay } = await dodo(`checkouts/${body.session}`);
    const id = pay && (await dodo(`payments/${encodeURIComponent(pay)}`)).subscription_id;
    if (!id) return json({ error: 'Not paid' }, 402);
    const sub = await dodo(`subscriptions/${encodeURIComponent(id)}`);
    return live(sub) && Object.values(products()).includes(sub.product_id) ? json({ key: makeKey(id) }) : json({ error: 'Not active' }, 402);
  },
  async status(body) {
    const id = readKey(body.key);
    if (!id) return json({ active: false, valid: false });
    return json({ active: live(await dodo(`subscriptions/${id}`)), valid: true });
  },
  async portal(body, origin) {
    const id = readKey(body.key);
    if (!id) return json({ error: 'Bad key' }, 403);
    const sub = await dodo(`subscriptions/${id}`);
    return json({ url: (await dodo(`customers/${encodeURIComponent(sub.customer.customer_id)}/customer-portal/session?return_url=${encodeURIComponent(`${origin}/pro`)}`, null)).link });
  },
};

export default async function handler(req, context) {
  const url = new URL(req.url), name = url.pathname.split('/').pop();
  if (!Object.hasOwn(actions, name)) return json({ error: 'Not found' }, 404);
  if (req.method !== (['prices', 'return'].includes(name) ? 'GET' : 'POST')) return json({ error: 'Wrong method' }, 405);
  if (!env('DODO_PAYMENTS_API_KEY') || env('PRO_KEY_SECRET').length < 32 || !products().year || !products().month) return json({ error: 'Payments are not set up' }, 503);
  // Test cards are free, so a test key must never unlock Pro on the public site.
  if (context?.deploy?.context === 'production' && !isLive()) return json({ error: 'Payments are in test mode' }, 503);
  let body = {};
  if (req.method === 'POST') { try { body = (await req.json()) ?? {}; } catch { return json({ error: 'Bad request' }, 400); } }
  try { return await actions[name](body, url.origin, url.searchParams); }
  catch (e) { console.error(name, e.message); return json({ error: 'Payment service problem' }, 502); }
}
