import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { newStar, openFields, rollStar } from './star';

test('a number is crossed out once, and the round is finished', () => {
  const start = {
    ...newStar(),
    roads: [
      [3, 1, 2, 4, 5, 6],
      [6, 5, 4, 3, 2, 1],
    ],
  };
  const one = rollStar(start, 1);
  expect([one.crossed[0].indexOf(true), one.last, one.turn]).toEqual([1, { player: 0, value: 1, field: 1 }, 1]);
  const again = rollStar(rollStar(one, 6), 1);
  expect([again.last?.field, openFields(again, 0), openFields(again, 1)]).toEqual([null, 5, 5]);
  const late = { ...start, crossed: [Array(6).fill(true).with(0, false), Array(6).fill(true).with(5, false)] };
  const first = rollStar(late, 3);
  expect(first.winners).toEqual([]);
  expect(rollStar(first, 2).winners).toEqual([0]);
  expect(rollStar(first, 1).winners).toEqual([0, 1]);
});

test('games end, not too long, and the starter does not win more often', () => {
  const random = seeded(6);
  const wins = [0, 0];
  const rolls: number[] = [];
  for (let i = 0; i < 3000; i++) {
    let game = newStar(0, random);
    let n = 0;
    while (game.winners.length === 0) {
      game = rollStar(game, Math.floor(random() * 6) + 1);
      n++;
    }
    game.winners.forEach((p) => wins[p]++);
    rolls.push(n / 2);
  }
  expect(rolls.sort((a, b) => a - b)[1500]).toBeLessThan(13);
  expect(rolls[2970]).toBeLessThan(25);
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.15);
});
