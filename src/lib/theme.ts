import type { Tone } from '../data/types';
export const C = {
  bg: '#07181C', panel: '#0F2930', raised: '#17383F', line: '#234A52',
  ink: '#F1FBF7', mute: '#9DB8BA', dark: '#07181C',
  volt: '#E4FF52', coral: '#FF8A6B', sky: '#7FDDFF', lilac: '#C9B5FF', mint: '#7CF0BF', sand: '#FFD59A',
};
export const TONE: Record<Tone, string> = { volt: C.volt, coral: C.coral, sky: C.sky, lilac: C.lilac, mint: C.mint, sand: C.sand };
export const F = {
  head: 'ChakraPetch_700Bold', headM: 'ChakraPetch_600SemiBold',
  body: 'Sora_400Regular', bodyM: 'Sora_600SemiBold',
};
export const MAXW = 560;
export const money = (n: number, d = 0) =>
  (n < 0 ? '−$' : '$') + Math.abs(n).toFixed(d).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const pct = (n: number, d = 1) => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toFixed(d) + '%';
