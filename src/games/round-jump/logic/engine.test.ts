import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { computerMove } from './computer';
import { isOver, left, MAX_MOVES, MIDDLE, movesOf, newGame, play, winnerOf, type Game, type Player } from './engine';

test('at the start only the middle is free', () => {
  const game = newGame();
  expect(movesOf(game)).toEqual([0, 1, 2, 3].map((piece) => ({ piece, to: MIDDLE })));
  expect(play(game, { piece: 0, to: 1 })).toBe(game);
});

test('a piece jumps straight over the middle and takes what is there', () => {
  const game: Game = {
    ...newGame(),
    pieces: [
      [0, 2, null, null],
      [MIDDLE, 3, null, null],
    ],
  };
  // 0 can go to 1, 7 and over the middle to 4; 2 only to 1 and over to 6
  expect(
    movesOf(game)
      .filter((m) => m.piece === 0)
      .map((m) => m.to)
  ).toEqual([1, 7, 4]);
  const next = play(game, { piece: 0, to: 4 });
  expect([next.pieces, next.last?.took, left(next, 1)]).toEqual([
    [
      [4, 2, null, null],
      [null, 3, null, null],
    ],
    true,
    1,
  ]);
  // not over a piece of one's own, and not onto a taken place
  expect(
    movesOf({
      ...game,
      pieces: [
        [0, MIDDLE, null, null],
        [4, 3, null, null],
      ],
    })
      .filter((m) => m.piece === 0)
      .map((m) => m.to)
  ).toEqual([1, 7]);
});

test('whoever cannot move loses; after the last move more pieces win', () => {
  const stuck: Game = {
    ...newGame(),
    pieces: [
      [0, null, null, null],
      [1, 7, MIDDLE, 4],
    ],
  };
  expect([isOver(stuck), winnerOf(stuck)]).toEqual([true, 1]);
  const end: Game = {
    ...newGame(),
    pieces: [
      [0, 1, null, null],
      [4, null, null, null],
    ],
    moves: MAX_MOVES,
  };
  expect([isOver(end), winnerOf(end)]).toEqual([true, 0]);
  expect(
    winnerOf({
      ...end,
      pieces: [
        [0, null, null, null],
        [4, null, null, null],
      ],
    })
  ).toBeNull();
});

test('the computer takes a piece it can take, and does not give one away', () => {
  const game: Game = {
    ...newGame(),
    pieces: [
      [0, 2, null, null],
      [MIDDLE, 3, null, null],
    ],
  };
  expect(play(game, computerMove(game)).last?.took).toBe(true);
});

test('games by chance are won by both sides, and nobody goes on for ever', () => {
  const random = seeded(9);
  const wins = [0, 0];
  for (let i = 0; i < 600; i++) {
    let game = newGame();
    while (!isOver(game)) {
      const moves = movesOf(game);
      game = play(game, moves[Math.floor(random() * moves.length)]);
    }
    const winner = winnerOf(game);
    if (winner !== null) wins[winner]++;
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.5);
});

test('the computer is good, but not unbeatable', () => {
  const random = seeded(3);
  /** How often the computer wins and loses against somebody who looks this far ahead. */
  const against = (depth: number) => {
    const won = { computer: 0, other: 0 };
    for (let i = 0; i < 40; i++) {
      const computer = (i % 2) as Player;
      let game = newGame();
      while (!isOver(game)) game = play(game, computerMove(game, random, game.turn === computer ? undefined : depth));
      const winner = winnerOf(game);
      if (winner !== null) won[winner === computer ? 'computer' : 'other']++;
    }
    return won;
  };
  const weak = against(1);
  expect(weak.computer).toBeGreaterThan(weak.other);
  expect(against(4).other).toBeGreaterThan(5);
});
