import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { effect, HIGHEST, newGame, play, type Game } from './engine';

test('a card steals a pile, takes from the table, or stays there', () => {
  let game: Game = {
    ...newGame(2),
    table: [1, 4],
    hands: [
      [4, 2, 8],
      [4, 5, 6],
    ],
    pile: [7, 7, 7, 7],
  };
  game = play(game, 0);
  expect([game.table, game.piles[0], game.last?.how]).toEqual([[1], [4, 4], 'took']);
  expect(effect(game, 4)).toEqual({ how: 'stole', from: 0 });
  game = play(game, 0);
  expect([game.piles, game.last?.count]).toEqual([[[], [4, 4, 4]], 3]);
  game = play(game, 1);
  expect([game.table, game.last?.how]).toEqual([[1, 2], 'left']);
});

test('no card is lost, every game ends, and choosing well helps', () => {
  const random = seeded(11);
  const order = { stole: 0, took: 1, left: 2 };
  for (const players of [2, 3, 4]) {
    const wins = Array(players).fill(0);
    for (let i = 0; i < 1500; i++) {
      let game = newGame(players, i % players, random);
      while (game.winners.length === 0) {
        const hand = game.hands[game.turn];
        const index =
          game.turn === 0
            ? hand.indexOf([...hand].sort((a, b) => order[effect(game, a).how] - order[effect(game, b).how])[0])
            : Math.floor(random() * hand.length);
        game = play(game, index);
        expect(game.pile.length + game.table.length + game.hands.flat().length + game.piles.flat().length).toBe(
          HIGHEST * 4
        );
      }
      game.winners.forEach((p) => wins[p]++);
    }
    expect(wins[0]).toBeGreaterThan(Math.max(...wins.slice(1)) * 1.3);
  }
});

test('whoever starts has no great advantage', () => {
  const random = seeded(12);
  const wins = [0, 0];
  for (let i = 0; i < 4000; i++) {
    let game = newGame(2, 0, random);
    while (game.winners.length === 0) {
      const hand = game.hands[game.turn];
      const useful = hand.findIndex((c) => effect(game, c).how !== 'left');
      game = play(game, Math.max(0, useful));
    }
    game.winners.forEach((p) => wins[p]++);
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.4);
});
