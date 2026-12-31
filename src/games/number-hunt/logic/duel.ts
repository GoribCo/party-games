import { shuffle } from '../../shared/shuffle';
import { scatter, type Spot } from './map';

export type Player = 0 | 1;

/** Two players at the same time: one looks for a number while the other fills squares. Whoever fills every square wins. */
export interface Duel {
  map: Spot[];
  /** Numbers found on this map. */
  found: number[];
  /** The number to look for. */
  target: number;
  seeker: Player;
  /** The squares each player has filled. */
  filled: [number[], number[]];
  /** The square to tap next. */
  lit: number;
  winner: Player | null;
}

export const COLS = 8;
export const SQUARES = 40;
const NUMBERS = 30;
/** The first to look for a number has some squares already, because the other one starts to fill at once. */
export const HEAD_START = 4;

const pick = (list: number[], random: () => number) => list[Math.floor(random() * list.length)];
const upTo = (n: number) => Array.from({ length: n }, (_, i) => i);
const openSquares = (filled: number[]) => upTo(SQUARES).filter((square) => !filled.includes(square));
export const other = (player: Player): Player => (player === 0 ? 1 : 0);

export function newDuel(seeker: Player = 0, random: () => number = Math.random): Duel {
  const filled: Duel['filled'] = [[], []];
  filled[seeker] = shuffle(upTo(SQUARES), random).slice(0, HEAD_START);
  return { map: scatter(NUMBERS, random), found: [], target: pick(upTo(NUMBERS), random) + 1, seeker, filled, lit: pick(upTo(SQUARES), random), winner: null };
}

function addSquare(game: Duel, random: () => number): Duel {
  const player = other(game.seeker);
  const squares = [...game.filled[player], game.lit];
  const filled: Duel['filled'] = player === 0 ? [squares, game.filled[1]] : [game.filled[0], squares];
  if (squares.length === SQUARES) return { ...game, filled, winner: player };
  return { ...game, filled, lit: pick(openSquares(squares), random) };
}

/** The other player taps a square. Only the lit one counts, and the next one lights up. */
export function fillSquare(game: Duel, square: number, random: () => number = Math.random): Duel {
  return game.winner === null && square === game.lit ? addSquare(game, random) : game;
}

/** The seeker taps a number. The right one swaps the roles; a wrong one gives the other player a square. */
export function seek(game: Duel, n: number, random: () => number = Math.random): Duel {
  if (game.winner !== null || game.found.includes(n) || !game.map.some((spot) => spot.n === n)) return game;
  if (n !== game.target) return addSquare(game, random);
  const all = [...game.found, n];
  // every number found: a new map
  const fresh = all.length === NUMBERS;
  const found = fresh ? [] : all;
  const seeker = other(game.seeker);
  return {
    ...game,
    map: fresh ? scatter(NUMBERS, random) : game.map,
    found,
    target: pick(upTo(NUMBERS).map((i) => i + 1).filter((i) => !found.includes(i)), random),
    seeker,
    lit: pick(openSquares(game.filled[game.seeker]), random),
  };
}
