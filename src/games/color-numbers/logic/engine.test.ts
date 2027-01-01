import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { draw, isOut, left, newDraws, ownerOf, RANGE } from './engine';
import { doneCount, newPlaces, PLACES, tap } from './places';

test.each(['few', 'many'] as const)('%s: every card crosses out one number, and both win equally often', (rule) => {
  const random = seeded(8);
  const wins = [0, 0];
  for (let i = 0; i < 2000; i++) {
    let game = newDraws(rule, random);
    while (game.winner === null) {
      const card = game.pile[game.drawn];
      expect(isOut(game, card.color, card.value)).toBe(false);
      game = draw(game);
      expect(isOut(game, card.color, card.value)).toBe(true);
    }
    expect(draw(game)).toBe(game);
    expect(left(game, game.winner)).toBe(0);
    expect(left(game, 1 - game.winner)).toBeGreaterThan(0);
    wins[game.winner]++;
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.15);
  expect(newDraws(rule).pile).toHaveLength((RANGE[rule][1] - RANGE[rule][0] + 1) * 4);
  expect([0, 1, 2, 3].map(ownerOf)).toEqual([0, 0, 1, 1]);
});

test('a card goes to its place, and the card there comes next', () => {
  const board = [2, 1, 0, ...Array.from({ length: PLACES - 3 }, (_, i) => i + 3)];
  let game = tap({ ...newPlaces(2), boards: [board, board] }, 0);
  expect([game.held, game.hole]).toEqual([2, 0]);
  expect(tap(game, 5)).toBe(game);
  game = tap(game, 2);
  expect([game.held, game.turn]).toEqual([0, 0]);
  game = tap(game, 0);
  expect([game.held, game.turn, doneCount(game.done[0])]).toEqual([null, 1, 2]);
});

test('every game with places ends in a few turns, and everybody wins equally often', () => {
  const random = seeded(3);
  for (const players of [2, 4]) {
    const wins = Array(players).fill(0);
    let [turns, shared] = [0, 0];
    for (let i = 0; i < 2000; i++) {
      let game = newPlaces(players, 0, random);
      while (game.winners.length === 0) {
        const before = game.turn;
        game = tap(game, game.held ?? game.done[game.turn].indexOf(false));
        if (game.turn !== before) turns++;
      }
      game.winners.forEach((p) => wins[p]++);
      if (game.winners.length === players) shared++;
    }
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.15);
    expect(turns / 2000 / players).toBeLessThan(5);
    expect(shared).toBeLessThan(700);
  }
});
