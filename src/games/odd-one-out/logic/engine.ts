import { shuffle } from '@/games/shared/logic/shuffle';
import { KINDS, WORDS, type Kind } from './words';

/** `blank`: the odd one knows only the kind of word. `other`: the odd one gets another word of that kind, and does not know it. */
export type Rule = 'blank' | 'other';

export interface GameConfig {
  rule: Rule;
  rounds: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 8;
export const ROUNDS = [3, 5, 8] as const;
/** A found odd one chooses the word out of this many. */
export const GUESSES = 6;

export interface Round {
  kind: Kind;
  /** The word of everybody but one. */
  word: number;
  /** What the odd one gets with `other`. */
  decoy: number;
  odd: number;
  /** Who gives the first hint. */
  first: number;
  /** The words the odd one chooses from, in a random order. */
  choices: number[];
}

export interface Game {
  rule: Rule;
  rounds: number;
  played: number;
  scores: number[];
  /** The kinds of words in the order they come. */
  kinds: Kind[];
  round: Round;
  /** `look`: everybody looks in secret. `talk`: hints, then pointing. `guess`: the odd one is found and looks for the word. */
  phase: 'look' | 'talk' | 'guess' | 'shown' | 'over';
  /** Who looks at the word next, counted from the first. */
  seen: number;
  /** Whom most of them pointed at. */
  accused: number | null;
  guess: number | null;
}

export const defaultConfig = (): GameConfig => ({ rule: 'blank', rounds: 5, names: ['', '', '', ''] });

function newRound(kind: Kind, players: number, random: () => number): Round {
  const words = shuffle(WORDS[kind], random);
  return {
    kind,
    word: words[0],
    decoy: words[1],
    odd: Math.floor(random() * players),
    first: Math.floor(random() * players),
    choices: shuffle(words.slice(0, GUESSES), random),
  };
}

export function newGame(rule: Rule, rounds: number, players: number, random: () => number = Math.random): Game {
  const kinds = shuffle(KINDS, random);
  return {
    rule,
    rounds,
    played: 0,
    scores: Array(players).fill(0),
    kinds,
    round: newRound(kinds[0], players, random),
    phase: 'look',
    seen: 0,
    accused: null,
    guess: null,
  };
}

/** The player who looks at the word now: the phone goes round, starting with whoever gives the first hint. */
export const lookerOf = ({ round, seen, scores }: Game) => (round.first + seen) % scores.length;
/** What this player sees; null for an odd one who knows they are it. */
export const wordOf = ({ rule, round }: Game, player: number): number | null =>
  player !== round.odd ? round.word : rule === 'other' ? round.decoy : null;

export const looked = (game: Game): Game =>
  game.phase !== 'look'
    ? game
    : { ...game, seen: game.seen + 1, phase: game.seen + 1 === game.scores.length ? 'talk' : 'look' };

/** What the odd one gets: 2 points without being found, 1 for finding the word. Otherwise everybody else gets 1. */
function shown(game: Game): Game {
  const { odd, word } = game.round;
  const own = game.accused !== odd ? 2 : game.guess === word ? 1 : 0;
  return {
    ...game,
    phase: 'shown',
    played: game.played + 1,
    scores: game.scores.map((n, p) => n + (p === odd ? own : own === 0 ? 1 : 0)),
  };
}
export const oddWon = (game: Game) => game.accused !== game.round.odd || game.guess === game.round.word;

export function accuse(game: Game, player: number): Game {
  if (game.phase !== 'talk') return game;
  const next = { ...game, accused: player };
  return player === game.round.odd && game.rule === 'blank' ? { ...next, phase: 'guess' } : shown(next);
}

export const guessWord = (game: Game, word: number): Game =>
  game.phase === 'guess' && game.round.choices.includes(word) ? shown({ ...game, guess: word }) : game;

export function nextRound(game: Game, random: () => number = Math.random): Game {
  if (game.phase !== 'shown') return game;
  if (game.played === game.rounds) return { ...game, phase: 'over' };
  return {
    ...game,
    round: newRound(game.kinds[game.played], game.scores.length, random),
    phase: 'look',
    seen: 0,
    accused: null,
    guess: null,
  };
}
