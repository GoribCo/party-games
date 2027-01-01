/** `shape`: circles to the left, squares to the right. `switch`: now and then the sides change. */
export type Rule = 'shape' | 'switch';

export interface GameConfig {
  rule: Rule;
  /** Pieces to sort. */
  size: number;
  names: string[];
}

export const SIZES = [20, 30, 40] as const;
export const MAX_PLAYERS = 6;
/** Seconds added for every mistake. */
export const PENALTY = 2;
/** Pieces that can be seen at once. */
export const SEEN = 5;
/** With `switch`, this many pieces until the sides change. */
const BLOCK = [4, 7];

export type Shape = 'circle' | 'square';
export type Side = 'left' | 'right';

export interface Piece {
  shape: Shape;
  /** One of the four colors; it says nothing about the side. */
  color: number;
  /** True when circles go to the right here, and squares to the left. */
  changed: boolean;
}

export interface Game {
  pieces: Piece[];
  at: number;
  mistakes: number;
  /** Whether the last piece went to the right side. */
  last: { side: Side; good: boolean } | null;
}

export const defaultConfig = (): GameConfig => ({ rule: 'shape', size: 20, names: ['', ''] });

/** As many circles as squares, and never more than four of a kind in a row. */
export function newPieces(rule: Rule, size: number, random: () => number = Math.random): Piece[] {
  const pieces: Piece[] = [];
  let changed = false;
  let block = 0;
  const left = { circle: size / 2, square: size / 2 };
  for (let i = 0; i < size; i++) {
    if (rule === 'switch' && block === 0) {
      if (i > 0) changed = !changed;
      block = BLOCK[0] + Math.floor(random() * (BLOCK[1] - BLOCK[0] + 1));
    }
    block--;
    const four = pieces.slice(-4);
    const shape: Shape = random() * (left.circle + left.square) < left.circle ? 'circle' : 'square';
    const other: Shape = shape === 'circle' ? 'square' : 'circle';
    const take =
      left[shape] === 0 || (left[other] > 0 && four.length === 4 && four.every((p) => p.shape === shape))
        ? other
        : shape;
    left[take]--;
    pieces.push({ shape: take, color: Math.floor(random() * 4), changed });
  }
  return pieces;
}

export const newGame = (pieces: Piece[]): Game => ({ pieces, at: 0, mistakes: 0, last: null });
export const sideOf = ({ shape, changed }: Piece): Side => ((shape === 'circle') !== changed ? 'left' : 'right');
export const isOver = (game: Game) => game.at >= game.pieces.length;

/** A piece on the wrong side stays, and counts as a mistake. */
export function sort(game: Game, side: Side): Game {
  if (isOver(game)) return game;
  const good = sideOf(game.pieces[game.at]) === side;
  return {
    ...game,
    at: good ? game.at + 1 : game.at,
    mistakes: good ? game.mistakes : game.mistakes + 1,
    last: { side, good },
  };
}

/** Tenths of a second, mistakes included. */
export const timeOf = (ms: number, mistakes: number) => Math.round(ms / 100) + mistakes * PENALTY * 10;

export const winnersOf = (times: number[]) => times.flatMap((t, p) => (t === Math.min(...times) ? [p] : []));
