import { shuffle } from '@/games/shared/logic/shuffle';

/** `color` and `count`: join what belongs together. `copy`: draw the same figure. */
export type Rule = 'color' | 'count' | 'copy';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** Two columns of the same things in another order: colors or numbers. */
export interface Pairs {
  kind: 'pairs';
  left: number[];
  right: number[];
  /** What has been joined so far. */
  done: number[];
}

/** A line between two dots, the lower number first. */
export type Edge = readonly [number, number];

/** A figure on a grid of nine dots, numbered row by row. */
export interface Figure {
  kind: 'figure';
  figure: Edge[];
  done: Edge[];
}

export type Board = Pairs | Figure;

export interface Game {
  rule: Rule;
  players: number;
  board: Board;
  /** Boards finished before this one. */
  finished: number;
  turn: number;
}

export const MAX_PLAYERS = 4;
export const COLORS = 6;
export const GRID = 3;
const HIGHEST = 9;

export const defaultConfig = (): GameConfig => ({ rule: 'color', names: [''] });

/** Six boards, and with four players eight, so that everybody gets equally many. */
export const boardsFor = (players: number) => (players === 4 ? 8 : 6);

const row = (dot: number) => Math.floor(dot / GRID);
/** Whether two dots are next to each other, also slanting. */
export const areNext = (a: number, b: number) =>
  a !== b && Math.abs(row(a) - row(b)) <= 1 && Math.abs((a % GRID) - (b % GRID)) <= 1;
export const edge = (a: number, b: number): Edge => [Math.min(a, b), Math.max(a, b)];
export const hasEdge = (edges: readonly Edge[], [a, b]: Edge) => edges.some(([c, d]) => a === c && b === d);

/** A line in one go, without going the same way twice. */
function newFigure(lines: number, random: () => number): Edge[] {
  const pick = <T>(from: T[]) => from[Math.floor(random() * from.length)];
  const figure: Edge[] = [];
  let at = Math.floor(random() * GRID * GRID);
  while (figure.length < lines) {
    const ways = Array.from({ length: GRID * GRID }, (_, dot) => dot).filter(
      (dot) => areNext(at, dot) && !hasEdge(figure, edge(at, dot))
    );
    // the middle has eight ways and every corner three, so there is nearly always one left
    if (ways.length === 0) return newFigure(lines, random);
    const next = pick(ways);
    figure.push(edge(at, next));
    at = next;
  }
  return figure;
}

/** The boards get a little harder. */
export function newBoard(rule: Rule, finished: number, random: () => number = Math.random): Board {
  const more = Math.min(2, Math.floor(finished / 2));
  if (rule === 'copy') return { kind: 'figure', figure: newFigure(3 + more, random), done: [] };
  const size = 3 + more;
  const things = shuffle(
    Array.from({ length: rule === 'color' ? COLORS : Math.min(HIGHEST, 5 + more * 2) }, (_, i) => i + 1),
    random
  ).slice(0, size);
  let right = shuffle(things, random);
  // straight lines only would be too easy
  while (right.every((thing, i) => thing === things[i])) right = shuffle(things, random);
  return { kind: 'pairs', left: things, right, done: [] };
}

export function newGame(rule: Rule, players: number, first = 0, random: () => number = Math.random): Game {
  return { rule, players, board: newBoard(rule, 0, random), finished: 0, turn: first };
}

/** Joins two equal things. Two different ones change nothing. */
export function join(game: Game, left: number, right: number): Game {
  const { board } = game;
  if (board.kind !== 'pairs' || left !== right || board.done.includes(left) || !board.left.includes(left)) return game;
  return { ...game, board: { ...board, done: [...board.done, left] } };
}

/** Draws one line of the figure. A line that does not belong to it changes nothing. */
export function draw(game: Game, a: number, b: number): Game {
  const { board } = game;
  const line = edge(a, b);
  if (board.kind !== 'figure' || !hasEdge(board.figure, line) || hasEdge(board.done, line)) return game;
  return { ...game, board: { ...board, done: [...board.done, line] } };
}

export const isDone = (board: Board) =>
  board.kind === 'pairs' ? board.done.length === board.left.length : board.done.length === board.figure.length;
/** Finished boards, the one on the table included. */
export const finishedBoards = (game: Game) => game.finished + (isDone(game.board) ? 1 : 0);
export const isOver = (game: Game) => finishedBoards(game) === boardsFor(game.players);

/** The next board, for the next player. */
export function next(game: Game, random: () => number = Math.random): Game {
  if (!isDone(game.board) || isOver(game)) return game;
  const finished = game.finished + 1;
  return { ...game, finished, board: newBoard(game.rule, finished, random), turn: (game.turn + 1) % game.players };
}
