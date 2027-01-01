import { shuffle } from '@/games/shared/logic/shuffle';
import type { Point } from '@/games/shared/logic/strokes';
import { WORD_COUNT } from '@/games/shared/logic/words';

/** `own`: everybody remembers their own drawings. `pass`: everybody guesses the drawings of the player before them. */
export type Rule = 'own' | 'pass';

export interface GameConfig {
  rule: Rule;
  /** Words for each player. */
  words: number;
  /** Time to draw one word. */
  seconds: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** The lines of one drawing. */
export type Drawing = Point[][];

export interface Game {
  rule: Rule;
  phase: 'draw' | 'recall' | 'over';
  turn: number;
  /** How many players have finished this phase. */
  played: number;
  /** The word this player is at. */
  step: number;
  /** For each player the numbers of their words. */
  words: number[][];
  drawings: Drawing[][];
  /** In which order the drawings of each player come back. */
  order: number[][];
  scores: number[];
}

export const MAX_PLAYERS = 6;
export const WORDS = [8, 12, 16] as const;
export const SECONDS = [3, 5, 8] as const;

export const defaultConfig = (): GameConfig => ({ rule: 'own', words: 8, seconds: 5, names: ['', ''] });

/** Nobody gets a word that somebody else has. */
export function newGame(
  { rule, words }: Pick<GameConfig, 'rule' | 'words'>,
  players: number,
  first = 0,
  random: () => number = Math.random
): Game {
  const upTo = (n: number) => Array.from({ length: n }, (_, i) => i);
  const all = shuffle(upTo(WORD_COUNT), random);
  const each = <T>(make: (p: number) => T) => Array.from({ length: players }, (_, p) => make(p));
  return {
    rule: players === 1 ? 'own' : rule,
    phase: 'draw',
    turn: first,
    played: 0,
    step: 0,
    words: each((p) => all.slice(p * words, (p + 1) * words)),
    drawings: each(() => []),
    order: each(() => shuffle(upTo(words), random)),
    scores: each(() => 0),
  };
}

/** The next word, the next player, or the next phase. */
function advance(game: Game): Game {
  const players = game.words.length;
  if (game.step + 1 < game.words[0].length) return { ...game, step: game.step + 1 };
  const next = { ...game, step: 0, turn: (game.turn + 1) % players, played: game.played + 1 };
  if (next.played < players) return next;
  return game.phase === 'draw' ? { ...next, phase: 'recall', played: 0 } : { ...next, phase: 'over' };
}

/** The word to draw now. */
export const wordToDraw = (game: Game) => game.words[game.turn][game.step];

/** Stores what the player drew for a word, also when that is nothing. */
export function draw(game: Game, drawing: Drawing): Game {
  if (game.phase !== 'draw') return game;
  return advance({ ...game, drawings: game.drawings.with(game.turn, [...game.drawings[game.turn], drawing]) });
}

/** Who made the drawings that the player whose turn it is has to name. */
export const artistOf = (game: Game) =>
  game.rule === 'own' ? game.turn : (game.turn + game.words.length - 1) % game.words.length;

export function toName(game: Game): { word: number; drawing: Drawing } {
  const artist = artistOf(game);
  const i = game.order[artist][game.step];
  return { word: game.words[artist][i], drawing: game.drawings[artist][i] };
}

/** The group says whether the word was right. A guessed drawing is a point for the artist too, so it pays to draw well. */
export function judge(game: Game, right: boolean): Game {
  if (game.phase !== 'recall') return game;
  if (!right) return advance(game);
  const artist = artistOf(game);
  const scores = game.scores.map((score, p) => score + (p === game.turn || p === artist ? 1 : 0));
  return advance({ ...game, scores });
}
