import { expect, test } from 'vitest';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import { seeded } from '@/games/shared/logic/testRandom';
import { finishOf, MAX_PLAYERS, newGame, newMaze, rolled, routes, SIZES, stepsToFinish, walk } from './engine';

test('every square of a maze can be reached, and there are walls', () => {
  const random = seeded(1);
  for (const size of SIZES)
    for (let i = 0; i < 100; i++) {
      const maze = newMaze(size, random);
      const steps = stepsToFinish(maze);
      expect(Math.max(...steps)).toBeLessThan(size * size);
      expect(steps[0]).toBeGreaterThanOrEqual(2 * size - 2);
      expect(maze.ways.flat().length / 2).toBeLessThan(size * size + 10);
      maze.ways.forEach((to, a) => to.forEach((b) => expect(maze.ways[b]).toContain(a)));
    }
});

test('a player walks as many squares as the die says, never through a wall', () => {
  const start = { ...newGame(6, 2), maze: { size: 2, ways: [[1], [0, 3], [3], [1, 2]] } };
  expect(walk(start, 1)).toBe(start);
  const game = rolled(start, 3);
  expect(rolled(game, 2)).toBe(game);
  expect(walk(game, 2)).toBe(game);
  const one = walk(game, 1);
  expect([one.places, one.steps, one.turn]).toEqual([[1, 0], 2, 0]);
  const two = walk(one, 3);
  expect([two.places, two.steps, two.turn, two.winners]).toEqual([[3, 0], 0, 1, []]);
  expect(walk(walk(rolled(two, 1), 1), 3).winners).toEqual([0]);
  expect(walk(walk(rolled(two, 2), 1), 3).winners).toEqual([0, 1]);
});

test('every square within reach of the die can be tapped', () => {
  const start = { ...newGame(6, 2), maze: { size: 2, ways: [[1], [0, 3], [3], [1, 2]] } };
  expect(routes(start).size).toBe(0);
  expect([...routes(rolled(start, 1))]).toEqual([[1, [1]]]);
  // not through the finish
  expect([...routes(rolled(start, 6))]).toEqual([
    [1, [1]],
    [3, [1, 3]],
  ]);
});

test('games end, not too long, and the starter does not win more often', () => {
  const random = seeded(6);
  for (const size of SIZES)
    for (const players of [2, MAX_PLAYERS]) {
      const wins = Array(players).fill(0);
      let rolls = 0;
      for (let i = 0; i < 1000; i++) {
        let game = newGame(size, players, 0, random);
        const left = stepsToFinish(game.maze);
        while (game.winners.length === 0) {
          game = rolled(game, (Math.floor(random() * 6) + 1) as DiceFace);
          rolls++;
          while (game.steps > 0)
            game = walk(
              game,
              game.maze.ways[game.places[game.turn]].reduce((best, to) => (left[to] < left[best] ? to : best))
            );
        }
        game.winners.forEach((p) => {
          expect(game.places[p]).toBe(finishOf(game.maze));
          wins[p]++;
        });
      }
      expect(rolls / 1000 / players).toBeLessThan(12);
      expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.3);
    }
});
