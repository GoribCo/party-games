import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { cardFor, draw, NUMBERS, newGame, placesFor, put } from './engine';

test('a card belongs one after the smaller number or one before the larger one', () => {
  const board = Array(12).fill(false);
  expect(placesFor(board, 3)).toEqual([3, 6]);
  expect(placesFor(board, 0)).toEqual([0]);
  expect(placesFor(board, 1)).toEqual([2]);
  expect(placesFor(board, 7)).toEqual([11]);
  expect(placesFor(board.with(3, true), 3)).toEqual([6]);
  expect([0, 1, 2, 11].map(cardFor)).toEqual([0, 2, 1, 7]);
});

test('a card goes only where it belongs, and one without a place ends the turn', () => {
  const start = {
    ...newGame(6, 2, 0, seeded(1)),
    piles: [
      [3, 0, 0],
      [5, 5, 5],
    ],
  };
  const drawn = draw(start);
  expect([drawn.card, drawn.turn]).toEqual([3, 0]);
  expect(draw(drawn)).toBe(drawn);
  expect(put(drawn, 0)).toBe(drawn);
  const next = put(drawn, 6);
  expect([next.boards[0][6], next.turn, next.card]).toEqual([true, 1, null]);
  const again = draw(put(draw(put(draw(next), 7)), 0));
  expect(again.card).toBe(5);
  const gone = draw(put(again, 10));
  expect([gone.turn, gone.last]).toEqual([1, { player: 0, card: 0, place: null }]);
});

test.each([...NUMBERS])('with %i numbers every game ends, and everybody wins equally often', (numbers) => {
  for (const players of [2, 4]) {
    const wins = Array(players).fill(0);
    let shared = 0;
    let turns = 0;
    for (let seed = 1; seed <= 1500; seed++) {
      let game = newGame(numbers, players, 0, seeded(seed));
      while (game.winners.length === 0) {
        game = draw(game);
        if (game.card !== null) game = put(game, placesFor(game.boards[game.turn], game.card)[0]);
        turns++;
      }
      game.winners.forEach((p) => wins[p]++);
      if (game.winners.length > 1) shared++;
    }
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.25);
    expect(turns / 1500 / players).toBeLessThan(numbers === 6 ? 20 : 30);
    expect(shared).toBeLessThan(300);
  }
});
