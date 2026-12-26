import React, { useState } from 'react';
import { Round } from '../components/round';
import { allQuestions } from '../data/courses';
import { dayNumber, rng, shuffle } from '../lib/math';
import { useStore } from '../lib/store';
import { C } from '../lib/theme';

export default function Daily() {
  const { s } = useStore();
  const [day] = useState(dayNumber), [again] = useState(s.daily === day);
  const [qs] = useState(() => shuffle(allQuestions.filter((q) => !q.pro || s.pro), rng(day * 7919)).slice(0, 5));
  return <Round title="Daily five" qs={qs} per={again ? 0 : 6} color={C.sky} after={(x) => ({ ...x, daily: day })}
    heading={(r) => (r === 5 ? 'Perfect five' : 'Five done')} note={() => (again ? 'You’d already earned today’s XP. New questions tomorrow.' : 'New questions tomorrow.')} />;
}
