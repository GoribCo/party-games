import type { Lang } from '@/i18n/strings';
import { lettersOf } from '@/games/shared/logic/words';
import { WORDS } from './words';

/** All words of a language, and which of them are one letter apart. A word is known by its number. */
export interface Net {
  words: string[];
  letters: string[][];
  /** For every word, the words that differ in one letter. */
  next: number[][];
}

const nets: Partial<Record<Lang, Net>> = {};

const differences = (a: string[], b: string[]) => a.reduce((sum, letter, i) => sum + Number(letter !== b[i]), 0);

/** Made once for each language, when it is needed. */
export function netOf(lang: Lang): Net {
  const known = nets[lang];
  if (known) return known;
  const words = WORDS[lang].trim().split(/\s+/);
  const letters = words.map((word) => lettersOf(word, lang));
  const next = letters.map((a) => letters.flatMap((b, j) => (differences(a, b) === 1 ? [j] : [])));
  return (nets[lang] = { words, letters, next });
}

/** How many steps every word is from this one. */
export function stepsFrom({ next }: Net, word: number): number[] {
  const steps = next.map(() => Infinity);
  steps[word] = 0;
  const queue = [word];
  for (const at of queue)
    for (const to of next[at])
      if (steps[to] === Infinity) {
        steps[to] = steps[at] + 1;
        queue.push(to);
      }
  return steps;
}

export interface Option {
  letter: string;
  word: number;
}

/** What can stand at this place of a word instead, in the order of the alphabet. */
export const optionsAt = ({ letters, next }: Net, word: number, place: number, lang: Lang): Option[] =>
  next[word]
    .filter((to) => letters[to][place] !== letters[word][place])
    .map((to) => ({ letter: letters[to][place], word: to }))
    .sort((a, b) => a.letter.localeCompare(b.letter, lang));

/** More letters than this are hard to look through. */
export const MOST_OPTIONS = 12;

/** The options to show at this place: all of them, or a selection from the whole alphabet with those that lead closer to the goal. */
export function choicesAt(net: Net, word: number, place: number, goal: number, lang: Lang): Option[] {
  const options = optionsAt(net, word, place, lang);
  if (options.length <= MOST_OPTIONS) return options;
  const steps = stepsFrom(net, goal);
  const closer = options.filter((o) => steps[o.word] < steps[word]).slice(0, MOST_OPTIONS);
  const rest = options.filter((o) => !closer.includes(o));
  const free = MOST_OPTIONS - closer.length;
  const some = Array.from({ length: free }, (_, i) => rest[Math.floor((i * rest.length) / free)]);
  return options.filter((o) => closer.includes(o) || some.includes(o));
}
