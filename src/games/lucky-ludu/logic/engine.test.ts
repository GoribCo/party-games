import { expect, test } from 'vitest';
import { applyRoll, computeRankings, createPlayers } from './engine';

const players = (...names: string[]) => createPlayers({ playerCount: names.length, foldCount: 1, playerNames: names });

test('a new number is covered and rolls again, a covered one ends the turn', () => {
  const [p] = players('A', 'B');
  expect(applyRoll(p, 3)).toMatchObject({ placed: true, rollAgain: true, slot: [0, 2] });
  expect(applyRoll(p, 3)).toMatchObject({ placed: false, rollAgain: false, slot: null });
  expect([p.coinsPlaced, p.rollsTaken]).toEqual([1, 2]);
});

test('covering the last number finishes the board', () => {
  const [p] = players('A', 'B');
  for (const n of [1, 2, 3, 4, 5] as const) applyRoll(p, n);
  expect(applyRoll(p, 6)).toMatchObject({ finished: true, rollAgain: false });
});

test('ranking follows who finished first, also within one round', () => {
  const [zed, amy, bob] = players('Zed', 'Amy', 'Bob');
  Object.assign(zed, { finished: true, finishedAtTurn: 4 });
  Object.assign(amy, { finished: true, finishedAtTurn: 4 });
  Object.assign(bob, { finished: true, finishedAtTurn: 2 });
  expect(computeRankings([zed, amy, bob]).map((r) => r.player.name)).toEqual(['Bob', 'Zed', 'Amy']);
});
