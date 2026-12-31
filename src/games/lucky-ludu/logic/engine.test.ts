import { expect, test } from 'vitest';
import { applyRoll, computeRankings, countFilled, createCardBoard, createPlayers, drawNumber, knockOff, knockTarget, OWN_DIGITS, totalSlots } from './engine';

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

test('card boards have the numbers 0 to 9, or five different digits', () => {
  expect(createCardBoard('draw').flatMap((f) => f.slots.map((s) => s.value))).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  for (let i = 0; i < 50; i++) {
    const digits = createCardBoard('own').flatMap((f) => f.slots.map((s) => s.value));
    expect(new Set(digits).size).toBe(OWN_DIGITS);
    expect(digits.every((d) => d >= 0 && d <= 9)).toBe(true);
  }
  expect(drawNumber(() => 0)).toBe(0);
  expect(drawNumber(() => 0.999)).toBe(9);
});

test('with the same number for everybody, each player still has a board of their own', () => {
  const [a, b] = createPlayers({ rule: 'same', playerCount: 2, foldCount: 1, playerNames: [] });
  expect(a.folds).toEqual(b.folds);
  expect(totalSlots(a)).toBe(OWN_DIGITS);
  applyRoll(a, a.folds[0].slots[0].value, 'same');
  expect([countFilled(a), countFilled(b)]).toEqual([1, 0]);
});

test('friends of ten: a card covers the number that makes ten with it', () => {
  const [p] = createPlayers({ rule: 'ten', playerCount: 2, foldCount: 1, playerNames: [] });
  expect(applyRoll(p, 3, 'ten')).toMatchObject({ placed: true, slot: [2, 0] });
  expect(applyRoll(p, 3, 'ten').placed).toBe(false);
  for (const n of [1, 2, 4, 5, 6, 7, 8]) expect(applyRoll(p, n, 'ten').finished).toBe(false);
  expect(applyRoll(p, 9, 'ten').finished).toBe(true);
  expect([drawNumber(() => 0, 'ten'), drawNumber(() => 0.999, 'ten')]).toEqual([1, 9]);
});

test.each(['draw', 'chain', 'own', 'same'] as const)('a %s board fills up, and only with its own numbers', (rule) => {
  const [p] = createPlayers({ rule, playerCount: 2, foldCount: 3, playerNames: [] });
  const wanted = p.folds.flatMap((f) => f.slots.map((s) => s.value));
  expect(totalSlots(p)).toBe(wanted.length);
  for (let n = 0; n <= 9; n++) expect(applyRoll(p, n, rule).placed).toBe(wanted.includes(n));
  expect(countFilled(p)).toBe(totalSlots(p));
});
