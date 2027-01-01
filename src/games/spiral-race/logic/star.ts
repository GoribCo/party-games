import { shuffle } from '@/games/shared/logic/shuffle';

/** Two roads of six numbers to one star. */
export interface StarGame {
  /** Each player's numbers, from the start to the star: 1 to 6 in an order of their own. */
  roads: number[][];
  /** Which fields of each road are crossed out. */
  crossed: boolean[][];
  first: number;
  turn: number;
  /** The latest roll, and the field it crossed out; null when that number was gone already. */
  last: { player: number; value: number; field: number | null } | null;
  /** Everybody whose road is done; empty while the game goes on. */
  winners: number[];
}

export const FIELDS = 6;

export const newStar = (first = 0, random: () => number = Math.random): StarGame => ({
  roads: [0, 1].map(() => shuffle([1, 2, 3, 4, 5, 6], random)),
  crossed: [0, 1].map(() => Array(FIELDS).fill(false)),
  first,
  turn: first,
  last: null,
  winners: [],
});

export const openFields = (game: StarGame, player: number) => game.crossed[player].filter((on) => !on).length;

/** Crosses out the number on the own road, if it is still there. The round is always finished. */
export function rollStar(game: StarGame, value: number): StarGame {
  if (game.winners.length > 0) return game;
  const player = game.turn;
  const at = game.roads[player].indexOf(value);
  const open = !game.crossed[player][at];
  const crossed = open ? game.crossed.with(player, game.crossed[player].with(at, true)) : game.crossed;
  const turn = 1 - player;
  const winners = turn === game.first ? crossed.flatMap((road, p) => (road.every(Boolean) ? [p] : [])) : [];
  return { ...game, crossed, turn, last: { player, value, field: open ? at : null }, winners };
}
