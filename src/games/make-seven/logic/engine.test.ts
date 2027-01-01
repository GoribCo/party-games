import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import {
  draw,
  keep,
  LIMIT,
  makesSeven,
  mustPutAway,
  newGame,
  putAway,
  sevensLeft,
  stackOf,
  take,
  type Game,
  type Rule,
} from './engine';

test('what makes seven', () => {
  expect(makesSeven('plus', [3, 4])).toEqual([4, 3]);
  expect(makesSeven('plus', [1, 4, 2])).toEqual([4, 2, 1]);
  expect(makesSeven('plus', [9, 2])).toBeNull();
  expect(makesSeven('both', [2, 9])).toEqual([9, -2]);
  expect(makesSeven('both', [6, 1, 5, 5])).not.toBeNull();
  expect(makesSeven('both', [2, 4])).toBeNull();
  expect(makesSeven('plus', [])).toBeNull();
  expect(makesSeven('fives', [3, 8])).toEqual([8, -3]);
  expect(makesSeven('fives', [3, 4])).toBeNull();
});

test('draw, then take a seven or keep the cards', () => {
  const game: Game = {
    ...newGame('plus', 2),
    hands: [
      [1, 2, 6],
      [5, 5, 5],
    ],
    pile: [4, 3, 6],
  };
  expect(take(game, [0, 2])).toBe(game);
  const drawn = draw(game);
  expect([drawn.hands[0], drawn.drawn, draw(drawn) === drawn]).toEqual([[1, 2, 6, 4], 3, true]);
  expect(take(drawn, [0, 1])).toBe(drawn);
  const taken = take(drawn, [0, 1, 3]);
  expect([taken.hands[0], taken.sevens, taken.turn, taken.last]).toEqual([
    [6],
    [1, 0],
    1,
    { player: 0, terms: [4, 2, 1] },
  ]);
  const kept = keep(draw(taken));
  expect([kept.hands[1].length, kept.turn, kept.last]).toEqual([4, 0, { player: 1, terms: null }]);
});

test('with a full hand a card has to go', () => {
  const game = draw({ ...newGame('plus', 2), hands: [[1, 1, 1, 1, 1], [5]] });
  expect(game.hands[0]).toHaveLength(LIMIT);
  expect([mustPutAway(game), keep(game) === game]).toEqual([true, true]);
  const next = putAway(game, 0);
  expect([next.hands[0].length, next.turn, next.used]).toEqual([LIMIT - 1, 1, [1]]);
});

/** The shortest way to pay, or keep. */
function play(game: Game, random: () => number): Game {
  const hand = game.hands[game.turn];
  const ways = Array.from({ length: 2 ** hand.length }, (_, bits) =>
    hand.flatMap((_, i) => (bits & (2 ** i) ? [i] : []))
  )
    .filter((places) =>
      makesSeven(
        game.rule,
        places.map((i) => hand[i])
      )
    )
    .sort((a, b) => a.length - b.length);
  return ways.length > 0
    ? take(game, ways[0])
    : mustPutAway(game)
      ? putAway(game, Math.floor(random() * hand.length))
      : keep(game);
}

test.each(['plus', 'both', 'fives'] as Rule[])('%s: every game ends, and no card gets lost', (rule) => {
  const random = seeded(6);
  for (const players of [2, 4]) {
    const wins = Array(players).fill(0);
    let turns = 0;
    for (let i = 0; i < 800; i++) {
      let game = newGame(rule, players, 0, random);
      while (game.winners.length === 0) {
        game = play(draw(game, random), random);
        turns++;
        expect(game.hands.flat().length + game.pile.length + game.used.length).toBe(48);
      }
      expect(sevensLeft(game)).toBeLessThan(players === 2 ? stackOf(rule) / 2 : 1);
      game.winners.forEach((p) => wins[p]++);
    }
    expect(turns / 800).toBeGreaterThan(6);
    expect(turns / 800).toBeLessThan(30);
    if (players === 2) expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.7);
  }
});
