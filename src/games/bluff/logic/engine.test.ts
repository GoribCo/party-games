import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { believe, doubt, newGame, put, TURNS_EACH, type Game } from './engine';

const start = (hands: number[][]): Game => ({ ...newGame(hands.length), hands });

test('a lie that is found out: the liar takes the pile', () => {
  let game = put(
    start([
      [1, 2, 3],
      [4, 5],
    ]),
    [0, 1],
    5
  );
  expect([game.hands[0], game.number, game.turn]).toEqual([[3], 5, 1]);
  expect(put(game, [0], 5)).toBe(game);
  game = doubt(game);
  expect([game.hands[0], game.turn, game.number, game.shown?.honest]).toEqual([[1, 2, 3], 1, null, false]);
});

test('a wrong doubt: the doubter takes the pile', () => {
  let game = believe(
    put(
      start([
        [5, 5, 1],
        [4, 6],
        [2, 2],
      ]),
      [0, 1],
      5
    )
  );
  game = doubt(put(game, [0], 1));
  expect([game.hands[1], game.turn]).toEqual([[4, 5, 5, 6], 2]);
  game = doubt(put(start([[3, 5], [4], [2]]), [0], 3));
  expect([game.hands[1], game.turn]).toEqual([[3, 4], 2]);
});

test('the last cards win if they are believed or true', () => {
  expect(believe(put(start([[1], [2, 3]]), [0], 4)).winners).toEqual([0]);
  expect(doubt(put(start([[4], [2, 3]]), [0], 4)).winners).toEqual([0]);
  expect(doubt(put(start([[1], [2, 3]]), [0], 4)).winners).toEqual([]);
});

test('every game ends, no card is lost, and mostly somebody gets rid of all cards', () => {
  const random = seeded(21);
  for (const players of [2, 3, 4]) {
    let [byCards, turns] = [0, 0];
    const wins = Array(players).fill(0);
    for (let i = 0; i < 1500; i++) {
      let game = newGame(players, 0, random);
      const all = game.hands.flat().length;
      while (game.winners.length === 0) {
        if (game.claim)
          game = game.hands[game.claim.player].length === 0 || random() < 0.35 ? doubt(game) : believe(game);
        if (game.winners.length > 0) break;
        const hand = game.hands[game.turn];
        const number = game.number ?? hand[Math.floor(random() * hand.length)];
        const honest = hand.flatMap((c, k) => (c === number ? [k] : [])).slice(0, 3);
        game = put(game, honest.length > 0 ? honest : [Math.floor(random() * hand.length)], number);
        expect(game.hands.flat().length + game.under.length + (game.claim?.cards.length ?? 0)).toBe(all);
      }
      if (game.winners.some((p) => game.hands[p].length === 0)) byCards++;
      expect(game.turns).toBeLessThanOrEqual(TURNS_EACH * players);
      turns += game.turns;
      game.winners.forEach((p) => wins[p]++);
    }
    expect(byCards).toBeGreaterThan(1200);
    expect(turns / 1500 / players).toBeLessThan(13);
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.4);
  }
});
