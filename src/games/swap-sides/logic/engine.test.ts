import { describe, expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { BOARD_NAMES, BOARDS } from './boards';
import { computerMove } from './computer';
import * as e from './engine';

const targets = (game: e.Game, player: e.Player, piece: number) =>
  e
    .movesOf(game, player)
    .filter((m) => m.piece === piece)
    .map((m) => m.to);

test.each(BOARD_NAMES)('board %s is the same for both players', (name) => {
  const { places, lines, homes } = BOARDS[name];
  const width = Math.max(...places.map(([x]) => x));
  const height = Math.max(...places.map(([, y]) => y));
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
  // the corridor is the same after turning it round, the others in a mirror
  const mirror = (p: number) =>
    places.findIndex(
      ([x, y]) => near(x, width - places[p][0]) && near(y, name === 'corridor' ? height - places[p][1] : places[p][1])
    );
  expect(homes.map((home) => home.length)).toEqual([e.piecesOn(name), e.piecesOn(name)]);
  expect([...homes[0]].map(mirror).sort()).toEqual([...homes[1]].sort());
  const same = (line: readonly number[]) => [line.join(), [...line].reverse().join()].sort()[0];
  expect(lines.map((line) => same(line.map(mirror))).sort()).toEqual(lines.map(same).sort());
});

test('a piece goes to the next empty place, over any number of pieces, and never back', () => {
  const game = e.newGame('line');
  expect([0, 1, 2].map((piece) => targets(game, 0, piece))).toEqual([[3], [3], [3]]);
  const later = {
    ...game,
    pieces: [
      [0, 1, 3],
      [2, 5, 6],
    ] as const,
  };
  expect(targets(later, 0, 2)).toEqual([4]); // not back to an empty place
  expect(targets(later, 1, 0)).toEqual([]); // both places behind are taken
  expect(targets(later, 1, 1)).toEqual([4]);
});

test('on the rows board pieces can also slide up and down in the middle, but not at the edges', () => {
  const game = {
    ...e.newGame('rows'),
    pieces: [
      [5, 4, 8],
      [3, 7, 11],
    ] as const,
  };
  expect(targets(game, 0, 0).sort()).toEqual([1, 6, 9]);
  expect(targets(game, 0, 1)).toEqual([6]);
});

test('at the sides, pieces only move out of their own side and deeper into the other one', () => {
  const game = {
    ...e.newGame('circle'),
    pieces: [
      [0, 9, 5],
      [2, 7, 8],
    ] as const,
  };
  expect(targets(game, 0, 0)).toEqual([1]);
  expect(targets(game, 0, 1)).toEqual([10]);
  expect(
    targets(
      {
        ...game,
        pieces: [
          [1, 10, 5],
          [2, 7, 8],
        ],
      },
      0,
      0
    )
  ).toEqual([3]);
  expect(
    targets(
      {
        ...game,
        pieces: [
          [1, 10, 5],
          [2, 7, 8],
        ],
      },
      0,
      1
    )
  ).toEqual([]);
});

test('an illegal move changes nothing', () => {
  const game = e.newGame('line');
  expect(e.play(game, { piece: 0, to: 4 })).toBe(game);
  expect(e.play(game, { piece: 5, to: 3 })).toBe(game);
  expect(game.pieces).toEqual(BOARDS.line.homes);
});

test('a player who cannot move is passed over', () => {
  const game: e.Game = {
    ...e.newGame('line'),
    pieces: [
      [2, 4, 6],
      [0, 1, 3],
    ],
    turn: 0,
  };
  const next = e.play(game, { piece: 1, to: 5 });
  expect(e.movesOf(next, 1)).toEqual([]);
  expect(next).toMatchObject({ turn: 0, skipped: true });
  expect(e.play(next, { piece: 0, to: 4 })).toMatchObject({ turn: 1, skipped: false });
});

test('the first one across with every piece wins', () => {
  const game: e.Game = {
    ...e.newGame('line'),
    pieces: [
      [3, 5, 6],
      [0, 1, 2],
    ],
    turn: 0,
  };
  expect(e.isOver(game)).toBe(true);
  expect(e.winnerOf(game)).toBe(1);
  const before: e.Game = {
    ...game,
    pieces: [
      [3, 5, 6],
      [0, 1, 4],
    ],
    turn: 1,
  };
  const after = e.play(before, { piece: 2, to: 2 });
  expect(e.winnerOf(after)).toBe(1);
  expect(e.play(after, { piece: 0, to: 4 })).toBe(after);
});

test('when the moves run out, more pieces across wins, then being closer', () => {
  const end = (left: number[], right: number[]) =>
    e.winnerOf({ ...e.newGame('line'), pieces: [left, right], moves: e.MAX_MOVES } as e.Game);
  expect(end([0, 1, 6], [3, 4, 5])).toBe(0);
  expect(end([0, 1, 2], [3, 5, 6])).toBe(1);
  expect(end([0, 1, 2], [4, 5, 6])).toBeNull();
});

test('the computer takes a win', () => {
  const game: e.Game = {
    ...e.newGame('line'),
    pieces: [
      [3, 5, 6],
      [0, 1, 2],
    ],
    turn: 0,
  };
  const ready: e.Game = {
    ...game,
    pieces: [
      [3, 5, 6],
      [0, 1, 4],
    ],
    turn: 1,
  };
  expect(computerMove(ready)).toEqual({ piece: 2, to: 2 });
});

describe.each(BOARD_NAMES)('whole games on %s', (board) => {
  /** Who won how many of these games, and how many ran out of moves. */
  function playMany(games: number, choose: (game: e.Game, random: () => number) => e.Move) {
    const won = { 0: 0, 1: 0, draw: 0, unfinished: 0 };
    for (let seed = 1; seed <= games; seed++) {
      const random = seeded(seed * 7919);
      let game = e.newGame(board, (seed % 2) as e.Player);
      while (!e.isOver(game)) {
        const before = game;
        game = e.play(game, choose(game, random));
        expect(game).not.toBe(before);
        expect(new Set(game.pieces.flat()).size).toBe(2 * e.piecesOn(board));
      }
      won[e.winnerOf(game) ?? 'draw']++;
      if (game.moves === e.MAX_MOVES) won.unfinished++;
    }
    return won;
  }
  test('end by themselves and are won by both sides when moves are made by chance', () => {
    const won = playMany(200, (game, random) => {
      const moves = e.movesOf(game, game.turn);
      return moves[Math.floor(random() * moves.length)];
    });
    expect(Math.min(won[0], won[1])).toBeGreaterThan(40);
    expect(won.unfinished).toBeLessThan(5);
  });
  test('stay fair when the computer plays both sides', () => {
    // the starter changes, so this also shows that starting does not decide the game
    let starter = 0;
    const games = board === 'ladders' ? 24 : 40;
    for (let seed = 1; seed <= games; seed++) {
      const random = seeded(seed * 104729);
      let game = e.newGame(board);
      while (!e.isOver(game)) game = e.play(game, computerMove(game, random));
      if (e.winnerOf(game) === 0) starter++;
    }
    expect(starter).toBeGreaterThan(games * 0.1);
    expect(starter).toBeLessThan(games * 0.9);
  }, 20_000);
});
