import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { AccessibilityInfo, Animated, PanResponder, View } from 'react-native';
import { Volt } from '../../components/art';
import { Result } from '../../components/quiz';
import { Bar, Btn, Panel, Screen, T } from '../../components/ui';
import { MESSAGES } from '../../data/scams';
import { bad, good } from '../../lib/fx';
import { shuffle } from '../../lib/math';
import { useStore } from '../../lib/store';
import { C } from '../../lib/theme';

export default function Scam() {
  const { earn } = useStore();
  const [deck, setDeck] = useState(() => shuffle(MESSAGES).slice(0, 10));
  const [i, setI] = useState(0), [ans, setAns] = useState<boolean | null>(null), [score, setScore] = useState(0);
  const x = useRef(new Animated.Value(0)).current;
  const m = deck[i], ok = ans === m?.scam;
  const answer = (v: boolean) => {
    if (ans !== null || !m) return;
    setAns(v); const r = v === m.scam;
    if (r) setScore((n) => n + 1);
    (r ? good : bad)();
    AccessibilityInfo.announceForAccessibility(`${r ? 'Right' : 'Wrong'}. ${m.why}`);
    Animated.spring(x, { toValue: 0, useNativeDriver: false }).start();
  };
  const live = useRef(answer); live.current = answer;
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy) * 1.4,
    onPanResponderMove: (_, g) => x.setValue(g.dx),
    onPanResponderRelease: (_, g) => { if (Math.abs(g.dx) > 90) live.current(g.dx < 0); else Animated.spring(x, { toValue: 0, useNativeDriver: false }).start(); },
    onPanResponderTerminate: () => x.setValue(0),
  })).current;
  const next = () => {
    if (i === 9) earn(score * 4, (s) => ({ ...s, games: { ...s.games, scam: Math.max(score, s.games.scam ?? 0) } }));
    setI(i + 1); setAns(null); x.setValue(0);
  };
  if (!m) return <Screen close title="Scam Radar" footer={<View style={{ gap: 10 }}><Btn color={C.coral} label="Play again" onPress={() => { setDeck(shuffle(MESSAGES).slice(0, 10)); setI(0); setScore(0); }} /><Btn ghost small label="Done" onPress={() => router.back()} /></View>}><Result title={score === 10 ? 'Unscammable' : score >= 7 ? 'Sharp eye' : 'Slow down'} right={score} total={10} xp={score * 4} color={C.coral} note="Look for guarantees, countdowns, secrecy and strange payment. One is enough to walk away." /></Screen>;
  return (
    <Screen close title="Scam Radar" right={<T k="h3" c={C.coral} style={{ marginRight: 10 }}>{score} right</T>} footer={ans === null
      ? <View style={{ flexDirection: 'row', gap: 12 }}><Btn color={C.coral} style={{ flex: 1 }} label="Scam" onPress={() => answer(true)} /><Btn color={C.mint} style={{ flex: 1 }} label="Looks fine" onPress={() => answer(false)} /></View>
      : <Btn color={C.ink} label={i === 9 ? 'See your score' : 'Next message'} onPress={next} />}>
      <Bar v={i / 10} color={C.coral} label="Messages read" />
      <T c={C.mute} k="small" style={{ marginTop: 14 }}>Swipe left for scam or right for fine, or use the buttons. There’s no timer, so take your time.</T>
      <Animated.View {...pan.panHandlers} style={{ marginTop: 26, transform: [{ translateX: x }, { rotate: x.interpolate({ inputRange: [-200, 200], outputRange: ['-7deg', '7deg'] }) }] }}>
        <Panel color={C.ink} cut={26} style={{ padding: 22, minHeight: 230 }}>
          <T k="small" c={C.dark}>{m.channel}</T><T k="h2" c={C.dark} style={{ marginTop: 2, marginBottom: 16 }}>{m.from}</T>
          <T c={C.dark} style={{ fontSize: 18, lineHeight: 28 }}>{m.text}</T>
        </Panel>
      </Animated.View>
      {ans !== null && <View style={{ flexDirection: 'row', gap: 14, marginTop: 24 }}><Volt size={60} mood={ok ? 'yes' : 'hmm'} color={ok ? C.mint : C.coral} /><View style={{ flex: 1 }}><T k="h3" c={ok ? C.mint : C.coral}>{ok ? 'Right' : 'Wrong'}: {m.scam ? 'it’s a scam' : 'it’s fine'}</T><T>{m.why}</T></View></View>}
    </Screen>
  );
}
