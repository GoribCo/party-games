import { expect, test } from 'vitest';
import { applyRoll, computeRankings, countFilled, createPlayers, knockOff, knockTarget } from './engine';

const players = (...names: string[]) => createPlayers({ rule: 'classic', playerCount: names.length, foldCount: 1, playerNames: names });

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

test('with the lucky six, a six rolls again even when it is covered', () => {
  const [p] = players('A', 'B');
  applyRoll(p, 6, 'six');
  expect(applyRoll(p, 6, 'six')).toMatchObject({ placed: false, rollAgain: true });
  applyRoll(p, 2, 'six');
  expect(applyRoll(p, 2, 'six').rollAgain).toBe(false);
});

test('a covered number knocks a pawn off the leader who has it, if they are ahead', () => {
  const [a, b, c] = players('A', 'B', 'C');
  for (const n of [3, 4] as const) applyRoll(b, n);
  applyRoll(c, 3);
  expect(knockTarget([a, b, c], 0, 3)).toBe(1);
  expect(knockTarget([a, b, c], 1, 3)).toBeNull(); // C has fewer
  expect(knockTarget([a, b, c], 0, 5)).toBeNull();
  expect(knockTarget([a, { ...b, finished: true }, c], 0, 3)).toBe(2);
  knockOff(b, 3);
  expect(countFilled(b)).toBe(1);
  expect(applyRoll(b, 3).placed).toBe(true);
});
