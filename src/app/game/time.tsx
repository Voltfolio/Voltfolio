import { Redirect, router } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import { LineChart } from '../../components/chart';
import { Result } from '../../components/quiz';
import { Btn, Panel, Screen, Slider, T } from '../../components/ui';
import { HISTORY } from '../../data/history';
import { useStore } from '../../lib/store';
import { C, money, pct } from '../../lib/theme';

const N = 10;
export const grow = (v: number, st: number, bo: number, y: readonly number[]) => v * (1 + (st * y[1] + bo * y[2] + (100 - st - bo) * y[3]) / 10000);
export default function TimeMachine() {
  const { s, earn } = useStore();
  const pick = () => Math.floor(Math.random() * (HISTORY.length - N + 1));
  const [from, setFrom] = useState(pick), [i, setI] = useState(0), [st, setSt] = useState(60), [bo, setBo] = useState(30), [vals, setVals] = useState([10000]), [xp, setXp] = useState(false);
  if (!s.pro) return <Redirect href="/pro" />;
  const yrs = HISTORY.slice(from, from + N), last = i ? yrs[i - 1] : null, v = vals[vals.length - 1];
  const sim = (a: number, b: number) => yrs.reduce((o, y) => [...o, grow(o[o.length - 1], a, b, y)], [10000]);
  const go = () => {
    const n = grow(v, st, bo, yrs[i]); setVals([...vals, n]); setI(i + 1);
    if (i + 1 === N && !xp) { setXp(true); earn(40, (x) => ({ ...x, games: { ...x.games, time: Math.max(Math.round(n), x.games.time ?? 0) } })); }
  };
  if (i >= N) {
    const all = sim(100, 0), mix = sim(60, 40);
    return <Screen close title="Time Machine" footer={<View style={{ gap: 10 }}><Btn color={C.sky} label="Travel again" onPress={() => { setFrom(pick()); setI(0); setVals([10000]); setXp(false); }} /><Btn ghost small label="Done" onPress={() => router.back()} /></View>}>
      <T k="h3" c={C.mute}>You just lived through</T><T k="hero" c={C.sky} style={{ fontSize: 50, lineHeight: 56 }}>{yrs[0][0]}–{yrs[N - 1][0]}</T>
      <View style={{ marginVertical: 14 }}><LineChart h={190} base={10000} label="Your result against two fixed mixes" series={[{ data: all, color: C.coral, dash: true }, { data: mix, color: C.lilac, dash: true }, { data: vals, color: C.volt }]} /></View>
      {([['You', v, C.volt], ['100% stocks, untouched', all[N], C.coral], ['60% stocks, 40% bonds', mix[N], C.lilac]] as const).map(([l, n, c]) => <View key={l} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }}><T c={c}>{l}</T><T k="h2" c={c}>{money(n)}</T></View>)}
      <T k="h3" style={{ marginTop: 14, marginBottom: 6 }}>Year by year</T>
      <View style={{ flexDirection: 'row' }}><T k="small" c={C.mute} style={{ width: 60 }}>Year</T>{['Stocks', 'Bonds', 'Cash'].map((h) => <T key={h} k="small" c={C.mute} style={{ flex: 1, textAlign: 'right' }}>{h}</T>)}</View>
      {yrs.map((y) => <View key={y[0]} style={{ flexDirection: 'row', paddingVertical: 3 }}><T k="small" style={{ width: 60 }}>{y[0]}</T>{[y[1], y[2], y[3]].map((n, k) => <T key={k} k="small" c={n < 0 ? C.coral : C.ink} style={{ flex: 1, textAlign: 'right' }}>{pct(n)}</T>)}</View>)}
      <Result title="Did you flinch?" xp={40} color={C.sky} note="These are real returns, before inflation, fees and tax. Did you change your mix after a bad year? Most people do, and it often backfires." />
    </Screen>;
  }
  return (
    <Screen close title="Time Machine" footer={<Btn color={C.sky} label={i ? `Live year ${i + 1}` : 'Begin year 1'} onPress={go} />}>
      <T c={C.mute}>{i ? `After ${i} of ${N} years` : 'You’re starting with'}</T><T k="hero" style={{ fontSize: 46, lineHeight: 52 }}>{money(v)}</T>
      {last ? <Panel cut={12} style={{ padding: 14, marginTop: 12, flexDirection: 'row' }}>{([['Stocks', last[1]], ['Bonds', last[2]], ['Cash', last[3]]] as const).map(([l, n]) => <View key={l} style={{ flex: 1 }}><T k="small" c={C.mute}>{l} last year</T><T k="h2" c={n < 0 ? C.coral : C.mint}>{pct(n)}</T></View>)}</Panel>
        : <T style={{ marginTop: 12 }}>You’ve landed in a real decade between 1928 and 2025, but we won’t say which. Pick your mix, then live through it one year at a time.</T>}
      {i > 0 && <View style={{ marginTop: 14 }}><LineChart h={110} total={N + 1} base={10000} label="Your money so far" series={[{ data: vals, color: C.volt, fill: true }]} /></View>}
      <T k="h2" style={{ marginTop: 22 }}>Your mix for next year</T>
      <View style={{ flexDirection: 'row', height: 44, marginVertical: 12 }}>{([[st, C.coral], [bo, C.lilac], [100 - st - bo, C.mint]] as const).map(([n, c]) => n > 0 && <View key={c} style={{ width: `${n}%`, backgroundColor: c }} />)}</View>
      <T k="h3" c={C.coral}>Stocks {st}%</T><Slider label="Stocks" value={st} min={0} max={100} step={10} color={C.coral} format={(n) => `${n}%`} onChange={(n) => { setSt(n); setBo((b) => Math.min(b, 100 - n)); }} />
      <T k="h3" c={C.lilac}>Bonds {bo}%</T><Slider label="Bonds" value={bo} min={0} max={100} step={10} color={C.lilac} format={(n) => `${n}%`} onChange={(n) => { setBo(n); setSt((a) => Math.min(a, 100 - n)); }} />
      <T k="h3" c={C.mint}>Cash {100 - st - bo}%</T>
    </Screen>
  );
}
