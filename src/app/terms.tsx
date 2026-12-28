import React from 'react';
import { View } from 'react-native';
import { Screen, T } from '../components/ui';
const TERMS = [
  ['For learning only', 'Voltfolio teaches general ideas about money. It isn’t investment, tax or legal advice, and it isn’t a broker or an adviser. Investing involves risk, including losing money.'],
  ['The market is made up', 'The simulator uses invented companies and prices. Doing well in it doesn’t predict real results.'],
  ['Ages 13 and up', 'If you’re under 18, go over these terms with a parent or guardian.'],
  ['Fair use', 'Use it for yourself or your class. Don’t copy or resell the content.'],
  ['Pro', 'If you buy Pro in a phone app, the store shows the price first, renews it until you cancel, and handles refunds. On the website, Gumroad is the seller of record and takes the payment. Pro renews at the price shown at checkout until you cancel under Manage subscription, and stays active to the end of the period you paid for. Ask within 7 days of your first website payment and you get a full refund: write to contactvoltfolio@gmail.com. If you’re under 18, a parent or guardian must make the purchase.'],
  ['The study chat is AI', 'Volt’s answers are written by AI and can be wrong. They’re for studying, not advice about your money. Use Report this answer if something looks off. The chat has daily and monthly limits, and we may change or pause it.'],
  ['No guarantees', 'We work to keep facts current, but laws and limits change, and the service may change or stop. It’s provided as is, to the extent the law allows.'],
];
export default function Terms() {
  return <Screen title="Terms of use"><T k="h1">The short version is the whole version</T>{TERMS.map(([h, b]) => <View key={h} style={{ marginTop: 22 }}><T k="h2">{h}</T><T style={{ marginTop: 4 }}>{b}</T></View>)}</Screen>;
}
