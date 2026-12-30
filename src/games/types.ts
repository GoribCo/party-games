import type { Lang } from '@/i18n/strings';

export interface GameText {
  /** Only where the game's own name says nothing in that language. */
  name?: string;
  /** One or two short sentences for the list. */
  about: string;
  rules: string[];
}

/** What the site needs to know about a game to list it. Its picture is public/games/<slug>.webp. */
export interface GameInfo {
  /** The address of the game: /slug/ */
  slug: string;
  name: string;
  /** The name in Bangla letters. */
  bangla: string;
  /** How many people can play together. */
  players: { min: number; max: number };
  /** True when one person can play against the computer. */
  computer?: boolean;
  /** English is needed; it is also shown where another language is missing. */
  text: { en: GameText } & Partial<Record<Lang, GameText>>;
}
