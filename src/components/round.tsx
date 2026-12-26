import { router } from 'expo-router';
import React, { useState } from 'react';
import type { State } from '../lib/store';
import { mergeMissed, useStore } from '../lib/store';
import { C } from '../lib/theme';
import { Result, useQuiz, type QQ } from './quiz';
import { Btn, Screen } from './ui';

/** A standalone quiz: the exam, the daily five and review all use it. */
export function Round({ title, qs, color = C.volt, per, after, heading, note }: { title: string; qs: QQ[]; color?: string; per: number; after?: (s: State, right: number) => State; heading: (r: number) => string; note: (r: number) => string }) {
  const { earn } = useStore();
  const [r, setR] = useState<number | null>(null);
  const quiz = useQuiz(qs, (right, missed) => {
    earn(right.length * per, (s) => { const n = { ...s, missed: mergeMissed(s.missed, missed, right) }; return after ? after(n, right.length) : n; });
    setR(right.length);
  }, color);
  if (r === null) return <Screen close title={title} footer={quiz.footer}>{quiz.body}</Screen>;
  return <Screen close title={title} footer={<Btn color={color} label="Done" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />}><Result title={heading(r)} right={r} total={qs.length} xp={r * per} color={color} note={note(r)} /></Screen>;
}
