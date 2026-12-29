import type { ComponentType } from 'react';

/** What the site needs to know about a game to list it. */
export interface GameInfo {
  /** The address of the game: /slug/ */
  slug: string;
  name: string;
  bangla?: string;
  /** One or two short sentences for the list. */
  about: string;
  /** How many people can play, for the filter. Count 1 when there is a computer player. */
  players: { min: number; max: number };
  playersLabel: string;
  rules: string[];
  /** Behind the cover drawing. */
  colour: string;
  /** An svg that fills its box. */
  Cover: ComponentType;
}
