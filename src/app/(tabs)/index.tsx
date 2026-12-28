import { router } from 'expo-router';
import React from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { Art, Volt } from '../../components/art';
import { Btn, Grid, I, Icon, Panel, T, TabScreen } from '../../components/ui';
import { COURSES, LESSONS } from '../../data/courses';
import { tap } from '../../lib/fx';
import { dayNumber } from '../../lib/math';
import { usePurchases } from '../../lib/purchases';
import { courseProgress, lessonOpen, useStore } from '../../lib/store';
import { C, TONE } from '../../lib/theme';

export default function Learn() {
  const { s } = useStore(), { web } = usePurchases(), tiny = useWindowDimensions().width < 370;
  const next = LESSONS.find((l) => !(l.id in s.done) && lessonOpen(s, l.id) && (!l.course.pro || s.pro)) ?? LESSONS.find((l) => !(l.id in s.done) && lessonOpen(s, l.id));
  const daily = s.daily === dayNumber();
  return (
    <TabScreen>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <T k="h2">Voltfolio</T>
        <View accessible accessibilityLabel={`${s.streak.count} day streak, ${s.xp} XP`} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Icon d={I.bolt} color={C.volt} size={20} /><T k="h3" c={C.volt}>{s.streak.count}</T><T k="h3" c={C.mute} style={{ marginLeft: 10 }}>{s.xp} XP</T>
        </View>
      </View>
      {next ? (
        <Panel color={TONE[next.course.tone]} cut={34} style={{ padding: 22 }}>
          <View style={{ flexDirection: 'row' }}>
            <View style={{ flex: 1 }}>
              <T k="h3" c={C.dark}>{Object.keys(s.done).length ? 'Up next' : 'Start here'}</T>
              <T k="hero" c={C.dark} style={{ marginTop: 40, marginBottom: 6, fontSize: tiny ? 27 : 36, lineHeight: tiny ? 30 : 38 }}>{next.title}</T>
              <T c={C.dark} k="small">{next.course.title}, about 3 minutes</T>
            </View>
            <View style={{ marginRight: -4 }}><Art kind={next.course.art} size={tiny ? 88 : 122} /></View>
          </View>
          <Btn label={Object.keys(s.done).length ? 'Continue' : 'Start lesson'} color={C.ink} style={{ marginTop: 20 }} onPress={() => router.push(`/lesson/${next.id}`)} />
        </Panel>
      ) : (
        <Panel color={C.volt} cut={34} style={{ padding: 22 }}><T k="h1" c={C.dark}>{s.pro ? 'You finished every lesson' : 'You finished every free lesson'}</T><T c={C.dark} style={{ marginVertical: 12 }}>Review your missed questions, or beat your best score in a game.</T><Btn color={C.ink} label="Open review" onPress={() => router.push('/review')} /></Panel>
      )}
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
        {([['Daily five', daily ? 'Done for today' : '5 quick questions', '/daily', daily], ['Review', s.missed.length ? `${s.missed.length} to retry` : 'All clear', '/review', !s.missed.length]] as const).map(([t, sub, to, off]) => (
          <Pressable key={t} accessibilityRole="button" onPress={() => { tap(); router.push(to); }} style={{ flex: 1 }}>
            <Panel cut={14} style={{ padding: 16, minHeight: 76 }}><T k="h3" c={off ? C.mute : C.ink}>{t}</T><T k="small" c={C.mute}>{sub}</T></Panel>
          </Pressable>
        ))}
      </View>
      {web && <Pressable accessibilityRole="button" onPress={() => { tap(); router.push('/study'); }} style={{ marginTop: 12 }}>
        <Panel cut={14} style={{ padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14 }}><Volt size={44} /><View style={{ flex: 1 }}><T k="h3">Study with Volt</T><T k="small" c={C.mute}>Ask the AI study helper{s.pro ? '' : ', Pro'}</T></View><Icon d={I.next} color={C.mute} /></Panel>
      </Pressable>}
      <T k="h1" style={{ marginTop: 36, marginBottom: 14 }}>Courses</T>
      <Grid>
        {COURSES.map((c) => {
          const p = courseProgress(s, c.id), tone = TONE[c.tone], locked = c.pro && !s.pro;
          return (
            <Pressable key={c.id} accessibilityRole="button" accessibilityLabel={`${c.title}. ${c.tagline}. ${c.lessons.length} lessons, ${Math.round(p * 100)}% done.${locked ? ' Part of Pro.' : ''}`} onPress={() => { tap(); router.push(`/course/${c.id}`); }}>
              <View style={{ flexDirection: 'row' }}>
                <View style={{ width: 108, backgroundColor: tone, alignItems: 'center', justifyContent: 'center' }}><Art kind={c.art} size={78} /></View>
                <Panel cut={16} style={{ flex: 1, padding: 16, minHeight: 118 }}>
                  <T k="h2">{c.title}</T>
                  <T k="small" c={C.mute} style={{ marginVertical: 4 }}>{c.tagline}</T>
                  <T k="small" c={tone}>{s.exams[c.id] >= 80 ? 'Exam passed' : p > 0 ? `${Math.round(p * c.lessons.length)} of ${c.lessons.length} lessons` : `${c.lessons.length} lessons`}{locked ? ', Pro' : ''}</T>
                </Panel>
              </View>
            </Pressable>
          );
        })}
      </Grid>
      <T k="small" c={C.mute} style={{ marginTop: 28 }}>Voltfolio teaches general ideas. It isn’t financial advice, and it covers U.S. rules.</T>
    </TabScreen>
  );
}
