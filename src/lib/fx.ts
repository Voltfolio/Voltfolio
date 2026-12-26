import * as Haptics from 'expo-haptics';
import { AccessibilityInfo, Platform } from 'react-native';
import { useEffect, useState } from 'react';
let on = true;
export const setHaptics = (v: boolean) => { on = v; };
const run = (f: () => Promise<void>) => { if (on && Platform.OS !== 'web') f().catch(() => {}); };
export const tap = () => run(() => Haptics.selectionAsync());
export const good = () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
export const bad = () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning));
export function useReducedMotion() {
  const [r, set] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(set).catch(() => {});
    const s = AccessibilityInfo.addEventListener('reduceMotionChanged', set);
    return () => s.remove();
  }, []);
  return r;
}
