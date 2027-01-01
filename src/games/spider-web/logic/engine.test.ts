import { expect, test } from 'vitest';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import { seeded } from '@/games/shared/logic/testRandom';
import { draw, fliesOf, MAX_PLAYERS, newGame, PIECES, rolled, THREADS, type Game } from './engine';

test('whoever closes a ring catches its fly', () => {
  let game = rolled(
    rolled(
      newGame('one', 2, 0, () => 0),
      [5]
    ),
    [4]
  );
  expect([game.drawn.length, game.last, fliesOf(game, 1)]).toEqual([9, { player: 1, pieces: 4, ring: 0 }, 1]);
  game = { ...game, drawn: Array(PIECES - 2).fill(0) };
  game = rolled(game, [6]);
  expect([game.drawn.length, fliesOf(game, 0), game.winners]).toEqual([PIECES, 5, [0]]);
  expect(rolled(game, [1])).toBe(game);
});

test('with two dice the player takes one', () => {
  const game = rolled(
    newGame('two', 2, 0, () => 0),
    [2, 6]
  );
  expect(draw(game, 3)).toBe(game);
  expect(draw(game, 6).drawn).toHaveLength(6);
  expect(
    rolled(
      newGame('two', 2, 0, () => 0),
      [3, 3]
    ).drawn
  ).toHaveLength(3);
});

test('every game ends, and the start gives no great advantage', () => {
  const random = seeded(3);
  const die = () => (Math.floor(random() * 6) + 1) as DiceFace;
  const toRing = (g: Game) => THREADS - (g.drawn.length % THREADS);
  for (const rule of ['one', 'two'] as const)
    for (const players of [2, MAX_PLAYERS]) {
      const wins = Array(players).fill(0);
      for (let i = 0; i < 4000; i++) {
        let game = newGame(rule, players, 0, random);
        while (game.winners.length === 0) {
          game = rolled(game, rule === 'one' ? [die()] : [die(), die()]);
          if (!game.dice) continue;
          // closes a ring if possible, and otherwise leaves more than one die can reach
          const worth = (d: number) => (d >= toRing(game) ? 9 : toRing(game) - d);
          const [a, b] = game.dice;
          game = draw(game, worth(a) >= worth(b) ? a : b);
        }
        game.winners.forEach((p) => wins[p]++);
      }
      expect(Math.max(...wins) / Math.min(...wins), `${rule} ${players} ${wins}`).toBeLessThan(1.35);
    }
});
