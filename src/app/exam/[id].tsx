import { Redirect, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Round } from '../../components/round';
import { allQuestions, courseById } from '../../data/courses';
import { shuffle } from '../../lib/math';
import { courseProgress, useStore } from '../../lib/store';
import { TONE } from '../../lib/theme';

export default function Exam() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { s } = useStore();
  const c = courseById(id);
  const [qs] = useState(() => shuffle(allQuestions.filter((q) => q.courseId === id)).slice(0, 10));
  if (!c || (c.pro && !s.pro) || courseProgress(s, c.id) < 1) return <Redirect href="/" />;
  const score = (r: number) => Math.round((r / qs.length) * 100);
  return <Round title={`${c.title} exam`} qs={qs} color={TONE[c.tone]} per={15}
    after={(x, r) => ({ ...x, exams: { ...x.exams, [c.id]: Math.max(score(r), x.exams[c.id] ?? 0) } })}
    heading={(r) => (score(r) >= 80 ? 'You passed' : 'Not yet')} note={(r) => (score(r) >= 80 ? `You know ${c.title.toLowerCase()} well enough to teach it to a friend.` : 'You need 80%. Go over your missed questions in Review, then try again.')} />;
}
