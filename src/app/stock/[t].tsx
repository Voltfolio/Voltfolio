import { Redirect, router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { LineChart } from '../../components/chart';
import { Btn, Panel, Screen, Seg, T } from '../../components/ui';
import { good } from '../../lib/fx';
import { assetBy, market, marketOrder, quote } from '../../lib/sim';
import { useStore } from '../../lib/store';
import { C, F, money, pct } from '../../lib/theme';

export default function Stock() {
  const { t } = useLocalSearchParams<{ t: string }>();
  const { s, set } = useStore();
  const [range, setRange] = useState(63), [side, setSide] = useState<'buy' | 'sell'>('buy'), [type, setType] = useState<'market' | 'limit'>('market');
  const [amt, setAmt] = useState(''), [lim, setLim] = useState(''), [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const a = assetBy(t);
  if (!a) return <Redirect href="/trade" />;
  if (a.pro && !s.pro) return <Redirect href="/pro" />;
  const { sim } = s, q = quote(sim.seed, t, sim.day), own = sim.pos[t]?.sh ?? 0;
  const data = market(sim.seed, sim.day).p[t].slice(Math.max(0, sim.day - range), sim.day + 1);
  const chg = (data[data.length - 1] / data[0] - 1) * 100;
  const px = type === 'limit' ? parseFloat(lim) : side === 'buy' ? q.ask : q.bid;
  const dollars = parseFloat(amt), sh = dollars / px;
  const max = side === 'buy' ? sim.cash : own * px;
  const submit = () => {
    if (!(dollars > 0)) return setMsg({ ok: false, t: 'Enter an amount in dollars.' });
    if (type === 'limit' && !(px > 0)) return setMsg({ ok: false, t: 'Enter your limit price.' });
    if (dollars > max + 0.01) return setMsg({ ok: false, t: side === 'buy' ? `You have ${money(sim.cash, 2)} in cash.` : `You own ${money(max, 2)} of this.` });
    // "All of it" is typed as rounded dollars, so clamp to what's really there.
    const shares = side === 'sell' && dollars >= max - 0.01 ? own : Math.min(dollars, max) / px;
    if (type === 'limit') {
      set((x) => ({ ...x, sim: { ...x.sim, nextId: x.sim.nextId + 1, orders: [...x.sim.orders, { id: x.sim.nextId, t, side, sh: shares, px, placed: x.sim.day }] } }));
      setMsg({ ok: true, t: `Order placed. It fills if the price ${side === 'buy' ? 'falls to' : 'reaches'} ${money(px, 2)}.` });
    } else {
      const r = marketOrder(sim, t, side, shares);
      if (typeof r === 'string') return setMsg({ ok: false, t: r });
      set((x) => ({ ...x, sim: r }));
      setMsg({ ok: true, t: `${side === 'buy' ? 'Bought' : 'Sold'} ${+shares.toFixed(2)} shares at ${money(px, 2)}.` });
    }
    good(); setAmt('');
  };
  const input = { backgroundColor: C.bg, color: C.ink, fontFamily: F.head, fontSize: 22, padding: 12, minHeight: 52 } as const;
  return (
    <Screen title={a.t}>
      <T k="h1">{a.name}</T>
      <T k="hero" style={{ marginTop: 6 }}>{money(q.mid, 2)}</T>
      <T k="h3" c={chg >= 0 ? C.mint : C.coral}>{pct(chg, 1)} in this view</T>
      <View style={{ marginVertical: 14 }}><LineChart h={190} label={`${a.name} price, ${pct(chg)} over ${range} days`} series={[{ data, color: chg >= 0 ? C.mint : C.coral, fill: true }]} /></View>
      <Seg items={[{ v: 21, l: '1 month' }, { v: 63, l: '3 months' }, { v: 9999, l: 'All' }]} value={range} onChange={setRange} />
      <T style={{ marginTop: 18 }}>{a.what}</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 14, rowGap: 12 }}>
        {([['Bid', money(q.bid, 2)], ['Ask', money(q.ask, 2)], ['Spread', `${(a.spread * 100).toFixed(2)}%`], ...(a.margin !== undefined ? [['Net margin', `${a.margin}%`.replace('-', '−')], ['P/E', a.pe ? String(a.pe) : 'None (no profit)']] : [])] as [string, string][]).map(([l, v]) => <View key={l} style={{ width: '33.3%' }}><T k="small" c={C.mute}>{l}</T><T k="h3">{v}</T></View>)}
      </View>
      <Panel cut={24} style={{ padding: 18, marginTop: 24, gap: 14 }}>
        <Seg items={[{ v: 'buy', l: 'Buy' }, { v: 'sell', l: 'Sell' }]} value={side} onChange={(v) => { setSide(v); setMsg(null); }} />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Btn small style={{ flex: 1 }} ghost={type !== 'market'} color={C.sky} label="Market order" onPress={() => setType('market')} />
          <Btn small style={{ flex: 1 }} ghost={type !== 'limit'} color={C.sky} label={s.pro ? 'Limit order' : 'Limit (Pro)'} onPress={() => (s.pro ? setType('limit') : router.push('/pro'))} />
        </View>
        {type === 'limit' && <View><T k="small" c={C.mute}>Limit price</T><TextInput accessibilityLabel="Limit price" value={lim} onChangeText={setLim} keyboardType="decimal-pad" placeholder={q.mid.toFixed(2)} placeholderTextColor={C.mute} style={input} /></View>}
        <View><T k="small" c={C.mute}>Amount in dollars ({side === 'buy' ? `${money(sim.cash, 2)} cash` : `you own ${money(own * q.bid, 2)}`})</T>
          <TextInput accessibilityLabel="Amount in dollars" value={amt} onChangeText={(v) => { setAmt(v); setMsg(null); }} keyboardType="decimal-pad" placeholder="0" placeholderTextColor={C.mute} style={input} /></View>
        <View style={{ flexDirection: 'row', gap: 8 }}>{[0.1, 0.25, 0.5, 1].map((f) => <Btn key={f} small ghost style={{ flex: 1 }} label={f === 1 ? 'All' : `${f * 100}%`} onPress={() => setAmt((Math.floor(((side === 'buy' ? sim.cash : own * (px > 0 ? px : q.bid)) * f) * 100) / 100).toFixed(2))} />)}</View>
        {dollars > 0 && px > 0 && <T k="small">About {sh.toFixed(2)} shares at {money(px, 2)}{type === 'market' ? `. The spread costs you about ${money((dollars * a.spread) / 2, 2)}.` : '.'}</T>}
        <Btn color={side === 'buy' ? C.mint : C.coral} label={type === 'limit' ? 'Place order' : side === 'buy' ? 'Buy' : 'Sell'} onPress={submit} />
        {msg && <T accessibilityLiveRegion="polite" c={msg.ok ? C.mint : C.coral}>{msg.t}</T>}
        {msg?.ok && <Btn small ghost label="Back to portfolio" onPress={() => (router.canGoBack() ? router.back() : router.replace('/trade'))} />}
      </Panel>
    </Screen>
  );
}
