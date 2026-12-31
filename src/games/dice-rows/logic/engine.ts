/** `three`: three of your own in a row. `pattern`: a round, a square and a round in a row, whoever put them there. */
export type Rule = 'three' | 'pattern';
export type Sign = 'round' | 'square';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Mark {
  player: number;
  sign: Sign;
}

export interface Line {
  player: number;
  /** Three squares in a row. */
  squares: number[];
}

export interface Game {
  rule: Rule;
  players: number;
  /** Row by row, six squares in each. */
  marks: (Mark | null)[];
  lines: Line[];
  /** The column the die gave, while the player still has to choose a sign. */
  column: number | null;
  turn: number;
  last: { player: number; square: number; points: number } | null;
}

export const COLUMNS = 6;
/** 24 squares: two, three or four players all get equally many turns. */
export const ROWS = 4;
export const MAX_PLAYERS = 4;

export const defaultConfig = (): GameConfig => ({ rule: 'three', names: ['', ''] });

export function newGame(rule: Rule, players: number, first = 0): Game {
  return { rule, players, marks: Array(COLUMNS * ROWS).fill(null), lines: [], column: null, turn: first, last: null };
}

export const isOver = (game: Game) => game.marks.every((mark) => mark !== null);
export const pointsOf = (game: Game, player: number) => game.lines.filter((line) => line.player === player).length;

/** The next free square of a column, from the top; null when the column is full. */
export function freeSquare(game: Game, column: number): number | null {
  for (let row = 0; row < ROWS; row++) if (game.marks[row * COLUMNS + column] === null) return row * COLUMNS + column;
  return null;
}

/** Columns that still have room, from 0. The die is rolled until it shows one of them. */
export const openColumns = (game: Game) => Array.from({ length: COLUMNS }, (_, c) => c).filter((c) => freeSquare(game, c) !== null);

/** The die has given a column. With two signs, the player still has to choose one. */
export function rolled(game: Game, column: number): Game {
  if (game.column !== null || freeSquare(game, column) === null) return game;
  return game.rule === 'three' ? mark({ ...game, column }, 'round') : { ...game, column };
}

/** Puts a sign on the next free square of the column. */
export function mark(game: Game, sign: Sign): Game {
  const square = game.column === null ? null : freeSquare(game, game.column);
  if (square === null) return game;
  const player = game.turn;
  const marks = game.marks.with(square, { player, sign });
  const lines = windows(square).filter((squares) => counts(game.rule, squares.map((s) => marks[s])));
  return {
    ...game,
    marks,
    lines: [...game.lines, ...lines.map((squares) => ({ player, squares }))],
    column: null,
    turn: (player + 1) % game.players,
    last: { player, square, points: lines.length },
  };
}

function counts(rule: Rule, three: (Mark | null)[]): boolean {
  if (rule === 'three') return three.every((m) => m !== null && m.player === three[0]?.player);
  return three[0]?.sign === 'round' && three[1]?.sign === 'square' && three[2]?.sign === 'round';
}

/** Every three squares in a row through this one: across, down and slanting. */
function windows(square: number): number[][] {
  const x = square % COLUMNS;
  const y = Math.floor(square / COLUMNS);
  const found: number[][] = [];
  for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]])
    for (let start = -2; start <= 0; start++) {
      const three = [0, 1, 2].map((i) => [x + (start + i) * dx, y + (start + i) * dy]);
      if (three.every(([cx, cy]) => cx >= 0 && cx < COLUMNS && cy >= 0 && cy < ROWS)) found.push(three.map(([cx, cy]) => cy * COLUMNS + cx));
    }
  return found;
}

/** Everybody with the most points; empty while the game goes on. */
export function winnersOf(game: Game): number[] {
  if (!isOver(game)) return [];
  const points = Array.from({ length: game.players }, (_, p) => pointsOf(game, p));
  return points.flatMap((n, p) => (n === Math.max(...points) ? [p] : []));
}
