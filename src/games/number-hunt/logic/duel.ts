import { shuffle } from '@/games/shared/logic/shuffle';
import { scatter, type Spot } from './map';

export type Player = 0 | 1;

/** Two players at the same time: one looks for a number, on the map or by turning cards, while the other fills squares. Whoever fills every square wins. */
export interface Duel {
  map: Spot[];
  /** Numbers found on this map. */
  found: number[];
  /** With cards: those still to turn, the next one first. Null when a number is looked for on the map. */
  deck: number[] | null;
  /** The card turned last. */
  card: number | null;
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
/** Every number is on two cards. */
const CARDS = 10;
export const FULL_DECK = 2 * CARDS;
/** The first to look for a number has some squares already, because the other one starts to fill at once. */
export const HEAD_START = 4;

const pick = (list: number[], random: () => number) => list[Math.floor(random() * list.length)];
const upTo = (n: number) => Array.from({ length: n }, (_, i) => i);
const openSquares = (filled: number[]) => upTo(SQUARES).filter((square) => !filled.includes(square));
export const other = (player: Player): Player => (player === 0 ? 1 : 0);

const newDeck = (random: () => number) => shuffle([...upTo(CARDS), ...upTo(CARDS)], random).map((i) => i + 1);

export function newDuel(seeker: Player = 0, random: () => number = Math.random, cards = false): Duel {
  const filled: Duel['filled'] = [[], []];
  filled[seeker] = shuffle(upTo(SQUARES), random).slice(0, HEAD_START);
  return {
    map: scatter(NUMBERS, random),
    found: [],
    deck: cards ? newDeck(random) : null,
    card: null,
    target: pick(upTo(cards ? CARDS : NUMBERS), random) + 1,
    seeker,
    filled,
    lit: pick(upTo(SQUARES), random),
    winner: null,
  };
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
    target: pick(
      upTo(NUMBERS)
        .map((i) => i + 1)
        .filter((i) => !found.includes(i)),
      random
    ),
    seeker,
    lit: pick(openSquares(game.filled[game.seeker]), random),
  };
}

/** With cards: the seeker turns the next one. When it is the right number, the roles swap and the cards are shuffled again. */
export function turnCard(game: Duel, random: () => number = Math.random): Duel {
  if (game.winner !== null || !game.deck) return game;
  const [card, ...deck] = game.deck;
  if (card !== game.target) return { ...game, deck, card };
  return {
    ...game,
    deck: newDeck(random),
    card,
    // never the same number twice in a row, so that the card on the table is not the right one already
    target: pick(
      upTo(CARDS)
        .map((i) => i + 1)
        .filter((n) => n !== card),
      random
    ),
    seeker: other(game.seeker),
    lit: pick(openSquares(game.filled[game.seeker]), random),
  };
}
