import { expect, test } from 'vitest';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import { seeded } from '@/games/shared/logic/testRandom';
import { BOARDS, maxPlayers, newGame, PARTS, roll, type SpiralRoad } from './engine';
import { fieldRadius, GOAL_RADIUS, KEY_RADIUS, spiral, twoSpirals } from './spiral';

const ROADS = Object.keys(BOARDS) as SpiralRoad[];
/** The most rolls for each player in half of the games. */
const ROLLS: Record<SpiralRoad, number> = { short: 10, long: 18, numbers: 10, key: 12 };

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
  for (const { goal } of [BOARDS.short, BOARDS.long, BOARDS.numbers]) {
    const fields = spiral(goal);
    expect(fields).toHaveLength(goal + 1);
    const r = fieldRadius(goal);
    fields.forEach((a, i) => {
      expect(Math.min(a.x, a.y) - r).toBeGreaterThan(0.5);
      expect(Math.max(a.x, a.y) + r).toBeLessThan(99.5);
      fields.forEach((b, j) => {
        if (j > i)
          expect(Math.hypot(a.x - b.x, a.y - b.y), `${goal}: ${i} ${j}`).toBeGreaterThan(
            j === goal ? r + GOAL_RADIUS : 2 * r
          );
      });
    });
  }
});

test('the two paths to the key do not touch each other or the key', () => {
  const paths = twoSpirals(PARTS.length);
  const all = paths.flat();
  expect(paths.map((path) => path.length)).toEqual([PARTS.length + 1, PARTS.length + 1]);
  all.forEach((a, i) => {
    expect(Math.min(a.x, a.y) - KEY_RADIUS).toBeGreaterThan(0.5);
    expect(Math.hypot(a.x - 50, a.y - 50)).toBeGreaterThan(KEY_RADIUS + GOAL_RADIUS);
    all.forEach(
      (b, j) => j > i && expect(Math.hypot(a.x - b.x, a.y - b.y), `${i} ${j}`).toBeGreaterThan(2 * KEY_RADIUS)
    );
  });
});

test('next number: to the next field with it, and into the middle when it does not come any more', () => {
  const game = { ...newGame('numbers', 2), numbers: [3, 1, 2, 3, 6, 5, 4] };
  const one = roll(game, 3);
  expect(one.places).toEqual([1, 0]);
  const again = roll(roll(one, 6), 3);
  expect(again.places).toEqual([4, 5]);
  expect(roll(again, 1).winners).toEqual([1]);
  const { numbers } = newGame('numbers', 2, 0, seeded(3));
  expect(numbers).toHaveLength(BOARDS.numbers.goal - 1);
  expect(numbers.some((n, i) => n === numbers[i + 1])).toBe(false);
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
  for (const road of ROADS)
    for (const players of new Set([2, maxPlayers(road)])) {
      const wins = Array(players).fill(0);
      const rolls: number[] = [];
      for (let i = 0; i < 3000; i++) {
        let game = newGame(road, players, 0, random);
        let n = 0;
        while (game.winners.length === 0) {
          game = roll(game, (Math.floor(random() * 6) + 1) as DiceFace);
          n++;
        }
        game.winners.forEach((p) => wins[p]++);
        rolls.push(n / players);
      }
      expect(rolls.sort((a, b) => a - b)[1500]).toBeLessThan(ROLLS[road]);
      expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.25);
    }
});
