import React from 'react';
import { Linking, Platform, View } from 'react-native';
import { Btn, Screen, T } from '../components/ui';
import { CONFIG } from '../lib/config';
const web = Platform.OS === 'web';
export default function Privacy() {
  return <Screen title="Privacy"><T k="h1">What happens to your data</T>
    {[['We don’t collect it', 'There’s no account, no ads and no tracking. Learning here never asks for your name, age, email or location.'], ['Your progress stays here', web ? 'Lessons, scores and your practice portfolio are saved in this browser only. Clear your browser data, or use Erase my progress, and they’re gone. They won’t follow you to another device.' : 'Lessons, scores and your practice portfolio are saved on this device only. Delete the app, or use Erase my progress, and they’re gone.'], ...(web ? [['Payments go through Dodo Payments', 'If you subscribe, you enter your name, email, billing address and payment details on Dodo Payments’ page. We never see the card number. Dodo Payments shows us your contact details and payment status so we can run your subscription. We don’t link it to your lessons or scores.'], ['The site is hosted by someone else', 'Like any website, the hosting company may log basic visit details such as IP addresses to keep the service running. Voltfolio itself adds no cookies or trackers.']] : [['Purchases go through the store', 'If you subscribe, Apple or Google handles the payment. We never see your card details. The app only checks whether a subscription is active.']]), ['Links leave the app', 'Source links open websites with their own privacy rules.']].map(([h, b]) => <View key={h} style={{ marginTop: 22 }}><T k="h2">{h}</T><T style={{ marginTop: 4 }}>{b}</T></View>)}
    {!web && <Btn ghost small style={{ marginTop: 28 }} label="Read the full policy" onPress={() => Linking.openURL(CONFIG.privacyUrl).catch(() => {})} />}</Screen>;
}
