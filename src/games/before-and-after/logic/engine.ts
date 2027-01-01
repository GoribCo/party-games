import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** The column in the middle shows the numbers from 1 up to this one. */
  numbers: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  numbers: number;
  /** For each player: which places are filled. Place 2n is before the number n + 1, place 2n + 1 after it. */
  boards: boolean[][];
  /** Everybody's own pile of cards. */
  piles: number[][];
  /** The card to be placed now. */
  card: number | null;
  first: number;
  turn: number;
  /** The latest card and where it went; null when it had no place. */
  last: { player: number; card: number; place: number | null } | null;
  /** Everybody whose board is full at the end of a round; empty while the game goes on. */
  winners: number[];
}

export const NUMBERS = [6, 9] as const;
export const MAX_PLAYERS = 4;
/** Each number is this often in a pile, and at most two of them are needed, so every board gets full. */
const COPIES = 4;

export const defaultConfig = (): GameConfig => ({ numbers: 6, names: ['', ''] });

/** The number that belongs in a place. */
export const cardFor = (place: number) => Math.floor(place / 2) + (place % 2 === 0 ? 0 : 2);

/** The free places for a card: after the number before it, and before the number after it. */
export const placesFor = (board: boolean[], card: number) =>
  board.flatMap((filled, place) => (!filled && cardFor(place) === card ? [place] : []));

export const filled = (board: boolean[]) => board.filter(Boolean).length;

export function newGame(numbers: number, players: number, first = 0, random: () => number = Math.random): Game {
  const cards = Array.from({ length: (numbers + 2) * COPIES }, (_, i) => i % (numbers + 2));
  return {
    numbers,
    boards: Array.from({ length: players }, () => Array(numbers * 2).fill(false)),
    piles: Array.from({ length: players }, () => shuffle(cards, random)),
    card: null,
    first,
    turn: first,
    last: null,
    winners: [],
  };
}

/** Takes the next card. One without a free place is gone, and so is the turn. */
export function draw(game: Game): Game {
  if (game.card !== null || game.winners.length > 0) return game;
  const [card, ...pile] = game.piles[game.turn];
  const next = { ...game, piles: game.piles.with(game.turn, pile) };
  return placesFor(game.boards[game.turn], card).length > 0
    ? { ...next, card }
    : endTurn({ ...next, last: { player: game.turn, card, place: null } });
}

/** Puts the card in a place. In a wrong place nothing happens. */
export function put(game: Game, place: number): Game {
  const board = game.boards[game.turn];
  if (game.card === null || !placesFor(board, game.card).includes(place)) return game;
  return endTurn({
    ...game,
    boards: game.boards.with(game.turn, board.with(place, true)),
    card: null,
    last: { player: game.turn, card: game.card, place },
  });
}

/** The round is always finished, so that everybody has drawn equally often. */
function endTurn(game: Game): Game {
  const turn = (game.turn + 1) % game.boards.length;
  const winners = turn === game.first ? game.boards.flatMap((board, p) => (board.every(Boolean) ? [p] : [])) : [];
  return { ...game, turn, winners };
}
