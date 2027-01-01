import { shuffle } from '@/games/shared/logic/shuffle';

/** `turns`: the players choose the numbers. `cards`: the numbers are drawn. */
export type Rule = 'turns' | 'cards';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  /** For each player the numbers 1 to 25, row by row. */
  boards: number[][];
  /** Numbers called so far, the latest one last. */
  called: number[];
  /** What is still to come when the numbers are drawn. */
  pile: number[];
  turn: number;
  /** Everybody with five lines; empty while the game goes on. */
  winners: number[];
}

export const SIZE = 5;
export const MAX_PLAYERS = 4;
/** B, I, N, G and O: a letter for each full line. */
export const LINES_TO_WIN = 5;

export const defaultConfig = (): GameConfig => ({ rule: 'turns', names: ['', ''] });

const side = Array.from({ length: SIZE }, (_, i) => i);
/** Every row, every column and both slanting lines, as squares. */
export const LINES = [
  ...side.map((r) => side.map((c) => r * SIZE + c)),
  ...side.map((c) => side.map((r) => r * SIZE + c)),
  side.map((i) => i * (SIZE + 1)),
  side.map((i) => (i + 1) * (SIZE - 1)),
];

export function newGame(players: number, first = 0, random: () => number = Math.random): Game {
  const numbers = Array.from({ length: SIZE * SIZE }, (_, i) => i + 1);
  return {
    boards: Array.from({ length: players }, () => shuffle(numbers, random)),
    called: [],
    pile: shuffle(numbers, random),
    turn: first,
    winners: [],
  };
}

/** The lines in which every number has been called. */
export const fullLines = (board: number[], called: number[]) =>
  LINES.filter((line) => line.every((square) => called.includes(board[square])));

/** The number is crossed out on every board, so two players can finish at the same time. */
export function call(game: Game, number: number): Game {
  if (game.winners.length > 0 || game.called.includes(number)) return game;
  const called = [...game.called, number];
  return {
    ...game,
    called,
    pile: game.pile.filter((n) => n !== number),
    turn: (game.turn + 1) % game.boards.length,
    winners: game.boards.flatMap((board, p) => (fullLines(board, called).length >= LINES_TO_WIN ? [p] : [])),
  };
}

export const drawNumber = (game: Game): Game => call(game, game.pile[0]);
