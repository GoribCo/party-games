import { expect, test } from 'vitest';
import { TEXTS as biskutBox } from '../biskut-box/texts';
import { TEXTS as capFlick } from '../cap-flick/texts';
import { TEXTS as chorDakat } from '../chor-dakat/texts';
import { TEXTS as diceRace } from '../dice-race/texts';
import { TEXTS as emptyYourHand } from '../empty-your-hand/texts';
import { TEXTS as findInOrder } from '../find-in-order/texts';
import { TEXTS as guessMyNumber } from '../guess-my-number/texts';
import { TEXTS as jutai } from '../jutai/texts';
import { TEXTS as luckyLudu } from '../lucky-ludu/texts';
import { TEXTS as numberTicTacToe } from '../number-tic-tac-toe/texts';
import { TEXTS as poisonCandy } from '../poison-candy/texts';
import { TEXTS as push } from '../push/texts';
import { TEXTS as rememberThePictures } from '../remember-the-pictures/texts';
import { TEXTS as swapSides } from '../swap-sides/texts';
import { COMMON } from './texts';

const flat = (value: unknown, path = ''): [string, string][] =>
  typeof value === 'string' ? [[path, value]] : Object.entries(value as object).flatMap(([key, v]) => flat(v, `${path}.${key}`));
const holes = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

test.each(Object.entries({ COMMON, biskutBox, capFlick, chorDakat, diceRace, emptyYourHand, findInOrder, guessMyNumber, jutai, luckyLudu, numberTicTacToe, poisonCandy, push, rememberThePictures, swapSides }))(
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
