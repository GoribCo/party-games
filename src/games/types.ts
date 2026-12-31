import type { Lang } from '@/i18n/strings';

export interface GameText {
  /** Only where the game's own name says nothing in that language. */
  name?: string;
  /** One or two short sentences for the list. */
  about: string;
  rules: string[];
}

/** What a game asks for: thinking or memory, luck, a quick or steady hand, or people to laugh with. The filter on the homepage uses this order. */
export const KINDS = ['brain', 'luck', 'skill', 'fun'] as const;
export type Kind = (typeof KINDS)[number];

/** How much a new player has to think or practise. */
export const LEVELS = ['easy', 'middle', 'hard'] as const;
export type Level = (typeof LEVELS)[number];

/** The age from which children can play. */
export const AGES = [4, 6, 8, 10] as const;
export type Age = (typeof AGES)[number];

/** What children practise in a game: reading, counting or adding numbers; reading or spelling words; remembering. */
export const TRAINS = ['numbers', 'words', 'memory'] as const;
export type Trains = (typeof TRAINS)[number];

/** What the site needs to know about a game to list it. Its picture is public/games/<slug>.webp. */
export interface GameInfo {
  /** The address of the game: /slug/ */
  slug: string;
  name: string;
  /** The name in Bangla letters. */
  bangla: string;
  /** How many people can play together. */
  players: { min: number; max: number };
  /** The main kind first. */
  kinds: readonly [Kind, ...Kind[]];
  level: Level;
  /** The youngest age it suits, together with somebody who reads the rules. */
  age: Age;
  /** Only for games that help children learn. */
  trains?: readonly [Trains, ...Trains[]];
  /** True when one person can play against the computer. */
  computer?: boolean;
  /** English is needed; it is also shown where another language is missing. */
  text: { en: GameText } & Partial<Record<Lang, GameText>>;
}
