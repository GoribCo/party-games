import { expect, test } from 'vitest';
import { LANGUAGES, type Lang } from '@/i18n/strings';
import { seeded } from '@/games/shared/logic/testRandom';
import { wordAt, WORD_COUNT } from '@/games/shared/logic/words';
import { artistOf, draw, judge, MAX_PLAYERS, newGame, toName, wordToDraw, WORDS, type Game } from './engine';

test('every word is there in all languages, and only once', () => {
  for (const code of Object.keys(LANGUAGES) as Lang[]) {
    const words = Array.from({ length: WORD_COUNT }, (_, i) => wordAt(i, code));
    expect(words.every((w) => w.trim() === w && w.length > 0)).toBe(true);
    expect(new Set(words).size).toBe(WORD_COUNT);
  }
  expect(WORD_COUNT).toBeGreaterThanOrEqual(MAX_PLAYERS * Math.max(...WORDS));
});

/** Every drawing is a single dot at the number of its word. */
function drawAll(game: Game): Game {
  while (game.phase === 'draw') game = draw(game, [[{ x: wordToDraw(game), y: 0 }]]);
  return game;
}

test('everybody draws words of their own, and gets the right drawing back', () => {
  for (const rule of ['own', 'pass'] as const) {
    let game = newGame({ rule, words: 8 }, 3, 1, seeded(3));
    expect(new Set(game.words.flat()).size).toBe(24);
    expect(judge(game, true)).toBe(game);
    game = drawAll(game);
    expect([game.phase, game.turn, game.step]).toEqual(['recall', 1, 0]);
    const seen: number[] = [];
    while (game.phase === 'recall') {
      const { word, drawing } = toName(game);
      expect(drawing[0][0].x).toBe(word);
      expect(artistOf(game)).toBe(rule === 'own' ? game.turn : (game.turn + 2) % 3);
      seen.push(word);
      game = judge(game, game.turn === 1);
    }
    expect(new Set(seen).size).toBe(24);
    expect([game.phase, game.scores]).toEqual(['over', rule === 'own' ? [0, 8, 0] : [8, 8, 0]]);
    expect(draw(game, [])).toBe(game);
  }
});

test('one player remembers their own drawings', () => {
  const game = drawAll(newGame({ rule: 'pass', words: 12 }, 1, 0, seeded(1)));
  expect(artistOf(game)).toBe(0);
  expect(judge(game, true).scores).toEqual([1]);
});
