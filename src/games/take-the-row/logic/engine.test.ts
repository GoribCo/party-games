import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { fits, mustSwap, newGame, play, type Game } from './engine';

/** Takes a row if possible, and does not leave one open for the next player if there is another way. */
function clever(game: Game): number {
  const hand = game.hands[game.turn];
  const count = (i: number) => game.rows[hand[i].color]?.filter(Boolean).length ?? 0;
  const able = hand.flatMap((c, i) => (mustSwap(game) || fits(game, c) ? [i] : []));
  return able.find((i) => count(i) === 3) ?? able.find((i) => count(i) === 1) ?? able[0];
}

test('the fourth card takes the row', () => {
  const card = (value: number) => ({ color: 1, value });
  let game: Game = {
    ...newGame(2),
    hands: [
      [card(1), card(4)],
      [card(3), card(3)],
    ],
  };
  game = play(game, 0);
  expect([game.rows[1], game.last?.how, game.turn]).toEqual([[true, true, false, false], 'put', 1]);
  game = play(play(game, 0), 1);
  expect([game.taken, game.last?.how, game.rows[1]]).toEqual([[1, 0], 'took', [false, true, false, false]]);
});

test('every game ends with all eight rows taken, and thinking helps', () => {
  const random = seeded(7);
  for (const players of [2, 3, 4]) {
    const wins = Array(players).fill(0);
    for (let i = 0; i < 1000; i++) {
      let game = newGame(players, i % players, random);
      let turns = 0;
      while (game.winners.length === 0) {
        const hand = game.hands[game.turn];
        const able = hand.flatMap((c, k) => (mustSwap(game) || fits(game, c) ? [k] : []));
        const next = play(game, game.turn === 0 ? clever(game) : able[Math.floor(random() * able.length)]);
        // one check in a plain if: this runs some hundred thousand times
        if (next === game || ++turns >= 120) throw new Error(`stuck after ${turns} turns`);
        game = next;
      }
      expect(game.taken.reduce((a, b) => a + b)).toBe(8);
      game.winners.forEach((p) => wins[p]++);
    }
    expect(wins[0]).toBeGreaterThan(Math.max(...wins.slice(1)) * 1.15);
  }
});
