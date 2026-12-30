import type { GameInfo } from './types';
import { biskutBox } from './biskut-box/info';
import { capFlick } from './cap-flick/info';
import { chorDakat } from './chor-dakat/info';
import { diceRace } from './dice-race/info';
import { jutai } from './jutai/info';
import { luckyLudu } from './lucky-ludu/info';

/** Every game on the site, in the order of the list. Add the game itself in components.tsx. */
const games = [biskutBox, capFlick, chorDakat, diceRace, jutai, luckyLudu] as const satisfies readonly GameInfo[];

export type GameSlug = (typeof games)[number]['slug'];

export const GAMES: readonly (GameInfo & { slug: GameSlug })[] = games;

export const findGame = (slug: string) => GAMES.find((game) => game.slug === slug);
