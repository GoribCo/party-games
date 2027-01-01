import { findTen, isTen, newBoard, without, type Board } from './board';

/** Everybody on the same board, one ten in each turn. */
export interface Turns {
  board: Board;
  scores: number[];
  first: number;
  turn: number;
  /** From 1. Everybody has one turn in each round. */
  round: number;
  rounds: number;
  /** How many players in a row have found nothing. */
  passes: number;
  /** Shown when nobody has found a ten. */
  hint: number[];
  last: { player: number; numbers: number[] } | null;
  over: boolean;
}

/** As many rounds as one board has room for. */
const ROUNDS: Record<number, number> = { 2: 8, 3: 5, 4: 4 };

export function newTurns(players: number, first = 0, random: () => number = Math.random): Turns {
  return {
    board: newBoard(random),
    scores: Array(players).fill(0),
    first,
    turn: first,
    round: 1,
    rounds: ROUNDS[players],
    passes: 0,
    hint: [],
    last: null,
    over: false,
  };
}

/** The next player; after the last round the game is over. */
function next(game: Turns): Turns {
  const turn = (game.turn + 1) % game.scores.length;
  const round = turn === game.first ? game.round + 1 : game.round;
  return round > game.rounds ? { ...game, over: true } : { ...game, turn, round };
}

/** A point for every number in the ten. A board without another ten is replaced. */
export function take(game: Turns, squares: number[], random: () => number = Math.random): Turns {
  if (game.over || !isTen(game.board, squares)) return game;
  const board = without(game.board, squares);
  return next({
    ...game,
    board: findTen(board) ? board : newBoard(random),
    scores: game.scores.with(game.turn, game.scores[game.turn] + squares.length),
    passes: 0,
    hint: [],
    last: { player: game.turn, numbers: squares.map((s) => game.board[s]!) },
  });
}

/** Nothing found. When everybody has passed, one ten is shown, and the next player may take it. */
export function pass(game: Turns): Turns {
  if (game.over) return game;
  const passes = game.passes + 1;
  return next({ ...game, passes, hint: passes >= game.scores.length ? (findTen(game.board) ?? []) : [], last: null });
}

export const best = (scores: number[]) => scores.flatMap((n, p) => (n === Math.max(...scores) ? [p] : []));
