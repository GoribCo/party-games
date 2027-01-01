import { expect, test } from 'vitest';
import type { Lang } from '@/i18n/strings';
import { seeded } from '@/games/shared/logic/testRandom';
import { climb, hintFor, ladderOf, MAX_ROUNDS, newGame, STEPS, stepsLeft, wordNow, type Game } from './engine';
import { choicesAt, MOST_OPTIONS, netOf, optionsAt, stepsFrom } from './net';

const LANGS: Lang[] = ['en', 'bn', 'es', 'pt', 'hi'];
const at = (lang: Lang, word: string) => netOf(lang).words.indexOf(word);
const words = (game: Game, player = 0) => ladderOf(game, player).way.map((w) => netOf(game.lang).words[w]);

test.each(LANGS)('%s: every word comes once, has the same length, and can be reached from every other', (lang) => {
  const net = netOf(lang);
  expect(net.words.length).toBeGreaterThan(200);
  expect(new Set(net.words).size).toBe(net.words.length);
  expect(net.words).toEqual(net.words.map((word) => word.normalize('NFC')));
  expect(new Set(net.letters.map((l) => l.length))).toEqual(new Set([lang === 'bn' || lang === 'hi' ? 2 : 4]));
  expect(Math.max(...stepsFrom(net, 0))).toBeLessThan(Infinity);
});

test.each(LANGS)('%s: ladders are as long as asked for', (lang) => {
  const random = seeded(8);
  for (const steps of STEPS)
    for (let i = 0; i < 30; i++) {
      const game = newGame({ rule: 'race', steps }, 4, lang, 0, random);
      expect(game.ladders.map((ladder) => stepsLeft(game, ladder))).toEqual(Array(4).fill(steps));
      expect(new Set(game.ladders.flatMap(({ goal, way }) => [goal, ...way])).size).toBe(8);
    }
});

test('from cold to warm: only one letter at a time, and only words', () => {
  let game: Game = {
    ...newGame({ rule: 'together', steps: 4 }, 2, 'en'),
    ladders: [{ goal: at('en', 'warm'), way: [at('en', 'cold')] }],
  };
  expect(climb(game, at('en', 'warm'))).toBe(game);
  expect(climb(game, at('en', 'cold'))).toBe(game);
  for (const word of ['cord', 'word', 'ward', 'warm']) {
    expect(game.over).toBe(false);
    game = climb(game, at('en', word));
  }
  expect([words(game), game.over, game.winners]).toEqual([['cold', 'cord', 'word', 'ward', 'warm'], true, [0, 1]]);
  expect(climb(game, at('en', 'ward'))).toBe(game);
});

test('the letters that fit at a place, in the order of the alphabet', () => {
  const net = netOf('en');
  const options = optionsAt(net, at('en', 'cold'), 0, 'en');
  expect(options.map(({ word }) => net.words[word])).toEqual(['bold', 'fold', 'gold', 'hold', 'sold', 'told']);
  expect(options.map(({ letter }) => letter).join('')).toBe('bfghst');
});

test('of many letters only some are shown, and always one that leads closer', () => {
  const net = netOf('bn');
  let cut = 0;
  for (let goal = 0; goal < net.words.length; goal += 7) {
    const steps = stepsFrom(net, goal);
    net.words.forEach((_, word) =>
      [0, 1].forEach((place) => {
        const all = optionsAt(net, word, place, 'bn');
        const some = choicesAt(net, word, place, goal, 'bn');
        expect(some.length).toBe(Math.min(MOST_OPTIONS, all.length));
        if (all.length > some.length) cut++;
        if (all.some((o) => steps[o.word] < steps[word]))
          expect(some.some((o) => steps[o.word] < steps[word])).toBe(true);
      })
    );
  }
  expect(cut).toBeGreaterThan(0);
});

test('a hint always leads closer', () => {
  const random = seeded(4);
  for (const lang of LANGS) {
    let game = newGame({ rule: 'together', steps: 5 }, 1, lang, 0, random);
    for (let i = 5; i > 0; i--) {
      const ladder = ladderOf(game, 0);
      expect(stepsLeft(game, ladder)).toBe(i);
      const steps = stepsFrom(netOf(lang), ladder.goal);
      const best = optionsAt(netOf(lang), wordNow(ladder), hintFor(game), lang).sort(
        (a, b) => steps[a.word] - steps[b.word]
      )[0];
      game = climb(game, best.word);
    }
    expect(game.over).toBe(true);
  }
});

test('a race: the round is finished, ends at the latest after the last one, and is fair', () => {
  const random = seeded(6);
  const wins = [0, 0, 0];
  for (let i = 0; i < 600; i++) {
    let game = newGame({ rule: 'race', steps: 3 }, 3, LANGS[i % 5], 0, random);
    while (!game.over) {
      const ladder = ladderOf(game, game.turn);
      const steps = stepsFrom(netOf(game.lang), ladder.goal);
      const next = netOf(game.lang).next[wordNow(ladder)];
      // a good step half of the time
      game = climb(
        game,
        random() < 0.5
          ? next.find((to) => steps[to] < steps[wordNow(ladder)])!
          : next[Math.floor(random() * next.length)]
      );
    }
    expect(game.turns % 3).toBe(0);
    expect(game.turns).toBeLessThanOrEqual(MAX_ROUNDS * 3);
    game.winners.forEach((p) => wins[p]++);
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.25);
});
