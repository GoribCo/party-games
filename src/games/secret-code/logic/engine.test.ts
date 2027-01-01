import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { draw, foundOf, LENGTHS, MAX_PLAYERS, newGame } from './engine';

test('a card of the code goes to its place, any other one goes away', () => {
  const start = {
    ...newGame(4, 2),
    code: [7, 3, 9, 1],
    piles: [
      [9, 2, 7, 3, 1],
      [5, 0, 1, 7, 3],
    ],
  };
  const one = draw(start);
  expect([one.found[0], one.last, one.turn]).toEqual([
    [false, false, true, false],
    { player: 0, card: 9, place: 2 },
    1,
  ]);
  const two = draw(one);
  expect([foundOf(two, 1), two.last?.place, two.piles[1]]).toEqual([0, null, [0, 1, 7, 3]]);
});

test('the round is finished, and then the full code wins', () => {
  const start = {
    ...newGame(4, 2),
    code: [7, 3, 9, 1],
    found: [
      [true, true, true, false],
      [false, true, true, true],
    ],
  };
  const one = draw({ ...start, piles: [[1], [7]] });
  expect(one.winners).toEqual([]);
  expect(draw(one).winners).toEqual([0, 1]);
  expect(draw(draw({ ...start, piles: [[1], [5]] })).winners).toEqual([0]);
});

test('every game ends within ten rounds, and the start gives no advantage', () => {
  const random = seeded(2);
  for (const digits of LENGTHS) {
    const wins = Array(MAX_PLAYERS).fill(0);
    for (let i = 0; i < 2000; i++) {
      let game = newGame(digits, MAX_PLAYERS, 0, random);
      expect(new Set(game.code).size).toBe(digits);
      let turns = 0;
      while (game.winners.length === 0) {
        game = draw(game);
        turns++;
      }
      expect(turns).toBeLessThanOrEqual(10 * MAX_PLAYERS);
      game.winners.forEach((p) => wins[p]++);
    }
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.2);
  }
});
