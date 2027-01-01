import { expect, test } from 'vitest';
import { applyRoll, computeRankings, createPlayers, currentTotal } from './engine';

const start = () => createPlayers({ rule: 'classic', stackSize: 3, names: ['A', 'B', 'C'] });

test('scoops hold running totals and a full cone is finished', () => {
  let [p] = start();
  for (const roll of [4, 6, 1] as const) p = applyRoll(p, [roll], 3, 'classic');
  expect(p.scoops).toEqual([4, 10, 11]);
  expect(p).toMatchObject({ finished: true, rollsTaken: 3 });
});

test('the highest total wins and equal totals share a place', () => {
  const [a, b, c] = start();
  const ranked = computeRankings([
    applyRoll(a, [2], 3, 'classic'),
    applyRoll(b, [5], 3, 'classic'),
    applyRoll(c, [5], 3, 'classic'),
  ]);
  expect(ranked.map((r) => [r.player.name, currentTotal(r.player), r.rank])).toEqual([
    ['B', 5, 1],
    ['C', 5, 1],
    ['A', 2, 3],
  ]);
});

test('two dice are added together', () => {
  const [p] = start();
  expect(applyRoll(applyRoll(p, [6, 5], 3, 'two'), [1, 1], 3, 'two').scoops).toEqual([11, 13]);
});

test('in the melting game a 1 takes the top scoop, and still counts as a turn', () => {
  let [p] = start();
  p = applyRoll(p, [1], 3, 'melt');
  expect(p).toMatchObject({ scoops: [], rollsTaken: 1 });
  p = applyRoll(applyRoll(p, [6], 3, 'melt'), [1], 3, 'melt');
  expect(p).toMatchObject({ scoops: [], rollsTaken: 3, finished: true });
  expect(applyRoll({ ...p, scoops: [4, 9] }, [1], 9, 'melt').scoops).toEqual([4]);
});
