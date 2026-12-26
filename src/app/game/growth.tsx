import { Redirect, router } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Result } from '../../components/quiz';
import { Bar, Btn, Panel, Screen, Slider, T } from '../../components/ui';
import { good } from '../../lib/fx';
import { futureValue } from '../../lib/math';
import { useStore } from '../../lib/store';
import { C, money } from '../../lib/theme';

const pickOf = (a: number[]) => a[Math.floor(Math.random() * a.length)];
const make = () => Array.from({ length: 5 }, () => ({ m: pickOf([25, 50, 75, 100, 150, 200]), y: pickOf([10, 15, 20, 25, 30, 35, 40, 45]), r: pickOf([4, 6, 7, 8, 10]) }));
/** The slider is a log scale from $1,000 to $1,000,000. Values round to two significant digits. */
const toMoney = (x: number) => { const v = 10 ** x, k = 10 ** (Math.floor(Math.log10(v)) - 1); return Math.round(v / k) * k; };
export const points = (guess: number, real: number) => Math.max(0, Math.round(20 - Math.max(0, Math.abs(Math.log2(guess / real)) - 0.08) * 20));
export default function Growth() {
  const { s, earn } = useStore();
  const [qs, setQs] = useState(make), [i, setI] = useState(0), [x, setX] = useState(4.5), [shown, setShown] = useState(false), [score, setScore] = useState(0);
  if (!s.pro) return <Redirect href="/pro" />;
  const q = qs[i];
  if (!q) return <Screen close title="Growth Guess" footer={<View style={{ gap: 10 }}><Btn color={C.mint} label="Play again" onPress={() => { setQs(make()); setI(0); setScore(0); setX(4.5); }} /><Btn ghost small label="Done" onPress={() => router.back()} /></View>}><Result title={`${score} of 100`} xp={Math.round(score / 3)} color={C.mint} note="Most people guess far too low. Our brains expect straight lines, and compounding is a curve." /></Screen>;
  const real = futureValue(q.m, q.y, q.r), guess = toMoney(x), put = q.m * 12 * q.y, pts = points(guess, real);
  const next = () => { if (i === 4) earn(Math.round(score / 3), (z) => ({ ...z, games: { ...z.games, growth: Math.max(score, z.games.growth ?? 0) } })); setI(i + 1); setShown(false); setX(4.5); };
  return (
    <Screen close title="Growth Guess" right={<T k="h3" c={C.mint} style={{ marginRight: 10 }}>{score}</T>} footer={shown ? <Btn color={C.ink} label={i === 4 ? 'See your score' : 'Next one'} onPress={next} /> : <Btn color={C.mint} label="Lock it in" onPress={() => { setShown(true); setScore(score + pts); good(); }} />}>
      <Bar v={i / 5} color={C.mint} label="Rounds" />
      <T k="h1" style={{ marginTop: 26 }}><T k="h1" c={C.mint}>${q.m}</T> a month for <T k="h1" c={C.mint}>{q.y} years</T> at <T k="h1" c={C.mint}>{q.r}%</T></T>
      <T c={C.mute} style={{ marginTop: 6 }}>What’s it worth at the end?</T>
      <T k="hero" style={{ fontSize: 56, lineHeight: 64, marginTop: 34, textAlign: 'center' }}>{money(guess)}</T>
      <View pointerEvents={shown ? 'none' : 'auto'} style={{ opacity: shown ? 0.4 : 1 }}><Slider label="Your guess" color={C.mint} value={x} min={3} max={6} step={0.01} onChange={setX} format={(n) => money(toMoney(n))} /><View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T k="small" c={C.mute}>$1,000</T><T k="small" c={C.mute}>$1 million</T></View></View>
      {shown && <Panel cut={18} style={{ padding: 18, marginTop: 26 }}><T k="small" c={C.mute}>The answer</T><T k="hero" c={C.mint}>{money(real)}</T><T style={{ marginTop: 6 }}>You’d put in {money(put)}. The other {money(real - put)} is growth.</T><T k="h3" c={C.mint} style={{ marginTop: 8 }}>+{pts} points</T></Panel>}
    </Screen>
  );
}
