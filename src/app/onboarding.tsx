import { router } from 'expo-router';
import React, { useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { Volt } from '../components/art';
import { Landing } from '../components/landing';
import { Btn, I, Icon, Panel, T } from '../components/ui';
import { tap } from '../lib/fx';
import { useStore } from '../lib/store';
import { C, MAXW } from '../lib/theme';

const GOALS = [['earn', 'Earn my first money'], ['zero', 'Learn how investing works'], ['scam', 'Stop getting fooled online'], ['account', 'Open a real account with a parent']];
export default function Onboarding() {
  const { set } = useStore(), s = useSafeAreaInsets();
  const [step, setStep] = useState(0), [goal, setGoal] = useState('');
  const done = () => { set((x) => ({ ...x, onboarded: true, goal })); router.replace('/'); router.push(`/lesson/${goal || 'earn'}-1`); };
  if (step === 0 && Platform.OS === 'web') return <Landing onStart={() => setStep(1)} />;
  const fg = step === 0 ? C.dark : C.ink;
  return (
    <View style={{ flex: 1, backgroundColor: step === 0 ? C.volt : C.bg }}>
      {step === 0 && <Svg style={{ position: 'absolute', bottom: 0, width: '100%', height: '46%' }} viewBox="0 0 400 400" preserveAspectRatio="none"><Path d="M0 330L60 280L100 310L170 190L220 240L300 90L340 130L400 20V400H0Z" fill={C.dark} /></Svg>}
      <View style={{ flex: 1, width: '100%', maxWidth: MAXW, alignSelf: 'center', padding: 24, paddingTop: s.top + 28, paddingBottom: s.bottom + 20 }}>
        {step === 0 && <>
          <T k="h2" c={fg}>Voltfolio</T>
          <T k="hero" c={fg} style={{ marginTop: 34, fontSize: 52, lineHeight: 52 }}>Money skills nobody taught you</T>
          <T c={fg} style={{ marginTop: 16, maxWidth: 340 }}>Three-minute lessons, games, and a practice market where mistakes are free.</T>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Volt size={150} color={C.ink} /></View>
        </>}
        {step === 1 && <>
          <T k="h1">What brings you here?</T><T c={C.mute} style={{ marginTop: 6, marginBottom: 22 }}>We’ll start you with the right lesson.</T>
          <View style={{ gap: 12, flex: 1 }}>{GOALS.map(([id, l]) => <Pressable key={id} accessibilityRole="button" accessibilityState={{ selected: goal === id }} onPress={() => { tap(); setGoal(id); }}><Panel cut={14} color={goal === id ? C.volt : C.panel} style={{ padding: 18, minHeight: 64, justifyContent: 'center' }}><T k="h3" c={goal === id ? C.dark : C.ink}>{l}</T></Panel></Pressable>)}</View>
        </>}
        {step === 2 && <>
          <Volt size={92} /><T k="h1" style={{ marginTop: 20 }}>Three honest things first</T>
          <View style={{ gap: 22, marginTop: 26, flex: 1 }}>{[['It’s all practice', 'No real money goes in or comes out. The simulator uses made-up companies.'], ['Nobody can promise profit', 'Investments can lose money, and most day traders do. We’ll show you the numbers.'], ['This isn’t personal advice', 'Before you use real money, talk it over with a parent or another adult you trust.']].map(([h, b]) => <View key={h} style={{ flexDirection: 'row', gap: 14 }}><Icon d={I.check} color={C.volt} w={3} /><View style={{ flex: 1 }}><T k="h2">{h}</T><T c={C.mute} style={{ marginTop: 3 }}>{b}</T></View></View>)}</View>
        </>}
        <Btn label={['Get started', 'Next', 'Start my first lesson'][step]} color={step === 0 ? C.volt : C.volt} disabled={step === 1 && !goal} onPress={() => (step < 2 ? setStep(step + 1) : done())} />
      </View>
    </View>
  );
}
