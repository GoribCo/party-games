import { appendFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { newGame, nextRow, pairsOf, push, RULES, type Game, type Rule } from './engine';

test('the first turn has one push, every other turn two', () => {
  let g = push(newGame('dice'), 2);
  expect(g).toMatchObject({ rows: [0, 0, 1, 0, 0, 0], turn: 1, pushes: 2, last: { player: 0, row: 2, moved: true } });
  g = push(g, 2);
  expect(g).toMatchObject({ rows: [0, 0, 0, 0, 0, 0], turn: 1, pushes: 1 });
  expect(push(g, 2)).toMatchObject({ rows: [0, 0, -1, 0, 0, 0], turn: 0, pushes: 2 });
});

test('a pair pushed twice is off the table: the die does nothing there, and its card is gone', () => {
  const g: Game = { ...newGame('cards'), rows: [2, 0, 0, 0, 0, 0, 0, 0, 0, 0], turn: 1, pushes: 2 };
  expect(push(g, 0)).toMatchObject({ rows: g.rows, last: { moved: false }, pushes: 1 });
  const next = seeded(5);
  const drawn = new Set(Array.from({ length: 300 }, () => nextRow(g, next)));
  expect([...drawn].sort()).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
});

test('enough pairs off the table win, and nothing moves after that', () => {
  const won = push({ ...newGame('dice'), rows: [2, 2, 1, 0, -2, 0] }, 2);
  expect(won).toMatchObject({ winner: 0, turn: 0 });
  expect(push(won, 3)).toBe(won);
});

test.each(['dice', 'cards'] as Rule[])('every %s game ends, about as often for either player', (rule) => {
  const lengths: number[] = [];
  let first = 0;
  for (let seed = 1; seed <= 2000; seed++) {
    const next = seeded(seed * 7919);
    let g = newGame(rule);
    let n = 0;
    while (g.winner === null && n < 5000) {
      g = push(g, nextRow(g, next));
      n++;
    }
    expect(g.winner).not.toBeNull();
    expect(pairsOf(g, g.winner!)).toBe(RULES[rule].goal);
    if (g.winner === 0) first++;
    lengths.push(n);
  }
  lengths.sort((a, b) => a - b);
  if (process.env.MEASURE)
    appendFileSync(
      process.env.MEASURE,
      `push ${rule} median ${lengths[1000]} 95% ${lengths[1900]} first ${first / 20}%\n`
    );
  expect(first / 2000).toBeGreaterThan(0.46);
  expect(first / 2000).toBeLessThan(0.54);
});
