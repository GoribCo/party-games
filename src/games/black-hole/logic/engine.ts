export interface GameConfig {
  /** Rows of the triangle. */
  rows: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const ROWS = [5, 6] as const;

export interface Circle {
  player: number;
  number: number;
}

export interface Game {
  rows: number;
  /** Row by row from the top: one circle in the first row, two in the second. */
  circles: (Circle | null)[];
  turn: number;
  /** The circle that stayed empty, once the game is over. */
  hole: number | null;
  /** Both for a draw; empty while the game goes on. */
  winners: number[];
}

export const defaultConfig = (): GameConfig => ({ rows: 6, names: ['', ''] });
export const circlesIn = (rows: number) => (rows * (rows + 1)) / 2;
/** Everybody writes the numbers from 1 to this one. */
export const numbersIn = (rows: number) => (circlesIn(rows) - 1) / 2;

export const newGame = (rows: number, first = 0): Game => ({
  rows,
  circles: Array(circlesIn(rows)).fill(null),
  turn: first,
  hole: null,
  winners: [],
});

export const nextNumber = (game: Game) => Math.floor(game.circles.filter(Boolean).length / 2) + 1;

export function placeOf(i: number): { row: number; column: number } {
  let row = 0;
  while (circlesIn(row + 1) <= i) row++;
  return { row, column: i - circlesIn(row) };
}

/** The circles that touch this one: up to six. */
export function around(i: number, rows: number): number[] {
  const { row, column } = placeOf(i);
  return [
    [0, -1],
    [0, 1],
    [-1, -1],
    [-1, 0],
    [1, 0],
    [1, 1],
  ]
    .map(([r, c]) => [row + r, column + c])
    .filter(([r, c]) => r >= 0 && r < rows && c >= 0 && c <= r)
    .map(([r, c]) => circlesIn(r) + c);
}

/** What the hole takes from each player. */
export const lost = (game: Game, hole: number) =>
  [0, 1].map((p) =>
    around(hole, game.rows).reduce((sum, i) => sum + (game.circles[i]?.player === p ? game.circles[i].number : 0), 0)
  );

export function write(game: Game, i: number): Game {
  if (game.hole !== null || game.circles[i] !== null) return game;
  const circles = game.circles.with(i, { player: game.turn, number: nextNumber(game) });
  const next = { ...game, circles, turn: 1 - game.turn };
  const open = circles.flatMap((c, at) => (c ? [] : [at]));
  if (open.length > 1) return next;
  const [a, b] = lost(next, open[0]);
  return { ...next, hole: open[0], winners: a === b ? [0, 1] : [a < b ? 0 : 1] };
}
