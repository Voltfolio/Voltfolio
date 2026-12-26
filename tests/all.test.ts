import assert from 'node:assert/strict';
import test from 'node:test';
import { allQuestions, COURSES, LESSONS } from '../src/data/courses';
import { HISTORY } from '../src/data/history';
import { MESSAGES } from '../src/data/scams';
import { SOURCES } from '../src/data/sources';
import { futureValue, nextStreak } from '../src/lib/math';
import { advance, ASSETS, benchmark, equity, market, marketOrder, newSim, priceAt, quote, type Sim } from '../src/lib/sim';

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);
const ok = (r: Sim | string) => { assert.notEqual(typeof r, 'string', String(r)); return r as Sim; };

test('content is complete', () => {
  assert.equal(new Set(LESSONS.map((l) => l.id)).size, LESSONS.length);
  for (const l of LESSONS) {
    assert.ok(l.cards.length >= 3, l.id); assert.equal(l.quiz.length, 3, l.id);
    assert.ok(l.src.length && l.src.every((k) => k in SOURCES), l.id);
    for (const q of l.quiz) { assert.equal(new Set(q.o).size, q.o.length, q.q); assert.ok(q.o.length === 4 || (q.o.length === 2 && q.o.includes('True') && q.o.includes('False')), q.q); assert.ok(q.why); }
  }
  for (const c of COURSES) assert.ok(allQuestions.filter((q) => q.courseId === c.id).length >= 10, c.id);
  assert.ok(MESSAGES.length >= 10);
  console.log(COURSES.length, 'courses', LESSONS.length, 'lessons', allQuestions.length, 'questions');
});
test('numbers quoted in lessons are right', () => {
  near(futureValue(100, 40, 7), 262000, 1000); near(futureValue(100, 30, 7), 122000, 500);
  near(futureValue(100, 40, 7) - futureValue(100, 30, 7), 140000, 1000);
  near(10000 * 1.07 ** 40, 150000, 500); near(10000 * 1.06 ** 40, 103000, 500); near(10000 * (1.07 ** 40 - 1.06 ** 40), 47000, 500);
  const avg = (k: 1 | 2 | 3) => (HISTORY.reduce((p, y) => p * (1 + y[k] / 100), 1) ** (1 / HISTORY.length) - 1) * 100;
  near(avg(1), 10, 0.1); near(avg(2), 4.5, 0.1); near(avg(3), 3.4, 0.1);
  const lost = (n: number) => { let c = 0, t = 0; for (let i = 0; i + n <= HISTORY.length; i++, t++) if (HISTORY.slice(i, i + n).reduce((p, y) => p * (1 + y[1] / 100), 1) < 1) c++; return [c, t]; };
  assert.deepEqual([lost(1), lost(5), lost(10), lost(20)], [[26, 98], [11, 94], [5, 89], [0, 79]]);
  const yr = (y: number) => HISTORY.find((h) => h[0] === y)!;
  near(yr(2008)[1], -37, 0.5); near(yr(2008)[2], 20, 0.5); near(yr(2009)[1], 26, 0.5); near(yr(2022)[1], -18, 0.5); near(yr(2022)[2], -18, 0.5); near(yr(1931)[1], -44, 0.5);
});
test('market is repeatable and stays sane', () => {
  const a = market(42, 400).p.PIXLL.slice(); market(7, 10); assert.deepEqual(market(42, 400).p.PIXLL.slice(0, 401), a);
  let grew = 0; const R: number[] = [];
  for (let s = 1; s <= 150; s++) { const p = market(s * 7919, 372).p; for (const x of ASSETS) assert.ok(p[x.t].every((v) => v > 0 && Number.isFinite(v))); const r = p.VOLTX[372] / p.VOLTX[120] - 1; R.push(r); if (r > 0) grew++; }
  console.log('index up in', grew, 'of 150 markets, mean year', (R.reduce((x, y) => x + y) / 150 * 100).toFixed(1) + '%');
  assert.ok(grew > 80 && grew < 140);
});
test('orders keep the books straight', () => {
  let s = newSim(5); const q = quote(5, 'BOBAA', s.day);
  s = ok(marketOrder(s, 'BOBAA', 'buy', 100)); near(s.cash, 10000 - 100 * q.ask, 1e-6); near(equity(s), 10000 - 100 * (q.ask - q.mid), 1e-6);
  assert.equal(typeof marketOrder(s, 'BOBAA', 'sell', 101), 'string'); assert.equal(typeof marketOrder(s, 'PIXLL', 'buy', 1e6), 'string');
  assert.equal(typeof marketOrder(s, 'BOBAA', 'buy', NaN), 'string'); assert.equal(typeof marketOrder(s, 'BOBAA', 'buy', -5), 'string');
  s = ok(marketOrder(s, 'BOBAA', 'sell', 100)); assert.deepEqual(s.pos, {}); near(s.cash, 10000 - 100 * (q.ask - q.bid), 1e-6);
  let h = ok(marketOrder(newSim(9), 'VOLTX', 'buy', 10000 / quote(9, 'VOLTX', 120).ask)); h = advance(h, 60); near(equity(h), benchmark(h), 5);
});
test('limit orders fill at the limit or better, or not at all', () => {
  const s0 = newSim(11), mid = priceAt(11, 'GRDLK', 120);
  const s = { ...s0, orders: [{ id: 1, t: 'GRDLK', side: 'buy' as const, sh: 10, px: mid * 0.97, placed: 120 }, { id: 2, t: 'GRDLK', side: 'buy' as const, sh: 1, px: 0.01, placed: 120 }] };
  const e = advance(s, 250); assert.ok(e.orders.some((o) => o.id === 2)); assert.ok(e.fills.every((f) => f.px <= mid * 0.97)); assert.equal(e.day, 370);
});
test('streak forgives one missed day', () => {
  assert.deepEqual(nextStreak({ count: 4, last: 100 }, 100), { count: 4, last: 100 }); assert.equal(nextStreak({ count: 4, last: 100 }, 102).count, 5);
  assert.equal(nextStreak({ count: 4, last: 100 }, 103).count, 1); assert.equal(nextStreak({ count: 0, last: 0 }, 1).count, 1);
});
