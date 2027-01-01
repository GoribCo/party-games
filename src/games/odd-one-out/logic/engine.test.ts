import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { wordAt } from '@/games/shared/logic/words';
import {
  accuse,
  GUESSES,
  guessWord,
  lookerOf,
  looked,
  newGame,
  nextRound,
  ROUNDS,
  wordOf,
  type Game,
  type Rule,
} from './engine';
import { KINDS, WORDS } from './words';

const seen = (game: Game) => game.scores.reduce((g) => looked(g), game);

test('every word is in the shared list, once, and every kind has enough of them', () => {
  const all = KINDS.flatMap((kind) => WORDS[kind]);
  expect(all.every((i) => i !== undefined)).toBe(true);
  expect(new Set(all).size).toBe(all.length);
  for (const kind of KINDS) expect(WORDS[kind].length).toBeGreaterThanOrEqual(GUESSES);
  expect(KINDS.length).toBeGreaterThanOrEqual(Math.max(...ROUNDS));
  // two words that read the same in some language would give the odd one away
  for (const kind of KINDS)
    for (const lang of ['en', 'bn', 'es', 'pt', 'hi'] as const)
      expect(new Set(WORDS[kind].map((i) => wordAt(i, lang))).size, lang + kind).toBe(WORDS[kind].length);
});

test.each(['blank', 'other'] as Rule[])(
  '%s: everybody looks once, and only the odd one sees something else',
  (rule) => {
    const random = seeded(4);
    for (let i = 0; i < 200; i++) {
      let game = newGame(rule, 3, 3 + (i % 6), random);
      const { word, decoy, odd, choices } = game.round;
      expect([word !== decoy, choices.includes(word), new Set(choices).size]).toEqual([true, true, GUESSES]);
      const lookers: number[] = [];
      while (game.phase === 'look') {
        const p = lookerOf(game);
        lookers.push(p);
        expect(wordOf(game, p)).toBe(p !== odd ? word : rule === 'blank' ? null : decoy);
        game = looked(game);
      }
      expect(new Set(lookers).size).toBe(game.scores.length);
    }
  }
);

test('points: 2 for hiding, 1 for finding the word, or 1 for everybody else', () => {
  const game = seen(newGame('blank', 3, 4, seeded(1)));
  const { odd, word, choices } = game.round;
  const points = (n: number, others: number) => [0, 1, 2, 3].map((p) => (p === odd ? n : others));
  expect(accuse(game, (odd + 1) % 4).scores).toEqual(points(2, 0));
  const found = accuse(game, odd);
  expect([found.phase, found.scores]).toEqual(['guess', points(0, 0)]);
  expect(guessWord(found, word).scores).toEqual(points(1, 0));
  expect(
    guessWord(
      found,
      choices.find((w) => w !== word)!
    ).scores
  ).toEqual(points(0, 1));
  const other = seen(newGame('other', 3, 4, seeded(1)));
  expect(accuse(other, other.round.odd).phase).toBe('shown');
});

test('the game ends after its rounds, and the odd one and the first change by chance', () => {
  const random = seeded(2);
  const odd = Array(4).fill(0);
  const same = [0, 0];
  for (let i = 0; i < 500; i++) {
    let game = newGame('blank', 8, 4, random);
    const kinds = new Set<string>();
    while (game.phase !== 'over') {
      kinds.add(game.round.kind);
      odd[game.round.odd]++;
      same[game.round.odd === game.round.first ? 1 : 0]++;
      game = nextRound(guessWord(accuse(seen(game), Math.floor(random() * 4)), game.round.word), random);
    }
    expect([game.played, kinds.size]).toEqual([8, 8]);
  }
  expect(Math.max(...odd) / Math.min(...odd)).toBeLessThan(1.15);
  expect(same[1] / (same[0] + same[1])).toBeCloseTo(0.25, 1);
});
