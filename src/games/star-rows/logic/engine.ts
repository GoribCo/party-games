import type { DiceFace } from '@/games/shared/dice/rollDice';

/** `one`: one die decides. `two`: two dice, and the player takes one of them. */
export type Rule = 'one' | 'two';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** The shortest and the longest row, without its star. */
export const SHORTEST = 4;
export const LONGEST = 6;
export const ROWS = 6;
export const MAX_PLAYERS = 4;

export interface Game {
  rule: Rule;
  players: number;
  /** How many circles each row has. With equal rows, the same player would always get the last star. */
  lengths: number[];
  /** For each number of the die, who colored its circles, from the left. */
  rows: number[][];
  turn: number;
  /** Two dice, while the player still has to choose. */
  dice: DiceFace[] | null;
  last: { player: number; row: number; star: boolean } | null;
  winners: number[];
}

export const defaultConfig = (): GameConfig => ({ rule: 'two', names: ['', ''] });
export const newGame = (rule: Rule, players: number, first = 0, random: () => number = Math.random): Game => ({
  rule,
  players,
  lengths: Array.from({ length: ROWS }, () => SHORTEST + Math.floor(random() * (LONGEST - SHORTEST + 1))),
  rows: Array.from({ length: ROWS }, () => []),
  turn: first,
  dice: null,
  last: null,
  winners: [],
});

export const isFull = (game: Game, row: number) => game.rows[row].length === game.lengths[row];
/** The last circle of a row takes its star. */
export const starOf = (game: Game, row: number): number | null => (isFull(game, row) ? game.rows[row].at(-1)! : null);
export const starsOf = (game: Game, player: number) =>
  game.rows.filter((_, row) => starOf(game, row) === player).length;

/** The dice show only rows that are still open, so that no roll is for nothing. */
export const openFaces = (game: Game) =>
  game.rows.flatMap((_, row) => (isFull(game, row) ? [] : [(row + 1) as DiceFace]));

export function rolled(game: Game, dice: DiceFace[]): Game {
  if (game.dice || game.winners.length > 0 || dice.some((d) => isFull(game, d - 1))) return game;
  return game.rule === 'one' || dice[0] === dice[1] ? color({ ...game, dice }, dice[0]) : { ...game, dice };
}

export function color(game: Game, value: DiceFace): Game {
  if (!game.dice?.includes(value)) return game;
  const row = value - 1;
  const rows = game.rows.with(row, [...game.rows[row], game.turn]);
  const next: Game = {
    ...game,
    rows,
    dice: null,
    last: { player: game.turn, row, star: rows[row].length === game.lengths[row] },
    turn: (game.turn + 1) % game.players,
  };
  if (openFaces(next).length > 0) return next;
  const stars = Array.from({ length: game.players }, (_, p) => starsOf(next, p));
  return { ...next, winners: stars.flatMap((n, p) => (n === Math.max(...stars) ? [p] : [])) };
}
