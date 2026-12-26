import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Linking, Pressable, ScrollView, TextInput, View } from 'react-native';
import { Volt } from '../components/art';
import { Btn, I, Icon, Panel, Screen, T } from '../components/ui';
import { lessonById } from '../data/courses';
import { CONFIG } from '../lib/config';
import { usePurchases } from '../lib/purchases';
import { needsHelp } from '../lib/safety';
import { lessonOpen, useStore } from '../lib/store';
import { C, F } from '../lib/theme';

type Msg = { role: 'user' | 'assistant'; text: string };
const AGE = 'voltfolio.study.ok', MAX = 600;
const WHY: Record<string, string> = {
  pro: 'This needs an active Pro subscription. Check your key on the Pro page.', day: 'That’s all your questions for today. You get more tomorrow.',
  month: 'The study chat has reached its limit for this month. Your lessons, reviews and glossary still work.', off: 'The study chat isn’t switched on yet.',
};
/** AI study helper, on the website and for Pro members (netlify/study.mjs). The chat lives on this screen only and is never saved. */
export default function Study() {
  const { lesson } = useLocalSearchParams<{ lesson?: string }>();
  const { s } = useStore(), shop = usePurchases();
  const found = lesson ? lessonById(lesson) : undefined, l = found && lessonOpen(s, found.id) ? found : undefined;
  const [ok, setOk] = useState<boolean | null>(null), [list, setList] = useState<Msg[]>([]), [text, setText] = useState('');
  const [busy, setBusy] = useState(false), [note, setNote] = useState(''), [left, setLeft] = useState<number | null>(null), [help, setHelp] = useState(false);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  useEffect(() => { AsyncStorage.getItem(AGE).then((v) => setOk(v === '1')).catch(() => setOk(false)); }, []);
  useEffect(() => { if (!list.length && !note) return; const t = setTimeout(() => scroll.current?.scrollToEnd({ animated: false }), 80); return () => clearTimeout(t); }, [list, busy, note, help]);

  if (!shop.web) return <Redirect href="/" />;
  if (!s.pro) return <Screen title="Study with Volt" footer={<Btn label="See Pro" onPress={() => router.push('/pro')} />}><Volt size={120} /><T k="h1" style={{ marginTop: 20 }}>Stuck on a lesson? Ask Volt.</T><T style={{ marginTop: 10 }}>Volt is an AI study helper. It explains ideas another way, gives examples and quizzes you. It’s part of Pro.</T></Screen>;
  if (ok === null) return <Screen title="Study with Volt">{null}</Screen>;
  if (!ok) return <Screen title="Study with Volt" footer={<View style={{ gap: 10 }}><Btn label="I’m 13 or older, let’s go" onPress={() => { setOk(true); AsyncStorage.setItem(AGE, '1').catch(() => {}); }} /><Btn ghost small label="Not now" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} /></View>}>
    <Volt size={120} /><T k="h1" style={{ marginTop: 20 }}>Before you chat</T>
    {['Volt is an AI, not a person. It can be wrong, so check anything important.', 'It helps you study. It won’t tell you what to buy or sell.', 'Don’t share your name, school, address, passwords or account numbers.', 'You need to be 13 or older. Under 18? Make sure a parent or guardian is OK with it.'].map((x) => <View key={x} style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}><Icon d={I.check} color={C.volt} w={3} /><T style={{ flex: 1 }}>{x}</T></View>)}
    <Pressable accessibilityRole="link" onPress={() => router.push('/privacy')} style={{ minHeight: 44, justifyContent: 'center', marginTop: 14 }}><T k="small" style={{ textDecorationLine: 'underline' }}>What happens to my messages?</T></Pressable>
  </Screen>;

  const send = async (raw: string) => {
    const q = raw.trim().slice(0, MAX);
    if (!q || busy) return;
    const next: Msg[] = [...list, { role: 'user', text: q }];
    setList(next); setText(''); setNote(''); setBusy(true);
    if (needsHelp(q)) setHelp(true); // shown at once, whatever the AI does
    try {
      const r = await fetch('/study-api', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key: shop.proKey, messages: next, lesson: l && `${l.title}\n${l.cards.map((c) => `${c.h}: ${c.b}`).join('\n')}` }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setList([...next, { role: 'assistant', text: d.text }]); setLeft(d.left);
    } catch (e) {
      setList(list); setText(q); // so nothing typed is lost
      setNote(WHY[(e as Error).message] ?? 'Volt couldn’t answer just now. Please try again in a minute.');
    }
    setBusy(false);
  };
  const report = (answer: string) => Linking.openURL(`mailto:${CONFIG.supportEmail}?subject=${encodeURIComponent('Study chat problem')}&body=${encodeURIComponent(`What was wrong with this answer?\n\n\nVolt said:\n${answer}`)}`).catch(() => {});
  const starts = l ? ['Explain this lesson more simply', 'Give me a real-life example', 'Quiz me on this lesson'] : ['What is compound growth?', 'How do I spot a scam?', 'Quiz me on investing basics'];
  return (
    // The key matters: on the web a ScrollView only attaches its ref when it first mounts.
    <Screen key="chat" title="Study with Volt" scrollRef={scroll} footer={
      <View style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-end' }}>
          <TextInput accessibilityLabel="Your question" value={text} onChangeText={setText} maxLength={MAX} placeholder="Ask about a money idea" placeholderTextColor={C.mute} onSubmitEditing={() => send(text)} submitBehavior="submit" returnKeyType="send" style={{ flex: 1, minWidth: 0, minHeight: 48, backgroundColor: C.panel, color: C.ink, fontFamily: F.body, fontSize: 16, padding: 13 }} />
          <Btn small label="Ask" disabled={!text.trim() || busy} onPress={() => send(text)} />
        </View>
        <T k="small" c={C.mute} style={{ textAlign: 'center' }}>AI can be wrong. Not financial advice.{left !== null && left <= 10 ? ` ${left} left today.` : ''}</T>
      </View>}>
      {!list.length && <View><Volt size={96} /><T k="h1" style={{ marginTop: 16 }}>{l ? l.title : 'What are you stuck on?'}</T><T c={C.mute} style={{ marginTop: 8 }}>{l ? 'Ask me anything about this lesson.' : 'I’m Volt, an AI study helper. Ask me about any money idea.'}</T>
        <View style={{ gap: 10, marginTop: 22 }}>{starts.map((x) => <Btn key={x} ghost small label={x} disabled={busy} onPress={() => send(x)} />)}</View></View>}
      <View style={{ gap: 14, marginTop: list.length ? 0 : 20 }} accessibilityLiveRegion="polite">
        {list.map((m, i) => m.role === 'user'
          ? <Panel key={i} color={C.volt} cut={12} style={{ alignSelf: 'flex-end', maxWidth: '86%', paddingVertical: 12, paddingHorizontal: 16 }}><T c={C.dark}>{m.text}</T></Panel>
          : <View key={i} style={{ alignSelf: 'flex-start', maxWidth: '94%' }}><Panel cut={12} style={{ paddingVertical: 14, paddingHorizontal: 16 }}><T selectable>{m.text}</T></Panel>
            <Pressable accessibilityRole="button" onPress={() => report(m.text)} style={{ minHeight: 36, justifyContent: 'center' }}><T k="small" c={C.mute} style={{ textDecorationLine: 'underline' }}>Report this answer</T></Pressable></View>)}
        {help && <Panel border={C.coral} cut={12} style={{ padding: 16, gap: 8 }}><T k="h3" c={C.coral}>If you’re scared or in danger, get a person now</T>
          <T k="small">This isn’t your fault. Tell a parent, teacher or another adult you trust. If you’re in immediate danger, call your local emergency number.</T>
          <T k="small">If someone wants money or pictures from you: don’t pay, don’t send anything else, keep the messages, then block them.</T>
          {[['Find a free helpline in your country', 'https://findahelpline.com'], ['In the U.S., call or text 988', 'tel:988'], ['Under 18: get pictures of you taken down', 'https://takeitdown.ncmec.org']].map(([t, u]) => <Pressable key={u} accessibilityRole="link" onPress={() => Linking.openURL(u).catch(() => {})} style={{ minHeight: 40, justifyContent: 'center' }}><T k="small" style={{ textDecorationLine: 'underline' }}>{t}</T></Pressable>)}</Panel>}
        {busy && <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}><ActivityIndicator color={C.volt} /><T k="small" c={C.mute}>Volt is thinking…</T></View>}
        {!!note && <T c={C.sand}>{note}</T>}
      </View>
    </Screen>
  );
}
