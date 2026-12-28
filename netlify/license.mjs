// Checks Gumroad licence keys. Gumroad's answer includes the buyer's email, so callers must never return the purchase itself.
import { SHOP } from './shop.mjs';
export const shop = () => ({ ...SHOP, url: process.env.GUMROAD_URL || SHOP.url, productId: process.env.GUMROAD_PRODUCT_ID || SHOP.productId });

/** The purchase behind a key, or null if there isn't one. Throws if Gumroad can't answer, so an outage never locks a buyer out. */
export async function lookup(key) {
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
export const live = (p) => !p.refunded && !p.chargebacked && !(p.disputed && !p.dispute_won) && ![p.subscription_ended_at, p.subscription_cancelled_at, p.subscription_failed_at].some(over);
