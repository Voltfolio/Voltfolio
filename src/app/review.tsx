import { router } from 'expo-router';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Volt } from '../components/art';
import { Round } from '../components/round';
import { Btn, Screen, T } from '../components/ui';
import { allQuestions } from '../data/courses';
import { useStore } from '../lib/store';
import { C } from '../lib/theme';

export default function Review() {
  const { s } = useStore();
  const [qs] = useState(() => s.missed.slice(0, 8).flatMap((id) => allQuestions.filter((q) => q.id === id)));
  if (!qs.length) return <Screen title="Review" footer={<Btn label="Find a lesson" onPress={() => router.replace('/')} />}><View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Volt size={140} mood="yes" /><T k="h1" style={{ marginTop: 20, textAlign: 'center' }}>Nothing to review</T><T c={C.mute} style={{ textAlign: 'center', marginTop: 8 }}>Questions you miss show up here so you can try them again.</T></View></Screen>;
  return <Round title="Review" qs={qs} per={5} color={C.lilac} heading={(r) => (r === qs.length ? 'All fixed' : 'Getting there')} note={(r) => (r === qs.length ? 'You got every one this time.' : 'The ones you missed stay in Review.')} />;
}
