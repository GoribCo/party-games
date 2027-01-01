import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import {
  defaultConfig,
  finish,
  hide,
  newGame,
  nextRound,
  PICTURES,
  put,
  ranking,
  rightPlaces,
  show,
  SIZES,
  takePhone,
  winners,
  type Game,
} from './engine';

const config = (players: number, size = 6, rounds = 3) => ({
  ...defaultConfig(),
  size,
  rounds,
  names: Array(players).fill(''),
});
const fill = (game: Game, pictures: number[]) => pictures.reduce((g, picture, place) => put(g, place, picture), game);

test('every table has different pictures', () => {
  for (const size of SIZES) {
    const { table } = newGame(config(2, size), 0, seeded(size));
    expect(new Set(table).size).toBe(size);
    expect(Math.max(...table)).toBeLessThan(PICTURES);
  }
});

test('everybody looks, then one after the other puts the pictures back', () => {
  let game = newGame(config(2), 1, seeded(1));
  expect(hide(game)).toBe(game);
  game = hide(show(game));
  expect([game.phase, game.turn]).toEqual(['pass', 1]);
  expect(put(game, 0, 3)).toBe(game);
  game = takePhone(game);
  expect(finish(game)).toBe(game);
  game = finish(fill(game, game.table));
  expect([game.phase, game.turn, game.scores]).toEqual(['pass', 0, [0, 0]]);
  // two pictures the wrong way round
  const [a, b, ...rest] = game.table;
  game = finish(fill(takePhone(game), [b, a, ...rest]));
  expect([game.phase, game.scores]).toEqual(['shown', [4, 6]]);
  expect(rightPlaces(game, 0)).toBe(4);
  const next = nextRound(game, seeded(2));
  expect([next.phase, next.round, next.starter, next.turn]).toEqual(['ready', 2, 0, 0]);
  expect(next.answers.flat().every((p) => p === null)).toBe(true);
});

test('a picture lies in one place only and can be taken away', () => {
  let game = takePhone(hide(show(newGame(config(2), 0, seeded(3)))));
  game = put(put(game, 0, 5), 2, 5);
  expect(game.answers[0].slice(0, 3)).toEqual([null, null, 5]);
  expect(put(game, 2, 5)).toBe(game);
  expect(put(game, 6, 1)).toBe(game);
  expect(put(game, 2, null).answers[0][2]).toBeNull();
});

test('alone, nobody has to pass the phone', () => {
  let game = hide(show(newGame(config(1, 6, 1), 0, seeded(4))));
  expect(game.phase).toBe('place');
  game = nextRound(finish(fill(game, game.table)));
  expect([game.phase, game.scores, winners(game)]).toEqual(['over', [6], [0]]);
});

test('games end after their rounds, and the points add up', () => {
  for (let seed = 1; seed <= 60; seed++) {
    const random = seeded(seed);
    const players = 1 + (seed % 6);
    let game = newGame(config(players, seed % 2 ? 6 : 9, 1 + (seed % 5)), seed % players, random);
    const right = Array(players).fill(0);
    let steps = 0;
    while (game.phase !== 'over') {
      expect(++steps).toBeLessThan(200);
      if (game.phase === 'ready') game = show(game);
      else if (game.phase === 'look') game = hide(game);
      else if (game.phase === 'pass') game = takePhone(game);
      else if (game.phase === 'place')
        game = finish(
          fill(
            game,
            [...game.table].sort(() => random() - 0.5)
          )
        );
      else {
        right.forEach((n, p) => (right[p] = n + rightPlaces(game, p)));
        game = nextRound(game, random);
      }
    }
    expect(game.scores).toEqual(right);
    expect(game.scores[ranking(game)[0]]).toBe(Math.max(...right));
    expect(winners(game).length).toBeGreaterThan(0);
  }
});
