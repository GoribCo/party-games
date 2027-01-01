import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { call, drawNumber, fullLines, LINES, newGame, type Game } from './engine';

const inOrder = Array.from({ length: 25 }, (_, i) => i + 1);

test('twelve lines: rows, columns and both slanting ones', () => {
  expect(LINES).toHaveLength(12);
  expect(LINES.slice(-2)).toEqual([
    [0, 6, 12, 18, 24],
    [4, 8, 12, 16, 20],
  ]);
  expect(fullLines(inOrder, [1, 2, 3, 4, 5, 6, 11, 16, 21])).toHaveLength(2);
});

test('a number is crossed out on every board and can be called only once', () => {
  const game = call(newGame(2, 1, seeded(1)), 7);
  expect([game.called, game.turn, game.pile.includes(7)]).toEqual([[7], 0, false]);
  expect(call(game, 7)).toBe(game);
  expect(drawNumber(game).called[1]).toBe(game.pile[0]);
});

test('two players can win at the same time', () => {
  let game: Game = { ...newGame(2), boards: [inOrder, inOrder] };
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]) game = call(game, n);
  expect(game.winners).toEqual([]);
  // the fourth row, one column... and more with the last ones
  game = call(call(game, 20), 21);
  expect(game.winners).toEqual([0, 1]);
  expect(call(game, 22)).toBe(game);
});

/** Calls the number that brings the caller closest to full lines. */
function wanted(game: Game, random: () => number): number {
  const board = game.boards[game.turn];
  const worth = (n: number) =>
    LINES.filter((line) => line.includes(board.indexOf(n))).reduce(
      (sum, line) => sum + 4 ** line.filter((s) => game.called.includes(board[s])).length,
      random()
    );
  return game.pile.map((n) => ({ n, w: worth(n) })).sort((a, b) => b.w - a.w)[0].n;
}

test.each([2, 4])('%i players: every game ends, and the first player has no big advantage', (players) => {
  const random = seeded(players);
  for (const next of [(g: Game) => drawNumber(g), (g: Game) => call(g, wanted(g, random))]) {
    const wins = Array(players).fill(0);
    let calls = 0;
    for (let i = 0; i < 700; i++) {
      let game = newGame(players, 0, random);
      while (game.winners.length === 0) game = next(game);
      calls += game.called.length;
      game.winners.forEach((p) => wins[p]++);
    }
    expect(calls / 700).toBeGreaterThan(11);
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.5);
  }
});
