import type { DiceFace } from '@/games/shared/dice/rollDice';
import { shuffle } from '@/games/shared/logic/shuffle';

/**
 * `short` and `long`: move as many fields as the die says.
 * `numbers`: move to the next field with the number of the die.
 * `key`: two players on two paths into the middle. A field has one to four parts, and the die says how many to color.
 */
export type SpiralRoad = 'short' | 'long' | 'numbers' | 'key';
/** `star`: two players cross out the numbers of their own road; its rules are in star.ts. */
export type Road = SpiralRoad | 'star';

export interface GameConfig {
  road: Road;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** A field that sends a player on, back, or all the way to the start. */
export type Jump = number | 'start';

export interface Board {
  /** The field in the middle. The start is 0. On the way to the key every part of a field counts. */
  goal: number;
  jumps: Record<number, Jump>;
}

/** The parts of the fields on each of the two paths to the key. */
export const PARTS = [1, 2, 1, 3, 2, 4, 1, 2, 3, 2, 4, 1, 3, 2, 4, 1];

export const BOARDS: Record<SpiralRoad, Board> = {
  short: { goal: 24, jumps: { 4: 3, 8: -3, 11: 2, 14: -4, 17: 3, 21: 'start' } },
  long: {
    goal: 40,
    jumps: { 5: 4, 8: -4, 12: 5, 16: -5, 20: 3, 24: 'start', 27: -5, 30: 4, 33: -5, 36: 2, 37: 'start' },
  },
  numbers: { goal: 34, jumps: {} },
  key: { goal: PARTS.reduce((sum, parts) => sum + parts, 0), jumps: {} },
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
  road: SpiralRoad;
  /** The number on every field of the `numbers` road, from the first one on; empty on the others. */
  numbers: number[];
  places: number[];
  first: number;
  turn: number;
  last: Move | null;
  /** Everybody who reached the middle in the last round; empty while the game goes on. */
  winners: number[];
}

export const maxPlayers = (road: Road) => (road === 'key' || road === 'star' ? 2 : 6);
export const defaultConfig = (): GameConfig => ({ road: 'short', names: ['', ''] });

/** Every number comes once in six fields, and never twice in a row. */
function newNumbers(count: number, random: () => number): number[] {
  const numbers: number[] = [];
  while (numbers.length < count) {
    const six = shuffle([1, 2, 3, 4, 5, 6], random);
    if (six[0] !== numbers.at(-1)) numbers.push(...six);
  }
  return numbers.slice(0, count);
}

export function newGame(road: SpiralRoad, players: number, first = 0, random: () => number = Math.random): Game {
  const numbers = road === 'numbers' ? newNumbers(BOARDS.numbers.goal - 1, random) : [];
  return { road, numbers, places: Array(players).fill(0), first, turn: first, last: null, winners: [] };
}

/** Where the die leads. A number that does not come any more leads into the middle. */
function landing({ road, numbers }: Game, from: number, value: DiceFace): number {
  const { goal } = BOARDS[road];
  if (road !== 'numbers') return Math.min(goal, from + value);
  const next = numbers.indexOf(value, from);
  return next < 0 ? goal : next + 1;
}

/** The die moves the player. The round is always finished, so that everybody has rolled equally often. */
export function roll(game: Game, value: DiceFace): Game {
  if (game.winners.length > 0) return game;
  const { goal, jumps } = BOARDS[game.road];
  const player = game.turn;
  const from = game.places[player];
  const landed = landing(game, from, value);
  const jump = jumps[landed];
  const to = jump === undefined ? landed : jump === 'start' ? 0 : landed + jump;
  const places = game.places.with(player, to);
  const turn = (player + 1) % places.length;
  const winners = turn === game.first ? places.flatMap((place, p) => (place === goal ? [p] : [])) : [];
  return { ...game, places, turn, last: { player, from, landed, to }, winners };
}
