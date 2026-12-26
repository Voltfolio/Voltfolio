// Says how to buy Voltfolio Pro on Gumroad, and checks licence keys.
// Gumroad emails each buyer a key. Its answer includes the buyer's email, so only yes or no leaves this file.
import { live, lookup, shop } from '../license.mjs';

export const config = { path: '/api/:action' };
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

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
