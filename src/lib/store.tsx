import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { COURSES, LESSONS } from '../data/courses';
import { dayNumber, nextStreak } from './math';
import { newSim, type Sim } from './sim';

export type State = {
  v: 1; onboarded: boolean; goal: string; xp: number;
  streak: { count: number; last: number }; daysLearned: number;
  done: Record<string, number>; exams: Record<string, number>; missed: string[];
  games: Record<string, number>; daily: number; haptics: boolean; pro: boolean; sim: Sim;
};
const fresh = (): State => ({
  v: 1, onboarded: false, goal: '', xp: 0, streak: { count: 0, last: 0 }, daysLearned: 0,
  done: {}, exams: {}, missed: [], games: {}, daily: 0, haptics: true, pro: false, sim: newSim(),
});
const KEY = 'voltfolio.v1';

type Api = {
  s: State; ready: boolean; level: number; into: number;
  set: (f: (s: State) => State) => void;
  /** Adds XP and counts today as a learning day. */
  earn: (xp: number, f?: (s: State) => State) => void;
  reset: () => void;
};
const Ctx = createContext<Api>(null as never);
export const useStore = () => useContext(Ctx);
export const XP_PER_LEVEL = 200;

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>(fresh);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((j) => { if (j) setS({ ...fresh(), ...JSON.parse(j) }); })
      .catch(() => {}) // unreadable or blocked storage: start fresh rather than crash
      .finally(() => setReady(true));
  }, []);
  useEffect(() => {
    if (!ready) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => { AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {}); }, 150);
  }, [s, ready]);

  const set = useCallback((f: (s: State) => State) => setS(f), []);
  const earn = useCallback((xp: number, f?: (s: State) => State) => setS((p) => {
    const today = dayNumber();
    const n = { ...p, xp: p.xp + xp, streak: nextStreak(p.streak, today), daysLearned: p.daysLearned + (p.streak.last === today ? 0 : 1) };
    return f ? f(n) : n;
  }), []);
  // Erasing progress must not take away a subscription someone has paid for.
  const reset = useCallback(() => setS((p) => ({ ...fresh(), pro: p.pro })), []);

  const api = useMemo(() => ({
    s, ready, set, earn, reset, level: Math.floor(s.xp / XP_PER_LEVEL) + 1, into: (s.xp % XP_PER_LEVEL) / XP_PER_LEVEL,
  }), [s, ready, set, earn, reset]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

/** The first lesson of every Pro course is a free sample. */
export const lessonOpen = (s: State, id: string) => {
  const l = LESSONS.find((x) => x.id === id);
  return !!l && (!l.course.pro || s.pro || l.course.lessons[0].id === id);
};
export const courseProgress = (s: State, id: string) => {
  const c = COURSES.find((x) => x.id === id)!;
  return c.lessons.filter((l) => l.id in s.done).length / c.lessons.length;
};
export const mergeMissed = (old: string[], missed: string[], right: string[]) =>
  [...old.filter((q) => !right.includes(q) && !missed.includes(q)), ...missed].slice(-60);

export type Badge = { id: string; name: string; how: string; got: (s: State) => boolean };
export const BADGES: Badge[] = [
  { id: 'first', name: 'Spark', how: 'Finish your first lesson', got: (s) => Object.keys(s.done).length >= 1 },
  { id: 'ten', name: 'Charged', how: 'Finish 10 lessons', got: (s) => Object.keys(s.done).length >= 10 },
  { id: 'week', name: 'In rhythm', how: 'Learn on 7 days', got: (s) => s.daysLearned >= 7 },
  { id: 'exam', name: 'Certified', how: 'Pass a course exam', got: (s) => Object.values(s.exams).some((x) => x >= 80) },
  { id: 'radar', name: 'Unscammable', how: 'Score 10 of 10 in Scam Radar', got: (s) => (s.games.scam ?? 0) >= 10 },
  { id: 'patient', name: 'Patient', how: 'Run the simulator for 100 days', got: (s) => s.sim.day - 120 >= 100 },
  { id: 'mixed', name: 'Spread out', how: 'Hold 5 assets at once', got: (s) => Object.keys(s.sim.pos).length >= 5 },
  { id: 'all', name: 'Full circuit', how: 'Pass every course exam', got: (s) => COURSES.every((c) => (s.exams[c.id] ?? 0) >= 80) },
];
