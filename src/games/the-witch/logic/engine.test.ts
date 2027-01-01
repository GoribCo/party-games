import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { drawFrom, endTurn, newGame, source, WITCH, withoutPairs } from './engine';

test('pairs are thrown away', () => {
  expect(withoutPairs([3, 1, WITCH, 3, 2])).toEqual([1, WITCH, 2]);
  const game = drawFrom(
    {
      hands: [
        [1, 2],
        [2, WITCH],
      ],
      turn: 0,
      drawn: null,
      last: null,
      loser: null,
    },
    0
  );
  expect([game.hands, game.last?.pair]).toEqual([[[1], [WITCH]], 2]);
  expect(drawFrom(game, 0)).toBe(game);
});

test('every game ends with the witch, and everybody loses equally often', () => {
  const random = seeded(13);
  for (const players of [2, 3, 4]) {
    const lost = Array(players).fill(0);
    let [turns, longest] = [0, 0];
    for (let i = 0; i < 3000; i++) {
      let game = newGame(players, i % players, random);
      let n = 0;
      while (game.loser === null) {
        game = endTurn(drawFrom(game, Math.floor(random() * game.hands[source(game)].length), random));
        n++;
      }
      expect(game.hands[game.loser]).toEqual([WITCH]);
      expect(game.hands.flat()).toHaveLength(1);
      lost[game.loser]++;
      turns += n;
      longest = Math.max(longest, n);
    }
    expect(Math.max(...lost) / Math.min(...lost)).toBeLessThan(1.15);
    expect(turns / 3000).toBeLessThan(30);
    expect(longest).toBeLessThan(120);
  }
});
