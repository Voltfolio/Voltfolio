import { router } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import { LineChart } from '../../components/chart';
import { Btn, Panel, Row, T, TabScreen } from '../../components/ui';
import { advance, ASSETS, benchmark, equity, FIRST_DAY, market, newSim, priceAt, START_CASH } from '../../lib/sim';
import { useStore } from '../../lib/store';
import { C, money, pct } from '../../lib/theme';

export default function Trade() {
  const { s, set } = useStore();
  const [confirm, setConfirm] = useState(false);
  const { sim } = s;
  const w = market(sim.seed, sim.day);
  const val = equity(sim), bench = benchmark(sim), days = sim.day - FIRST_DAY;
  const held = Object.keys(sim.pos);
  const news = w.news.filter((n) => n.day <= sim.day && n.day > sim.day - 22 && (s.pro || !ASSETS.find((a) => a.t === n.t)!.pro)).slice(-3).reverse();
  const step = (n: number) => set((x) => ({ ...x, sim: advance(x.sim, n) }));
  const big = held.map((t) => [t, (sim.pos[t].sh * priceAt(sim.seed, t, sim.day)) / val] as const).sort((a, b) => b[1] - a[1]);
  return (
    <TabScreen narrow>
      <T c={C.mute}>Practice portfolio, day {days}</T>
      <T k="hero" style={{ fontSize: 46, lineHeight: 52 }}>{money(val, 2)}</T>
      <T k="h3" c={val >= START_CASH ? C.mint : C.coral}>{pct((val / START_CASH - 1) * 100, 2)} since you started</T>
      <View style={{ marginTop: 14 }}>
        <LineChart h={170} base={START_CASH} label={`Your portfolio is worth ${money(val)}. The index fund would be ${money(bench)}.`} series={[
          { data: sim.hist.map(([d]) => benchmark(sim, d)), color: C.sky, dash: true }, { data: sim.hist.map((h) => h[1]), color: C.volt, fill: true }]} />
      </View>
      {days === 0 && !held.length
        ? <T k="small" c={C.mute} style={{ marginTop: 8 }}>You have $10,000 of practice money. Pick something below, then move time forward.</T>
        : <T k="small" style={{ marginTop: 8 }}><T k="small" c={C.volt}>You: {money(val)}.</T> <T k="small" c={C.sky}>Index fund, untouched: {money(bench)}.</T></T>}
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 18 }}>
        {([['Next day', 1], ['+1 week', 5], ['+1 month', 21]] as const).map(([l, n]) => <Btn key={l} small label={l} color={n === 1 ? C.volt : C.raised} ghost={n !== 1} style={{ flex: 1 }} onPress={() => step(n)} />)}
      </View>
      {news.length > 0 && <Panel style={{ padding: 16, marginTop: 20, gap: 8 }}><T k="h3">Headlines</T>{news.map((n) => <T key={`${n.day}${n.t}`} k="small">{n.text} <T k="small" c={n.move > 0 ? C.mint : C.coral}>{sim.day === n.day ? 'today' : `${sim.day - n.day}d ago`}</T></T>)}</Panel>}

      {held.length > 0 && <>
        <T k="h2" style={{ marginTop: 28 }}>You own</T>
        {held.map((t) => { const p = sim.pos[t], a = ASSETS.find((x) => x.t === t)!, v = p.sh * priceAt(sim.seed, t, sim.day), g = (v / p.cost - 1) * 100;
          return <Row key={t} title={a.name} sub={`${+p.sh.toFixed(2)} shares`} onPress={() => router.push(`/stock/${t}`)} right={<Px v={v} g={g} />} />; })}
      </>}
      <Row title="Cash" sub="Ready to invest" right={<T k="h3">{money(sim.cash, 2)}</T>} />
      {sim.orders.map((o) => <Row key={o.id} title={`Limit ${o.side}: ${o.t}`} sub={`${+o.sh.toFixed(2)} shares at ${money(o.px, 2)}`} right={<Btn small ghost label="Cancel" onPress={() => set((x) => ({ ...x, sim: { ...x.sim, orders: x.sim.orders.filter((k) => k.id !== o.id) } }))} />} />)}

      {held.length > 0 && (s.pro
        ? <Panel style={{ padding: 16, marginTop: 20 }}><T k="h3">Portfolio X-ray</T><T k="small" style={{ marginTop: 6 }}>{big[0][1] > 0.35 && !['VOLTX', 'CALMX'].includes(big[0][0]) ? `${ASSETS.find((a) => a.t === big[0][0])!.name} is ${(big[0][1] * 100).toFixed(0)}% of your money. One bad headline would hurt.` : `Your biggest holding is ${(big[0][1] * 100).toFixed(0)}% of your money. No single company can sink you.`} You’ve made {sim.fills.length} {sim.fills.length === 1 ? 'trade' : 'trades'}, and {(sim.cash / val * 100).toFixed(0)}% is in cash.</T></Panel>
        : null)}

      <T k="h2" style={{ marginTop: 28 }}>Market</T>
      <T k="small" c={C.mute}>Every company here is made up, and so are the prices.</T>
      {ASSETS.map((a) => { const p = w.p[a.t], now = p[sim.day], g = (now / p[sim.day - 1] - 1) * 100, lock = a.pro && !s.pro;
        return <Row key={a.t} title={a.name} sub={lock ? 'Pro' : a.t} onPress={() => router.push(lock ? '/pro' : `/stock/${a.t}`)} right={<Px v={now} g={g} dim={lock} />} />; })}
      {confirm
        ? <View style={{ marginTop: 22, gap: 10 }}><T>Start over with $10,000 and a new market? Your current run will be erased.</T><View style={{ flexDirection: 'row', gap: 10 }}><Btn small ghost style={{ flex: 1 }} label="Keep my run" onPress={() => setConfirm(false)} /><Btn small color={C.coral} style={{ flex: 1 }} label="Start over" onPress={() => { set((x) => ({ ...x, sim: newSim() })); setConfirm(false); }} /></View></View>
        : <Btn small ghost style={{ marginTop: 22 }} label="Start over" onPress={() => setConfirm(true)} />}
    </TabScreen>
  );
}
const Px = ({ v, g, dim }: { v: number; g: number; dim?: boolean }) => <View style={{ alignItems: 'flex-end', opacity: dim ? 0.45 : 1 }}><T k="h3" style={{ fontVariant: ['tabular-nums'] }}>{money(v, 2)}</T><T k="small" c={g >= 0 ? C.mint : C.coral}>{pct(g, 2)}</T></View>;
