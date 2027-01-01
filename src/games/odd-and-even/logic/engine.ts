import { shuffle } from '@/games/shared/logic/shuffle';

export interface GameConfig {
  /** Rows of each triangle. */
  rows: number;
  /** Two names; empty for a player without a name of their own. */
  names: string[];
}

export const ROWS = [3, 4] as const;
export const circlesIn = (rows: number) => (rows * (rows + 1)) / 2;

export interface Game {
  rows: number;
  /** Colored circles: the first player has the odd numbers, the second one the even numbers. */
  colored: [number, number];
  pile: number[];
  /** Who draws next. The card decides for whom it counts. */
  turn: number;
  last: { card: number; side: number } | null;
  /** Null while the game goes on. */
  winner: number | null;
}

export const defaultConfig = (): GameConfig => ({ rows: 4, names: ['', ''] });

/** As many odd as even cards: 1 to 10, twice. */
const newPile = (random: () => number) =>
  shuffle(
    Array.from({ length: 20 }, (_, i) => (i % 10) + 1),
    random
  );

export const newGame = (rows: number, first = 0, random: () => number = Math.random): Game => ({
  rows,
  colored: [0, 0],
  pile: newPile(random),
  turn: first,
  last: null,
  winner: null,
});

/** After all its circles, one more card takes the star. */
export function draw(game: Game, random: () => number = Math.random): Game {
  if (game.winner !== null) return game;
  const [card, ...pile] = game.pile;
  const side = card % 2 === 1 ? 0 : 1;
  const colored = game.colored.with(side, game.colored[side] + 1) as Game['colored'];
  return {
    ...game,
    colored,
    pile: pile.length > 0 ? pile : newPile(random),
    turn: 1 - game.turn,
    last: { card, side },
    winner: colored[side] > circlesIn(game.rows) ? side : null,
  };
}
