import type { GameInfo } from './types';
import { beforeAndAfter } from './before-and-after/info';
import { bingo } from './bingo/info';
import { biskutBox } from './biskut-box/info';
import { butterflies } from './butterflies/info';
import { capFlick } from './cap-flick/info';
import { chorDakat } from './chor-dakat/info';
import { colorIt } from './color-it/info';
import { connectTheNumbers } from './connect-the-numbers/info';
import { diceRace } from './dice-race/info';
import { diceRows } from './dice-rows/info';
import { drawAndRemember } from './draw-and-remember/info';
import { emptyYourHand } from './empty-your-hand/info';
import { findInOrder } from './find-in-order/info';
import { guessMyNumber } from './guess-my-number/info';
import { guessTheWord } from './guess-the-word/info';
import { inkFold } from './ink-fold/info';
import { jutai } from './jutai/info';
import { luckyLudu } from './lucky-ludu/info';
import { makeSeven } from './make-seven/info';
import { makeTen } from './make-ten/info';
import { matchTheDots } from './match-the-dots/info';
import { numberHunt } from './number-hunt/info';
import { numberTicTacToe } from './number-tic-tac-toe/info';
import { plusOrMinus } from './plus-or-minus/info';
import { poisonCandy } from './poison-candy/info';
import { push } from './push/info';
import { rememberThePictures } from './remember-the-pictures/info';
import { roundJump } from './round-jump/info';
import { sendAcross } from './send-across/info';
import { sixLanes } from './six-lanes/info';
import { spiralRace } from './spiral-race/info';
import { swapSides } from './swap-sides/info';
import { wordLadder } from './word-ladder/info';

/** Every game on the site, in the order of the list. Add the game itself in components.tsx. */
const games = [beforeAndAfter, bingo, biskutBox, butterflies, capFlick, chorDakat, colorIt, connectTheNumbers, diceRows, drawAndRemember, emptyYourHand, findInOrder, guessMyNumber, guessTheWord, diceRace, inkFold, jutai, luckyLudu, makeSeven, makeTen, matchTheDots, numberHunt, numberTicTacToe, plusOrMinus, poisonCandy, push, rememberThePictures, roundJump, sendAcross, sixLanes, spiralRace, swapSides, wordLadder] as const satisfies readonly GameInfo[];

export type GameSlug = (typeof games)[number]['slug'];

export const GAMES: readonly (GameInfo & { slug: GameSlug })[] = games;

export const findGame = (slug: string) => GAMES.find((game) => game.slug === slug);
