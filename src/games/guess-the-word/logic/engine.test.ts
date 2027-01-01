import { expect, test } from 'vitest';
import { LANGUAGES, type Lang } from '@/i18n/strings';
import { seeded } from '@/games/shared/logic/testRandom';
import { lettersOf } from '@/games/shared/logic/words';
import { canHint, choose, chooserOf, goodWords, guess, hint, MAX_PLAYERS, newGame, next, TRIES } from './engine';
import { compare, readWord } from './letters';

const marks = (g: string, s: string, lang: Lang = 'en') =>
  compare(lettersOf(g, lang), lettersOf(s, lang), lang)
    .map((m) => ({ right: 'R', near: 'n', other: 'o', absent: '-' })[m])
    .join('');

test('marks: right place, other place, and each letter counted once', () => {
  expect(marks('table', 'table')).toBe('RRRRR');
  expect(marks('least', 'table')).toBe('ooo-o');
  expect(marks('eerie', 'three')).toBe('o-R-R');
  expect(marks('alloy', 'label')).toBe('ooo--');
});

test('accents and large letters do not matter, but ñ is a letter of its own', () => {
  expect(marks('LEON', 'león', 'es')).toBe('RRRR');
  expect(marks('maca', 'maçã', 'pt')).toBe('RRRR');
  expect(marks('pina', 'piña', 'es')).toBe('RR-R');
  expect(marks('piña', 'pina', 'pt')).toBe('RRRR');
});

test('Bangla and Hindi: a letter keeps its signs, and the right consonant with another sign is near', () => {
  expect(lettersOf('বিড়াল', 'bn')).toHaveLength(3);
  expect(marks('বড়াল', 'বিড়াল', 'bn')).toBe('nRR');
  expect(marks('কলম', 'মলাট', 'bn')).toBe('-no');
  expect(marks('कमल', 'कलम', 'hi')).toBe('Roo');
});

test('only whole words of the right length', () => {
  expect(readWord(' Cat ', 'en')).toEqual(['C', 'a', 't']);
  for (const no of ['', 'ab', 'ice cream', 'x-ray', 'abc1', 'elephant']) expect(readWord(no, 'en')).toBeNull();
});

test('friends: the player before chooses; the fewer tries, the more points', () => {
  let game = newGame({ rule: 'friends' }, 'en', 2, 0, seeded(1));
  expect([game.phase, chooserOf(game)]).toEqual(['choose', 1]);
  expect(choose(game, 'no way')).toBe(game);
  game = choose(game, 'Tiger');
  expect(guess(game, 'cat')).toBe(game);
  game = guess(guess(game, 'river'), 'tiger');
  expect([game.phase, game.solved, game.scores]).toEqual(['shown', true, [5, 0]]);
  game = choose(next(game), 'moon');
  expect(game.turn).toBe(1);
  for (let i = 0; i < TRIES; i++) game = guess(game, 'cake');
  expect([game.phase, game.solved, game.scores]).toEqual(['shown', false, [5, 0]]);
  expect(next(game).phase).toBe('over');
});

test('a hint costs a try and always leaves something to find', () => {
  let game = choose(newGame({ rule: 'friends' }, 'en', 2), 'cat');
  game = hint(game);
  expect(game.rows).toEqual([{ letters: ['c', '', ''], marks: ['right', null, null] }]);
  game = hint(game);
  expect([game.rows.length, canHint(game)]).toEqual([2, false]);
  expect(hint(game)).toBe(game);
  expect(guess(game, 'cat').scores).toEqual([4, 0]);
});

test('the phone has enough words in every language', () => {
  for (const lang of Object.keys(LANGUAGES) as Lang[]) {
    const words = goodWords(lang);
    expect(words.length, lang).toBeGreaterThan(8 * MAX_PLAYERS);
    const game = newGame({ rule: 'phone' }, lang, MAX_PLAYERS, 2, seeded(5));
    expect([game.phase, game.secret]).toEqual(['guess', game.words[2]]);
    expect(guess(game, game.secret.join('')).scores[2]).toBe(TRIES);
  }
  expect(newGame({ rule: 'friends' }, 'en', 1).phase).toBe('guess');
});
