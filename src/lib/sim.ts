import { gauss, rng } from './math';

export type Asset = {
  t: string; name: string; what: string; start: number; beta: number; vol: number; drift: number;
  spread: number; pro: boolean; kind: 'stock' | 'index' | 'bond' | 'penny'; pe?: number; margin?: number;
};
/** Every company here is fictional. Prices are generated on the device. */
export const ASSETS: Asset[] = [
  { t: 'VOLTX', name: 'Volt 10 Index Fund', what: 'Owns an equal slice of all 10 regular companies in this market.', start: 100, beta: 1, vol: 0, drift: 0, spread: 0.0002, pro: false, kind: 'index' },
  { t: 'CALMX', name: 'Steady Bond Fund', what: 'Lends to governments and large companies. Small moves, modest growth.', start: 50, beta: 0.03, vol: 0.0028, drift: 0.00014, spread: 0.0002, pro: false, kind: 'bond' },
  { t: 'GRDLK', name: 'Gridlock Energy', what: 'Builds giant batteries that store solar and wind power for cities.', start: 64, beta: 1.3, vol: 0.017, drift: 0.0001, spread: 0.001, pro: false, kind: 'stock', pe: 31, margin: 8 },
  { t: 'BOBAA', name: 'Boba Republic', what: 'Runs 900 bubble tea shops and sells canned drinks in supermarkets.', start: 28, beta: 0.8, vol: 0.012, drift: 0, spread: 0.001, pro: false, kind: 'stock', pe: 19, margin: 9 },
  { t: 'PIXLL', name: 'Pixel Harbor', what: 'Makes multiplayer games. One hit title brings in most of its revenue.', start: 112, beta: 1.4, vol: 0.021, drift: 0.0002, spread: 0.0008, pro: false, kind: 'stock', pe: 42, margin: 22 },
  { t: 'MEDIQ', name: 'Mediq Labs', what: 'Develops new medicines. Two of them are waiting for approval.', start: 41, beta: 0.7, vol: 0.024, drift: 0.0002, spread: 0.0015, pro: false, kind: 'stock', pe: 55, margin: 4 },
  { t: 'TRAKK', name: 'Trakk Mobility', what: 'Rents e-bikes in 60 cities. Growing fast, not yet profitable.', start: 17, beta: 1.5, vol: 0.022, drift: 0, spread: 0.002, pro: false, kind: 'stock', margin: -12 },
  { t: 'HOMEY', name: 'Homeybase Stores', what: 'A discount chain that tends to do well when shoppers cut back.', start: 88, beta: 0.45, vol: 0.009, drift: 0.0001, spread: 0.0006, pro: false, kind: 'stock', pe: 16, margin: 3 },
  { t: 'ORBYT', name: 'Orbyt Launch', what: 'Sends small satellites to space. Every launch is a big day.', start: 73, beta: 1.6, vol: 0.026, drift: 0.0002, spread: 0.0015, pro: true, kind: 'stock', margin: -6 },
  { t: 'LOAMM', name: 'Loam Foods', what: 'Grows vegetables indoors and sells them to restaurants.', start: 36, beta: 0.6, vol: 0.011, drift: 0, spread: 0.0012, pro: true, kind: 'stock', pe: 18, margin: 5 },
  { t: 'KEYPP', name: 'Keypp Security', what: 'Protects companies from hackers. Customers pay every month.', start: 145, beta: 1.2, vol: 0.016, drift: 0.0002, spread: 0.0006, pro: true, kind: 'stock', pe: 38, margin: 19 },
  { t: 'HRBMN', name: 'Harbor & Main Bank', what: 'A regional bank. It earns more when people borrow and repay.', start: 52, beta: 0.95, vol: 0.011, drift: 0, spread: 0.0008, pro: true, kind: 'stock', pe: 11, margin: 24 },
  { t: 'ZAPPP', name: 'Zap Penny Co.', what: 'Almost no revenue and lots of hype online. Look closely at that spread.', start: 0.8, beta: 1.2, vol: 0.055, drift: -0.0022, spread: 0.03, pro: true, kind: 'penny', margin: -180 },
];
export const assetBy = (t: string) => ASSETS.find((a) => a.t === t);

export type News = { day: number; t: string; text: string; move: number };
const GOOD = ['beats profit forecasts', 'signs its largest customer yet', 'raises its outlook for the year', 'wins approval for a new product'];
const BAD = ['misses profit forecasts', 'recalls a flagship product', 'loses a major customer', 'cuts its outlook for the year'];

const PRE = 120; // days of history shown before the player starts
export const FIRST_DAY = PRE;
type World = { seed: number; days: number; p: Record<string, number[]>; news: News[] };
let world: World | null = null;

/** Prices up to `day`. The same seed always gives the same market, so only seed and day are saved. */
export function market(seed: number, day: number): World {
  if (!world || world.seed !== seed) {
    world = { seed, days: 0, p: Object.fromEntries(ASSETS.map((a) => [a.t, [a.start]])), news: [] };
  }
  const w = world;
  while (w.days < day) {
    const d = ++w.days;
    const r = rng((seed ^ Math.imul(d, 2654435761)) >>> 0);
    const stress = rng((seed ^ Math.imul(Math.floor(d / 45) + 1, 40503)) >>> 0)() < 0.16;
    const mkt = (stress ? -0.0022 : 0.0006) + gauss(r) * (stress ? 0.016 : 0.0075);
    let sum = 0, n = 0;
    for (const a of ASSETS) {
      if (a.kind === 'index') continue;
      let ret = a.beta * mkt + a.drift + gauss(r) * a.vol;
      const roll = r(), size = r(), pick = r(), sign = r();
      if (a.kind !== 'bond' && roll < 0.009) {
        const up = sign < 0.5;
        const move = (up ? 1 : -1) * (0.04 + size * 0.12);
        ret += move;
        w.news.push({ day: d, t: a.t, move, text: `${a.name} ${(up ? GOOD : BAD)[Math.floor(pick * 4)]}` });
      }
      ret = Math.max(-0.6, Math.min(0.6, ret));
      const arr = w.p[a.t];
      arr.push(Math.max(0.01, arr[d - 1] * (1 + ret)));
      if (a.kind === 'stock') { sum += ret; n++; }
    }
    const ix = w.p.VOLTX;
    ix.push(ix[d - 1] * (1 + sum / n));
  }
  return w;
}
export const priceAt = (seed: number, t: string, day: number) => market(seed, day).p[t][day];

export type Position = { sh: number; cost: number };
export type LimitOrder = { id: number; t: string; side: 'buy' | 'sell'; sh: number; px: number; placed: number };
export type Fill = { day: number; t: string; side: 'buy' | 'sell'; sh: number; px: number };
export type Sim = {
  seed: number; day: number; cash: number; pos: Record<string, Position>;
  orders: LimitOrder[]; fills: Fill[]; hist: [number, number][]; nextId: number;
};
export const START_CASH = 10000;
export const newSim = (seed = Math.floor(Math.random() * 1e9)): Sim => ({
  seed, day: PRE, cash: START_CASH, pos: {}, orders: [], fills: [], hist: [[PRE, START_CASH]], nextId: 1,
});
export function quote(seed: number, t: string, day: number) {
  const mid = priceAt(seed, t, day), a = assetBy(t)!;
  return { mid, bid: mid * (1 - a.spread / 2), ask: mid * (1 + a.spread / 2) };
}
export const equity = (s: Sim) =>
  s.cash + Object.entries(s.pos).reduce((v, [t, p]) => v + p.sh * priceAt(s.seed, t, s.day), 0);
export const benchmark = (s: Sim, day = s.day) =>
  (START_CASH * priceAt(s.seed, 'VOLTX', day)) / priceAt(s.seed, 'VOLTX', PRE);

export function fill(s: Sim, t: string, side: 'buy' | 'sell', sh: number, px: number): Sim | string {
  if (!(sh > 0) || !Number.isFinite(sh)) return 'Enter how many shares.';
  const p = s.pos[t] ?? { sh: 0, cost: 0 };
  const pos = { ...s.pos };
  let cash = s.cash;
  if (side === 'buy') {
    if (sh * px > cash + 1e-6) return 'That costs more than your cash.';
    cash = Math.max(0, cash - sh * px);
    pos[t] = { sh: p.sh + sh, cost: p.cost + sh * px };
  } else {
    if (sh > p.sh + 1e-6) return `You only own ${+p.sh.toFixed(2)} shares.`;
    cash += sh * px;
    const left = p.sh - sh;
    if (left < 1e-6) delete pos[t];
    else pos[t] = { sh: left, cost: (p.cost * left) / p.sh };
  }
  return { ...s, cash, pos, fills: [{ day: s.day, t, side, sh, px }, ...s.fills].slice(0, 60) };
}
export const marketOrder = (s: Sim, t: string, side: 'buy' | 'sell', sh: number) => {
  const q = quote(s.seed, t, s.day);
  return fill(s, t, side, sh, side === 'buy' ? q.ask : q.bid);
};
export function advance(s: Sim, days: number): Sim {
  let x = s;
  for (let i = 0; i < days; i++) {
    x = { ...x, day: x.day + 1 };
    for (const o of x.orders) {
      const q = quote(x.seed, o.t, x.day);
      const hit = o.side === 'buy' ? q.ask <= o.px : q.bid >= o.px;
      if (!hit) continue;
      const r = fill(x, o.t, o.side, o.sh, o.side === 'buy' ? q.ask : q.bid);
      // An order that can no longer be paid for (or covered) is dropped rather than left hanging.
      x = { ...(typeof r === 'string' ? x : r), orders: x.orders.filter((k) => k.id !== o.id) };
    }
    x = { ...x, hist: [...x.hist, [x.day, Math.round(equity(x) * 100) / 100] as [number, number]].slice(-500) };
  }
  return x;
}
