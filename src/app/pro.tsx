import { router } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Linking, Platform, Pressable, TextInput, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Btn, I, Icon, Panel, Screen, T } from '../components/ui';
import { COURSES } from '../data/courses';
import { CONFIG } from '../lib/config';
import { tap } from '../lib/fx';
import { usePurchases } from '../lib/purchases';
import { useStore } from '../lib/store';
import { C, F } from '../lib/theme';

const cur = (n: number, currency: string) => { try { return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(n); } catch { return `${n.toFixed(2)} ${currency}`; } };
export default function Pro() {
  const { s } = useStore();
  const shop = usePurchases();
  const [pick, setPick] = useState('year'), [keying, setKeying] = useState(false), [key, setKey] = useState('');
  const year = shop.plans.find((p) => p.period === 'year'), month = shop.plans.find((p) => p.period === 'month');
  const plan = shop.plans.find((p) => p.id === pick || p.period === pick) ?? shop.plans[0];
  const save = year?.amount && month?.amount ? Math.round((1 - year.amount / (month.amount * 12)) * 100) : 0;
  const proCourses = COURSES.filter((c) => c.pro);
  if (s.pro) return <Screen close title="Voltfolio Pro" footer={<Btn label="Back to learning" onPress={() => router.replace('/')} />}><T k="hero" c={C.volt} style={{ marginTop: 30 }}>You’re on Pro</T><T style={{ marginTop: 12 }}>{shop.message || 'Every course, game and simulator tool is unlocked.'}</T><Btn ghost small label="Manage subscription" style={{ marginTop: 24 }} onPress={shop.manage} />{!!shop.proKey && <Panel style={{ padding: 18, marginTop: 24 }}><T k="h3">Your Pro key</T><T k="small" c={C.mute} style={{ marginVertical: 6 }}>Save this. It unlocks Pro in another browser, or if you clear this one. Please don’t share it.</T><T selectable k="h3" c={C.volt}>{shop.proKey}</T></Panel>}</Screen>;
  return (
    <Screen close title="" footer={
      <View style={{ gap: 6 }}>
        <Btn disabled={!plan || shop.busy} label={shop.busy ? 'One moment…' : plan || shop.connected || !shop.web ? 'Subscribe' : 'Not on sale yet'} onPress={() => plan && shop.buy(plan.id)} />
        {plan && <T k="small" c={C.mute} style={{ textAlign: 'center' }}>{plan.price} per {plan.period}, renews until you cancel</T>}
      </View>}>
      <Panel color={C.volt} cut={34} style={{ padding: 22, paddingTop: 26 }}>
        <T k="hero" c={C.dark}>Go further with Pro</T>
        <Svg width="100%" height={70} viewBox="0 0 320 70" preserveAspectRatio="none" style={{ marginTop: 14 }}><Path d="M0 64L50 50L80 58L140 30L180 44L240 14L270 26L320 2" stroke={C.dark} strokeWidth={6} fill="none" /></Svg>
      </Panel>
      <View style={{ gap: 14, marginTop: 24 }}>
        {[[`${proCourses.length} more courses`, `${proCourses.map((c) => c.title).join(', ')}. ${proCourses.reduce((n, c) => n + c.lessons.length, 0)} lessons in all, with exams.`], ['2 more games', 'Time Machine and Growth Guess.'], ['A bigger simulator', '5 more companies, limit orders and a portfolio X-ray.'], ...(shop.web ? [['An AI study helper', 'Ask Volt about any lesson, up to 25 questions a day. There’s a shared monthly limit.']] : [])].map(([h, b]) => <View key={h} style={{ flexDirection: 'row', gap: 12 }}><Icon d={I.check} color={C.volt} w={3} /><View style={{ flex: 1 }}><T k="h3">{h}</T><T k="small" c={C.mute}>{b}</T></View></View>)}
      </View>
      <View style={{ gap: 10, marginTop: 26 }}>
        {[year, month].map((p) => p && (
          <Pressable key={p.id} accessibilityRole="radio" accessibilityState={{ checked: plan?.id === p.id }} onPress={() => { tap(); setPick(p.period); }}>
            <Panel cut={14} border={plan?.id === p.id ? C.volt : C.line} style={{ padding: 18, flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flex: 1 }}><T k="h2">{p.period === 'year' ? 'Yearly' : 'Monthly'}</T>{p.period === 'year' && p.amount ? <T k="small" c={C.mute}>Works out to {cur(p.amount / 12, p.currency)} a month{save > 0 ? `, ${save}% less` : ''}</T> : <T k="small" c={C.mute}>Billed every month</T>}</View>
              <T k="num">{p.price}</T>
            </Panel>
          </Pressable>))}
        {!shop.plans.length && <Panel style={{ padding: 18, gap: 10 }}>{shop.connected ? <ActivityIndicator color={C.volt} /> : null}<T k="small">{shop.connected ? 'Loading prices…' : shop.web ? 'Pro isn’t on sale here yet. All the free courses and games are open.' : 'We can’t reach the store right now.'}</T><Btn small ghost label="Try again" onPress={shop.retry} /></Panel>}
      </View>
      {!!shop.message && <T style={{ marginTop: 16 }} c={C.sand} accessibilityLiveRegion="polite">{shop.message}</T>}
      {shop.web && !!plan && <Panel style={{ padding: 18, marginTop: 24 }}><T k="h3">How it works</T><T k="small" c={C.mute} style={{ marginTop: 6 }}>1. Pay on Gumroad’s secure page.{'\n'}2. Copy the license key from your receipt. Gumroad emails it to you too.{'\n'}3. Come back here, tap “I have a Pro key” and paste it in.</T></Panel>}
      <T k="h3" style={{ marginTop: 24 }}>Under 18? Ask a parent first.</T>
      <T k="small" c={C.mute} style={{ marginTop: 6 }}>{shop.web ? 'Voltfolio Pro is an auto-renewing subscription. You pay on Gumroad, the seller of record, and we never see your card number. Tax may be added: you see the full amount before you pay. It renews at the same price until you cancel, which you can do any time under Manage subscription. You keep Pro until the end of the period you paid for. Not for you? Ask within 7 days of your first payment for a full refund. The free courses stay free either way.' : 'Voltfolio Pro is an auto-renewing subscription. Payment is charged to your store account when you confirm. It renews at the same price unless you cancel at least 24 hours before the period ends. Manage or cancel it any time in your store account settings. The free courses stay free either way.'}</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 22 }}>
        {([[shop.web ? 'I have a Pro key' : 'Restore purchases', shop.web ? () => setKeying(!keying) : shop.restore], ['Terms of use', () => (Platform.OS === 'ios' ? Linking.openURL(CONFIG.termsUrl) : router.push('/terms'))], ['Privacy policy', () => (shop.web ? router.push('/privacy') : Linking.openURL(CONFIG.privacyUrl))]] as [string, () => unknown][]).map(([l, f]) => <Pressable key={l} accessibilityRole="button" onPress={() => { Promise.resolve(f()).catch(() => {}); }} style={{ minHeight: 44, justifyContent: 'center' }}><T k="small" style={{ textDecorationLine: 'underline' }}>{l}</T></Pressable>)}
      </View>
      {keying && <View style={{ gap: 10, marginTop: 8 }}><TextInput accessibilityLabel="Pro key" value={key} onChangeText={setKey} placeholder="XXXXXXXX-XXXXXXXX-…" placeholderTextColor={C.mute} autoCapitalize="none" autoCorrect={false} style={{ backgroundColor: C.panel, color: C.ink, fontFamily: F.body, fontSize: 16, padding: 14 }} /><Btn small label="Unlock with this key" disabled={!key.trim() || shop.busy} onPress={() => shop.redeem(key)} /></View>}
    </Screen>
  );
}
