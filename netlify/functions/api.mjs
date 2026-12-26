// The website's only server code: sells Voltfolio Pro through Stripe Checkout and checks subscriptions.
// A buyer gets a signed "Pro key" (subscription id + signature). No database, and no personal data stored here.
// Needs: STRIPE_SECRET_KEY, STRIPE_PRICE_YEARLY, STRIPE_PRICE_MONTHLY, PRO_KEY_SECRET (32+ random characters).
import { createHmac, timingSafeEqual } from 'node:crypto';

export const config = { path: '/api/:action' };
const env = (k) => process.env[k] ?? '';
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function stripe(path, form) {
  const r = await fetch(`${env('STRIPE_API_BASE') || 'https://api.stripe.com'}/v1/${path}`, {
    method: form ? 'POST' : 'GET', body: form && new URLSearchParams(form),
    headers: { authorization: `Bearer ${env('STRIPE_SECRET_KEY')}` },
  });
  const data = await r.json();
  if (!r.ok) throw Object.assign(new Error(data.error?.message ?? 'Stripe error'), { status: r.status });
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
// past_due keeps access while Stripe retries a failed card.
const live = (sub) => ['active', 'trialing', 'past_due'].includes(sub.status);
const priceIds = () => ({ year: env('STRIPE_PRICE_YEARLY'), month: env('STRIPE_PRICE_MONTHLY') });

const actions = {
  async prices() {
    const ids = priceIds();
    const plans = await Promise.all(Object.entries(ids).map(async ([period, id]) => {
      const p = await stripe(`prices/${encodeURIComponent(id)}`);
      const digits = new Intl.NumberFormat('en', { style: 'currency', currency: p.currency }).resolvedOptions().maximumFractionDigits;
      const amount = p.unit_amount / 10 ** digits;
      return { id: period, period, amount, currency: p.currency.toUpperCase(), price: new Intl.NumberFormat('en-US', { style: 'currency', currency: p.currency }).format(amount) };
    }));
    return json({ plans });
  },
  async checkout(body, origin) {
    const price = Object.hasOwn(priceIds(), body.plan) && priceIds()[body.plan];
    if (!price) return json({ error: 'Unknown plan' }, 400);
    const s = await stripe('checkout/sessions', {
      mode: 'subscription', 'line_items[0][price]': price, 'line_items[0][quantity]': '1',
      success_url: `${origin}/pro?session_id={CHECKOUT_SESSION_ID}`, cancel_url: `${origin}/pro`,
    });
    return json({ url: s.url });
  },
  async claim(body) {
    if (!/^cs_\w+$/.test(body.session ?? '')) return json({ error: 'Bad session' }, 400);
    const s = await stripe(`checkout/sessions/${body.session}`);
    if (s.mode !== 'subscription' || s.status !== 'complete' || !s.subscription) return json({ error: 'Not paid' }, 402);
    const sub = await stripe(`subscriptions/${s.subscription}`);
    return live(sub) ? json({ key: makeKey(sub.id) }) : json({ error: 'Not active' }, 402);
  },
  async status(body) {
    const id = readKey(body.key);
    if (!id) return json({ active: false, valid: false });
    return json({ active: live(await stripe(`subscriptions/${id}`)), valid: true });
  },
  async portal(body, origin) {
    const id = readKey(body.key);
    if (!id) return json({ error: 'Bad key' }, 403);
    const sub = await stripe(`subscriptions/${id}`);
    return json({ url: (await stripe('billing_portal/sessions', { customer: sub.customer, return_url: `${origin}/pro` })).url });
  },
};

export default async function handler(req) {
  const url = new URL(req.url), name = url.pathname.split('/').pop();
  if (!Object.hasOwn(actions, name)) return json({ error: 'Not found' }, 404);
  if (req.method !== (name === 'prices' ? 'GET' : 'POST')) return json({ error: 'Wrong method' }, 405);
  if (!env('STRIPE_SECRET_KEY') || env('PRO_KEY_SECRET').length < 32 || !priceIds().year || !priceIds().month) return json({ error: 'Payments are not set up' }, 503);
  let body = {};
  if (req.method === 'POST') { try { body = (await req.json()) ?? {}; } catch { return json({ error: 'Bad request' }, 400); } }
  try { return await actions[name](body, url.origin); }
  catch (e) { console.error(name, e.message); return json({ error: 'Payment service problem' }, 502); }
}
