import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { BOARDS, type BoardName } from './boards';
import { computerMove } from './computer';
import { MAX_QUIET, movesOf, newGame, piecesOf, play, stop, type Game } from './engine';

const place = (board: BoardName, x: number, y: number) =>
  BOARDS[board].places.findIndex(([a, b]) => a === x && b === y);
const withPieces = (own: [number, number][], others: [number, number][]): Game => {
  const game = newGame('sixteen');
  const places: Game['places'] = game.places.map(() => null);
  own.forEach(([x, y]) => (places[place('sixteen', x, y)] = 0));
  others.forEach(([x, y]) => (places[place('sixteen', x, y)] = 1));
  return { ...game, places };
};

test('the boards: 37 and 25 places, every line in both directions, the same for both players', () => {
  expect([BOARDS.sixteen.places.length, BOARDS.ten.places.length]).toEqual([37, 25]);
  expect([0, 1].map((p) => piecesOf(newGame('sixteen'), p as 0 | 1))).toEqual([16, 16]);
  expect([0, 1].map((p) => piecesOf(newGame('ten'), p as 0 | 1))).toEqual([10, 10]);
  // 16 lines of 4 steps in the square, and in each triangle 3 rays of 2 steps and 2 edges of 2
  expect([BOARDS.ten.lines.length, BOARDS.sixteen.lines.length]).toEqual([56, 76]);
  for (const { steps, places } of Object.values(BOARDS)) {
    const last = places.length - 1;
    steps.forEach((list, a) => {
      for (const b of list) expect(steps[b]).toContain(a);
      expect(list.map((b) => last - b).sort((x, y) => x - y)).toEqual(steps[last - a]);
    });
  }
  // the triangle joins the square only at the middle of its edge
  expect(BOARDS.sixteen.steps[place('sixteen', 2, 2)]).toHaveLength(8);
  expect(BOARDS.sixteen.steps[place('sixteen', 1, 2)]).toHaveLength(3);
});

test('a jump takes the piece, and may go on or stop', () => {
  const game = withPieces(
    [[2, 6]],
    [
      [2, 5],
      [2, 3],
      [0, 2],
    ]
  );
  const one = play(game, { from: place('sixteen', 2, 6), to: place('sixteen', 2, 4) });
  expect([piecesOf(one, 1), one.turn, one.jumping]).toEqual([2, 0, place('sixteen', 2, 4)]);
  expect(movesOf(one).every((m) => m.over !== null)).toBe(true);
  const two = play(one, { from: place('sixteen', 2, 4), to: place('sixteen', 2, 2) });
  expect([piecesOf(two, 1), two.turn]).toEqual([1, 1]);
  const stopped = stop(one);
  expect([piecesOf(stopped, 1), stopped.turn, stopped.jumping]).toEqual([2, 1, null]);
  expect(play(game, { from: 0, to: 1 })).toBe(game);
});

test('the end: all taken, no move left, or nobody takes any more', () => {
  const all = play(withPieces([[2, 6]], [[2, 5]]), { from: place('sixteen', 2, 6), to: place('sixteen', 2, 4) });
  expect(all.end).toEqual({ winner: 0, why: 'all' });
  // the corner of the triangle has three ways out: two steps, and no place to jump to
  const stuck = play(
    withPieces(
      [
        [1, 1],
        [2, 2],
        [2, 0],
        [4, 0],
        [3, 3],
      ],
      [[0, 0]]
    ),
    { from: place('sixteen', 3, 3), to: place('sixteen', 3, 4) }
  );
  expect(stuck.end).toEqual({ winner: 0, why: 'stuck' });
  const quiet = play(
    {
      ...withPieces(
        [
          [0, 6],
          [1, 6],
        ],
        [[4, 2]]
      ),
      quiet: MAX_QUIET - 1,
    },
    { from: place('sixteen', 0, 6), to: place('sixteen', 0, 5) }
  );
  expect(quiet.end).toEqual({ winner: 0, why: 'quiet' });
});

test.each(['sixteen', 'ten'] as BoardName[])(
  '%s: games end, and neither the starter nor the other wins nearly always',
  (board) => {
    const random = seeded(9);
    const wins = { 0: 0, 1: 0, draw: 0 };
    for (let i = 0; i < 120; i++) {
      let game = newGame(board);
      let n = 0;
      while (!game.end && n++ < 600) {
        const move = computerMove(game, random, 2);
        game = move ? play(game, move) : stop(game);
      }
      expect(game.end).not.toBeNull();
      wins[game.end!.winner ?? 'draw']++;
    }
    expect(Math.min(wins[0], wins[1])).toBeGreaterThan(20);
  },
  30_000
);

test('the computer takes a free piece and beats a player who moves by chance', () => {
  const random = seeded(5);
  for (let i = 0; i < 4; i++) {
    let game = newGame('ten');
    while (!game.end) {
      const moves = movesOf(game);
      const move = game.turn === 1 ? computerMove(game, random, 3) : moves[Math.floor(random() * moves.length)];
      game = move ? play(game, move) : stop(game);
    }
    expect(game.end.winner).toBe(1);
  }
});
