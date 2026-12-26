import React from 'react';
import { Linking } from 'react-native';
import { Row, Screen, T } from '../components/ui';
import { SOURCES } from '../data/sources';
import { C } from '../lib/theme';
export default function Sources() {
  return <Screen title="Sources"><T k="h1">Where our facts come from</T><T c={C.mute} style={{ marginVertical: 12 }}>Lessons are our own words, based on regulators, universities and published research. These organizations don’t endorse this app. Facts were last checked in December 2026.</T>
    {Object.values(SOURCES).map((s) => <Row key={s.url} title={s.name} onPress={() => Linking.openURL(s.url).catch(() => {})} />)}
    <T k="small" c={C.mute} style={{ marginTop: 18 }}>Time Machine data: Aswath Damodaran, NYU Stern, compiled by DataHub (CC BY 4.0). Stock returns before 1957 use other large-company indexes. Bond returns are modeled, and cash uses the average 3-month Treasury bill rate.</T></Screen>;
}
