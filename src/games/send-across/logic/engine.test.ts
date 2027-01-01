import { expect, test } from 'vitest';
import type { DiceFace } from '@/games/shared/dice/rollDice';
import { seeded } from '@/games/shared/logic/testRandom';
import { canMove, choose, DISCS, MOST_ROLLS, newGame, roll, type Rule } from './engine';

const sizes = (g: { sides: number[][] }) => g.sides.map((s) => s.length);

test('the starter has one disc more, and a roll moves that many across', () => {
  expect(sizes(newGame({ rule: 'one', discs: 6 }, 0))).toEqual([7, 6]);
  const start = newGame({ rule: 'one', discs: 6 }, 1);
  expect(sizes(start)).toEqual([6, 7]);
  const next = roll(start, [4]);
  expect([sizes(next), next.turn, next.last]).toEqual([[10, 3], 0, { player: 1, moved: 4 }]);
  expect(roll(start, [4, 2])).toBe(start);
});

test('too many: nothing moves; exactly the rest: the player wins', () => {
  let game = roll(roll(newGame({ rule: 'one', discs: 6 }, 0), [5]), [1]);
  expect(sizes(game)).toEqual([3, 10]);
  game = roll(game, [4]);
  expect([sizes(game), game.turn, game.last]).toEqual([[3, 10], 1, { player: 0, moved: 0 }]);
  const won = roll(roll(game, [1]), [4]);
  expect([sizes(won), won.winner]).toEqual([[0, 13], 0]);
  expect(roll(won, [1])).toBe(won);
});

test('two dice: the player takes one that fits', () => {
  const start = newGame({ rule: 'choose', discs: 6 }, 0);
  const rolled = roll(start, [5, 2]);
  expect([rolled.dice, rolled.turn, sizes(rolled)]).toEqual([[5, 2], 0, [7, 6]]);
  expect(roll(rolled, [1, 1])).toBe(rolled);
  expect(choose(rolled, 3)).toBe(rolled);
  const next = choose(rolled, 5);
  expect([sizes(next), next.dice]).toEqual([[2, 11], null]);
  const back = choose(roll(next, [1, 1]), 1);
  const both = roll(back, [6, 3]);
  expect([both.dice?.length, sizes(both)]).toEqual([2, [3, 10]]);
  expect(choose(both, 6)).toBe(both);
  expect(roll(back, [6, 4]).last).toEqual({ player: 0, moved: 0 });
});

test('games end with a winner, and it does not matter much who starts', () => {
  const random = seeded(11);
  const die = () => (Math.floor(random() * 6) + 1) as DiceFace;
  for (const rule of ['one', 'choose'] as Rule[])
    for (const discs of DISCS) {
      let first = 0;
      for (let i = 0; i < 4000; i++) {
        let game = newGame({ rule, discs }, 0);
        while (game.winner === null) {
          game = roll(game, rule === 'one' ? [die()] : [die(), die()]);
          if (game.dice) game = choose(game, Math.max(...game.dice.filter((d) => canMove(game, d))) as DiceFace);
        }
        // no disc is lost or doubled on the way
        expect(new Set(game.sides.flat()).size).toBe(2 * discs + 1);
        expect(game.sides.flat()).toHaveLength(2 * discs + 1);
        expect(game.rolls).toBeLessThanOrEqual(2 * MOST_ROLLS);
        if (game.winner === 0) first++;
      }
      expect(Math.abs(first / 4000 - 0.5), `${rule} ${discs} ${first / 4000}`).toBeLessThan(0.07);
    }
});
