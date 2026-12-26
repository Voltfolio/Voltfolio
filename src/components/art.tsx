import React from 'react';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import type { Course } from '../data/types';
import { C } from '../lib/theme';

const D = C.dark;
const S = { stroke: D, strokeWidth: 3, fill: 'none' } as const;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** One bold line drawing per course, in dark ink on the course colour. */
export function Art({ kind, size = 120 }: { kind: Course['art']; size?: number }) {
  const g: Record<Course['art'], React.ReactNode> = {
    steps: <>{range(5).map((i) => <Rect key={i} x={6 + i * 22} y={92 - i * 19} width={20} height={22 + i * 19} fill={i === 4 ? D : 'none'} stroke={D} strokeWidth={3} />)}<Path d="M10 66L78 8M60 8H78V26" {...S} /></>,
    orbit: <><Circle cx={60} cy={60} r={15} fill={D} />{[28, 41, 54].map((r) => <Circle key={r} cx={60} cy={60} r={r} {...S} />)}<Circle cx={80} cy={40} r={7} fill={D} /><Circle cx={24} cy={80} r={9} fill={D} /><Circle cx={106} cy={88} r={6} fill={D} /></>,
    radar: <>{[18, 36, 54].map((r) => <Circle key={r} cx={60} cy={60} r={r} {...S} />)}<Path d="M60 60L98 22A54 54 0 0 1 114 60Z" fill={D} /><Path d="M60 6V114M6 60H114" {...S} strokeWidth={2} /><Path d="M34 28L42 42H26Z" fill={D} /></>,
    key: <><Path d="M40 14L62 27V53L40 66L18 53V27Z" {...S} strokeWidth={10} /><Path d="M58 54L108 104M88 84L100 72M98 94L110 82" {...S} strokeWidth={10} /></>,
    wave: <>{range(6).map((k) => <Path key={k} d={`M0 ${26 + k * 14}${range(12).map((i) => `L${(i + 1) * 10} ${26 + k * 14 + Math.sin((i + 1) * 0.9 + k * 0.5) * (18 - k * 2.4)}`).join('')}`} {...S} strokeWidth={k === 2 ? 7 : 3} />)}</>,
    bars: <>{[34, 58, 46, 80, 66, 100].map((h, i) => <Rect key={i} x={4 + i * 19} y={114 - h} width={14} height={h} fill={i % 2 ? D : 'none'} stroke={D} strokeWidth={3} />)}</>,
    pie: <><Path d="M54 66V14A52 52 0 1 0 106 66Z" {...S} strokeWidth={4} /><Path d="M66 54V4A50 50 0 0 1 116 54Z" fill={D} /><Path d="M54 66L18 102" {...S} strokeWidth={4} /></>,
    grid: <>{[[14, 40, 60, 30, 78], [38, 52, 84, 44, 96], [62, 28, 62, 16, 74], [86, 40, 78, 30, 92], [108, 14, 46, 4, 58]].map(([x, a, b, h, l], i) => <G key={i}><Path d={`M${x} ${h}V${l}`} {...S} /><Rect x={x - 7} y={a} width={14} height={b - a} fill={i === 1 || i === 3 ? D : C.coral} stroke={D} strokeWidth={3} /></G>)}</>,
    eye: <><Path d="M4 60L34 28H86L116 60L86 92H34Z" {...S} strokeWidth={5} /><Circle cx={60} cy={60} r={24} {...S} /><Circle cx={60} cy={60} r={12} fill={D} /><Path d="M60 4V16M28 10L34 20M92 10L86 20" {...S} /></>,
  };
  return <Svg width={size} height={size} viewBox="0 0 120 120">{g[kind]}</Svg>;
}

/** Volt, the guide. */
export function Volt({ mood = 'hi', size = 96, color = C.volt, face = D }: { face?: string; mood?: 'hi' | 'yes' | 'hmm'; size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityLabel="Volt, your guide">
      <Path d="M54 2L42 16H50L46 26" stroke={color} strokeWidth={4} fill="none" />
      <Path d="M22 26H86L94 36V78L84 88H16L6 78V42Z" fill={color} />
      <Path d="M22 40H78L84 46V68L78 74H22L16 68V46Z" fill={face} />
      {mood === 'yes' ? <Path d="M28 60L35 51L42 60M58 60L65 51L72 60" stroke={color} strokeWidth={5} fill="none" />
        : mood === 'hmm' ? <Path d="M28 54H42M58 50L72 57" stroke={color} strokeWidth={5} fill="none" />
        : <><Rect x={30} y={49} width={9} height={15} fill={color} /><Rect x={61} y={49} width={9} height={15} fill={color} /></>}
      <Path d="M28 88V97M72 88V97" stroke={color} strokeWidth={6} />
    </Svg>
  );
}
