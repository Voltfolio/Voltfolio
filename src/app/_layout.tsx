import { ChakraPetch_600SemiBold } from '@expo-google-fonts/chakra-petch/600SemiBold';
import { ChakraPetch_700Bold } from '@expo-google-fonts/chakra-petch/700Bold';
import { Sora_400Regular } from '@expo-google-fonts/sora/400Regular';
import { Sora_600SemiBold } from '@expo-google-fonts/sora/600SemiBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { setHaptics } from '../lib/fx';
import { PurchasesProvider } from '../lib/purchases';
import { StoreProvider, useStore } from '../lib/store';
import { C } from '../lib/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

function Nav() {
  const { ready, s } = useStore();
  const [fonts, err] = useFonts({ ChakraPetch_600SemiBold, ChakraPetch_700Bold, Sora_400Regular, Sora_600SemiBold });
  const go = ready && (fonts || !!err);
  useEffect(() => { if (go) SplashScreen.hideAsync().catch(() => {}); }, [go]);
  useEffect(() => { setHaptics(s.haptics); }, [s.haptics]);
  if (!go) return <View style={{ flex: 1, backgroundColor: C.bg }} />;
  return (
    <Stack screenOptions={{ headerShown: false, title: 'Voltfolio', contentStyle: { backgroundColor: C.bg } }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="onboarding" options={{ gestureEnabled: false, animation: 'fade' }} />
      <Stack.Screen name="lesson/[id]" options={{ gestureEnabled: false, animation: 'slide_from_bottom' }} />
      <Stack.Screen name="exam/[id]" options={{ gestureEnabled: false, animation: 'slide_from_bottom' }} />
      <Stack.Screen name="pro" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
export default function Root() {
  return <SafeAreaProvider><StatusBar style="light" /><StoreProvider><PurchasesProvider><Nav /></PurchasesProvider></StoreProvider></SafeAreaProvider>;
}
