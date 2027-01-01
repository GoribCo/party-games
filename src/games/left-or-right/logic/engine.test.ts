import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { isOver, newGame, newPieces, sideOf, SIZES, sort, timeOf, winnersOf } from './engine';

test('as many circles as squares, in a good mix', () => {
  const random = seeded(5);
  for (const size of SIZES)
    for (const rule of ['shape', 'switch'] as const)
      for (let i = 0; i < 200; i++) {
        const pieces = newPieces(rule, size, random);
        expect(pieces.filter((p) => p.shape === 'circle')).toHaveLength(size / 2);
        expect(pieces.some((p) => p.changed)).toBe(rule === 'switch');
        const early = pieces.slice(0, size / 2);
        for (let k = 4; k < early.length; k++)
          expect(new Set(early.slice(k - 4, k + 1).map((p) => p.shape)).size).toBe(2);
      }
});

test('a piece goes to its side, and a mistake keeps it', () => {
  const pieces = [
    { shape: 'circle', color: 0, changed: false },
    { shape: 'circle', color: 1, changed: true },
  ] as const;
  expect(pieces.map(sideOf)).toEqual(['left', 'right']);
  let game = sort(newGame([...pieces]), 'right');
  expect([game.at, game.mistakes, game.last]).toEqual([0, 1, { side: 'right', good: false }]);
  game = sort(sort(game, 'left'), 'right');
  expect([isOver(game), game.mistakes]).toEqual([true, 1]);
  expect(sort(game, 'left')).toBe(game);
});

test('every mistake costs two seconds, and the shortest time wins', () => {
  expect(timeOf(12_340, 2)).toBe(163);
  expect(winnersOf([163, 150, 150])).toEqual([1, 2]);
});
