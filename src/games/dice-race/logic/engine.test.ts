import { expect, test } from 'vitest';
import { applyRoll, computeRankings, createPlayers, currentTotal } from './engine';

const start = () => createPlayers({ playerCount: 3, stackSize: 3, playerNames: ['A', 'B', 'C'] });

test('scoops hold running totals and a full cone is finished', () => {
  let [p] = start();
  for (const roll of [4, 6, 1] as const) p = applyRoll(p, roll, 3);
  expect(p.scoops).toEqual([4, 10, 11]);
  expect(p).toMatchObject({ finished: true, rollsTaken: 3 });
});

test('the highest total wins and equal totals share a place', () => {
  const [a, b, c] = start();
  const ranked = computeRankings([applyRoll(a, 2, 3), applyRoll(b, 5, 3), applyRoll(c, 5, 3)]);
  expect(ranked.map((r) => [r.player.name, currentTotal(r.player), r.rank])).toEqual([['B', 5, 1], ['C', 5, 1], ['A', 2, 3]]);
});
