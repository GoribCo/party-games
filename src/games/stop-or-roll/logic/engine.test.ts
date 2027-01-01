import { expect, test } from 'vitest';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import { seeded } from '@/games/shared/logic/testRandom';
import { MAX_ROUNDS, newGame, rolled, stop, type Rule } from './engine';

test('points are safe only after stopping, and a 1 loses them', () => {
  const two = rolled(rolled(newGame('one', 50, 2), [5]), [4]);
  expect([two.pot, two.turn, two.totals]).toEqual([9, 0, [0, 0]]);
  const kept = stop(two);
  expect([kept.totals, kept.turn, kept.pot, kept.last]).toEqual([[9, 0], 1, 0, { player: 0, kind: 'kept', points: 9 }]);
  expect(stop(kept)).toBe(kept);
  const lost = rolled(rolled(kept, [6]), [1]);
  expect([lost.totals, lost.turn, lost.last]).toEqual([[9, 0], 0, { player: 1, kind: 'lost', points: 6 }]);
});

test('two dice: one 1 loses the turn, two lose everything', () => {
  const start = { ...newGame('two', 50, 2), totals: [20, 5] };
  expect(rolled(start, [1, 6]).totals).toEqual([20, 5]);
  const all = rolled(rolled(start, [3, 3]), [1, 1]);
  expect([all.totals, all.last]).toEqual([[0, 5], { player: 0, kind: 'all', points: 26 }]);
});

test('the round is finished, and everybody at the goal wins', () => {
  const end = stop(rolled({ ...newGame('one', 30, 2), totals: [28, 28] }, [3]));
  expect([end.winners, end.turn]).toEqual([[], 1]);
  expect(stop(rolled(end, [6])).winners).toEqual([0, 1]);
  expect(rolled(end, [1]).winners).toEqual([0]);
  expect(rolled({ ...newGame('one', 30, 2), turn: 1, totals: [4, 2], rounds: MAX_ROUNDS - 1 }, [1]).winners).toEqual([
    0,
  ]);
});

test.each([
  ['one', 2],
  ['one', 4],
  ['two', 2],
  ['two', 3],
] as [Rule, number][])('%s with %i players: games end, and no seat wins much more often', (rule, players) => {
  const random = seeded(8);
  const die = () => (Math.floor(random() * 6) + 1) as DiceFace;
  const wins = Array(players).fill(0);
  let late = 0;
  for (let i = 0; i < 4000; i++) {
    let game = newGame(rule, 50, players);
    while (game.winners.length === 0) {
      const needed = game.goal - game.totals[game.turn];
      // somebody is there already, so only the goal helps
      const chase = Math.max(...game.totals) >= game.goal;
      const enough = game.pot >= (chase ? needed : Math.min(rule === 'one' ? 18 : 22, needed));
      game = enough ? stop(game) : rolled(game, rule === 'one' ? [die()] : [die(), die()]);
    }
    if (game.rounds === MAX_ROUNDS) late++;
    game.winners.forEach((p) => wins[p]++);
  }
  expect(late).toBeLessThan(40);
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.35);
});
