import { router } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import { LineChart } from '../../components/chart';
import { Result } from '../../components/quiz';
import { Btn, Panel, Screen, T } from '../../components/ui';
import { gauss, rng } from '../../lib/math';
import { useStore } from '../../lib/store';
import { C, money } from '../../lib/theme';

export const TICKS = 250; // about one trading year
const COST = 0.001; // charged on each jump in or out
export function path(seed: number) {
  const r = rng(seed), p = [100];
  let mood = 0;
  for (let i = 1; i <= TICKS; i++) { if (i % 25 === 1) mood = gauss(r) * 0.0016; p.push(p[i - 1] * (1 + 0.0005 + mood + gauss(r) * 0.0105)); }
  return p;
}
type G = { i: number; inn: boolean; val: number; trades: number; you: number[] };
const START: G = { i: 0, inn: true, val: 1000, trades: 0, you: [1000] };
export default function Hold() {
  const { earn } = useStore();
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e9)), [on, setOn] = useState(false), [g, setG] = useState<G>(START), paid = useRef(false);
  const p = useMemo(() => path(seed), [seed]);
  const over = g.i >= TICKS, hold = p.map((v) => v * 10);
  useEffect(() => {
    if (!on || over) return;
    const t = setInterval(() => setG((x) => {
      if (x.i >= TICKS) return x;
      const val = x.inn ? x.val * (p[x.i + 1] / p[x.i]) : x.val;
      return { ...x, i: x.i + 1, val, you: [...x.you, val] };
    }), 150);
    return () => clearInterval(t);
  }, [on, over, p]);
  const diff = Math.round(g.val - hold[TICKS]);
  useEffect(() => {
    if (!over || paid.current) return;
    // Same XP for any result: the point is to watch what jumping around costs, not to reward a lucky run.
    paid.current = true; earn(20, (z) => ({ ...z, games: { ...z.games, hold: Math.max(diff, z.games.hold ?? -9999) } }));
  }, [over, diff, earn]);
  const flip = () => setG((x) => ({ ...x, inn: !x.inn, val: x.val * (1 - COST), trades: x.trades + 1 }));
  const again = () => { setSeed(Math.floor(Math.random() * 1e9)); setG(START); paid.current = false; setOn(true); };
  const chart = <LineChart h={230} total={TICKS + 1} base={1000} label="Your value against holding" series={[{ data: hold.slice(0, g.i + 1), color: C.sky, dash: true }, { data: g.you, color: C.volt }]} />;
  if (over) return (
    <Screen close title="Beat the Hold" footer={<View style={{ gap: 10 }}><Btn label="Play again" onPress={again} /><Btn ghost small label="Done" onPress={() => router.back()} /></View>}>
      {chart}
      <Result title={diff > 0 ? `You won by ${money(diff)}` : diff === 0 ? 'A tie' : `Holding won by ${money(-diff)}`} xp={20} color={diff > 0 ? C.volt : C.sky} note={diff > 0 ? 'Nice run. Now do it five times in a row. That’s where most traders come apart.' : diff === 0 ? 'You stayed in the whole way, just like the holder.' : `You jumped in or out ${g.trades} ${g.trades === 1 ? 'time' : 'times'}. Missing even a few strong days is costly.`} />
    </Screen>
  );
  return (
    <Screen close title="Beat the Hold" footer={on
      ? <Btn color={g.inn ? C.coral : C.mint} label={g.inn ? 'Get out' : 'Get back in'} onPress={flip} />
      : <Btn label="Start the market" onPress={() => setOn(true)} />}>
      <View style={{ flexDirection: 'row', gap: 14 }}>
        <View style={{ flex: 1 }}><T k="small" c={C.volt}>You</T><T k="num" c={C.volt} style={{ fontSize: 34, lineHeight: 38 }}>{money(g.val)}</T></View>
        <View style={{ flex: 1 }}><T k="small" c={C.sky}>Just holding</T><T k="num" c={C.sky} style={{ fontSize: 34, lineHeight: 38 }}>{money(hold[g.i])}</T></View>
      </View>
      <View style={{ marginTop: 18 }}>{chart}</View>
      {on ? <Panel cut={12} color={g.inn ? C.panel : C.raised} style={{ padding: 16, marginTop: 18 }}><T k="h3" c={g.inn ? C.mint : C.coral}>{g.inn ? 'You’re in the market' : 'You’re in cash'}</T><T k="small" c={C.mute}>{Math.max(0, Math.ceil(((TICKS - g.i) * 150) / 1000))} seconds left. {g.trades} {g.trades === 1 ? 'jump' : 'jumps'} so far.</T></Panel>
        : <T style={{ marginTop: 18 }}>You start with $1,000 in a made-up market. One year goes by in about 40 seconds. Get out before it drops, and back in before it climbs. Each jump costs 0.1%.</T>}
    </Screen>
  );
}
