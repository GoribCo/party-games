import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { endOf, fit, LENGTHS, newGame, rolled } from './engine';

test('a domino is turned so that the same numbers touch', () => {
  expect(fit(6, [2, 6])).toEqual([6, 2]);
  expect(fit(6, [6, 6])).toEqual([6, 6]);
  expect(fit(6, [1, 5])).toBeNull();
});

test('two tries, then the next player', () => {
  let game = rolled(newGame(5, 2), [1, 2]);
  expect([game.turn, game.tries]).toEqual([0, 1]);
  game = rolled(game, [4, 6]);
  expect([game.turn, game.tries, endOf(game.chains[0])]).toEqual([1, 2, 4]);
  game = rolled(rolled(game, [1, 1]), [1, 1]);
  expect([game.turn, game.chains[1]]).toEqual([0, []]);
});

test.each([...LENGTHS])(
  'with %i dominoes every game ends in good time, and everybody wins equally often',
  (dominoes) => {
    const random = seeded(9);
    const die = () => Math.floor(random() * 6) + 1;
    for (const players of [2, 4]) {
      const wins = Array(players).fill(0);
      let rolls = 0;
      for (let i = 0; i < 2000; i++) {
        let game = newGame(dominoes, players);
        while (game.winners.length === 0) {
          game = rolled(game, [die(), die()]);
          rolls++;
        }
        for (const p of game.winners) {
          wins[p]++;
          game.chains[p].forEach(([a], k) => expect(a).toBe(endOf(game.chains[p].slice(0, k))));
        }
      }
      expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.2);
      expect(rolls / 2000 / players).toBeLessThan(dominoes * 4);
    }
  }
);
