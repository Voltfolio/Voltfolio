import { Redirect, router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useRef, useState } from 'react';
import { Linking, Pressable, ScrollView, View } from 'react-native';
import { Art } from '../../components/art';
import { Viz } from '../../components/chart';
import { Result, useQuiz } from '../../components/quiz';
import { Bar, Btn, Panel, Screen, T } from '../../components/ui';
import { lessonById, LESSONS } from '../../data/courses';
import { SOURCES } from '../../data/sources';
import { usePurchases } from '../../lib/purchases';
import { lessonOpen, mergeMissed, useStore } from '../../lib/store';
import { C, TONE } from '../../lib/theme';

export default function LessonRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { s } = useStore();
  const l = lessonById(id);
  if (!l) return <Redirect href="/" />;
  if (!lessonOpen(s, l.id)) return <Redirect href="/pro" />;
  return <Player key={l.id} l={l} />;
}
function Player({ l }: { l: NonNullable<ReturnType<typeof lessonById>> }) {
  const { earn, s } = useStore(), { web } = usePurchases();
  const tone = TONE[l.course.tone];
  const [card, setCard] = useState(0), [stage, setStage] = useState<'read' | 'quiz' | 'end'>('read');
  const [got, setGot] = useState({ n: 0, xp: 0 });
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const qs = useMemo(() => l.quiz.map((q, i) => ({ ...q, id: `${l.id}:${i}` })), [l]);
  const quiz = useQuiz(qs, (right, missed) => {
    const again = l.id in s.done;
    const xp = (again ? 5 : 20) + right.length * (again ? 2 : 10);
    earn(xp, (x) => ({ ...x, done: { ...x.done, [l.id]: Math.max(right.length, x.done[l.id] ?? 0) }, missed: mergeMissed(x.missed, missed, right) }));
    setGot({ n: right.length, xp }); setStage('end');
  }, tone);
  const top = () => scroll.current?.scrollTo({ y: 0, animated: false });
  const c = l.cards[card], last = card === l.cards.length - 1;
  const sib = LESSONS.filter((x) => x.course.id === l.course.id), nxt = sib[sib.findIndex((x) => x.id === l.id) + 1];

  if (stage === 'end') return (
    <Screen close title={l.title} footer={<View style={{ gap: 10 }}>
      {nxt && lessonOpen(s, nxt.id) ? <Btn color={tone} label={`Next: ${nxt.title}`} onPress={() => router.replace(`/lesson/${nxt.id}`)} /> : <Btn color={tone} label="Back to course" onPress={() => router.replace(`/course/${l.course.id}`)} />}
      <Btn ghost small label="Done for now" onPress={() => router.replace('/')} /></View>}>
      <Result title={got.n === qs.length ? 'All correct' : 'Lesson done'} right={got.n} total={qs.length} xp={got.xp} color={tone} note={got.n === qs.length ? 'That one’s locked in.' : 'The ones you missed are waiting in Review.'}>
        <View style={{ alignSelf: 'stretch', marginTop: 28 }}><T k="h3">Read more</T>{l.src.map((k) => <Pressable key={k} accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center' }} onPress={() => Linking.openURL(SOURCES[k].url).catch(() => {})}><T k="small" c={tone} style={{ textDecorationLine: 'underline' }}>{SOURCES[k].name}</T></Pressable>)}</View>
      </Result>
    </Screen>
  );
  if (stage === 'quiz') return <Screen close title={l.title} footer={quiz.footer}>{quiz.body}</Screen>;
  return (
    <Screen close title={l.title} scrollRef={scroll} right={web && <Btn ghost small label="Ask Volt" onPress={() => router.push(`/study?lesson=${l.id}`)} />} footer={
      <View style={{ flexDirection: 'row', gap: 10 }}>
        {card > 0 && <Btn ghost label="Back" style={{ width: 104 }} onPress={() => { setCard(card - 1); top(); }} />}
        <Btn color={tone} style={{ flex: 1 }} label={last ? 'Start the quiz' : 'Next'} onPress={() => { if (last) setStage('quiz'); else setCard(card + 1); top(); }} />
      </View>}>
      <View style={{ flexDirection: 'row', gap: 5 }}>{l.cards.map((_, i) => <View key={i} style={{ flex: 1 }}><Bar h={5} v={i <= card ? 1 : 0} color={tone} /></View>)}</View>
      {card === 0 ? (
        <Panel color={tone} cut={34} style={{ marginTop: 22, padding: 22 }}>
          <View style={{ alignItems: 'flex-end' }}><Art kind={l.course.art} size={150} /></View>
          <T k="hero" c={C.dark} style={{ marginTop: 10 }}>{c.h}</T>
        </Panel>
      ) : <T k="hero" c={tone} style={{ marginTop: 40 }}>{c.h}</T>}
      <T style={{ marginTop: 16, fontSize: 18, lineHeight: 29 }}>{c.b}</T>
      {c.viz && <Viz kind={c.viz} />}
    </Screen>
  );
}
