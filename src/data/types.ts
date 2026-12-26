export type SourceKey = keyof typeof import('./sources').SOURCES;
export type Viz = 'compound' | 'inflation' | 'windows' | 'fees' | 'split' | 'spread' | 'candle' | 'sizing' | 'spiva' | 'recover' | 'crashes';
export type Card = { h: string; b: string; viz?: Viz };
/** The first option is always the right one in the data; options are shuffled on screen. */
export type Question = { q: string; o: string[]; why: string };
export type Lesson = { id: string; title: string; cards: Card[]; quiz: Question[]; src: SourceKey[] };
export type Tone = 'volt' | 'coral' | 'sky' | 'lilac' | 'mint' | 'sand';
export type Course = {
  id: string; title: string; tagline: string; tone: Tone; pro: boolean;
  art: 'orbit' | 'steps' | 'radar' | 'wave' | 'grid' | 'bars' | 'pie' | 'eye' | 'key';
  lessons: Lesson[];
};
