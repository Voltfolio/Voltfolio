import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { PanResponder, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { tap } from '../lib/fx';
import { C, F, MAXW } from '../lib/theme';

type Kind = 'hero' | 'h1' | 'h2' | 'h3' | 'body' | 'small' | 'num';
const K: Record<Kind, TextStyle> = {
  hero: { fontFamily: F.head, fontSize: 40, lineHeight: 43 },
  h1: { fontFamily: F.head, fontSize: 30, lineHeight: 34 },
  h2: { fontFamily: F.head, fontSize: 21, lineHeight: 26 },
  h3: { fontFamily: F.headM, fontSize: 17, lineHeight: 22 },
  body: { fontFamily: F.body, fontSize: 16, lineHeight: 25 },
  small: { fontFamily: F.body, fontSize: 13.5, lineHeight: 20 },
  num: { fontFamily: F.head, fontSize: 26, lineHeight: 30, fontVariant: ['tabular-nums'] },
};
export function T({ k = 'body', c = C.ink, style, ...p }: TextProps & { k?: Kind; c?: string }) {
  const heading = k === 'hero' || k === 'h1' || k === 'h2';
  return <Text accessibilityRole={heading ? 'header' : undefined} maxFontSizeMultiplier={k === 'hero' || k === 'num' ? 1.2 : 1.5} {...p} style={[K[k], { color: c }, style]} />;
}

/** The app's signature shape: a flat panel with two opposite corners cut off. */
export function Panel({ color = C.panel, cut = 18, border, children, style }: { color?: string; cut?: number; border?: string; children?: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const [b, setB] = useState({ w: 0, h: 0 });
  const { w, h } = b, i = border ? 1 : 0;
  return (
    <View style={[{ zIndex: 0 }, style]} onLayout={(e) => { const l = e.nativeEvent.layout; if (Math.abs(l.width - w) > 0.5 || Math.abs(l.height - h) > 0.5) setB({ w: l.width, h: l.height }); }}>
      {w > 0 && (
        <Svg width={w} height={h} style={[StyleSheet.absoluteFill, { pointerEvents: 'none', zIndex: -1 }]}>
          <Path d={`M${i} ${i}H${w - cut}L${w - i} ${cut}V${h - i}H${cut}L${i} ${h - cut}Z`} fill={color} stroke={border} strokeWidth={border ? 1.5 : 0} />
        </Svg>
      )}
      {children}
    </View>
  );
}

export function Btn({ label, onPress, color = C.volt, ghost, disabled, small, style, hint }: { label: string; onPress: () => void; color?: string; ghost?: boolean; disabled?: boolean; small?: boolean; style?: StyleProp<ViewStyle>; hint?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!disabled }} accessibilityHint={hint} disabled={disabled}
      onPress={() => { tap(); onPress(); }} style={({ pressed }) => [{ opacity: disabled ? 0.4 : pressed ? 0.8 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, style]}>
      <Panel cut={small ? 10 : 14} color={ghost ? 'transparent' : color} border={ghost ? C.line : undefined} style={{ minHeight: small ? 44 : 56, paddingHorizontal: small ? 14 : 22, paddingVertical: 8, alignItems: 'center', justifyContent: 'center' }}>
        <T k={small ? 'h3' : 'h2'} c={ghost ? C.ink : C.dark} accessibilityRole={undefined} style={{ textAlign: 'center', fontSize: small ? 15 : 18 }}>{label}</T>
      </Panel>
    </Pressable>
  );
}

export function Icon({ d, size = 24, color = C.ink, w = 2 }: { d: string; size?: number; color?: string; w?: number }) {
  return <Svg width={size} height={size} viewBox="0 0 24 24"><Path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="square" /></Svg>;
}
export const I = {
  back: 'M15 4L7 12L15 20', close: 'M5 5L19 19M19 5L5 19', next: 'M9 4L17 12L9 20', check: 'M4 12L10 18L20 6',
  lock: 'M6 11H18V21H6ZM8 11V7L12 3L16 7V11',
  learn: 'M4 5L12 8L20 5V18L12 21L4 18ZM12 8V21', play: 'M4 8L8 5H16L20 8V16L17 19L14 16H10L7 19L4 16ZM8 9V13M6 11H10M16 11H16.1',
  trade: 'M3 17L9 10L13 14L21 5M15 5H21V11', you: 'M8 4H16V11L12 14L8 11ZM4 21V18L8 15M20 21V18L16 15',
  bolt: 'M13 2L5 13H11L10 22L19 10H13Z',
};

export function Screen({ title, children, right, close, footer, color = C.bg, scrollRef }: { title?: string; children: React.ReactNode; right?: React.ReactNode; close?: boolean; footer?: React.ReactNode; color?: string; scrollRef?: React.Ref<React.ComponentRef<typeof ScrollView>> }) {
  const s = useSafeAreaInsets();
  const leave = () => { tap(); if (router.canGoBack()) router.back(); else router.replace('/'); };
  return (
    <View style={{ flex: 1, backgroundColor: color }}>
      <View style={[st.wrap, { paddingTop: s.top + 6, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', minHeight: s.top + 56 }]}>
        <Pressable accessibilityRole="button" accessibilityLabel={close ? 'Close' : 'Back'} onPress={leave} style={st.icon}><Icon d={close ? I.close : I.back} /></Pressable>
        <T k="h3" numberOfLines={1} style={{ flex: 1, marginHorizontal: 6 }}>{title}</T>
        {right}
      </View>
      <ScrollView ref={scrollRef} keyboardShouldPersistTaps="handled" contentContainerStyle={[st.wrap, { padding: 18, paddingBottom: footer ? 24 : s.bottom + 36, flexGrow: 1 }]}>{children}</ScrollView>
      {footer && <View style={[st.wrap, { paddingHorizontal: 18, paddingTop: 10, paddingBottom: s.bottom + 14 }]}>{footer}</View>}
    </View>
  );
}
/** Laptop-sized window: side navigation and multi-column grids. */
export const useWide = () => useWindowDimensions().width >= 900;
/** One column on a phone, two on a wide screen. */
export function Grid({ children, gap = 12 }: { children: React.ReactNode; gap?: number }) {
  const wide = useWide();
  if (!wide) return <View style={{ gap }}>{children}</View>;
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap', margin: -gap / 2 }}>{React.Children.map(children, (c) => <View style={{ width: '50%', padding: gap / 2 }}>{c}</View>)}</View>;
}
/** A main tab: no back button, and room for the tab bar. */
export function TabScreen({ children, narrow }: { children: React.ReactNode; narrow?: boolean }) {
  const s = useSafeAreaInsets(), wide = useWide();
  return <ScrollView style={{ backgroundColor: C.bg }} contentContainerStyle={[st.wrap, { paddingTop: s.top + (wide ? 40 : 14), paddingHorizontal: wide ? 40 : 18, paddingBottom: 40 }, wide && { maxWidth: narrow ? 760 : 1120 }]}>{children}</ScrollView>;
}

export function Bar({ v, color = C.volt, track = C.raised, h = 8, label }: { v: number; color?: string; track?: string; h?: number; label?: string }) {
  const p = Math.max(0, Math.min(1, v));
  return (
    <View accessible={!!label} accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: 100, now: Math.round(p * 100) }} style={{ height: h, backgroundColor: track, overflow: 'hidden' }}>
      <View style={{ height: h, width: `${p * 100}%`, backgroundColor: color }} />
    </View>
  );
}

export function Slider({ value, min, max, step = 1, onChange, label, format = String, color = C.volt }: { value: number; min: number; max: number; step?: number; onChange: (n: number) => void; label: string; format?: (n: number) => string; color?: string }) {
  const box = useRef<React.ComponentRef<typeof View>>(null);
  const [w, setW] = useState(1);
  const live = useRef({ w: 1, x: 0, min, max, step, onChange, value });
  live.current = { ...live.current, w, min, max, step, onChange, value };
  const at = (px: number) => {
    const l = live.current;
    const raw = l.min + (Math.max(0, Math.min(l.w, px)) / l.w) * (l.max - l.min);
    const v = +Math.min(l.max, Math.max(l.min, Math.round(raw / l.step) * l.step)).toFixed(6);
    if (v !== l.value) l.onChange(v);
  };
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true, onMoveShouldSetPanResponder: () => true, onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: (e) => { const px = e.nativeEvent.pageX; box.current?.measureInWindow((x) => { live.current.x = x; at(px - x); }); },
    onPanResponderMove: (e) => at(e.nativeEvent.pageX - live.current.x),
  })).current;
  const f = (value - min) / (max - min);
  const nudge = (d: number) => onChange(+Math.min(max, Math.max(min, value + d * step)).toFixed(6));
  return (
    <View ref={box} {...pan.panHandlers} onLayout={(e) => setW(e.nativeEvent.layout.width)} accessible accessibilityRole="adjustable" accessibilityLabel={label}
      accessibilityValue={{ text: format(value) }} accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e) => nudge(e.nativeEvent.actionName === 'increment' ? 1 : -1)}
      style={{ height: 48, justifyContent: 'center', touchAction: 'none', cursor: 'pointer' } as ViewStyle}>
      <View style={{ height: 8, backgroundColor: C.line, pointerEvents: 'none' }}><View style={{ height: 8, width: `${f * 100}%`, backgroundColor: color }} /></View>
      <View style={{ position: 'absolute', left: f * w - 13, width: 26, height: 26, backgroundColor: color, borderWidth: 4, borderColor: C.bg, transform: [{ rotate: '45deg' }], pointerEvents: 'none' }} />
    </View>
  );
}

export function Seg<V extends string | number>({ items, value, onChange }: { items: { v: V; l: string }[]; value: V; onChange: (v: V) => void }) {
  return (
    <View style={{ flexDirection: 'row', backgroundColor: C.panel }}>
      {items.map((i) => (
        <Pressable key={i.v} accessibilityRole="button" accessibilityState={{ selected: i.v === value }} onPress={() => { tap(); onChange(i.v); }}
          style={{ flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', backgroundColor: i.v === value ? C.ink : 'transparent' }}>
          <T k="h3" c={i.v === value ? C.dark : C.mute} style={{ fontSize: 15 }}>{i.l}</T>
        </Pressable>
      ))}
    </View>
  );
}

export function Row({ title, sub, right, onPress, left }: { title: string; sub?: string; right?: React.ReactNode; left?: React.ReactNode; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole={onPress ? 'button' : undefined} disabled={!onPress} onPress={() => { tap(); onPress?.(); }} style={({ pressed }) => [st.row, pressed && { backgroundColor: C.panel }]}>
      {left}
      <View style={{ flex: 1 }}><T k="h3">{title}</T>{sub ? <T k="small" c={C.mute}>{sub}</T> : null}</View>
      {right ?? (onPress ? <Icon d={I.next} size={18} color={C.mute} /> : null)}
    </Pressable>
  );
}
const st = StyleSheet.create({
  wrap: { width: '100%', maxWidth: MAXW, alignSelf: 'center' },
  icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, minHeight: 60, borderBottomWidth: 1, borderBottomColor: C.line },
});
