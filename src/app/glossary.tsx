import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { Screen, T } from '../components/ui';
import { GLOSSARY } from '../data/glossary';
import { C, F } from '../lib/theme';
export default function Glossary() {
  const [q, set] = useState('');
  const hits = GLOSSARY.filter(([a, b]) => `${a} ${b}`.toLowerCase().includes(q.trim().toLowerCase()));
  return <Screen title="Glossary">
    <TextInput accessibilityLabel="Search the glossary" value={q} onChangeText={set} placeholder="Search" placeholderTextColor={C.mute} autoCorrect={false} style={{ backgroundColor: C.panel, color: C.ink, fontFamily: F.body, fontSize: 16, padding: 14, marginBottom: 10 }} />
    {hits.map(([a, b]) => <View key={a} style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.line }}><T k="h3" c={C.volt}>{a}</T><T style={{ marginTop: 2 }}>{b}</T></View>)}
    {!hits.length && <T c={C.mute}>No match for “{q}”. Try a shorter word.</T>}
  </Screen>;
}
