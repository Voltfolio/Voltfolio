// The website's only server code: says how to buy Voltfolio Pro on Gumroad, and checks licence keys.
// Gumroad emails each buyer a key. Its answer includes the buyer's email, so only yes or no leaves this file.
import { SHOP } from '../shop.mjs';

export const config = { path: '/api/:action' };
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const shop = () => ({ ...SHOP, url: process.env.GUMROAD_URL || SHOP.url, productId: process.env.GUMROAD_PRODUCT_ID || SHOP.productId });

/** The purchase behind a key, or null if there isn't one. Throws if Gumroad can't answer, so an outage never locks a buyer out. */
async function lookup(key) {
  const k = typeof key === 'string' ? key.trim().toUpperCase() : '';
  if (!/^[A-Z0-9]{8}(-[A-Z0-9]{8}){3}$/.test(k)) return null;
  const r = await fetch(`${process.env.GUMROAD_API_BASE || 'https://api.gumroad.com'}/v2/licenses/verify`, { method: 'POST', body: new URLSearchParams({ product_id: shop().productId, license_key: k, increment_uses_count: 'false' }) });
  if (r.status === 404) return null;
  const d = await r.json();
  if (!r.ok || !d.success || !d.purchase) throw new Error(`Gumroad ${r.status}`);
  return d.purchase;
}
// A cancelled membership carries the date it runs out, so it stays on until then.
const over = (date) => !!date && Date.parse(date) <= Date.now();
const live = (p) => !p.refunded && !p.chargebacked && !(p.disputed && !p.dispute_won) && ![p.subscription_ended_at, p.subscription_cancelled_at, p.subscription_failed_at].some(over);

const actions = {
  async prices() {
    const { url, currency, prices } = shop();
    const plans = Object.entries(prices).map(([period, amount]) => ({ id: period, period, amount, currency, price: new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount), url: `${url}?${period}ly=true&wanted=true` }));
    return json({ plans });
  },
  async status(body) {
    const p = await lookup(body.key);
    return json({ active: !!p && live(p), valid: !!p });
  },
  // Gumroad asks for proof by email before it shows these settings.
  async portal(body) {
    const p = await lookup(body.key);
    if (!p) return json({ error: 'Bad key' }, 403);
    return json({ url: p.subscription_id ? `https://gumroad.com/subscriptions/${encodeURIComponent(p.subscription_id)}/manage` : 'https://gumroad.com/library' });
  },
};

export default async function handler(req) {
  const name = new URL(req.url).pathname.split('/').pop();
  if (!Object.hasOwn(actions, name)) return json({ error: 'Not found' }, 404);
  if (req.method !== (name === 'prices' ? 'GET' : 'POST')) return json({ error: 'Wrong method' }, 405);
  if (!shop().url || !shop().productId) return json({ error: 'Pro is not on sale' }, 503);
  let body = {};
  if (req.method === 'POST') { try { body = (await req.json()) ?? {}; } catch { return json({ error: 'Bad request' }, 400); } }
  try { return await actions[name](body); }
  catch (e) { console.error(name, e.message); return json({ error: 'Payment service problem' }, 502); }
}
