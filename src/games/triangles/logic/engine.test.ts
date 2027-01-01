import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { canJoin, DOTS, join, newGame, partners, pointsOf, rolled, type Game, type Rule } from './engine';

const square = (rule: Rule): Game => ({
  ...newGame(rule, 2, 0, seeded(1)),
  dots: [
    { x: 10, y: 10 },
    { x: 90, y: 10 },
    { x: 90, y: 90 },
    { x: 10, y: 90 },
  ],
});

test('lines do not cross, and the third line takes the triangle', () => {
  let game = square('one');
  game = join(join(game, 0, 1), 1, 2);
  expect([game.turn, game.triangles]).toEqual([0, []]);
  game = join(game, 0, 2);
  expect([pointsOf(game, 0), game.turn, game.left]).toEqual([1, 0, 1]);
  expect(canJoin(game, 1, 3)).toBe(false);
  expect(join(game, 1, 3)).toBe(game);
  game = join(join(game, 2, 3), 3, 0);
  expect([game.triangles.length, game.winners]).toEqual([2, [0, 1]]);
});

test('a dot inside keeps a triangle from counting, and lines do not run over dots', () => {
  const dots = [
    { x: 10, y: 90 },
    { x: 90, y: 90 },
    { x: 50, y: 10 },
    { x: 50, y: 60 },
    { x: 50, y: 90 },
  ];
  let game: Game = { ...square('one'), dots };
  expect(canJoin(game, 0, 1)).toBe(false);
  game = { ...game, dots: dots.slice(0, 4) };
  game = join(join(join(game, 0, 1), 1, 2), 2, 0);
  expect(game.triangles).toEqual([]);
});

test('the die says how many lines', () => {
  const start = square('die');
  expect(join(start, 0, 1)).toBe(start);
  let game = rolled(start, 2);
  expect(rolled(game, 5)).toBe(game);
  game = join(join(game, 0, 1), 2, 1);
  expect([game.left, game.turn]).toEqual([0, 1]);
});

test.each(['die', 'one'] as const)('%s: every game ends, and the start gives no great advantage', (rule) => {
  const random = seeded(7);
  const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)];
  const wins = [0, 0];
  let total = 0;
  for (let i = 0; i < 150; i++) {
    let game = newGame(rule, 2, 0, random);
    expect(game.dots).toHaveLength(DOTS);
    while (game.winners.length === 0) {
      if (game.left === 0) game = rolled(game, Math.floor(random() * 6) + 1);
      const all = game.dots.flatMap((_, a) =>
        partners(game, a)
          .filter((b) => b > a)
          .map((b) => [a, b])
      );
      // closes a triangle when it sees one
      const closing = all.find(([a, b]) =>
        game.dots.some((_, c) =>
          [a, b].every((d) => game.lines.some((l) => l.ends.includes(c) && l.ends.includes(d) && c !== d))
        )
      );
      const [a, b] = closing ?? pick(all);
      const next = join(game, a, b);
      if (next === game) throw new Error('no move');
      game = next;
    }
    total += game.triangles.length;
    if (game.winners.length === 1) wins[game.winners[0]]++;
  }
  expect(total / 150).toBeGreaterThan(12);
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.6);
});
