import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** Everybody crosses out the numbers from 1 up to this one. */
  numbers: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  numbers: number;
  /** The numbers each player has crossed out. */
  crossed: number[][];
  pile: number[];
  /** Two cards, while the player chooses between plus and minus. */
  cards: [number, number] | null;
  first: number;
  turn: number;
  /** The latest cards, the larger one first, and the number crossed out; null when nothing was left to cross out. */
  last: { player: number; cards: [number, number]; number: number | null } | null;
  /** Everybody who has crossed out everything at the end of a round; empty while the game goes on. */
  winners: number[];
}

export const NUMBERS = [6, 9] as const;
export const MAX_PLAYERS = 6;
const COPIES = 4;

export const defaultConfig = (): GameConfig => ({ numbers: 6, names: ['', ''] });

/** Cards from 0 up to the largest number on the board. */
const newPile = (numbers: number, random: () => number) =>
  shuffle(
    Array.from({ length: (numbers + 1) * COPIES }, (_, i) => i % (numbers + 1)),
    random
  );

export function newGame(numbers: number, players: number, first = 0, random: () => number = Math.random): Game {
  return {
    numbers,
    crossed: Array.from({ length: players }, () => []),
    pile: newPile(numbers, random),
    cards: null,
    first,
    turn: first,
    last: null,
    winners: [],
  };
}

/** What the player can still cross out: the sum, the difference, or both. */
export function choices(game: Game, [a, b]: [number, number], player = game.turn): number[] {
  return [...new Set([a + b, Math.abs(a - b)])].filter(
    (n) => n >= 1 && n <= game.numbers && !game.crossed[player].includes(n)
  );
}

/** Two cards. When neither the sum nor the difference is left, the turn is over. */
export function draw(game: Game, random: () => number = Math.random): Game {
  if (game.cards !== null || game.winners.length > 0) return game;
  const pile = game.pile.length < 2 ? newPile(game.numbers, random) : game.pile;
  const cards: [number, number] = [Math.max(pile[0], pile[1]), Math.min(pile[0], pile[1])];
  const next = { ...game, pile: pile.slice(2) };
  return choices(game, cards).length > 0
    ? { ...next, cards }
    : endTurn({ ...next, last: { player: game.turn, cards, number: null } });
}

export function cross(game: Game, number: number): Game {
  if (game.cards === null || !choices(game, game.cards).includes(number)) return game;
  return endTurn({
    ...game,
    crossed: game.crossed.with(game.turn, [...game.crossed[game.turn], number]),
    cards: null,
    last: { player: game.turn, cards: game.cards, number },
  });
}

/** The round is always finished, so that everybody has drawn equally often. */
function endTurn(game: Game): Game {
  const turn = (game.turn + 1) % game.crossed.length;
  const winners = turn === game.first ? game.crossed.flatMap((n, p) => (n.length === game.numbers ? [p] : [])) : [];
  return { ...game, turn, winners };
}
