import { expect, test } from 'vitest';
import { seeded } from '../../shared/testRandom';
import { freeSquare, isOver, mark, newGame, openColumns, pointsOf, rolled, winnersOf, type Rule, type Sign } from './engine';

const play = (rule: Rule, moves: [number, Sign?][]) => moves.reduce((g, [column, sign]) => (rule === 'three' ? rolled(g, column) : mark(rolled(g, column), sign!)), newGame(rule, 2));

test('a mark goes on the next free square of the column', () => {
  const game = play('three', [[2], [2], [0]]);
  expect(game.marks.map((m, i) => (m ? [i, m.player] : null)).filter(Boolean)).toEqual([[0, 0], [2, 0], [8, 1]]);
  expect(freeSquare(game, 2)).toBe(14);
  const full = play('three', [[2], [2], [2], [2]]);
  expect(openColumns(full)).toEqual([0, 1, 3, 4, 5]);
  expect(rolled(full, 2)).toBe(full);
});

test('three in a row are a point, and four are another one', () => {
  const three = play('three', [[0], [0], [1], [1], [2]]);
  expect([three.lines, three.last?.points]).toEqual([[{ player: 0, squares: [0, 1, 2] }], 1]);
  expect(pointsOf(play('three', [[0], [0], [1], [1], [2], [5], [3]]), 0)).toBe(2);
  // across the edge is not a row
  expect(play('three', [[4], [0], [5], [1], [0]]).lines).toEqual([]);
});

test('round, square, round is a point for whoever finishes it', () => {
  const game = play('pattern', [[0, 'round'], [1, 'square'], [3, 'round'], [2, 'round']]);
  expect(game.lines).toEqual([{ player: 1, squares: [0, 1, 2] }]);
  expect(play('pattern', [[0, 'square'], [1, 'round'], [2, 'square']]).lines).toEqual([]);
  // nothing is placed before the die has given a column
  expect(mark(game, 'round')).toBe(game);
});

test.each(['three', 'pattern'] as Rule[])('%s: every game ends, with points, and the starter has no big advantage', (rule) => {
  const random = seeded(7);
  const wins = [0, 0];
  let points = 0;
  for (let i = 0; i < 2000; i++) {
    let game = newGame(rule, 2);
    let turns = 0;
    while (!isOver(game)) {
      const open = openColumns(game);
      game = rolled(game, open[Math.floor(random() * open.length)]);
      if (rule === 'pattern') {
        const tries = (['round', 'square'] as const).map((sign) => mark(game, sign));
        game = tries.sort((a, b) => b.last!.points - a.last!.points || random() - 0.5)[0];
      }
      turns++;
    }
    expect(turns).toBe(24);
    points += game.lines.length;
    const winners = winnersOf(game);
    if (winners.length === 1) wins[winners[0]]++;
  }
  expect(points / 2000).toBeGreaterThan(3);
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.35);
});
