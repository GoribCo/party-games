import type { DiceFace } from '../../shared/rollDice';

export type Length = 'short' | 'long';

export interface GameConfig {
  length: Length;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** A field that sends a player on, back, or all the way to the start. */
export type Jump = number | 'start';

export interface Board {
  /** The field in the middle. The start is 0. */
  goal: number;
  jumps: Record<number, Jump>;
}

export const BOARDS: Record<Length, Board> = {
  short: { goal: 24, jumps: { 4: 3, 8: -3, 11: 2, 14: -4, 17: 3, 21: 'start' } },
  long: { goal: 40, jumps: { 5: 4, 8: -4, 12: 5, 16: -5, 20: 3, 24: 'start', 27: -5, 30: 4, 33: -5, 36: 2, 37: 'start' } },
};

export interface Move {
  player: number;
  from: number;
  /** The field the die led to. */
  landed: number;
  /** The field after a jump; the same as `landed` on a plain field. */
  to: number;
}

export interface Game {
  length: Length;
  places: number[];
  first: number;
  turn: number;
  last: Move | null;
  /** Everybody who reached the middle in the last round; empty while the game goes on. */
  winners: number[];
}

export const MAX_PLAYERS = 6;
export const defaultConfig = (): GameConfig => ({ length: 'short', names: ['', ''] });

export function newGame(length: Length, players: number, first = 0): Game {
  return { length, places: Array(players).fill(0), first, turn: first, last: null, winners: [] };
}

/** The die moves the player. The round is always finished, so that everybody has rolled equally often. */
export function roll(game: Game, value: DiceFace): Game {
  if (game.winners.length > 0) return game;
  const { goal, jumps } = BOARDS[game.length];
  const player = game.turn;
  const from = game.places[player];
  const landed = Math.min(goal, from + value);
  const jump = jumps[landed];
  const to = jump === undefined ? landed : jump === 'start' ? 0 : landed + jump;
  const places = game.places.with(player, to);
  const turn = (player + 1) % places.length;
  const winners = turn === game.first ? places.flatMap((place, p) => (place === goal ? [p] : [])) : [];
  return { ...game, places, turn, last: { player, from, landed, to }, winners };
}
