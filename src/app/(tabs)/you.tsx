import { router } from 'expo-router';
import React, { useState } from 'react';
import { Linking, Platform, Switch, View } from 'react-native';
import { Volt } from '../../components/art';
import { Bar, Btn, I, Icon, Panel, Row, T, TabScreen } from '../../components/ui';
import { LESSONS } from '../../data/courses';
import { CONFIG, hasContact } from '../../lib/config';
import { usePurchases } from '../../lib/purchases';
import { BADGES, useStore, XP_PER_LEVEL } from '../../lib/store';
import { C } from '../../lib/theme';

export default function You() {
  const { s, level, into, set, reset } = useStore();
  const shop = usePurchases();
  const [ask, setAsk] = useState(false);
  return (
    <TabScreen narrow>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
        <Volt size={108} mood="yes" />
        <View style={{ flex: 1 }}><T k="hero">Level {level}</T><T k="small" c={C.mute} style={{ marginBottom: 8 }}>{XP_PER_LEVEL - (s.xp % XP_PER_LEVEL)} XP to the next one</T><Bar v={into} label="Progress to next level" /></View>
      </View>
      <View style={{ flexDirection: 'row', marginTop: 26 }}>
        {([['Lessons', `${Object.keys(s.done).length}/${LESSONS.length}`], ['Streak', `${s.streak.count}`], ['Days learned', `${s.daysLearned}`]] as const).map(([l, v]) => <View key={l} style={{ flex: 1 }}><T k="num">{v}</T><T k="small" c={C.mute}>{l}</T></View>)}
      </View>
      {s.pro
        ? <Panel color={C.volt} cut={24} style={{ padding: 20, marginTop: 26 }}><T k="h2" c={C.dark}>You’re on Pro</T><T c={C.dark} k="small" style={{ marginVertical: 8 }}>Every course, game and simulator tool is unlocked.</T><Btn small color={C.ink} label="Manage subscription" onPress={() => (shop.web ? router.push('/pro') : shop.manage())} /></Panel>
        : <Panel color={C.volt} cut={24} style={{ padding: 20, marginTop: 26 }}><T k="h2" c={C.dark}>Voltfolio Pro</T><T c={C.dark} k="small" style={{ marginVertical: 8 }}>5 more courses, 2 more games and a bigger simulator.</T><Btn small color={C.ink} label="See what’s included" onPress={() => router.push('/pro')} /></Panel>}
      <T k="h2" style={{ marginTop: 32, marginBottom: 12 }}>Badges</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {BADGES.map((b) => { const got = b.got(s); return (
          <Panel key={b.id} cut={14} color={got ? C.mint : C.panel} style={{ width: '48%', flexGrow: 1, padding: 14, minHeight: 92 }}>
            <View accessible accessibilityLabel={`${b.name}: ${b.how}. ${got ? 'Earned' : 'Not earned yet'}`}><Icon d={got ? I.check : I.lock} size={20} color={got ? C.dark : C.mute} /><T k="h3" c={got ? C.dark : C.ink} style={{ marginTop: 6 }}>{b.name}</T><T k="small" c={got ? C.dark : C.mute}>{b.how}</T></View>
          </Panel>); })}
      </View>
      <T k="h2" style={{ marginTop: 32 }}>More</T>
      <Row title="Glossary" sub="40 money words in plain English" onPress={() => router.push('/glossary')} />
      <Row title="Where our facts come from" onPress={() => router.push('/sources')} />
      {Platform.OS !== 'web' && <Row title="Vibration" right={<Switch accessibilityLabel="Vibration" value={s.haptics} onValueChange={(v) => set((x) => ({ ...x, haptics: v }))} trackColor={{ true: C.volt, false: C.line }} thumbColor={C.ink} />} />}
      {!shop.web && <Row title="Restore purchases" sub={shop.message || undefined} onPress={shop.restore} />}
      <Row title="Privacy" sub="Your progress stays on this device" onPress={() => router.push('/privacy')} />
      <Row title="Terms of use" onPress={() => (Platform.OS === 'ios' ? Linking.openURL(CONFIG.termsUrl).catch(() => {}) : router.push('/terms'))} />
      {hasContact && <Row title="Contact support" sub={CONFIG.supportEmail} onPress={() => Linking.openURL(`mailto:${CONFIG.supportEmail}`).catch(() => {})} />}
      {ask ? <View style={{ marginTop: 18, gap: 10 }}><T>Erase all lessons, scores and your practice portfolio from this device? This can’t be undone. A Pro subscription isn’t affected.</T><View style={{ flexDirection: 'row', gap: 10 }}><Btn small ghost style={{ flex: 1 }} label="Keep it" onPress={() => setAsk(false)} /><Btn small color={C.coral} style={{ flex: 1 }} label="Erase" onPress={() => { setAsk(false); reset(); }} /></View></View>
        : <Row title="Erase my progress" onPress={() => setAsk(true)} />}
    </TabScreen>
  );
}
