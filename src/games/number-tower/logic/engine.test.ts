import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { build, drawCard, FLOORS, newGame, signOf, topOf } from './engine';

test('going down starts at 100 and takes away', () => {
  const game = build(build(newGame('down', 2), 7), 12);
  expect([topOf(game, 0), topOf(game, 1), game.turn]).toEqual([93, 88, 0]);
  expect(game.last).toEqual({ player: 1, value: 12, sign: -1, from: 100, to: 88 });
});

test('going up, plus and minus take turns, and the number may go below zero', () => {
  expect(Array.from({ length: 5 }, (_, i) => signOf('up', i))).toEqual([1, 1, -1, 1, -1]);
  const game = [2, 0, 2, 0, 9].reduce(build, newGame('up', 2));
  expect(topOf(game, 0)).toBe(-5);
});

test.each(['down', 'up'] as const)('%s: everybody builds equally many floors, and nobody has an advantage', (rule) => {
  const random = seeded(4);
  const wins = [0, 0, 0];
  for (let i = 0; i < 1500; i++) {
    let game = newGame(rule, 3);
    while (game.winners.length === 0) game = build(game, drawCard(random));
    expect(game.towers.map((t) => t.length)).toEqual([FLOORS, FLOORS, FLOORS]);
    expect(build(game, 3)).toBe(game);
    const tops = game.towers.map((_, p) => topOf(game, p));
    for (const p of game.winners) expect(tops[p]).toBe(rule === 'down' ? Math.min(...tops) : Math.max(...tops));
    game.winners.forEach((p) => wins[p]++);
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.25);
});
