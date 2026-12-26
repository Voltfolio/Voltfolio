import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { COURSES, LESSONS } from '../data/courses';
import { C, TONE } from '../lib/theme';
import { Art, Volt } from './art';
import { Viz } from './chart';
import { Cover, GAMES } from './games';
import { Btn, T } from './ui';

const FACTS = [
  ['97%', 'of persistent day traders lost money in a study of Brazil’s futures market.', C.coral],
  ['9 in 10', 'professional large-company funds trailed the S&P 500 over 15 years.', C.sky],
  ['26 of 98', 'calendar years ended in a loss for large U.S. stocks, 1928 to 2025.', C.sand],
] as const;

/** The website's front page, shown to anyone who hasn't started yet. */
export function Landing({ onStart }: { onStart: () => void }) {
  const { width } = useWindowDimensions(), wide = width >= 900, mid = width >= 600;
  const pad = { width: '100%', maxWidth: 1200, alignSelf: 'center', paddingHorizontal: wide ? 40 : 20 } as const;
  const big = { fontSize: wide ? 46 : 32, lineHeight: wide ? 50 : 36 };
  const cols = (n: number) => ({ width: `${100 / n}%` as const, padding: 7 });
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.bg }}>
      <View style={{ backgroundColor: C.volt }}>
        <View style={[pad, { paddingTop: 22, paddingBottom: wide ? 84 : 44 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}><Volt size={38} color={C.dark} face={C.volt} /><T k="h2" c={C.dark}>Voltfolio</T></View>
          <View style={{ flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'center' : 'stretch', gap: wide ? 56 : 24, marginTop: wide ? 56 : 36 }}>
            <View style={{ flex: wide ? 1.15 : undefined }}>
              <T k="hero" c={C.dark} style={{ fontSize: wide ? 78 : mid ? 60 : 44, lineHeight: wide ? 78 : mid ? 60 : 46 }}>Money skills nobody taught you</T>
              <T c={C.dark} style={{ fontSize: 18, lineHeight: 28, marginTop: 20, maxWidth: 480 }}>Learn to earn, save and invest in three-minute lessons. Prove it in games and quizzes. Then trade in a practice market where mistakes are free.</T>
              <Btn color={C.ink} label="Start learning, free" style={{ marginTop: 28, alignSelf: mid ? 'flex-start' : 'stretch', minWidth: 260 }} onPress={onStart} />
              <T k="small" c={C.dark} style={{ marginTop: 12 }}>No sign-up. Made for ages 13 and up.</T>
            </View>
            <View style={{ flex: wide ? 1 : undefined }}><Viz kind="compound" /></View>
          </View>
        </View>
      </View>

      <View style={[pad, { paddingVertical: wide ? 88 : 52 }]}>
        <T k="h1" style={big}>{COURSES.length} courses, {LESSONS.length} lessons</T>
        <T c={C.mute} style={{ marginTop: 8, marginBottom: 24, maxWidth: 600 }}>Four courses and two games are free. Pro adds five courses, two games and a bigger practice market.</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', margin: -7 }}>
          {COURSES.map((c) => <View key={c.id} style={cols(wide ? 3 : mid ? 2 : 1)}><View style={{ backgroundColor: TONE[c.tone], padding: 20, flex: 1, flexDirection: wide ? 'column' : 'row', gap: 16, alignItems: wide ? 'flex-start' : 'center' }}><Art kind={c.art} size={wide ? 108 : 72} /><View style={{ flex: wide ? undefined : 1 }}><T k="h2" c={C.dark}>{c.title}</T><T k="small" c={C.dark}>{c.tagline}</T><T k="h3" c={C.dark} style={{ marginTop: 8 }}>{c.pro ? 'Pro' : 'Free'}</T></View></View></View>)}
        </View>
      </View>

      <View style={{ backgroundColor: C.panel }}>
        <View style={[pad, { paddingVertical: wide ? 88 : 52 }]}>
          <T k="h1" style={big}>Test yourself for real</T>
          <T c={C.mute} style={{ marginTop: 8, marginBottom: 24, maxWidth: 600 }}>Four games, plus $10,000 of pretend money to invest in made-up companies.</T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', margin: -7 }}>
            {GAMES.map((g) => <View key={g.id} style={cols(mid ? 2 : 1)}><View style={{ backgroundColor: g.color }}><Cover id={g.id} /></View><View style={{ backgroundColor: C.bg, padding: 18, flex: 1 }}><T k="h2">{g.name}</T><T k="small" c={C.mute}>{g.text}</T><T k="h3" c={g.color} style={{ marginTop: 6 }}>{g.pro ? 'Pro' : 'Free'}</T></View></View>)}
          </View>
        </View>
      </View>

      <View style={[pad, { paddingVertical: wide ? 88 : 52 }]}>
        <T k="h1" style={big}>We won’t sell you a dream</T>
        <T c={C.mute} style={{ marginTop: 8, marginBottom: 30, maxWidth: 600 }}>Anyone promising teens easy trading profits is selling something. We teach the real numbers, and link to where they come from.</T>
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: wide ? 40 : 28 }}>
          {FACTS.map(([n, t, c]) => <View key={n} style={{ flex: wide ? 1 : undefined }}><T k="hero" c={c} style={{ fontSize: 60, lineHeight: 66 }}>{n}</T><T style={{ maxWidth: 320 }}>{t}</T></View>)}
        </View>
      </View>

      <View style={{ backgroundColor: C.mint }}>
        <View style={[pad, { paddingVertical: wide ? 72 : 48, flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'center' : 'flex-start', gap: 36 }]}>
          <View style={{ flex: wide ? 1 : undefined }}><T k="h1" c={C.dark} style={big}>For parents and teachers</T><T c={C.dark} style={{ marginTop: 12, maxWidth: 620 }}>No real-money trading, no ads, no accounts and no chat. Progress is saved only in the browser. Lessons cover U.S. rules, and they send teens to an adult before any real investing.</T></View>
          <Btn color={C.ink} label="Start learning, free" style={{ minWidth: 260 }} onPress={onStart} />
        </View>
      </View>

      <View style={[pad, { paddingVertical: 32 }]}>
        <T k="small" c={C.mute}>Voltfolio is for education only and isn’t financial advice.</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 24 }}>{([['Sources', '/sources'], ['Privacy', '/privacy'], ['Terms', '/terms']] as const).map(([l, to]) => <Pressable key={l} accessibilityRole="link" onPress={() => router.push(to)} style={{ minHeight: 44, justifyContent: 'center' }}><T k="small" style={{ textDecorationLine: 'underline' }}>{l}</T></Pressable>)}</View>
      </View>
    </ScrollView>
  );
}
