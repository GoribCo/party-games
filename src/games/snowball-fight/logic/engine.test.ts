import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { canHit, costOf, hit, newGame, rolled, SIZES, standing } from './engine';

test('small ones need one snowball, big ones two of the same turn', () => {
  let game = rolled(newGame(9), 3);
  expect(rolled(game, 2)).toBe(game);
  game = hit(game, 1);
  expect([game.balls, standing(game.yards[1])]).toEqual([1, 8]);
  expect(hit(game, 4)).toBe(game);
  game = hit(game, 0);
  expect([game.balls, game.turn]).toEqual([0, 1]);
});

test('with only big ones left, a single snowball ends the turn', () => {
  const game = rolled(
    { ...newGame(9), yards: [Array(9).fill(true), Array.from({ length: 9 }, (_, i) => costOf(i) === 2)] },
    1
  );
  expect([game.turn, game.balls]).toEqual([1, 0]);
});

test.each([...SIZES])('with %i snowmen every game ends, and both win equally often', (size) => {
  const random = seeded(5);
  const wins = [0, 0];
  let [both, rolls] = [0, 0];
  for (let i = 0; i < 3000; i++) {
    let game = newGame(size);
    while (game.winners.length === 0) {
      if (game.balls === 0) {
        game = rolled(game, Math.floor(random() * 6) + 1);
        rolls++;
      } else {
        const targets = game.yards[0]
          .flatMap((_, k) => (canHit(game, k) ? [k] : []))
          .sort((a, b) => costOf(b) - costOf(a));
        game = hit(game, targets[0]);
      }
    }
    if (game.winners.length === 2) both++;
    else wins[game.winners[0]]++;
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.15);
  expect(both).toBeLessThan(1000);
  expect(rolls / 3000).toBeLessThan(20);
});
