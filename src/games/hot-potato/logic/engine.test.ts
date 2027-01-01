import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { TEXTS } from '../texts';
import {
  bang,
  fuse,
  goOn,
  HEARTS,
  isOut,
  light,
  LONGEST,
  newGame,
  otherTopic,
  pass,
  roundOf,
  ROUNDS,
  SHORTEST,
  winnersOf,
  type Rule,
} from './engine';

test('the phone goes round while the fuse burns, and skips who is out', () => {
  const ready = newGame('out', 3, 10);
  expect(pass(ready)).toBe(ready);
  expect(bang(ready)).toBe(ready);
  const game = light(ready);
  expect([pass(game).holder, pass(pass(pass(game))).holder]).toEqual([1, 0]);
  expect(pass({ ...game, bangs: [0, HEARTS, 0] }).holder).toBe(2);
});

test('a bang costs a heart; the next potato has a new topic and starts with somebody who is in', () => {
  const one = bang(light(newGame('out', 3, 10)));
  expect([one.bangs, one.phase, roundOf(one)]).toEqual([[1, 0, 0], 'bang', 1]);
  const next = goOn(one);
  expect([next.holder, next.topic, next.phase, roundOf(next)]).toEqual([0, 1, 'ready', 2]);
  const out = goOn(bang(light(next)));
  expect([isOut(out, 0), out.holder]).toEqual([true, 1]);
  expect(otherTopic(out).topic).toBe(3);
});

test.each([
  ['out', 2],
  ['out', 8],
  ['stay', 3],
  ['stay', 8],
] as [Rule, number][])('%s with %i players always ends with a winner', (rule, players) => {
  const random = seeded(3);
  for (let i = 0; i < 300; i++) {
    let game = newGame(rule, players, 10, i % players, random);
    while (game.phase !== 'over') {
      game = light(goOn(game));
      for (let n = Math.floor(random() * 20); n > 0; n--) game = pass(game);
      expect(isOut(game, game.holder)).toBe(false);
      game = bang(game);
    }
    const winners = winnersOf(game);
    if (rule === 'out') expect(winners).toHaveLength(1);
    else expect([roundOf(game), winners.length > 0]).toEqual([ROUNDS, true]);
  }
});

test('the fuse is never too short or too long, and every language has the same number of topics, none twice', () => {
  expect([fuse(() => 0), fuse(() => 1)]).toEqual([SHORTEST, LONGEST]);
  for (const { topics } of Object.values(TEXTS))
    expect([topics.length, new Set(topics).size]).toEqual([TEXTS.en.topics.length, TEXTS.en.topics.length]);
});
