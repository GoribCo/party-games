import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import {
  chooseSecret,
  compare,
  DIGIT_CHOICES,
  guess,
  hasFound,
  isAllowed,
  newGame,
  nextChooser,
  type Game,
} from './engine';

const ready = (): Game => chooseSecret(chooseSecret(newGame({ digits: 4, names: ['', ''] }), 0, '1234'), 1, '5678');

test('counts right places and right digits elsewhere', () => {
  expect(compare('1234', '1234')).toEqual({ places: 4, others: 0 });
  expect(compare('1234', '4321')).toEqual({ places: 0, others: 4 });
  expect(compare('1234', '1325')).toEqual({ places: 1, others: 2 });
  expect(compare('0987', '1234')).toEqual({ places: 0, others: 0 });
});

test('a number has the right length and no digit twice', () => {
  expect(['0123', '9876'].every((n) => isAllowed(n, 4))).toBe(true);
  expect(['012', '01234', '1123', '12a4', ''].some((n) => isAllowed(n, 4))).toBe(false);
});

test('both choose in secret, and look for the number of the other', () => {
  const g = newGame({ digits: 4, names: ['', ''] });
  expect(nextChooser(g)).toBe(0);
  expect(chooseSecret(g, 1, '5678')).toBe(g);
  expect(nextChooser(chooseSecret(g, 0, '1234'))).toBe(1);
  expect(ready().targets).toEqual(['5678', '1234']);
  expect(guess(g, '1234')).toBe(g);
});

test('the second player has a last guess after the first has found the number', () => {
  const found = guess(ready(), '5678');
  expect(found).toMatchObject({ winners: [], turn: 1 });
  expect(hasFound(found, 0)).toBe(true);
  expect(guess(found, '1243').winners).toEqual([0]);
  expect(guess(found, '1234').winners).toEqual([0, 1]);
});

test('alone, the phone chooses the number', () => {
  const g = newGame({ digits: 3, names: [''] }, 1, seeded(4));
  expect(nextChooser(g)).toBeNull();
  expect(isAllowed(g.targets[0]!, 3)).toBe(true);
  expect(guess(g, g.targets[0]!).winners).toEqual([0]);
});

test.each(DIGIT_CHOICES)('%s digits are found in a few guesses by somebody who thinks', (digits) => {
  const all = Array.from({ length: 10 ** digits }, (_, n) => String(n).padStart(digits, '0')).filter((n) =>
    isAllowed(n, digits)
  );
  for (let seed = 1; seed <= 25; seed++) {
    const random = seeded(seed);
    let g = newGame({ digits, names: [''] }, 0, random);
    let left = all;
    while (g.winners.length === 0) {
      g = guess(g, left[Math.floor(random() * left.length)]);
      const last = g.guesses[0].at(-1)!;
      left = left.filter(
        (n) =>
          n !== last.number &&
          compare(n, last.number).places === last.places &&
          compare(n, last.number).others === last.others
      );
    }
    expect(g.guesses[0].length).toBeLessThanOrEqual(10);
  }
});
