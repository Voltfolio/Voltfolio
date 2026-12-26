import { Redirect, router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { Art } from '../../components/art';
import { Btn, I, Icon, Panel, Row, Screen, T } from '../../components/ui';
import { courseById } from '../../data/courses';
import { courseProgress, lessonOpen, useStore } from '../../lib/store';
import { C, TONE } from '../../lib/theme';

export default function CourseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { s } = useStore();
  const c = courseById(id);
  if (!c) return <Redirect href="/" />;
  const tone = TONE[c.tone], locked = c.pro && !s.pro, all = courseProgress(s, c.id) === 1, best = s.exams[c.id];
  return (
    <Screen title="">
      <Panel color={tone} cut={34} style={{ padding: 22 }}>
        <View style={{ alignItems: 'flex-end' }}><Art kind={c.art} size={150} /></View>
        <T k="hero" c={C.dark} style={{ marginTop: 6 }}>{c.title}</T><T c={C.dark} style={{ marginTop: 6 }}>{c.tagline}</T>
      </Panel>
      <View style={{ marginTop: 14 }}>
        {c.lessons.map((l, i) => {
          const open = lessonOpen(s, l.id), done = l.id in s.done;
          return <Row key={l.id} title={l.title} sub={done ? `Quiz: ${s.done[l.id]} of ${l.quiz.length}` : open && locked ? 'Free sample' : open ? '3 min' : 'Pro'}
            left={<View style={{ width: 38, height: 38, backgroundColor: done ? tone : C.panel, alignItems: 'center', justifyContent: 'center' }}>{done ? <Icon d={I.check} size={18} color={C.dark} w={3} /> : open ? <T k="h3" c={tone}>{i + 1}</T> : <Icon d={I.lock} size={18} color={C.mute} />}</View>}
            onPress={() => router.push(open ? `/lesson/${l.id}` : '/pro')} />;
        })}
      </View>
      <View style={{ marginTop: 26, gap: 12 }}>
        {locked ? <><T k="h2">Unlock the whole course</T><T c={C.mute}>Pro opens all {c.lessons.length} lessons and the exam, plus 4 more courses.</T><Btn color={tone} label="See Pro" onPress={() => router.push('/pro')} /></>
          : <><T k="h2">Course exam</T><T c={C.mute}>{best >= 80 ? `Passed with ${best}%.` : all ? '10 questions. Score 80% to pass.' : 'Finish every lesson to open the exam.'}</T><Btn color={tone} disabled={!all} label={best >= 80 ? 'Take it again' : 'Start exam'} onPress={() => router.push(`/exam/${c.id}`)} /></>}
      </View>
    </Screen>
  );
}
