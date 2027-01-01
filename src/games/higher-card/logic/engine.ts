import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** How often the cards are turned. */
  rounds: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  rounds: number;
  /** Rounds that somebody has won. */
  played: number;
  pile: number[];
  /** The latest card of each player; null for those who are not in a tie. */
  cards: (number | null)[];
  /** Cards on the table that nobody has won yet. */
  stake: number;
  /** Who turns a card next: everybody, or those with the same highest card. */
  playing: number[];
  /** How many cards each player has won. */
  won: number[];
  /** Who has taken the cards on the table; null in a tie. */
  taker: number | null;
  winners: number[];
}

export const ROUNDS = [7, 12] as const;
export const MAX_PLAYERS = 4;
export const HIGHEST = 10;

export const defaultConfig = (): GameConfig => ({ rounds: 7, names: ['', ''] });

const newPile = (random: () => number) =>
  shuffle(
    Array.from({ length: HIGHEST * 4 }, (_, i) => (i % HIGHEST) + 1),
    random
  );
const everybody = (players: number) => Array.from({ length: players }, (_, p) => p);

export const newGame = (rounds: number, players: number, random: () => number = Math.random): Game => ({
  rounds,
  played: 0,
  pile: newPile(random),
  cards: Array(players).fill(null),
  stake: 0,
  playing: everybody(players),
  won: Array(players).fill(0),
  taker: null,
  winners: [],
});

/** Everybody who plays turns a card. The highest takes all cards on the table; with equal ones those players turn another. */
export function turnCards(game: Game, random: () => number = Math.random): Game {
  if (game.winners.length > 0) return game;
  const { playing } = game;
  const pile = game.pile.length < playing.length ? newPile(random) : game.pile;
  const cards = game.cards.map((_, p) => (playing.includes(p) ? pile[playing.indexOf(p)] : null));
  const best = Math.max(...playing.map((p) => cards[p]!));
  const top = playing.filter((p) => cards[p] === best);
  const next = { ...game, pile: pile.slice(playing.length), cards, stake: game.stake + playing.length };
  if (top.length > 1) return { ...next, playing: top, taker: null };
  const won = game.won.with(top[0], game.won[top[0]] + next.stake);
  const played = game.played + 1;
  const most = Math.max(...won);
  return {
    ...next,
    stake: 0,
    playing: everybody(won.length),
    won,
    played,
    taker: top[0],
    winners: played === game.rounds ? won.flatMap((n, p) => (n === most ? [p] : [])) : [],
  };
}
