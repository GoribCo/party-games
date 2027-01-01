import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { cross, crossed, newGame, numbersFor, rolled, ROUNDS } from './engine';

test('a roll crosses out both numbers or their sum', () => {
  const start = rolled(newGame(2), [3, 5]);
  expect(rolled(start, [1, 1])).toBe(start);
  expect(cross(start, 'pair').last?.numbers).toEqual([3, 5]);
  const sum = cross(start, 'sum');
  expect([sum.boards[0].indexOf(true) + 1, sum.turn, sum.dice]).toEqual([8, 1, null]);
  expect(numbersFor(sum.boards[0], [4, 4], 'pair')).toEqual([4]);
  expect(numbersFor(sum.boards[0], [4, 4], 'sum')).toEqual([]);
});

test('with nothing left to cross out the turn is over', () => {
  const game = { ...newGame(2), boards: [Array(12).fill(true).with(11, false), Array(12).fill(false)] };
  const next = rolled(game, [2, 3]);
  expect([next.turn, next.dice, next.last?.numbers]).toEqual([1, null, []]);
});

test('every game ends after the last round at the latest, and the start gives no advantage', () => {
  const random = seeded(2);
  const die = () => Math.floor(random() * 6) + 1;
  const wins = [0, 0];
  let shared = 0;
  for (let i = 0; i < 3000; i++) {
    let game = newGame(2);
    while (game.winners.length === 0) {
      game = rolled(game, [die(), die()]);
      if (!game.dice) continue;
      const [pair, sum] = (['pair', 'sum'] as const).map(
        (c) => numbersFor(game.boards[game.turn], game.dice!, c).length
      );
      game = cross(game, sum === 0 || (pair === 2 && random() < 0.7) ? 'pair' : 'sum');
    }
    expect(game.rounds).toBeLessThanOrEqual(ROUNDS);
    expect(crossed(game.boards[game.winners[0]])).toBeGreaterThan(5);
    if (game.winners.length > 1) shared++;
    else wins[game.winners[0]]++;
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.15);
  expect(shared).toBeLessThan(1000);
});
