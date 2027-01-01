import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { choices, cross, draw, newGame, NUMBERS } from './engine';

test('the sum or the difference of two cards is crossed out', () => {
  const game = { ...newGame(6, 2), pile: [2, 4, 5, 5, 4, 2, 1, 6, 4, 2] };
  const drawn = draw(game);
  expect([drawn.cards, choices(drawn, [4, 2]), drawn.turn]).toEqual([[4, 2], [6, 2], 0]);
  expect(draw(drawn)).toBe(drawn);
  expect(cross(drawn, 4)).toBe(drawn);
  // 5 and 5: ten is too high, and there is no zero
  const passed = draw(cross(drawn, 6));
  expect([passed.crossed, passed.turn, passed.last]).toEqual([
    [[6], []],
    0,
    { player: 1, cards: [5, 5], number: null },
  ]);
  const again = cross(draw(passed), 2);
  expect(again.crossed[0]).toEqual([6, 2]);
  expect(choices(cross(draw(again), 5), [4, 2])).toEqual([]);
});

test('the round is finished before somebody wins', () => {
  const game = {
    ...newGame(6, 2),
    crossed: [
      [1, 2, 3, 4, 5],
      [1, 2, 3, 4, 5],
    ],
    pile: [6, 0, 5, 1],
  };
  const one = cross(draw(game), 6);
  expect(one.winners).toEqual([]);
  expect(cross(draw(one), 6).winners).toEqual([0, 1]);
});

test.each([...NUMBERS])('1 to %i: every game ends, and everybody wins equally often', (numbers) => {
  for (const players of [2, 5]) {
    const random = seeded(players);
    const wins = Array(players).fill(0);
    const rounds: number[] = [];
    for (let i = 0; i < 1500; i++) {
      let game = newGame(numbers, players, 0, random);
      let turns = 0;
      while (game.winners.length === 0) {
        game = draw(game, random);
        if (game.cards) game = cross(game, Math.max(...choices(game, game.cards)));
        turns++;
      }
      game.winners.forEach((p) => wins[p]++);
      rounds.push(turns / players);
    }
    rounds.sort((a, b) => a - b);
    expect(rounds[750]).toBeLessThan(numbers === 6 ? 14 : 20);
    expect(rounds[1485]).toBeLessThan(40);
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.3);
  }
});
