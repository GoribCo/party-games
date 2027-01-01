import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { circlesIn, draw, newGame, ROWS } from './engine';

test('odd cards color on one side, even cards on the other', () => {
  const game = draw(draw(draw({ ...newGame(3), pile: [7, 10, 3, 2] })));
  expect([game.colored, game.last, game.turn]).toEqual([[2, 1], { card: 3, side: 0 }, 1]);
});

test('one more card after a full triangle takes the star', () => {
  const game = { ...newGame(3), colored: [5, 6] as [number, number], pile: [1, 4, 9] };
  expect(draw(game).winner).toBeNull();
  const won = draw(draw(game));
  expect([won.winner, won.colored]).toEqual([1, [6, 7]]);
  expect(draw(won)).toBe(won);
});

test('every game ends, and both sides win equally often', () => {
  const random = seeded(3);
  for (const rows of ROWS) {
    const wins = [0, 0];
    for (let i = 0; i < 3000; i++) {
      let game = newGame(rows, 0, random);
      let cards = 0;
      while (game.winner === null) {
        game = draw(game, random);
        cards++;
      }
      expect(cards).toBeLessThanOrEqual(2 * circlesIn(rows) + 1);
      wins[game.winner]++;
    }
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.15);
  }
});
