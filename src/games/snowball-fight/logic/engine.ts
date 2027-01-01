export interface GameConfig {
  /** Snowmen on each side. */
  snowmen: number;
  /** Two; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  /** For each player: which of their snowmen are still standing. */
  yards: boolean[][];
  first: 0 | 1;
  turn: 0 | 1;
  /** Snowballs left to throw in this turn; 0 before the die is rolled. */
  balls: number;
  last: { player: 0 | 1; rolled: number } | null;
  winners: number[];
}

export const SIZES = [9, 15] as const;

export const defaultConfig = (): GameConfig => ({ snowmen: 9, names: ['', ''] });

/** Every third snowman is a big one: it falls only when two snowballs of the same turn hit it. */
export const costOf = (snowman: number) => (snowman % 3 === 1 ? 2 : 1);

export const newGame = (snowmen: number, first = 0): Game => ({
  yards: [0, 1].map(() => Array(snowmen).fill(true)),
  first: first === 0 ? 0 : 1,
  turn: first === 0 ? 0 : 1,
  balls: 0,
  last: null,
  winners: [],
});

export const other = (player: number): 0 | 1 => (player === 0 ? 1 : 0);
export const standing = (yard: boolean[]) => yard.filter(Boolean).length;

/** Whether whoever's turn it is can knock this one down. */
export const canHit = (game: Game, snowman: number) =>
  game.balls >= costOf(snowman) && game.yards[other(game.turn)][snowman];

export function rolled(game: Game, balls: number): Game {
  if (game.balls > 0 || game.winners.length > 0) return game;
  return settle({ ...game, balls, last: { player: game.turn, rolled: balls } });
}

export function hit(game: Game, snowman: number): Game {
  if (!canHit(game, snowman)) return game;
  const target = other(game.turn);
  return settle({
    ...game,
    yards: game.yards.with(target, game.yards[target].with(snowman, false)),
    balls: game.balls - costOf(snowman),
  });
}

/** The turn ends when nothing can be hit any more. Both have equally many turns, so both can win together. */
function settle(game: Game): Game {
  if (game.yards[0].some((_, i) => canHit(game, i))) return game;
  const turn = other(game.turn);
  const empty = game.yards.map((yard) => standing(yard) === 0);
  return { ...game, balls: 0, turn, winners: turn === game.first ? [0, 1].filter((p) => empty[other(p)]) : [] };
}
