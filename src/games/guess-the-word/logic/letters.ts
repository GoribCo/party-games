import type { Lang } from '@/i18n/strings';
import { lettersOf } from '@/games/shared/logic/words';

/**
 * What a guess says about a letter: at the `right` place, somewhere else (`other`), or not in the word (`absent`).
 * `near` is for Bangla and Hindi: the right consonant at the right place, but with another vowel sign.
 */
export type Mark = 'right' | 'near' | 'other' | 'absent';

/** Whether letters of this language carry vowel signs. */
export const hasSigns = (lang: Lang) => lang === 'bn' || lang === 'hi';

/** Words with signs have fewer letters. */
export const minLetters = (lang: Lang) => (hasSigns(lang) ? 2 : 3);
export const MAX_LETTERS = 6;

/** Large and small letters are the same, and so are letters with and without an accent; only the Spanish ñ is a letter of its own. */
export function sameKey(letter: string, lang: Lang): string {
  const plain = letter.normalize('NFC').toLocaleLowerCase(lang);
  if (hasSigns(lang)) return plain.replace(/[\u200c\u200d]/g, '');
  return lang === 'es' && plain === 'ñ' ? plain : plain.normalize('NFD').replace(/\p{M}/gu, '');
}

const consonant = (key: string) => key[0];

/** The letters of a word that can be played, or null for anything else. */
export function readWord(text: string, lang: Lang): string[] | null {
  const word = text.trim().normalize('NFC');
  const letters = lettersOf(word, lang);
  return /^[\p{L}\p{M}\u200c\u200d]+$/u.test(word) &&
    letters.length >= minLetters(lang) &&
    letters.length <= MAX_LETTERS
    ? letters
    : null;
}

export function compare(guess: string[], secret: string[], lang: Lang): Mark[] {
  const g = guess.map((l) => sameKey(l, lang));
  const s = secret.map((l) => sameKey(l, lang));
  const marks: Mark[] = g.map((l, i) =>
    l === s[i] ? 'right' : hasSigns(lang) && consonant(l) === consonant(s[i]) ? 'near' : 'absent'
  );
  // every letter of the secret word explains one letter of the guess at most
  const free = s.filter((_, i) => marks[i] === 'absent');
  g.forEach((l, i) => {
    const at = marks[i] === 'absent' ? free.indexOf(l) : -1;
    if (at === -1) return;
    marks[i] = 'other';
    free.splice(at, 1);
  });
  return marks;
}
