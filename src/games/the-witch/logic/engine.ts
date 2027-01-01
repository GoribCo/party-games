import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** The one card without a partner. */
export const WITCH = 0;
export const MAX_PLAYERS = 4;
/** Pairs in the game for so many players. */
const PAIRS: Record<number, number> = { 2: 7, 3: 9, 4: 11 };

export interface Game {
  /** A 0 is the witch. Whoever has no cards left is safe. */
  hands: number[][];
  turn: number;
  /** The card just drawn; the turn ends when the phone is handed over. */
  drawn: number | null;
  last: { player: number; from: number; pair: number | null } | null;
  loser: number | null;
}

export const defaultConfig = (): GameConfig => ({ names: ['', ''] });

/** Throws away every pair. */
export const withoutPairs = (hand: number[]) => hand.filter((card) => hand.filter((c) => c === card).length === 1);

export function newGame(players: number, first = 0, random: () => number = Math.random): Game {
  const cards = shuffle(
    [WITCH, ...Array.from({ length: PAIRS[players] * 2 }, (_, i) => Math.floor(i / 2) + 1)],
    random
  );
  const hands = Array.from({ length: players }, (_, p) =>
    withoutPairs(cards.filter((_, i) => (first + i) % players === p))
  );
  // very rarely somebody has only pairs: deal again
  return hands.some((h) => h.length < 2)
    ? newGame(players, first, random)
    : { hands, turn: first, drawn: null, last: null, loser: null };
}

/** The next player after this one who still has cards. */
export function after(game: Game, player: number): number {
  let next = player;
  do next = (next + 1) % game.hands.length;
  while (game.hands[next].length === 0);
  return next;
}

/** Whose cards the player draws from now. */
export const source = (game: Game) => after(game, game.turn);

/** Draws the card at this place of the neighbour's hand, and throws away the pair if there is one now. */
export function drawFrom(game: Game, index: number, random: () => number = Math.random): Game {
  if (game.drawn !== null || game.loser !== null) return game;
  const from = source(game);
  const card = game.hands[from][index];
  if (card === undefined) return game;
  const own = game.hands[game.turn];
  const pair = card !== WITCH && own.includes(card);
  const hands = game.hands
    .with(from, game.hands[from].toSpliced(index, 1))
    // mixed, so that nobody can follow the witch
    .with(game.turn, pair ? own.filter((c) => c !== card) : shuffle([...own, card], random));
  const left = hands.flatMap((h, p) => (h.length > 0 ? [p] : []));
  return {
    hands,
    turn: game.turn,
    drawn: card,
    last: { player: game.turn, from, pair: pair ? card : null },
    loser: left.length === 1 ? left[0] : null,
  };
}

export const endTurn = (game: Game): Game =>
  game.drawn === null || game.loser !== null ? game : { ...game, drawn: null, turn: after(game, game.turn) };
