import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { newGame, pull, ROADS } from './engine';

test('each player pulls the candy toward the own end', () => {
  let game = pull(newGame(7, 0), 4);
  expect([game.candy, game.turn]).toEqual([-2, 1]);
  game = pull(game, 6);
  expect(game.candy).toBe(4);
  game = pull(pull(game, 1), 6);
  expect([game.candy, game.winner]).toEqual([7, 1]);
  expect(pull(game, 3)).toBe(game);
});

test.each([...ROADS])('with %i steps every game ends, and the start gives no great advantage', (road) => {
  for (const first of [0, 1]) {
    const random = seeded(6);
    const wins = [0, 0];
    let rolls = 0;
    for (let i = 0; i < 4000; i++) {
      let game = newGame(road, first);
      while (game.winner === null) game = pull(game, Math.floor(random() * 6) + 1);
      wins[game.winner]++;
      rolls += game.rolls;
      expect(game.rolls).toBeLessThan(60);
    }
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.2);
    expect(rolls / 4000).toBeGreaterThan(5);
    expect(rolls / 4000).toBeLessThan(30);
  }
});
