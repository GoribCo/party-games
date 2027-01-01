import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { leaveStones, movePiece, movesOf, moveStone, newGame, nextSquares, PLACES, TURNS, type Game } from './engine';

test('an L can lie in 48 ways', () => {
  expect(PLACES).toHaveLength(48);
});

test('the L has to move, and a stone may', () => {
  const start = newGame();
  expect(movePiece(start, [1, 2, 6, 10])).toBe(start);
  expect(movePiece(start, [5, 9, 13, 14])).toBe(start);
  expect(moveStone(start, 0, 3)).toBe(start);
  const moved = movePiece(start, [11, 3, 7, 2]);
  expect([moved.pieces[0], moved.step, moved.turn]).toEqual([[2, 3, 7, 11], 'stone', 0]);
  expect(moveStone(moved, 0, 5)).toBe(moved);
  const next = moveStone(moved, 0, 1);
  expect([next.stones, next.turn, next.step]).toEqual([[1, 15], 1, 'piece']);
  expect(leaveStones(moved).stones).toEqual([0, 15]);
});

test('choosing squares one after the other always leads to an L', () => {
  const random = seeded(3);
  for (let i = 0; i < 200; i++) {
    const chosen: number[] = [];
    while (chosen.length < 4) {
      const open = nextSquares(newGame(), chosen);
      chosen.push(open[Math.floor(random() * open.length)]);
    }
    expect(movePiece(newGame(), chosen)).toMatchObject({ step: 'stone' });
  }
});

test('whoever cannot move has lost, every game ends, and the start gives no advantage', () => {
  const random = seeded(5);
  const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)];
  /** Leaves the other player as little room as possible, out of a few tries. */
  const turn = (game: Game) => {
    const tries = Array.from({ length: 6 }, () => {
      const moved = movePiece(game, pick(movesOf(game, game.turn)));
      const next = moveStone(moved, Math.floor(random() * 2), Math.floor(random() * 16));
      return next === moved ? leaveStones(moved) : next;
    });
    const room = (g: Game) => movesOf(g, 1 - game.turn).length;
    return tries.reduce((best, g) => (room(g) < room(best) ? g : best));
  };
  const wins = [0, 0];
  let blocked = 0;
  for (let i = 0; i < 400; i++) {
    let game = newGame();
    while (game.winners.length === 0) game = turn(game);
    expect(game.turns).toBeLessThanOrEqual(TURNS);
    if (movesOf(game, game.turn).length === 0) {
      blocked++;
      expect(game.winners).toEqual([1 - game.turn]);
    }
    if (game.winners.length === 1) wins[game.winners[0]]++;
  }
  expect(blocked).toBeGreaterThan(100);
  expect(Math.max(...wins) / Math.min(...wins), `${wins}`).toBeLessThan(1.5);
});
