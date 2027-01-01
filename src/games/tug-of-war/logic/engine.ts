export interface GameConfig {
  /** Steps from the middle to each end. */
  road: number;
  /** Two; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  road: number;
  /** Where the candy is: below 0 on the way to the first player, above 0 on the way to the second. */
  candy: number;
  turn: 0 | 1;
  rolls: number;
  last: { player: 0 | 1; value: number } | null;
  winner: 0 | 1 | null;
}

export const ROADS = [7, 10] as const;
/** After so many rolls the candy goes to whoever it is closer to. */
export const MOST_ROLLS = 40;

export const defaultConfig = (): GameConfig => ({ road: 7, names: ['', ''] });

/** The candy starts a little closer to the player who rolls second: that makes up for the first roll. */
export const newGame = (road: number, first: number): Game => ({
  road,
  candy: first === 0 ? 2 : -2,
  turn: first === 0 ? 0 : 1,
  rolls: 0,
  last: null,
  winner: null,
});

export function pull(game: Game, value: number): Game {
  if (game.winner !== null) return game;
  const player = game.turn;
  const candy = Math.max(-game.road, Math.min(game.road, game.candy + (player === 0 ? -value : value)));
  const rolls = game.rolls + 1;
  const next = { ...game, candy, rolls, turn: player === 0 ? (1 as const) : (0 as const), last: { player, value } };
  if (Math.abs(candy) === game.road || (rolls >= MOST_ROLLS && candy !== 0))
    return { ...next, winner: candy < 0 ? 0 : 1 };
  return next;
}
