/** Deterministic 32-bit PRNG. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function gauss(r: () => number) {
  return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
}
export function shuffle<T>(a: readonly T[], r: () => number = Math.random): T[] {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
}
/** Value after monthly deposits, compounded monthly. */
export function futureValue(monthly: number, years: number, ratePct: number, start = 0) {
  const i = ratePct / 1200, n = years * 12;
  const g = Math.pow(1 + i, n);
  return start * g + (i === 0 ? monthly * n : (monthly * (g - 1)) / i);
}
/** Local calendar day as a number of days, for streaks and the daily quiz. */
export function dayNumber(d = new Date()) {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}
export function nextStreak(s: { count: number; last: number }, today: number) {
  if (s.last === today) return s;
  // One day off is forgiven, so a busy day never wipes out weeks of learning.
  return { count: today - s.last <= 2 && s.last > 0 ? s.count + 1 : 1, last: today };
}
