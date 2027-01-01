import { shuffle } from '@/games/shared/logic/shuffle';

/** Two players with two colors each, 2–6 or 1–9, or face-down cards in four colors. */
export type Rule = 'few' | 'many' | 'places';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const defaultConfig = (): GameConfig => ({ rule: 'few', names: ['', ''] });
export const maxPlayers = (rule: Rule) => (rule === 'places' ? 4 : 2);

export const RANGE = { few: [2, 6], many: [1, 9] } as const;

export interface Card {
  color: number;
  value: number;
}

export interface Draws {
  /** All cards in the order in which they come. */
  pile: Card[];
  drawn: number;
  winner: number | null;
}

/** Every number once in each of the four colors. */
export function newDraws(rule: 'few' | 'many', random: () => number = Math.random): Draws {
  const [from, to] = RANGE[rule];
  return {
    pile: shuffle(
      Array.from({ length: (to - from + 1) * 4 }, (_, i) => ({ color: i % 4, value: from + Math.floor(i / 4) })),
      random
    ),
    drawn: 0,
    winner: null,
  };
}

/** The first player has the first two colors, the second player the others. */
export const ownerOf = (color: number) => Math.floor(color / 2);
export const isOut = (game: Draws, color: number, value: number) =>
  game.pile.slice(0, game.drawn).some((c) => c.color === color && c.value === value);
export const left = (game: Draws, player: number) =>
  game.pile.slice(game.drawn).filter((c) => ownerOf(c.color) === player).length;

export function draw(game: Draws): Draws {
  if (game.winner !== null) return game;
  const next = { ...game, drawn: game.drawn + 1 };
  const player = ownerOf(game.pile[game.drawn].color);
  return left(next, player) === 0 ? { ...next, winner: player } : next;
}
