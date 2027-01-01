import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { circle, MAX_PLAYERS, newGame, nextDots, pointsOf, rolled, roomOf, SIZES } from './engine';

test('as many dots as the die says, and all side by side', () => {
  const start = rolled(newGame(6, 2), 3);
  expect(rolled(start, 2)).toBe(start);
  expect(circle(start, [0, 1])).toBe(start);
  expect(circle(start, [0, 1, 8])).toBe(start);
  expect(circle(start, [5, 6, 7])).toBe(start); // the next row does not hang together with the end of this one
  expect(nextDots(start, [0]).sort((a, b) => a - b)).toEqual([1, 6]);
  const next = circle(start, [0, 1, 7]);
  expect([pointsOf(next, 0), next.turn, next.die]).toEqual([3, 1, 0]);
  expect(circle(rolled(next, 1), [7]).groups).toHaveLength(1);
});

test('without room the turn is over, and the round is the last one', () => {
  // only the corners are left
  const all = Array.from({ length: 36 }, (_, i) => i).filter((i) => ![0, 5, 30, 35].includes(i));
  const game = { ...newGame(6, 2), groups: [{ player: 0, dots: all }] };
  expect(roomOf(game).filter(Boolean)).toEqual([1, 1, 1, 1]);
  const one = rolled(game, 4);
  expect([one.turn, one.ending, one.last?.dots, one.winners]).toEqual([1, true, 0, []]);
  expect(circle(rolled(one, 1), [0]).winners).toEqual([0]);
  expect(rolled(one, 2).winners).toEqual([0]);
});

test('every second round goes the other way round', () => {
  let game = newGame(6, 3, 1);
  const order: number[] = [];
  for (let i = 0; i < 9; i++) {
    order.push(game.turn);
    game = circle(rolled(game, 1), [i]);
  }
  expect(order).toEqual([1, 2, 0, 0, 2, 1, 1, 2, 0]);
});

test('every game ends, and the start gives no great advantage', () => {
  const random = seeded(8);
  for (const size of SIZES)
    for (const players of [2, MAX_PLAYERS]) {
      const wins = Array(players).fill(0);
      for (let i = 0; i < 700; i++) {
        let game = newGame(size, players);
        while (game.winners.length === 0) {
          game = rolled(game, Math.floor(random() * 6) + 1);
          if (game.die === 0) continue;
          const dots: number[] = [];
          while (dots.length < game.die) {
            const open = nextDots(game, dots);
            dots.push(open[Math.floor(random() * open.length)]);
          }
          game = circle(game, dots);
        }
        game.winners.forEach((p) => wins[p]++);
      }
      expect(Math.max(...wins) / Math.min(...wins), `${size} ${players} ${wins}`).toBeLessThan(1.45);
    }
}, 20_000);
