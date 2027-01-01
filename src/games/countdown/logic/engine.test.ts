import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { draw, MAX_PLAYERS, needed, newGame, PLACES, put, ROUNDS, type Game } from './engine';

test('one after the other: only the next number fits', () => {
  const start: Game = { ...newGame('next', 2), starts: [7, 9], pile: [6, 2, 7, 3, 8, 7, 5, 5, 4] };
  const one = draw(start);
  expect([one.rows, one.turn, needed(one, 0), one.last]).toEqual([
    [[7, 6], []],
    1,
    5,
    { player: 0, cards: [6, 2, 7], laid: 2 },
  ]);
  const two = draw(one);
  expect([two.last, two.rounds]).toEqual([{ player: 1, cards: [3, 8, 7], laid: 0 }, 1]);
  const done = draw({ ...two, rows: [[7, 6, 5, 4], [9]], pile: [3, 2, 1, 8, 8, 1] });
  expect(done.rows[0]).toEqual([7, 6, 5, 4, 3]);
  expect(draw(done).winners).toEqual([0]);
});

test('any lower card: the player decides', () => {
  const start: Game = { ...newGame('any', 2), rows: [[12], []], pile: [5, 18, 15] };
  const one = draw(start);
  expect([one.card, one.turn]).toEqual([5, 0]);
  expect(draw(one)).toBe(one);
  expect(put(one, false).rows[0]).toEqual([12]);
  expect(put(one, true).rows[0]).toEqual([12, 5]);
  // a card that does not fit goes away by itself
  expect(draw({ ...start, pile: [18, 2] }).last).toEqual({ player: 0, cards: [18], laid: 0 });
});

test.each(['next', 'any'] as const)('%s: every game ends, and neither the start nor the own number helps', (rule) => {
  const random = seeded(9);
  const wins = Array(MAX_PLAYERS).fill(0);
  let full = 0;
  for (let i = 0; i < 2000; i++) {
    let game = newGame(rule, MAX_PLAYERS, 0, random);
    while (game.winners.length === 0) {
      game = draw(game, random);
      if (game.card === null) continue;
      // takes a card when the step down is not too large
      const row = game.rows[game.turn];
      game = put(game, (row.at(-1) ?? 21) - game.card <= 21 / PLACES + 1);
    }
    expect(game.rounds).toBeLessThanOrEqual(ROUNDS);
    if (game.rows.some((row) => row.length === PLACES)) full++;
    game.rows.forEach((row) => row.forEach((n, k) => expect(n).toBeLessThan(k === 0 ? 21 : row[k - 1])));
    game.winners.forEach((p) => wins[p]++);
  }
  expect(full).toBeGreaterThan(1500);
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.25);
});
