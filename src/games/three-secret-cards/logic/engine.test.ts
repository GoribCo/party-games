import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { choose, COUNTS, draw, newGame, total } from './engine';

test('the drawn card is swapped or thrown away', () => {
  const start = {
    ...newGame(3, 2),
    hands: [
      [1, 2, 3],
      [4, 5, 6],
    ],
    pile: [9, 1, 7, 7],
  };
  expect(choose(start, 0)).toBe(start);
  let game = choose(draw(start), 1);
  expect([game.hands[0], game.last, game.turn]).toEqual([[1, 9, 3], { player: 0, thrown: 2, place: 1 }, 1]);
  game = choose(draw(game), null);
  expect([game.hands[1], game.last, game.round]).toEqual([[4, 5, 6], { player: 1, thrown: 1, place: null }, 1]);
});

test.each([...COUNTS])('with %i cards every game ends, and remembering well wins more often', (cards) => {
  const random = seeded(17);
  for (const players of [2, 4]) {
    const wins = Array(players).fill(0);
    for (let i = 0; i < 2000; i++) {
      let game = newGame(cards, players, i % players, random);
      const known = Array(cards).fill(5.5);
      while (game.winners.length === 0) {
        game = draw(game);
        const low = known.indexOf(Math.min(...known));
        const place = game.turn > 0 ? Math.floor(random() * (cards + 1)) : game.drawn! > known[low] ? low : cards;
        if (game.turn === 0 && place < cards) known[place] = game.drawn;
        game = choose(game, place < cards ? place : null);
      }
      expect(game.hands.every((h) => h.length === cards)).toBe(true);
      expect(total(game.hands[game.winners[0]])).toBe(Math.max(...game.hands.map(total)));
      game.winners.forEach((p) => wins[p]++);
    }
    expect(wins[0]).toBeGreaterThan(Math.max(...wins.slice(1)) * 1.5);
  }
});
