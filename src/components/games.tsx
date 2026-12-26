import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';
import { C } from '../lib/theme';

export const GAMES = [
  { id: 'scam', to: '/game/scam', name: 'Scam Radar', text: 'Real message or trap? Read ten and decide.', color: C.coral, pro: false, best: (n: number) => `Best: ${n} of 10` },
  { id: 'hold', to: '/game/hold', name: 'Beat the Hold', text: 'Jump in and out of a live market. Can you beat someone who does nothing?', color: C.volt, pro: false, best: (n: number) => `Best: ${n >= 0 ? '+' : '−'}$${Math.abs(n)} vs. holding` },
  { id: 'time', to: '/game/time', name: 'Time Machine', text: 'Invest through ten real years of history. You find out which ones at the end.', color: C.sky, pro: true, best: (n: number) => `Best: $${n.toLocaleString('en-US')}` },
  { id: 'growth', to: '/game/growth', name: 'Growth Guess', text: 'How big does it get? Train your gut for compounding.', color: C.mint, pro: true, best: (n: number) => `Best: ${n} of 100` },
] as const;

export function Cover({ id }: { id: string }) {
  const s = { stroke: C.dark, strokeWidth: 5, fill: 'none' };
  return (
    <Svg width="100%" height={130} viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice">
      {id === 'scam' && <><Path d="M40 24H170V84H92L70 104V84H40Z" fill={C.dark} /><Path d="M60 46H150M60 62H124" stroke={C.coral} strokeWidth={6} /><Path d="M214 26H280V100H214Z" {...s} /><Path d="M230 46L264 80M264 46L230 80" {...s} strokeWidth={9} /></>}
      {id === 'hold' && <><Path d="M0 104L34 82L58 96L92 50L122 74L160 34L190 62L226 26L262 46L320 8" {...s} strokeWidth={8} /><Path d="M0 110L320 34" {...s} strokeDasharray="8 8" strokeWidth={3} />{[92, 160, 226].map((x, i) => <Rect key={x} x={x - 9} y={[41, 25, 17][i]} width={18} height={18} fill={C.dark} />)}</>}
      {id === 'time' && <>{Array.from({ length: 10 }, (_, i) => { const h = [44, 70, -30, 52, 84, -46, 30, 62, 78, -20][i]; return <Rect key={i} x={12 + i * 30} y={h > 0 ? 84 - h : 84} width={20} height={Math.abs(h)} fill={h > 0 ? C.dark : 'none'} stroke={C.dark} strokeWidth={3} />; })}<Path d="M0 84H320" {...s} strokeWidth={3} /></>}
      {id === 'growth' && <>{[8, 14, 24, 40, 66, 104].map((h, i) => <Rect key={h} x={20 + i * 48} y={122 - h} width={38} height={h} fill={i === 5 ? 'none' : C.dark} stroke={C.dark} strokeWidth={4} strokeDasharray={i === 5 ? '7 6' : undefined} />)}</>}
    </Svg>
  );
}
