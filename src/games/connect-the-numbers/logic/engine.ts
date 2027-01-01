import { shuffle } from '@/games/shared/logic/shuffle';
import { between, toSegment, type Point } from '@/games/shared/logic/strokes';

/** `points`: a point for each pair. `last`: a mistake puts a player out, and the last one left wins. */
export type Rule = 'points' | 'last';

export interface GameConfig {
  rule: Rule;
  pairs: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Dot extends Point {
  n: number;
}

export interface Line {
  n: number;
  player: number;
  points: Point[];
}

export interface Game {
  rule: Rule;
  /** Every number is there twice. */
  dots: Dot[];
  lines: Line[];
  turn: number;
  scores: number[];
  out: boolean[];
  /** Turns without a new line, one after the other. */
  misses: number;
  last: { player: number; did: 'joined' | 'touched' | 'skipped' } | null;
  /** Empty while the game goes on. */
  winners: number[];
}

export const MAX_PLAYERS = 6;
export const PAIRS = [6, 8, 10] as const;
/** The board is SIZE by SIZE. */
export const SIZE = 100;
export const RADIUS = 4;
export const LINE = 1.2;
/** Lines may come this close, from middle to middle. */
const LINE_GAP = 1.3;
const DOT_GAP = RADIUS + 0.4;

export const defaultConfig = (): GameConfig => ({ rule: 'points', pairs: 8, names: ['', ''] });

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

/** Numbers all over the board, each one well away from its twin. */
function placeDots(pairs: number, random: () => number): Dot[] {
  const count = pairs * 2;
  const cols = count > 16 ? 5 : 4;
  const rows = Math.ceil(count / cols);
  for (;;) {
    const cells = shuffle(
      Array.from({ length: cols * rows }, (_, i) => i),
      random
    );
    const dots = Array.from({ length: count }, (_, i) => ({
      n: Math.floor(i / 2) + 1,
      x: 5 + (((cells[i] % cols) + 0.5 + (random() - 0.5) * 0.5) * (SIZE - 10)) / cols,
      y: 5 + ((Math.floor(cells[i] / cols) + 0.5 + (random() - 0.5) * 0.5) * (SIZE - 10)) / rows,
    }));
    if (dots.every((dot, i) => i % 2 === 1 || distance(dot, dots[i + 1]) > 32)) return dots;
  }
}

export function newGame(
  { rule, pairs }: Pick<GameConfig, 'rule' | 'pairs'>,
  players: number,
  first = 0,
  random: () => number = Math.random
): Game {
  const each = <T>(value: T) => Array<T>(players).fill(value);
  return {
    rule,
    dots: placeDots(pairs, random),
    lines: [],
    turn: first,
    scores: each(0),
    out: each(false),
    misses: 0,
    last: null,
    winners: [],
  };
}

export const isJoined = (game: Game, n: number) => game.lines.some((line) => line.n === n);

/** The number under a finger that can still be joined. */
export const dotAt = (game: Game, p: Point) =>
  game.dots.find((dot) => !isJoined(game, dot.n) && distance(dot, p) < RADIUS + 2);

/** Whether this bit of a new line for `n` touches another line or another number. */
export function touches(game: Pick<Game, 'dots' | 'lines'>, n: number, a: Point, b: Point): boolean {
  return (
    game.dots.some((dot) => dot.n !== n && toSegment(dot, a, b) < DOT_GAP) ||
    game.lines.some(({ points }) => points.some((p, i) => i > 0 && between(a, b, points[i - 1], p) < LINE_GAP))
  );
}

/** Whether a line that started on a number has come to its twin. */
export const arrives = (game: Game, from: Dot, p: Point) =>
  game.dots.some((dot) => dot !== from && dot.n === from.n && distance(dot, p) < RADIUS);

/** The next player who is still in the game, or the end. */
function nextTurn(game: Game): Game {
  const players = game.scores.map((_, p) => p);
  const left = players.filter((p) => !game.out[p]);
  const all = game.lines.length * 2 === game.dots.length;
  if (game.rule === 'last' && (left.length === 1 || all)) return { ...game, winners: left };
  if (game.rule === 'points' && (all || game.misses === players.length)) {
    const most = Math.max(...game.scores);
    return { ...game, winners: players.filter((p) => game.scores[p] === most) };
  }
  let turn = game.turn;
  do turn = (turn + 1) % players.length;
  while (game.out[turn]);
  return { ...game, turn };
}

/** A finished line. One that touches something counts as a mistake. */
export function join(game: Game, from: Dot, points: Point[]): Game {
  if (game.winners.length > 0 || isJoined(game, from.n) || !arrives(game, from, points[points.length - 1])) return game;
  if (points.some((p, i) => i > 0 && touches(game, from.n, points[i - 1], p))) return miss(game, 'touched');
  const player = game.turn;
  return nextTurn({
    ...game,
    lines: [...game.lines, { n: from.n, player, points }],
    scores: game.scores.with(player, game.scores[player] + 1),
    misses: 0,
    last: { player, did: 'joined' },
  });
}

/** The line touched something, or the player does not want to try. */
export function miss(game: Game, did: 'touched' | 'skipped'): Game {
  if (game.winners.length > 0) return game;
  const player = game.turn;
  const out = game.rule === 'last' ? game.out.with(player, true) : game.out;
  return nextTurn({ ...game, out, misses: game.misses + 1, last: { player, did } });
}
