import type { GameInfo } from './types';
import { biskutBox } from './biskut-box/info';
import { capFlick } from './cap-flick/info';
import { chorDakat } from './chor-dakat/info';
import { diceRace } from './dice-race/info';
import { emptyYourHand } from './empty-your-hand/info';
import { findInOrder } from './find-in-order/info';
import { guessMyNumber } from './guess-my-number/info';
import { jutai } from './jutai/info';
import { luckyLudu } from './lucky-ludu/info';
import { numberTicTacToe } from './number-tic-tac-toe/info';
import { poisonCandy } from './poison-candy/info';
import { push } from './push/info';
import { rememberThePictures } from './remember-the-pictures/info';
import { swapSides } from './swap-sides/info';

/** Every game on the site, in the order of the list. Add the game itself in components.tsx. */
const games = [biskutBox, capFlick, chorDakat, diceRace, emptyYourHand, findInOrder, guessMyNumber, jutai, luckyLudu, numberTicTacToe, poisonCandy, push, rememberThePictures, swapSides] as const satisfies readonly GameInfo[];

export type GameSlug = (typeof games)[number]['slug'];

export const GAMES: readonly (GameInfo & { slug: GameSlug })[] = games;

export const findGame = (slug: string) => GAMES.find((game) => game.slug === slug);
