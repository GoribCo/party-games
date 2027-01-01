export interface Kites {
  players: number;
  /** For each kite, who colored its parts, in order. */
  kites: number[][];
  /** Parts the player may still color in this turn. */
  left: number;
  turn: number;
  /** The kite finished last, for a moment of joy. */
  last: { player: number; kite: number; full: boolean } | null;
}

export const KITES = 12;
export const PARTS = 4;

export const newKites = (players: number, first = 0): Kites => ({
  players,
  kites: Array.from({ length: KITES }, () => []),
  left: 0,
  turn: first,
  last: null,
});

const isFull = (kite: number[]) => kite.length === PARTS;
export const isOver = (game: Kites) => game.kites.every(isFull);
/** A kite belongs to whoever colored its last part. */
export const ownerOf = (kite: number[]) => (isFull(kite) ? kite[PARTS - 1] : null);
export const kitesOf = (game: Kites, player: number) => game.kites.filter((kite) => ownerOf(kite) === player).length;

/** The die says how many parts to color; at the end no more than there are. */
export function rolled(game: Kites, value: number): Kites {
  if (game.left > 0 || isOver(game)) return game;
  return {
    ...game,
    left: Math.min(
      value,
      game.kites.reduce((n, kite) => n + PARTS - kite.length, 0)
    ),
  };
}

/** Colors the next part of a kite. */
export function color(game: Kites, kite: number): Kites {
  if (game.left === 0 || isFull(game.kites[kite])) return game;
  const parts = [...game.kites[kite], game.turn];
  const left = game.left - 1;
  return {
    ...game,
    kites: game.kites.with(kite, parts),
    left,
    turn: left === 0 ? (game.turn + 1) % game.players : game.turn,
    last: { player: game.turn, kite, full: isFull(parts) },
  };
}

/** Everybody with the most kites; empty while the game goes on. */
export function winnersOf(game: Kites): number[] {
  if (!isOver(game)) return [];
  const points = Array.from({ length: game.players }, (_, p) => kitesOf(game, p));
  return points.flatMap((n, p) => (n === Math.max(...points) ? [p] : []));
}
