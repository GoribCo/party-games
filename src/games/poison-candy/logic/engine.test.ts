import { describe, expect, test } from 'vitest';
import * as e from './engine';

const config = (players: number, rule: e.Rule = 'secret', candies = 12): e.GameConfig => ({
  rule,
  candies,
  names: Array(players).fill(''),
});
/** A game in which each player has chosen a poison. */
const chosen = (...poisons: e.Candy[]) => poisons.reduce(e.choosePoison, e.newGame(config(poisons.length)));

/** The same numbers every time, so a failing game can be repeated. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

test('everyone chooses a poison in turn before anyone takes a candy', () => {
  let game = e.newGame(config(2));
  expect(e.nextChooser(game)).toBe(0);
  expect(e.takeCandy(game, 3)).toBe(game);
  game = e.choosePoison(game, 3);
  expect(e.nextChooser(game)).toBe(1);
  game = e.choosePoison(game, 5);
  expect(e.nextChooser(game)).toBeNull();
  expect(e.choosePoison(game, 6)).toBe(game);
  expect(game.poisons).toEqual([3, 5]);
});

test('a candy that is not there cannot be chosen or taken, and none can be taken twice', () => {
  const fresh = e.newGame(config(2));
  expect(e.choosePoison(fresh, 12)).toBe(fresh);
  const game = e.takeCandy(chosen(3, 5), 0);
  expect(e.takeCandy(game, 0)).toBe(game);
  expect(e.takeCandy(game, 12)).toBe(game);
});

test('a good candy passes the turn, a poison ends a game of two', () => {
  let game = e.takeCandy(chosen(3, 5), 0);
  expect(game).toMatchObject({ turn: 1, out: [] });
  game = e.takeCandy(game, 3);
  expect(e.isOver(game)).toBe(true);
  expect(e.ranking(game)).toEqual([0, 1]);
  expect(e.poisonersOf(game, e.poisonTakenBy(game, 1)!)).toEqual([0]);
  expect(e.takeCandy(game, 6)).toBe(game);
});

test('your own poison puts you out as well', () => {
  const game = e.takeCandy(chosen(3, 5), 3);
  expect(game.out).toEqual([0]);
  expect(e.poisonersOf(game, 3)).toEqual([0]);
});

test('players who are out are skipped, and the last one out is second', () => {
  let game = e.takeCandy(chosen(1, 2, 3), 0);
  game = e.takeCandy(game, 1); // player 1 is out
  expect(game.turn).toBe(2);
  game = e.takeCandy(game, 4);
  expect(game.turn).toBe(0);
  game = e.takeCandy(e.takeCandy(game, 5), 2); // player 2 is out
  expect(e.isOver(game)).toBe(true);
  expect(e.ranking(game)).toEqual([0, 2, 1]);
});

test('when players chose the same candy, those left after the last poison win together', () => {
  const game = e.takeCandy(chosen(4, 4, 4), 4);
  expect(e.isOver(game)).toBe(true);
  expect(e.playersLeft(game)).toEqual([1, 2]);
  expect(e.poisonersOf(game, 4)).toEqual([0, 1, 2]);
});

test('the hidden game has one poison fewer than players, all in different places, and nobody to blame', () => {
  const game = e.newGame(config(6, 'hidden'), 2, seeded(7));
  expect(game.turn).toBe(2);
  expect(e.nextChooser(game)).toBeNull();
  expect(new Set(game.poisons).size).toBe(5);
  expect(game.poisons.every((c) => c >= 0 && c < 12)).toBe(true);
  expect(e.poisonersOf(game, game.poisons[0])).toEqual([]);
});

describe.each(['secret', 'hidden'] as const)('random %s games', (rule) => {
  test.each([2, 3, 4, 5, 6])('with %i players always end with a winner', (players) => {
    for (let seed = 1; seed <= 200; seed++) {
      const random = seeded(seed);
      const anyOf = (candies: e.Candy[]) => candies[Math.floor(random() * candies.length)];
      let game = e.newGame(config(players, rule), seed % players, random);
      while (e.nextChooser(game) !== null) game = e.choosePoison(game, anyOf([...game.takenBy.keys()]));
      let turns = 0;
      while (!e.isOver(game)) {
        const before = game;
        game = e.takeCandy(game, anyOf([...game.takenBy.keys()].filter((c) => game.takenBy[c] === null)));
        expect(game).not.toBe(before);
        expect(++turns).toBeLessThanOrEqual(12);
      }
      expect(e.playersLeft(game).length).toBeGreaterThanOrEqual(1);
      if (rule === 'hidden') expect(e.playersLeft(game)).toHaveLength(1);
      expect([...e.ranking(game)].sort()).toEqual([...Array(players).keys()]);
    }
  });
});
