import React, { useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, View } from 'react-native';
import type { Question } from '../data/types';
import { bad, good } from '../lib/fx';
import { shuffle } from '../lib/math';
import { C } from '../lib/theme';
import { Volt } from './art';
import { Bar, Btn, I, Icon, Panel, T } from './ui';

export type QQ = Question & { id: string };
/** Runs a set of questions. Used by lessons, exams, the daily five and review. */
export function useQuiz(qs: QQ[], onDone: (right: string[], missed: string[]) => void, color = C.volt) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const res = useRef<{ right: string[]; missed: string[] }>({ right: [], missed: [] });
  const opts = useMemo(() => qs.map((q) => (q.o.length === 2 ? [...q.o].sort().reverse() : shuffle(q.o))), [qs]);
  const q = qs[i];
  const ok = pick === q?.o[0];
  const choose = (o: string) => {
    if (pick) return;
    setPick(o);
    const r = o === q.o[0];
    (r ? res.current.right : res.current.missed).push(q.id);
    (r ? good : bad)();
    AccessibilityInfo.announceForAccessibility(`${r ? 'Correct' : `Not quite. The answer is ${q.o[0]}`}. ${q.why}`);
  };
  const next = () => {
    if (i + 1 < qs.length) { setI(i + 1); setPick(null); } else onDone(res.current.right, res.current.missed);
  };
  const body = q && (
    <View>
      <Bar v={(i + (pick ? 1 : 0)) / qs.length} color={color} label="Quiz progress" />
      <T k="small" c={C.mute} style={{ marginTop: 14 }}>Question {i + 1} of {qs.length}</T>
      <T k="h1" style={{ marginTop: 6, marginBottom: 22, fontSize: 25, lineHeight: 31 }}>{q.q}</T>
      <View style={{ gap: 10 }}>
        {opts[i].map((o) => {
          const right = pick && o === q.o[0], wrong = pick === o && !right;
          return (
            <Pressable key={o} accessibilityRole="button" accessibilityState={{ selected: pick === o, disabled: !!pick }} disabled={!!pick} onPress={() => choose(o)}>
              <Panel cut={12} color={right ? C.mint : wrong ? C.coral : C.panel} border={pick ? undefined : C.line} style={{ minHeight: 58, padding: 15, flexDirection: 'row', alignItems: 'center', gap: 10, opacity: pick && !right && !wrong ? 0.5 : 1 }}>
                <T style={{ flex: 1 }} c={right || wrong ? C.dark : C.ink}>{o}</T>
                {(right || wrong) && <Icon d={right ? I.check : I.close} color={C.dark} size={20} w={3} />}
              </Panel>
            </Pressable>
          );
        })}
      </View>
      {pick && (
        <View style={{ flexDirection: 'row', gap: 14, marginTop: 22, alignItems: 'flex-start' }}>
          <Volt mood={ok ? 'yes' : 'hmm'} size={60} color={ok ? C.mint : C.coral} />
          <View style={{ flex: 1 }}><T k="h3" c={ok ? C.mint : C.coral}>{ok ? 'Correct' : 'Not quite'}</T><T style={{ marginTop: 2 }}>{q.why}</T></View>
        </View>
      )}
    </View>
  );
  return { body, footer: <Btn label={i + 1 < qs.length ? 'Next question' : 'See your result'} color={color} disabled={!pick} onPress={next} />, index: i };
}

export function Result({ title, right, total, xp, note, color = C.volt, children }: { title: string; right?: number; total?: number; xp: number; note: string; color?: string; children?: React.ReactNode }) {
  const pass = right === undefined || !total || right / total >= 0.6;
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 24 }}>
      <Volt size={150} mood={pass ? 'yes' : 'hmm'} color={color} />
      <T k="hero" style={{ textAlign: 'center', marginTop: 20 }}>{title}</T>
      <View style={{ flexDirection: 'row', gap: 36, marginVertical: 20 }}>
        {right !== undefined && <View style={{ alignItems: 'center' }}><T k="num" c={color}>{right} of {total}</T><T k="small" c={C.mute}>correct</T></View>}
        <View style={{ alignItems: 'center' }}><T k="num" c={color}>+{xp}</T><T k="small" c={C.mute}>XP</T></View>
      </View>
      <T style={{ textAlign: 'center', maxWidth: 380 }} c={C.mute}>{note}</T>
      {children}
    </View>
  );
}
