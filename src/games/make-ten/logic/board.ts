/** Row by row; null for a number that is used up. */
export type Board = (number | null)[];

export const COLUMNS = 6;
export const ROWS = 8;
/** At most this many numbers make a ten together. */
export const MOST = 3;

/** The squares above, below, left and right. */
export function neighbours(square: number): number[] {
  const [x, y] = [square % COLUMNS, Math.floor(square / COLUMNS)];
  return [
    ...(y > 0 ? [square - COLUMNS] : []),
    ...(x > 0 ? [square - 1] : []),
    ...(x < COLUMNS - 1 ? [square + 1] : []),
    ...(y < ROWS - 1 ? [square + COLUMNS] : []),
  ];
}

const below = (n: number, random: () => number) => Math.floor(random() * n);

/** The board is laid with groups of neighbours that make ten, so there are always plenty of them. */
export function newBoard(random: () => number = Math.random): Board {
  const board: Board = Array(COLUMNS * ROWS).fill(null);
  for (let square = 0; square < board.length; square++) {
    if (board[square] !== null) continue;
    const group = [square];
    const size = 2 + below(MOST - 1, random);
    while (group.length < size) {
      const free = group.flatMap(neighbours).filter((n) => board[n] === null && !group.includes(n));
      if (free.length === 0) break;
      group.push(free[below(free.length, random)]);
    }
    let left = 10;
    group.forEach((s, i) => {
      const after = group.length - 1 - i;
      const n = group.length === 1 ? 1 + below(9, random) : after === 0 ? left : 1 + below(left - after, random);
      board[s] = n;
      left -= n;
    });
  }
  return board;
}

/** Whether every square touches the others, straight or over a third one. */
const joined = (squares: number[]) =>
  squares.every((s) => squares.length === 1 || neighbours(s).some((n) => squares.includes(n)));

const sum = (board: Board, squares: number[]) => squares.reduce((n, s) => n + (board[s] ?? 0), 0);

export const isTen = (board: Board, squares: number[]) =>
  squares.length >= 2 &&
  squares.length <= MOST &&
  new Set(squares).size === squares.length &&
  squares.every((s) => board[s] !== null) &&
  joined(squares) &&
  sum(board, squares) === 10;

/** A ten that can still be found, or null. The search can start at any square. */
export function findTen(board: Board, from = 0): number[] | null {
  for (let i = 0; i < board.length; i++) {
    const a = (from + i) % board.length;
    for (const b of neighbours(a)) {
      if (isTen(board, [a, b])) return [a, b];
      for (const c of [...neighbours(a), ...neighbours(b)]) if (isTen(board, [a, b, c])) return [a, b, c];
    }
  }
  return null;
}

/** What a tap does to the chosen squares. */
export function tap(
  board: Board,
  chosen: number[],
  square: number
): { chosen: number[]; state: 'open' | 'ten' | 'wrong' } {
  if (board[square] === null) return { chosen, state: 'open' };
  if (chosen.includes(square)) {
    const rest = chosen.filter((s) => s !== square);
    return { chosen: joined(rest) ? rest : [], state: 'open' };
  }
  // far away from the others: a new start
  if (chosen.length > 0 && !joined([...chosen, square])) return { chosen: [square], state: 'open' };
  const next = [...chosen, square];
  if (isTen(board, next)) return { chosen: next, state: 'ten' };
  return { chosen: next, state: next.length === MOST || sum(board, next) >= 10 ? 'wrong' : 'open' };
}

export const without = (board: Board, squares: number[]): Board =>
  board.map((n, s) => (squares.includes(s) ? null : n));
