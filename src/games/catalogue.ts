import type { GameInfo } from './types';
import { beforeAndAfter } from './before-and-after/info';
import { bingo } from './bingo/info';
import { biskutBox } from './biskut-box/info';
import { bluff } from './bluff/info';
import { butterflies } from './butterflies/info';
import { capFlick } from './cap-flick/info';
import { chorDakat } from './chor-dakat/info';
import { colorCode } from './color-code/info';
import { colorIt } from './color-it/info';
import { colorNumbers } from './color-numbers/info';
import { connectTheNumbers } from './connect-the-numbers/info';
import { diceRace } from './dice-race/info';
import { diceRows } from './dice-rows/info';
import { dominoChain } from './domino-chain/info';
import { drawAndRemember } from './draw-and-remember/info';
import { emptyYourHand } from './empty-your-hand/info';
import { findInOrder } from './find-in-order/info';
import { goFish } from './go-fish/info';
import { guessMyNumber } from './guess-my-number/info';
import { guessTheWord } from './guess-the-word/info';
import { higherCard } from './higher-card/info';
import { inkFold } from './ink-fold/info';
import { jutai } from './jutai/info';
import { luckyLudu } from './lucky-ludu/info';
import { makeSeven } from './make-seven/info';
import { makeTen } from './make-ten/info';
import { matchTheDots } from './match-the-dots/info';
import { numberHunt } from './number-hunt/info';
import { numberTicTacToe } from './number-tic-tac-toe/info';
import { numberTower } from './number-tower/info';
import { plusOrMinus } from './plus-or-minus/info';
import { poisonCandy } from './poison-candy/info';
import { push } from './push/info';
import { rememberThePictures } from './remember-the-pictures/info';
import { roundJump } from './round-jump/info';
import { sendAcross } from './send-across/info';
import { sixLanes } from './six-lanes/info';
import { slidingNumbers } from './sliding-numbers/info';
import { snowballFight } from './snowball-fight/info';
import { spiralRace } from './spiral-race/info';
import { stealThePile } from './steal-the-pile/info';
import { swapSides } from './swap-sides/info';
import { takeTheRow } from './take-the-row/info';
import { theWitch } from './the-witch/info';
import { threeSecretCards } from './three-secret-cards/info';
import { tugOfWar } from './tug-of-war/info';
import { twelve } from './twelve/info';
import { wordLadder } from './word-ladder/info';

/** Every game on the site, in the order of the list. Add the game itself in components.tsx. */
const games = [beforeAndAfter, bingo, biskutBox, bluff, butterflies, capFlick, chorDakat, colorCode, colorIt, colorNumbers, connectTheNumbers, diceRows, dominoChain, drawAndRemember, emptyYourHand, findInOrder, goFish, guessMyNumber, guessTheWord, diceRace, higherCard, inkFold, jutai, luckyLudu, makeSeven, makeTen, matchTheDots, numberHunt, numberTicTacToe, numberTower, plusOrMinus, poisonCandy, push, rememberThePictures, roundJump, sendAcross, sixLanes, slidingNumbers, snowballFight, spiralRace, stealThePile, swapSides, takeTheRow, theWitch, threeSecretCards, tugOfWar, twelve, wordLadder] as const satisfies readonly GameInfo[];

export type GameSlug = (typeof games)[number]['slug'];

export const GAMES: readonly (GameInfo & { slug: GameSlug })[] = games;

export const findGame = (slug: string) => GAMES.find((game) => game.slug === slug);
