import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { newGame, ROUNDS, turnCards } from './engine';

test('the highest card takes all, and equal cards are turned again', () => {
  let game = { ...newGame(7, 3), pile: [4, 9, 9, 2, 5, 1, 2, 3] };
  game = turnCards(game);
  expect([game.taker, game.playing, game.stake, game.played]).toEqual([null, [1, 2], 3, 0]);
  game = turnCards(game);
  expect([game.cards, game.taker, game.won, game.stake]).toEqual([[null, 2, 5], 2, [0, 0, 5], 0]);
  expect(turnCards(game).won).toEqual([0, 0, 8]);
});

test('every game ends, and everybody wins equally often', () => {
  const random = seeded(3);
  for (const rounds of ROUNDS)
    for (const players of [2, 4]) {
      const wins = Array(players).fill(0);
      for (let i = 0; i < 2000; i++) {
        let game = newGame(rounds, players, random);
        let turns = 0;
        while (game.winners.length === 0) {
          game = turnCards(game, random);
          turns++;
        }
        expect(turns).toBeLessThan(rounds * 3);
        expect(game.won.reduce((a, b) => a + b)).toBeGreaterThanOrEqual(rounds * players);
        game.winners.forEach((p) => wins[p]++);
      }
      expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.2);
    }
});
