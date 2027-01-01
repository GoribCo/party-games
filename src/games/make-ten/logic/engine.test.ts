import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { COLUMNS, findTen, isTen, newBoard, ROWS, tap, type Board } from './board';
import { newClock, start, take as takeOnClock, timeUp } from './clock';
import { best, newTurns, pass, take } from './turns';

const boardOf = (...numbers: number[]): Board => Array.from({ length: COLUMNS * ROWS }, (_, i) => numbers[i] ?? 9);

test('a ten is two or three numbers side by side', () => {
  const board = boardOf(3, 7, 2, 4, 4, 1);
  expect(isTen(board, [0, 1])).toBe(true);
  expect(isTen(board, [2, 3, 4])).toBe(true);
  expect(isTen(board, [2, 4, 3])).toBe(true);
  expect(isTen(board, [0])).toBe(false);
  // 1 at the end of the first row and 9 at the start of the second are not neighbours
  expect(isTen(board, [5, 6])).toBe(false);
  expect(isTen(board, [5, 11])).toBe(true);
  expect(isTen([null, ...board.slice(1)], [0, 1])).toBe(false);
});

test('tapping numbers one after the other', () => {
  const board = boardOf(3, 7, 2, 4, 4, 1);
  expect(tap(board, [], 0)).toEqual({ chosen: [0], state: 'open' });
  expect(tap(board, [0], 1)).toEqual({ chosen: [0, 1], state: 'ten' });
  expect(tap(board, [1], 6)).toEqual({ chosen: [6], state: 'open' });
  expect(tap(board, [2], 3)).toEqual({ chosen: [2, 3], state: 'open' });
  expect(tap(board, [2, 3], 4).state).toBe('ten');
  expect(tap(board, [1, 2], 3).state).toBe('wrong');
  expect(tap(board, [2, 3], 3)).toEqual({ chosen: [2], state: 'open' });
  expect(tap(board, [2, 3, 4], 3).chosen).toEqual([]);
});

test('every new board has plenty of tens', () => {
  const random = seeded(1);
  for (let i = 0; i < 300; i++) {
    let board = newBoard(random);
    expect(board.every((n) => n !== null && n >= 1 && n <= 9)).toBe(true);
    let tens = 0;
    for (let ten = findTen(board); ten; ten = findTen(board)) {
      board = board.map((n, s) => (ten!.includes(s) ? null : n));
      tens++;
    }
    expect(tens).toBeGreaterThan(9);
  }
});

test('in turn: points for every number, passing, and a hint when all have passed', () => {
  const game = { ...newTurns(2), board: boardOf(3, 7, 2, 4, 4) };
  const one = take(game, [2, 3, 4]);
  expect([one.scores, one.turn, one.last]).toEqual([[3, 0], 1, { player: 0, numbers: [2, 4, 4] }]);
  expect(take(game, [0, 2])).toBe(game);
  const passed = pass(pass(one));
  expect([passed.turn, passed.hint]).toEqual([1, [0, 1]]);
  // that was the last ten: a new board comes
  const more = take(passed, [0, 1]);
  expect([more.over, more.hint, more.scores, findTen(more.board) !== null]).toEqual([false, [], [3, 2], true]);
  expect(take({ ...passed, round: passed.rounds }, [0, 1]).over).toBe(true);
});

test.each([2, 3, 4])('in turn, %i players: everybody has equally many turns, and nobody a big advantage', (players) => {
  const random = seeded(4);
  const wins = Array(players).fill(0);
  for (let i = 0; i < 400; i++) {
    let game = newTurns(players, 0, random);
    const turns = Array(players).fill(0);
    while (!game.over) {
      turns[game.turn]++;
      // like people do: look from any place, and take what comes first
      game = take(game, findTen(game.board, Math.floor(random() * game.board.length))!, random);
    }
    expect(new Set(turns).size).toBe(1);
    best(game.scores).forEach((p) => wins[p]++);
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.35);
});

test('against the clock: everybody once, each with a board of their own', () => {
  let game = newClock(2, 1, seeded(2));
  expect(takeOnClock(game, findTen(game.board)!)).toBe(game);
  game = start(game);
  const before = game.board;
  game = takeOnClock(game, findTen(before)!);
  expect(game.scores[1]).toBeGreaterThan(1);
  game = timeUp(game, seeded(3));
  expect([game.phase, game.turn]).toEqual(['ready', 0]);
  game = timeUp(start(game));
  expect(game.phase).toBe('over');
  // an empty board is replaced
  const last = takeOnClock({ ...newClock(1), phase: 'play', board: boardOf(3, 7) }, [0, 1]);
  expect(findTen(last.board)).not.toBeNull();
});
