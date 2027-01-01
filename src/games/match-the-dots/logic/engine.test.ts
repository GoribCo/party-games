import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import {
  areNext,
  boardsFor,
  draw,
  finishedBoards,
  isDone,
  isOver,
  join,
  newBoard,
  newGame,
  next,
  type Game,
  type Rule,
} from './engine';

test('only equal things can be joined, and only once', () => {
  const game: Game = { ...newGame('color', 1), board: { kind: 'pairs', left: [1, 2, 3], right: [3, 1, 2], done: [] } };
  expect(join(game, 1, 2)).toBe(game);
  expect(join(game, 5, 5)).toBe(game);
  const one = join(game, 1, 1);
  expect(join(one, 1, 1)).toBe(one);
  expect(next(one)).toBe(one);
  expect(isDone(join(join(one, 2, 2), 3, 3).board)).toBe(true);
});

test('only lines of the figure can be drawn, in any order and direction', () => {
  const game: Game = {
    ...newGame('copy', 1),
    board: {
      kind: 'figure',
      figure: [
        [0, 1],
        [1, 4],
      ],
      done: [],
    },
  };
  expect(draw(game, 0, 4)).toBe(game);
  const one = draw(game, 4, 1);
  expect(draw(one, 1, 4)).toBe(one);
  expect(isDone(draw(one, 1, 0).board)).toBe(true);
});

test('dots next to each other', () => {
  expect([areNext(0, 1), areNext(0, 4), areNext(2, 3), areNext(0, 2), areNext(4, 4)]).toEqual([
    true,
    true,
    false,
    false,
    false,
  ]);
});

test('new boards: the same things on both sides in another order, or a figure of single steps', () => {
  const random = seeded(1);
  for (let i = 0; i < 300; i++) {
    for (const rule of ['color', 'count'] as const) {
      const board = newBoard(rule, i % 8, random);
      if (board.kind !== 'pairs') throw new Error();
      expect([...board.left].sort()).toEqual([...board.right].sort());
      expect(new Set(board.left).size).toBe(board.left.length);
      expect(board.left).not.toEqual(board.right);
      expect(Math.max(...board.left)).toBeLessThan(rule === 'color' ? 7 : 10);
    }
    const board = newBoard('copy', i % 8, random);
    if (board.kind !== 'figure') throw new Error();
    expect(new Set(board.figure.map(String)).size).toBe(3 + Math.min(2, Math.floor((i % 8) / 2)));
    expect(board.figure.every(([a, b]) => a < b && areNext(a, b))).toBe(true);
  }
});

test.each(['color', 'count', 'copy'] as Rule[])('%s: everybody gets equally many boards, and nobody loses', (rule) => {
  for (const players of [1, 2, 3, 4]) {
    let game = newGame(rule, players, 0, seeded(players));
    const boards = Array(players).fill(0);
    while (!isOver(game)) {
      const { board } = game;
      if (isDone(board)) game = next(game, seeded(game.finished + 5));
      else if (board.kind === 'pairs') for (const thing of board.left) game = join(game, thing, thing);
      else for (const [a, b] of board.figure) game = draw(game, a, b);
      if (isDone(game.board)) boards[game.turn]++;
    }
    expect(finishedBoards(game)).toBe(boardsFor(players));
    expect(new Set(boards)).toEqual(new Set([boardsFor(players) / players]));
  }
});
