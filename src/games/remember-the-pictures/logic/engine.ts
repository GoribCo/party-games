import { shuffle } from '@/games/shared/logic/shuffle';

export type Player = number;
/** One of the pictures, from 0. */
export type Picture = number;

export interface GameConfig {
  /** How many pictures lie on the table. */
  size: number;
  /** How long everybody may look. */
  seconds: number;
  rounds: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/**
 * `ready`: the pictures lie face down until everybody is looking.
 * `look`: everybody sees them.
 * `pass`: the phone goes to the next player. Left out when somebody plays alone.
 * `place`: that player puts the pictures back from memory, in secret.
 * `shown`: the right pictures next to what everybody put down.
 */
export type Phase = 'ready' | 'look' | 'pass' | 'place' | 'shown' | 'over';

export interface Game {
  players: number;
  rounds: number;
  /** The round being played, from 1. */
  round: number;
  /** Who puts the pictures back first in this round. */
  starter: Player;
  phase: Phase;
  /** The right picture for every place. */
  table: Picture[];
  /** What each player put down in this round, null for an empty place. */
  answers: (Picture | null)[][];
  /** One point for every right picture in the right place, over all finished rounds. */
  scores: number[];
  turn: Player;
}

export const MAX_PLAYERS = 6;
export const SIZES = [6, 9] as const;
export const SECONDS = [5, 10, 15] as const;
export const ROUNDS = [1, 3, 5] as const;
/** How many different pictures there are to choose from. */
export const PICTURES = 12;

export const defaultConfig = (): GameConfig => ({ size: 6, seconds: 10, rounds: 3, names: ['', ''] });

const deal = (size: number, random: () => number) =>
  shuffle(
    Array.from({ length: PICTURES }, (_, i) => i),
    random
  ).slice(0, size);
const empty = (players: number, size: number): Game['answers'] =>
  Array.from({ length: players }, () => Array(size).fill(null));

export function newGame(
  { size, rounds, names }: Pick<GameConfig, 'size' | 'rounds' | 'names'>,
  first: Player = 0,
  random: () => number = Math.random
): Game {
  return {
    players: names.length,
    rounds,
    round: 1,
    starter: first,
    phase: 'ready',
    table: deal(size, random),
    answers: empty(names.length, size),
    scores: names.map(() => 0),
    turn: first,
  };
}

/** How many pictures a player put in the right place in this round. */
export const rightPlaces = (game: Game, player: Player) =>
  game.table.filter((picture, place) => game.answers[player][place] === picture).length;

export const show = (game: Game): Game => (game.phase === 'ready' ? { ...game, phase: 'look' } : game);
export const hide = (game: Game): Game =>
  game.phase === 'look' ? { ...game, phase: game.players === 1 ? 'place' : 'pass' } : game;
export const takePhone = (game: Game): Game => (game.phase === 'pass' ? { ...game, phase: 'place' } : game);

/** Puts a picture on a place, or with null takes it away. A picture that lies somewhere else moves. */
export function put(game: Game, place: number, picture: Picture | null): Game {
  const mine = game.answers[game.turn];
  if (game.phase !== 'place' || !(place in mine) || mine[place] === picture) return game;
  const next = mine.map((p, i) => (i === place ? picture : p === picture ? null : p));
  return { ...game, answers: game.answers.with(game.turn, next) };
}

export const isFull = (game: Game) => game.answers[game.turn].every((picture) => picture !== null);

/** The player has put down every picture: on to the next one, and after the last one everybody sees the answers. */
export function finish(game: Game): Game {
  if (game.phase !== 'place' || !isFull(game)) return game;
  const turn = (game.turn + 1) % game.players;
  if (turn !== game.starter) return { ...game, turn, phase: 'pass' };
  return { ...game, phase: 'shown', scores: game.scores.map((score, p) => score + rightPlaces(game, p)) };
}

/** After the answers: new pictures and somebody else goes first, or the end of the game. */
export function nextRound(game: Game, random: () => number = Math.random): Game {
  if (game.phase !== 'shown') return game;
  if (game.round === game.rounds) return { ...game, phase: 'over' };
  const starter = (game.starter + 1) % game.players;
  return {
    ...game,
    round: game.round + 1,
    starter,
    turn: starter,
    phase: 'ready',
    table: deal(game.table.length, random),
    answers: empty(game.players, game.table.length),
  };
}

/** Players from most points to fewest. */
export const ranking = (game: Game): Player[] =>
  game.scores.map((_, p) => p).sort((a, b) => game.scores[b] - game.scores[a]);

/** Who has won, more than one with the same points. */
export const winners = (game: Game): Player[] =>
  game.phase === 'over' ? ranking(game).filter((p) => game.scores[p] === Math.max(...game.scores)) : [];
