import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { futureValue } from '../lib/math';
import { C, money, pct } from '../lib/theme';
import type { Viz as VizKind } from '../data/types';
import { Panel, Slider, T } from './ui';

export function useWidth(): [number, (e: { nativeEvent: { layout: { width: number } } }) => void] {
  const [w, set] = useState(0);
  return [w, (e) => set(e.nativeEvent.layout.width)];
}
export type Series = { data: number[]; color: string; dash?: boolean; fill?: boolean };
export function LineChart({ series, h = 180, base, label, total }: { series: Series[]; h?: number; base?: number; label: string; total?: number }) {
  const [w, onLayout] = useWidth();
  const all = series.flatMap((s) => s.data).concat(base ?? []);
  let lo = Math.min(...all), hi = Math.max(...all);
  if (hi - lo < hi * 0.004) { lo -= hi * 0.01; hi += hi * 0.01; }
  const y = (v: number) => 8 + (1 - (v - lo) / (hi - lo)) * (h - 16);
  const path = (d: number[]) => { const n = Math.max(1, (total ?? d.length) - 1); return d.map((v, i) => `${i ? 'L' : 'M'}${((i / n) * (w - 10) + 2).toFixed(1)} ${y(v).toFixed(1)}`).join(''); };
  const endX = (d: number[]) => ((d.length - 1) / Math.max(1, (total ?? d.length) - 1)) * (w - 10) + 2;
  return (
    <View onLayout={onLayout} accessible accessibilityRole="image" accessibilityLabel={label} style={{ height: h }}>
      {w > 0 && (
        <Svg width={w} height={h}>
          {base !== undefined && <Line x1={0} x2={w} y1={y(base)} y2={y(base)} stroke={C.line} strokeWidth={1.5} strokeDasharray="4 5" />}
          {series.map((s, i) => (
            <React.Fragment key={i}>
              {s.fill && s.data.length > 1 && <Path d={`${path(s.data)}L${endX(s.data)} ${h}L2 ${h}Z`} fill={s.color} opacity={0.14} />}
              <Path d={path(s.data)} stroke={s.color} strokeWidth={s.dash ? 2 : 3} strokeDasharray={s.dash ? '5 5' : undefined} fill="none" strokeLinejoin="bevel" />
              {!s.dash && s.data.length > 0 && <Circle cx={endX(s.data)} cy={y(s.data[s.data.length - 1])} r={5} fill={s.color} />}
            </React.Fragment>
          ))}
        </Svg>
      )}
    </View>
  );
}

function HBars({ rows, max, fmt }: { rows: [string, number, string][]; max: number; fmt: (n: number) => string }) {
  return <View style={{ gap: 12 }}>{rows.map(([l, v, c]) => (
    <View key={l}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}><T k="small">{l}</T><T k="h3" c={c}>{fmt(v)}</T></View>
      <View style={{ height: 16, backgroundColor: C.raised }}><View style={{ height: 16, width: `${(Math.abs(v) / max) * 100}%`, backgroundColor: c }} /></View>
    </View>))}</View>;
}
const Two = ({ a, b }: { a: [string, string, string]; b: [string, string, string] }) => (
  <View style={{ flexDirection: 'row', gap: 16 }}>{[a, b].map(([l, v, c]) => <View key={l} style={{ flex: 1 }}><T k="small" c={C.mute}>{l}</T><T k="num" c={c}>{v}</T></View>)}</View>
);

function Compound() {
  const [y, set] = useState(20);
  const total = futureValue(100, y, 7), put = 1200 * y;
  const yrs = Array.from({ length: y + 1 }, (_, i) => i);
  return <View style={{ gap: 12 }}>
    <T k="h3">$100 a month for {y} years</T>
    <Two a={['You put in', money(put), C.sky]} b={['It’s worth', money(total), C.volt]} />
    <LineChart total={51} h={150} label={`After ${y} years you put in ${money(put)} and it is worth ${money(total)}`} series={[{ data: yrs.map((i) => futureValue(100, i, 7)), color: C.volt, fill: true }, { data: yrs.map((i) => 1200 * i), color: C.sky }]} />
    <Slider label="Years" value={y} min={1} max={50} onChange={set} format={(n) => `${n} years`} />
  </View>;
}
function Inflation() {
  const [y, set] = useState(10);
  const v = 100 / 1.03 ** y;
  return <View style={{ gap: 12 }}>
    <T k="small" c={C.mute}>After {y} years, a $100 bill buys what</T>
    <T k="hero" c={C.coral}>{money(v)}</T>
    <T k="small" c={C.mute}>buys today</T>
    <View style={{ height: 22, backgroundColor: C.raised }}><View style={{ height: 22, width: `${v}%`, backgroundColor: C.coral }} /></View>
    <Slider label="Years" value={y} min={0} max={50} onChange={set} color={C.coral} format={(n) => `${n} years`} />
  </View>;
}
function Fees() {
  const [f, set] = useState(1);
  const none = 10000 * 1.07 ** 40, got = 10000 * (1 + (7 - f) / 100) ** 40;
  return <View style={{ gap: 14 }}>
    <T k="h3">A {f.toFixed(2)}% yearly fee</T>
    <Two a={['You keep', money(got), C.mint]} b={['Fees cost you', money(none - got), C.coral]} />
    <View style={{ flexDirection: 'row', height: 22, backgroundColor: C.coral }}><View style={{ width: `${(got / none) * 100}%`, backgroundColor: C.mint }} /></View>
    <Slider label="Yearly fee" value={f} min={0} max={2} step={0.05} onChange={set} format={(n) => `${n.toFixed(2)}%`} />
  </View>;
}
function Recover() {
  const [l, set] = useState(50);
  const need = (100 / (100 - l) - 1) * 100;
  return <View style={{ gap: 12 }}>
    <Two a={['You lose', `${l}%`, C.coral]} b={['Gain to get even', `${need.toFixed(0)}%`, C.volt]} />
    <Slider label="Loss" value={l} min={5} max={90} step={5} onChange={set} color={C.coral} format={(n) => `${n}% loss`} />
  </View>;
}
function Sizing() {
  const [gap, set] = useState(1);
  return <View style={{ gap: 10 }}>
    <T k="small" c={C.mute}>$1,000 account, risking 1% ($10), buying at $20</T>
    <Two a={['Sell if it hits', money(20 - gap, 2), C.coral]} b={['Shares to buy', String(+(10 / gap).toFixed(1)), C.volt]} />
    <Slider label="Risk per share" value={gap} min={0.5} max={5} step={0.5} onChange={set} format={(n) => `${money(n, 2)} a share`} />
  </View>;
}
const Tag = ({ y, t }: { y: number; t: string }) => <T k="small" style={{ position: 'absolute', top: y - 10, left: '52%' }}>{t}</T>;
function Candle() {
  const [w, onLayout] = useWidth();
  return <View onLayout={onLayout} style={{ height: 210 }} accessible accessibilityLabel="Diagram of a candlestick: wicks mark the high and low, the body runs from open to close">
    {w > 0 && <Svg width={w} height={210}>
      <Line x1={w * 0.25} x2={w * 0.25} y1={14} y2={196} stroke={C.mint} strokeWidth={4} /><Rect x={w * 0.25 - 26} y={56} width={52} height={96} fill={C.mint} />
      {[14, 56, 152, 196].map((y) => <Line key={y} x1={w * 0.25 + (y === 14 || y === 196 ? 6 : 30)} x2={w * 0.5} y1={y} y2={y} stroke={C.mute} strokeDasharray="3 4" />)}
    </Svg>}
    <Tag y={14} t="High: top of the wick" /><Tag y={56} t="Close (it rose)" /><Tag y={152} t="Open" /><Tag y={196} t="Low: bottom of the wick" />
  </View>;
}

export function Viz({ kind }: { kind: VizKind }) {
  const m: Record<VizKind, () => React.ReactNode> = {
    compound: () => <Compound />, inflation: () => <Inflation />, fees: () => <Fees />, recover: () => <Recover />, sizing: () => <Sizing />, candle: () => <Candle />,
    windows: () => <View style={{ gap: 12 }}><T k="h3">Share of stretches that lost money</T><HBars max={30} fmt={(n) => `${n.toFixed(0)}%`} rows={[['1 year (26 of 98)', 26.5, C.coral], ['5 years (11 of 94)', 11.7, C.sand], ['10 years (5 of 89)', 5.6, C.sky], ['20 years (0 of 79)', 0, C.mint]]} /></View>,
    split: () => <View style={{ gap: 12 }}><T k="h3">Every $100</T><View style={{ flexDirection: 'row', gap: 4 }}>{([['Needs', 50, C.sky], ['Wants', 30, C.lilac], ['Save', 20, C.volt]] as const).map(([l, n, c]) => <View key={l} style={{ flex: n, backgroundColor: c, paddingVertical: 14, alignItems: 'center' }}><T k="h2" c={C.dark}>${n}</T><T k="small" c={C.dark}>{l}</T></View>)}</View></View>,
    spread: () => <View style={{ flexDirection: 'row', alignItems: 'stretch', gap: 4 }}><View style={{ flex: 1, backgroundColor: C.coral, padding: 12 }}><T k="small" c={C.dark}>Bid: you sell at</T><T k="num" c={C.dark}>$9.90</T></View><View style={{ width: 70, alignItems: 'center', justifyContent: 'center' }}><T k="h2" c={C.volt}>20¢</T><T k="small" c={C.mute}>spread</T></View><View style={{ flex: 1, backgroundColor: C.mint, padding: 12 }}><T k="small" c={C.dark}>Ask: you buy at</T><T k="num" c={C.dark}>$10.10</T></View></View>,
    spiva: () => <View style={{ gap: 12 }}><T k="h3">10 professional large-company funds, 15 years</T><View style={{ flexDirection: 'row', gap: 6 }}>{Array.from({ length: 10 }, (_, i) => <View key={i} style={{ flex: 1, height: 52, backgroundColor: i ? C.raised : C.volt }} />)}</View><T k="small"><T k="small" c={C.volt}>1 beat the index.</T> 9 didn’t.</T></View>,
    crashes: () => <HBars max={50} fmt={(n) => pct(n, 0)} rows={[['1931', -43.84, C.coral], ['2008', -36.55, C.coral], ['1974', -25.9, C.sand], ['2022', -18.04, C.sand]]} />,
  };
  return <Panel style={{ padding: 18, marginTop: 20 }}>{m[kind]()}</Panel>;
}
