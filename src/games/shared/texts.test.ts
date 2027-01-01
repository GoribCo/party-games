import { expect, test } from 'vitest';
import { TEXTS as beforeAndAfter } from '../before-and-after/texts';
import { TEXTS as bingo } from '../bingo/texts';
import { TEXTS as biskutBox } from '../biskut-box/texts';
import { TEXTS as blackHole } from '../black-hole/texts';
import { TEXTS as bluff } from '../bluff/texts';
import { TEXTS as butterflies } from '../butterflies/texts';
import { TEXTS as capFlick } from '../cap-flick/texts';
import { TEXTS as chorDakat } from '../chor-dakat/texts';
import { TEXTS as circleTheDots } from '../circle-the-dots/texts';
import { TEXTS as colorCode } from '../color-code/texts';
import { TEXTS as colorIt } from '../color-it/texts';
import { TEXTS as colorNumbers } from '../color-numbers/texts';
import { TEXTS as connectTheNumbers } from '../connect-the-numbers/texts';
import { TEXTS as countdown } from '../countdown/texts';
import { TEXTS as diceRace } from '../dice-race/texts';
import { TEXTS as diceRows } from '../dice-rows/texts';
import { TEXTS as dominoChain } from '../domino-chain/texts';
import { TEXTS as drawAndRemember } from '../draw-and-remember/texts';
import { TEXTS as emptyYourHand } from '../empty-your-hand/texts';
import { TEXTS as findInOrder } from '../find-in-order/texts';
import { TEXTS as goFish } from '../go-fish/texts';
import { TEXTS as guessMyNumber } from '../guess-my-number/texts';
import { TEXTS as guessTheWord } from '../guess-the-word/texts';
import { TEXTS as higherCard } from '../higher-card/texts';
import { TEXTS as hotPotato } from '../hot-potato/texts';
import { TEXTS as inkFold } from '../ink-fold/texts';
import { TEXTS as jutai } from '../jutai/texts';
import { TEXTS as lGame } from '../l-game/texts';
import { TEXTS as leftOrRight } from '../left-or-right/texts';
import { TEXTS as luckyLudu } from '../lucky-ludu/texts';
import { TEXTS as makeSeven } from '../make-seven/texts';
import { TEXTS as makeTen } from '../make-ten/texts';
import { TEXTS as matchTheDots } from '../match-the-dots/texts';
import { TEXTS as matchingSides } from '../matching-sides/texts';
import { TEXTS as mazeRace } from '../maze-race/texts';
import { TEXTS as numberHunt } from '../number-hunt/texts';
import { TEXTS as numberTicTacToe } from '../number-tic-tac-toe/texts';
import { TEXTS as numberTower } from '../number-tower/texts';
import { TEXTS as oddOneOut } from '../odd-one-out/texts';
import { TEXTS as oddAndEven } from '../odd-and-even/texts';
import { TEXTS as plusOrMinus } from '../plus-or-minus/texts';
import { TEXTS as poisonCandy } from '../poison-candy/texts';
import { TEXTS as push } from '../push/texts';
import { TEXTS as rememberThePictures } from '../remember-the-pictures/texts';
import { TEXTS as roundJump } from '../round-jump/texts';
import { TEXTS as secretCode } from '../secret-code/texts';
import { TEXTS as sholoGuti } from '../sholo-guti/texts';
import { TEXTS as sendAcross } from '../send-across/texts';
import { TEXTS as sixLanes } from '../six-lanes/texts';
import { TEXTS as slidingNumbers } from '../sliding-numbers/texts';
import { TEXTS as snowballFight } from '../snowball-fight/texts';
import { TEXTS as spiderWeb } from '../spider-web/texts';
import { TEXTS as spiralRace } from '../spiral-race/texts';
import { TEXTS as starRows } from '../star-rows/texts';
import { TEXTS as stopOrRoll } from '../stop-or-roll/texts';
import { TEXTS as stealThePile } from '../steal-the-pile/texts';
import { TEXTS as swapSides } from '../swap-sides/texts';
import { TEXTS as takeTheRow } from '../take-the-row/texts';
import { TEXTS as theWitch } from '../the-witch/texts';
import { TEXTS as threeSecretCards } from '../three-secret-cards/texts';
import { TEXTS as triangles } from '../triangles/texts';
import { TEXTS as tugOfWar } from '../tug-of-war/texts';
import { TEXTS as twelve } from '../twelve/texts';
import { TEXTS as wordLadder } from '../word-ladder/texts';
import { COMMON } from './texts';

const flat = (value: unknown, path = ''): [string, string][] =>
  typeof value === 'string' ? [[path, value]] : Object.entries(value as object).flatMap(([key, v]) => flat(v, `${path}.${key}`));
const holes = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

test.each(Object.entries({ COMMON, beforeAndAfter, bingo, biskutBox, blackHole, bluff, butterflies, capFlick, chorDakat, circleTheDots, colorCode, colorIt, colorNumbers, connectTheNumbers, diceRace, countdown, diceRows, dominoChain, drawAndRemember, emptyYourHand, findInOrder, goFish, guessMyNumber, guessTheWord, higherCard, hotPotato, inkFold, jutai, leftOrRight, lGame, luckyLudu, makeSeven, makeTen, matchingSides, matchTheDots, mazeRace, numberHunt, numberTicTacToe, numberTower, oddOneOut, oddAndEven, plusOrMinus, poisonCandy, push, rememberThePictures, roundJump, secretCode, sholoGuti, sendAcross, sixLanes, slidingNumbers, snowballFight, spiderWeb, spiralRace, starRows, stopOrRoll, stealThePile, swapSides, takeTheRow, theWitch, threeSecretCards, triangles, tugOfWar, twelve, wordLadder }))(
  '%s says the same in every language, with the same names and numbers',
  (_, texts) => {
    const english = new Map(flat(texts.en));
    for (const [lang, own] of Object.entries(texts)) {
      const all = flat(own);
      expect(all.map(([path]) => path).sort(), lang).toEqual([...english.keys()].sort());
      for (const [path, text] of all) {
        expect(text.trim(), lang + path).not.toBe('');
        expect(holes(text), lang + path).toEqual(holes(english.get(path)!));
      }
    }
  }
);
