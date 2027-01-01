import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { around, circlesIn, lost, newGame, nextNumber, numbersIn, ROWS, write, type Game } from './engine';

test('the triangle has one circle more than there are numbers', () => {
  expect(ROWS.map((rows) => [circlesIn(rows), numbersIn(rows)])).toEqual([
    [15, 7],
    [21, 10],
  ]);
  expect(around(0, 6)).toEqual([1, 2]);
  expect(around(4, 6).sort((a, b) => a - b)).toEqual([1, 2, 3, 5, 7, 8]);
  for (let i = 0; i < 21; i++) for (const j of around(i, 6)) expect(around(j, 6)).toContain(i);
});

test('both write the same numbers in turn, and the hole takes what touches it', () => {
  let game = newGame(5);
  for (let i = 14; i > 0; i--) {
    expect(nextNumber(game)).toBe(Math.floor((14 - i) / 2) + 1);
    game = write(game, i);
  }
  // the top stays empty; the last two numbers touch it
  expect([game.hole, lost(game, 0), game.winners]).toEqual([0, [7, 7], [0, 1]]);
  expect(write(game, 0)).toBe(game);
});

test('when both write by chance, the start gives no advantage', () => {
  const random = seeded(4);
  const pick = (game: Game) => {
    const open = game.circles.flatMap((c, i) => (c ? [] : [i]));
    return open[Math.floor(random() * open.length)];
  };
  for (const rows of ROWS) {
    const wins = [0, 0];
    for (let i = 0; i < 3000; i++) {
      let game = newGame(rows);
      while (game.hole === null) game = write(game, pick(game));
      if (game.winners.length === 1) wins[game.winners[0]]++;
    }
    expect(Math.max(...wins) / Math.min(...wins), `${rows}: ${wins}`).toBeLessThan(1.25);
  }
});
