import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { I, Icon, useWide } from '../../components/ui';
import { useStore } from '../../lib/store';
import { C, F } from '../../lib/theme';

export default function Layout() {
  const wide = useWide(), { s } = useStore(), inset = useSafeAreaInsets();
  if (!s.onboarded) return <Redirect href="/onboarding" />;
  const tab = (title: string, d: string) => ({ title, tabBarIcon: ({ color }: { color: unknown }) => <Icon d={d} color={color as string} /> });
  return (
    <Tabs screenOptions={{
      headerShown: false, tabBarActiveTintColor: C.volt, tabBarActiveBackgroundColor: wide ? C.raised : 'transparent', tabBarInactiveTintColor: C.mute, sceneStyle: { backgroundColor: C.bg },
      tabBarPosition: wide ? 'left' : 'bottom', tabBarLabelPosition: wide ? 'beside-icon' : 'below-icon',
      tabBarStyle: wide ? { backgroundColor: C.panel, borderRightWidth: 0, width: 220, paddingTop: 32 } : { backgroundColor: C.panel, borderTopWidth: 0, height: 66 + inset.bottom, paddingTop: 6 }, tabBarLabelStyle: { fontFamily: F.headM, fontSize: wide ? 16 : 12, lineHeight: wide ? 22 : 16 },
    }}>
      <Tabs.Screen name="index" options={tab('Learn', I.learn)} />
      <Tabs.Screen name="play" options={tab('Play', I.play)} />
      <Tabs.Screen name="trade" options={tab('Simulator', I.trade)} />
      <Tabs.Screen name="you" options={tab('You', I.you)} />
    </Tabs>
  );
}
