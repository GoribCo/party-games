import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { catchable, caughtBy, isOver, newGame, rolled, SIZES, take, winnersOf } from './engine';

test('every number is on equally many butterflies', () => {
  for (const size of SIZES) {
    const { pairs } = newGame(size, 2);
    expect(pairs).toHaveLength(size);
    const times = [1, 2, 3, 4, 5, 6].map((n) => pairs.flat().filter((m) => m === n).length);
    expect(new Set(times).size).toBe(1);
  }
});

test('the dice catch the butterfly with both numbers, two equal dice any one', () => {
  const game = newGame(15, 2);
  const at = game.pairs.findIndex(([a, b]) => a === 2 && b === 5);
  const one = rolled(game, [5, 2]);
  expect(catchable(one, one.dice!)).toEqual([at]);
  expect(take(one, (at + 1) % 15)).toBe(one);
  expect(rolled(one, [1, 1])).toBe(one);
  const next = take(one, at);
  expect([next.owners[at], next.turn, caughtBy(next, 0)]).toEqual([0, 1, 1]);
  // caught already: nothing happens
  expect(rolled(next, [2, 5])).toMatchObject({ turn: 1, last: { player: 1, butterfly: null } });
  expect(catchable(next, [3, 3])).toHaveLength(14);
});

test('the order goes there and back', () => {
  let game = newGame(15, 3, 1);
  const turns = Array.from({ length: 8 }, () => {
    const { turn } = game;
    game = rolled(game, [4, 4]);
    game = take(game, catchable(game, game.dice!)[0]);
    return turn;
  });
  expect(turns).toEqual([1, 2, 0, 0, 2, 1, 1, 2]);
});

test.each([...SIZES])('%i butterflies: every game ends, and everybody wins about equally often', (size) => {
  const random = seeded(size);
  const die = () => Math.floor(random() * 6) + 1;
  for (const players of [2, 4]) {
    const wins = Array(players).fill(0);
    let rolls = 0;
    for (let i = 0; i < 1500; i++) {
      let game = newGame(size, players, 0, random);
      while (!isOver(game)) {
        game = rolled(game, [die(), die()]);
        if (game.dice) game = take(game, catchable(game, game.dice)[0]);
        rolls++;
      }
      winnersOf(game).forEach((p) => wins[p]++);
    }
    expect(rolls / 1500).toBeLessThan(34);
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.25);
  }
});
