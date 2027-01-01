import { findTen, isTen, newBoard, without, type Board } from './board';

/** One after the other, each against the time. */
export interface Clock {
  phase: 'ready' | 'play' | 'over';
  board: Board;
  scores: number[];
  turn: number;
  /** Players who have had their turn. */
  played: number;
}

/** Everybody gets a board of their own, so that watching the others does not help. */
export function newClock(players: number, first = 0, random: () => number = Math.random): Clock {
  return { phase: 'ready', board: newBoard(random), scores: Array(players).fill(0), turn: first, played: 0 };
}

export const start = (game: Clock): Clock => (game.phase === 'ready' ? { ...game, phase: 'play' } : game);

/** A board without another ten is replaced at once. */
export function take(game: Clock, squares: number[], random: () => number = Math.random): Clock {
  if (game.phase !== 'play' || !isTen(game.board, squares)) return game;
  const board = without(game.board, squares);
  return {
    ...game,
    board: findTen(board) ? board : newBoard(random),
    scores: game.scores.with(game.turn, game.scores[game.turn] + squares.length),
  };
}

export function timeUp(game: Clock, random: () => number = Math.random): Clock {
  if (game.phase !== 'play') return game;
  const played = game.played + 1;
  if (played === game.scores.length) return { ...game, played, phase: 'over' };
  return { ...game, phase: 'ready', board: newBoard(random), played, turn: (game.turn + 1) % game.scores.length };
}
