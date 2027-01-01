import type { Lang } from '@/i18n/strings';
import { shuffle } from '@/games/shared/logic/shuffle';
import { lettersOf, WORD_COUNT, wordAt } from '@/games/shared/logic/words';
import { compare, hasSigns, readWord, type Mark } from './letters';

/** `friends`: the player before you chooses your word. `phone`: the phone does. */
export type Rule = 'friends' | 'phone';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** A guess, or a hint, which shows a single letter and leaves the others empty. */
export interface Row {
  letters: string[];
  marks: (Mark | null)[];
}

export interface Game {
  rule: Rule;
  /** The words stay in the language in which the game began. */
  lang: Lang;
  phase: 'choose' | 'guess' | 'shown' | 'over';
  turn: number;
  /** How many players have had their word. */
  played: number;
  /** The phone's words, one for each player. */
  words: string[][];
  secret: string[];
  rows: Row[];
  solved: boolean;
  scores: number[];
}

export const MAX_PLAYERS = 6;
export const TRIES = 6;

export const defaultConfig = (): GameConfig => ({ rule: 'phone', names: ['', ''] });

/** Words from the list that are neither too short nor too long to guess. */
export function goodWords(lang: Lang): string[] {
  const [min, max] = hasSigns(lang) ? [3, 5] : [4, 6];
  return Array.from({ length: WORD_COUNT }, (_, i) => wordAt(i, lang)).filter((word) => {
    const n = lettersOf(word, lang).length;
    return n >= min && n <= max && readWord(word, lang) !== null;
  });
}

const atTurn = (game: Game): Game => ({
  ...game,
  rows: [],
  solved: false,
  phase: game.rule === 'phone' ? 'guess' : 'choose',
  secret: game.rule === 'phone' ? game.words[game.turn] : [],
});

export function newGame(
  { rule }: Pick<GameConfig, 'rule'>,
  lang: Lang,
  players: number,
  first = 0,
  random: () => number = Math.random
): Game {
  const words = shuffle(goodWords(lang), random)
    .slice(0, players)
    .map((word) => lettersOf(word, lang));
  const blank = {
    lang,
    turn: first,
    played: 0,
    words,
    secret: [],
    rows: [],
    solved: false,
    scores: Array<number>(players).fill(0),
  };
  return atTurn({ ...blank, rule: players === 1 ? 'phone' : rule, phase: 'guess' });
}

/** Who chooses the word for the player whose turn it is. */
export const chooserOf = (game: Game) => (game.turn + game.scores.length - 1) % game.scores.length;

export function choose(game: Game, text: string): Game {
  const secret = readWord(text, game.lang);
  return game.phase === 'choose' && secret ? { ...game, secret, phase: 'guess' } : game;
}

/** A guess needs as many letters as the word. The fewer tries, the more points. */
export function guess(game: Game, text: string): Game {
  const letters = readWord(text, game.lang);
  if (game.phase !== 'guess' || letters?.length !== game.secret.length) return game;
  const marks = compare(letters, game.secret, game.lang);
  const solved = marks.every((m) => m === 'right');
  const rows = [...game.rows, { letters, marks }];
  const points = solved ? TRIES + 1 - rows.length : 0;
  return {
    ...game,
    rows,
    solved,
    phase: solved || rows.length === TRIES ? 'shown' : 'guess',
    scores: game.scores.with(game.turn, game.scores[game.turn] + points),
  };
}

/** The places whose letter the player does not know yet. */
const unknown = (game: Game) =>
  game.secret.flatMap((_, i) => (game.rows.some((row) => row.marks[i] === 'right') ? [] : [i]));

/** A hint costs a try. One try is always left to say the word, and one letter to find. */
export const canHint = (game: Game) =>
  game.phase === 'guess' && game.rows.length < TRIES - 1 && unknown(game).length > 1;

export function hint(game: Game): Game {
  if (!canHint(game)) return game;
  const [at] = unknown(game);
  return {
    ...game,
    rows: [
      ...game.rows,
      {
        letters: game.secret.map((l, i) => (i === at ? l : '')),
        marks: game.secret.map((_, i) => (i === at ? 'right' : null)),
      },
    ],
  };
}

export function next(game: Game): Game {
  if (game.phase !== 'shown') return game;
  const played = game.played + 1;
  if (played === game.scores.length) return { ...game, played, phase: 'over' };
  return atTurn({ ...game, played, turn: (game.turn + 1) % game.scores.length });
}
