import { expect, test } from 'vitest';
import type { DiceFace } from '../../shared/rollDice';
import { seeded } from '../../shared/testRandom';
import { BOARDS, newGame, roll, type Length } from './engine';
import { fieldRadius, GOAL_RADIUS, spiral } from './spiral';

const LENGTHS: Length[] = ['short', 'long'];

test('a jump always ends on a plain field', () => {
  for (const { goal, jumps } of Object.values(BOARDS))
    for (const [field, jump] of Object.entries(jumps)) {
      const to = jump === 'start' ? 0 : Number(field) + jump;
      expect(to).toBeGreaterThanOrEqual(0);
      expect(to).toBeLessThan(goal);
      expect(jumps[to]).toBeUndefined();
    }
});

test('fields do not touch and stay on the drawing', () => {
  for (const { goal } of Object.values(BOARDS)) {
    const fields = spiral(goal);
    expect(fields).toHaveLength(goal + 1);
    const r = fieldRadius(goal);
    fields.forEach((a, i) => {
      expect(Math.min(a.x, a.y) - r).toBeGreaterThan(0.5);
      expect(Math.max(a.x, a.y) + r).toBeLessThan(99.5);
      fields.forEach((b, j) => {
        if (j > i) expect(Math.hypot(a.x - b.x, a.y - b.y), `${goal}: ${i} ${j}`).toBeGreaterThan(j === goal ? r + GOAL_RADIUS : 2 * r);
      });
    });
  }
});

test('forward, back, to the start, and past the middle', () => {
  let game = roll(newGame('short', 2), 4);
  expect([game.places, game.turn, game.last]).toEqual([[7, 0], 1, { player: 0, from: 0, landed: 4, to: 7 }]);
  game = roll(roll(game, 1), 1);
  expect(game.places).toEqual([5, 1]);
  const late = { ...game, places: [20, 22], turn: 1 };
  expect(roll(roll(late, 1), 1).places).toEqual([0, 23]);
  const won = roll(late, 6);
  expect([won.places, won.winners]).toEqual([[20, 24], [1]]);
  expect(roll(won, 1)).toBe(won);
});

test('the others finish the round, and can win together', () => {
  const start = { ...newGame('short', 3, 1), places: [22, 23, 10] };
  const one = roll(start, 1);
  expect(one.winners).toEqual([]);
  expect(roll(roll(one, 1), 5).winners).toEqual([0, 1]);
  expect(roll(roll(one, 1), 1).winners).toEqual([1]);
});

test('games end, not too long, and the starter does not win more often', () => {
  const random = seeded(4);
  for (const length of LENGTHS)
    for (const players of [2, 6]) {
      const wins = Array(players).fill(0);
      const rolls: number[] = [];
      for (let i = 0; i < 3000; i++) {
        let game = newGame(length, players);
        let n = 0;
        while (game.winners.length === 0) {
          game = roll(game, (Math.floor(random() * 6) + 1) as DiceFace);
          n++;
        }
        game.winners.forEach((p) => wins[p]++);
        rolls.push(n / players);
      }
      expect(rolls.sort((a, b) => a - b)[1500]).toBeLessThan(length === 'short' ? 10 : 18);
      expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.25);
    }
});
