import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Claim {
  player: number;
  /** The cards that were really put down. */
  cards: number[];
}

export interface Game {
  /** The cards are 1 to this number, four of each. */
  highest: number;
  hands: number[][];
  /** The face-down cards in the middle, without the latest ones. */
  under: number[];
  /** The number everybody says until the cards are turned over; null when a new pile begins. */
  number: number | null;
  /** The latest cards; the next player believes it or turns them over. */
  claim: Claim | null;
  turn: number;
  /** Set when cards have been turned over: whether the claim was true, and who takes the pile. */
  shown: { claim: Claim; number: number; honest: boolean; doubter: number; taker: number; count: number } | null;
  turns: number;
  winners: number[];
}

export const MAX_PLAYERS = 4;
export const MOST_CARDS = 3;
const HAND = 8;
/** After so many turns for each player, fewest cards wins. */
export const TURNS_EACH = 20;

export const defaultConfig = (): GameConfig => ({ names: ['', ''] });

const sorted = (cards: number[]) => [...cards].sort((a, b) => a - b);

/** Two players leave eight cards out, so nobody knows what the other one holds. */
export function newGame(players: number, first = 0, random: () => number = Math.random): Game {
  const highest = players === 4 ? 8 : 6;
  const cards = shuffle(
    Array.from({ length: highest * 4 }, (_, i) => (i % highest) + 1),
    random
  );
  return {
    highest,
    hands: Array.from({ length: players }, (_, p) => sorted(cards.slice(p * HAND, (p + 1) * HAND))),
    under: [],
    number: null,
    claim: null,
    turn: first,
    shown: null,
    turns: 0,
    winners: [],
  };
}

/** Puts one to three cards face down. The number is chosen only when a new pile begins. */
export function put(game: Game, indexes: number[], number: number): Game {
  if (game.winners.length > 0 || game.claim || indexes.length < 1 || indexes.length > MOST_CARDS) return game;
  if (game.number === null && !(number >= 1 && number <= game.highest)) return game;
  const player = game.turn;
  const hand = game.hands[player];
  const next: Game = {
    ...game,
    hands: game.hands.with(
      player,
      hand.filter((_, i) => !indexes.includes(i))
    ),
    number: game.number ?? number,
    claim: { player, cards: indexes.map((i) => hand[i]) },
    shown: null,
    turn: (player + 1) % game.hands.length,
    turns: game.turns + 1,
  };
  if (next.turns < TURNS_EACH * game.hands.length) return next;
  const fewest = Math.min(...next.hands.map((h) => h.length));
  return { ...next, winners: next.hands.flatMap((h, p) => (h.length === fewest ? [p] : [])) };
}

/** Believing somebody's last cards means that they have won. */
export function believe(game: Game): Game {
  if (!game.claim || game.winners.length > 0) return game;
  const { player, cards } = game.claim;
  return {
    ...game,
    under: [...game.under, ...cards],
    claim: null,
    winners: game.hands[player].length === 0 ? [player] : [],
  };
}

/** Turns the latest cards over. Whoever was wrong takes the whole pile, and a new one begins. */
export function doubt(game: Game): Game {
  if (!game.claim || game.number === null || game.winners.length > 0) return game;
  const { claim, number, turn: doubter } = game;
  const honest = claim.cards.every((c) => c === number);
  const taker = honest ? doubter : claim.player;
  const cards = [...game.under, ...claim.cards];
  const hands = game.hands.with(taker, sorted([...game.hands[taker], ...cards]));
  return {
    ...game,
    hands,
    under: [],
    number: null,
    claim: null,
    shown: { claim, number, honest, doubter, taker, count: cards.length },
    // whoever was right goes on; after a wrong doubt it is the next player's turn
    turn: honest ? (doubter + 1) % hands.length : doubter,
    winners: hands[claim.player].length === 0 ? [claim.player] : [],
  };
}
