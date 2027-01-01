import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { color, MAX_PLAYERS, newGame, openFaces, rolled, starsOf, type Game } from './engine';

test('the last circle takes the star', () => {
  let game = { ...newGame('one', 2), lengths: [5, 5, 5, 5, 5, 5] };
  for (let i = 0; i < 5; i++) game = rolled(game, [3]);
  expect([game.rows[2], starsOf(game, 0), starsOf(game, 1), game.last]).toEqual([
    [0, 1, 0, 1, 0],
    1,
    0,
    { player: 0, row: 2, star: true },
  ]);
  expect(openFaces(game)).toEqual([1, 2, 4, 5, 6]);
  expect(rolled(game, [3])).toBe(game);
});

test('with two dice the player takes one; two equal dice leave no choice', () => {
  const game = rolled(newGame('two', 2), [2, 5]);
  expect([game.turn, game.dice]).toEqual([0, [2, 5]]);
  expect(color(game, 4)).toBe(game);
  expect(color(game, 5).rows[4]).toEqual([0]);
  expect(rolled(newGame('two', 2), [4, 4]).rows[3]).toEqual([0]);
});

test('every game ends after all circles, and the start gives no great advantage', () => {
  const random = seeded(3);
  for (const rule of ['one', 'two'] as const)
    for (const players of [2, MAX_PLAYERS]) {
      const wins = Array(players).fill(0);
      for (let i = 0; i < 4000; i++) {
        let game = newGame(rule, players, 0, random);
        let turns = 0;
        const face = (g: Game) => openFaces(g)[Math.floor(random() * openFaces(g).length)];
        while (game.winners.length === 0) {
          game = rolled(game, rule === 'one' ? [face(game)] : [face(game), face(game)]);
          turns++;
          if (!game.dice) continue;
          // takes a star if possible, and does not leave one for the next player
          const left = (d: number) => game.lengths[d - 1] - game.rows[d - 1].length;
          const [a, b] = game.dice;
          const worth = (d: number) => (left(d) === 1 ? 2 : left(d) === 2 ? 0 : 1);
          game = color(game, worth(a) >= worth(b) ? a : b);
        }
        expect(turns).toBe(game.lengths.reduce((sum, n) => sum + n, 0));
        game.winners.forEach((p) => wins[p]++);
      }
      expect(Math.max(...wins) / Math.min(...wins), `${rule} ${players} ${wins}`).toBeLessThan(1.25);
    }
});
