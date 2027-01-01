import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { ask, endTurn, newGame, type Game } from './engine';

const base = (hands: number[][], pile: number[]): Game => ({ ...newGame(hands.length), hands, pile });

test('all cards of the number are given, and the player goes on', () => {
  let game = base(
    [
      [2, 2, 5],
      [2, 3, 5],
    ],
    [1, 3]
  );
  expect(ask(game, 1, 3)).toBe(game);
  game = ask(game, 1, 2);
  expect([game.hands, game.done, game.asks.length]).toEqual([
    [
      [2, 2, 2, 5],
      [3, 5],
    ],
    false,
    1,
  ]);
  game = ask(
    {
      ...game,
      hands: [
        [2, 2, 2, 5],
        [2, 3],
      ],
    },
    1,
    2
  );
  expect([game.sets[0], game.hands[0]]).toEqual([[2], [5]]);
});

test('without a card from the other one, the player draws and the turn is over', () => {
  let game = ask(
    base(
      [
        [2, 5],
        [3, 4],
      ],
      [1, 3]
    ),
    1,
    5
  );
  expect([game.hands[0], game.drawn, game.done]).toEqual([[1, 2, 5], 1, true]);
  game = endTurn(game);
  expect([game.turn, game.drawn, game.asks]).toEqual([1, null, []]);
});

test('every game ends with all sets laid down', () => {
  const random = seeded(23);
  for (const players of [2, 3, 4]) {
    const wins = Array(players).fill(0);
    let turns = 0;
    for (let i = 0; i < 1000; i++) {
      let game = newGame(players, 0, random);
      let n = 0;
      while (game.winners.length === 0) {
        if (game.done) {
          game = endTurn(game);
          turns++;
          expect(++n).toBeLessThan(400);
          continue;
        }
        const hand = game.hands[game.turn];
        const others = game.hands.flatMap((h, p) => (p !== game.turn && h.length > 0 ? [p] : []));
        expect(others.length).toBeGreaterThan(0);
        game = ask(game, others[Math.floor(random() * others.length)], hand[Math.floor(random() * hand.length)]);
      }
      expect(game.sets.flat()).toHaveLength({ 2: 6, 3: 7, 4: 8 }[players]!);
      game.winners.forEach((p) => wins[p]++);
    }
    expect(turns / 1000 / players).toBeLessThan(14);
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.5);
  }
});
