/** `one`: the die gives the lane. `two`: the player chooses between two dice. */
export type Rule = 'one' | 'two';
export type Player = 0 | 1;

export interface GameConfig {
  rule: Rule;
  /** Steps from each side to a star. */
  steps: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  steps: number;
  /** For each player the steps made in every lane. */
  made: [number[], number[]];
  /** Who has taken the star of each lane. */
  stars: (Player | null)[];
  /** Lanes to choose from, after rolling two different dice. */
  choice: number[] | null;
  turn: Player;
  /** Rolls the player still has in this turn. */
  rolls: number;
  last: { player: Player; lane: number; star: boolean } | null;
}

export const LANES = 6;
export const STEPS = [3, 4, 5] as const;
/** With three stars somebody has always won: a race to four would end in a draw most of the time. */
export const ENOUGH = LANES / 2;
/** The first player starts with one roll, and after that everybody has two. That way nobody is ahead by starting. */
const ROLLS = 2;

export const defaultConfig = (): GameConfig => ({ rule: 'one', steps: 4, names: ['', ''] });

export function newGame(steps: number, first: Player = 0): Game {
  return {
    steps,
    made: [Array(LANES).fill(0), Array(LANES).fill(0)],
    stars: Array(LANES).fill(null),
    choice: null,
    turn: first,
    rolls: 1,
    last: null,
  };
}

export const starsOf = (game: Game, player: Player) => game.stars.filter((owner) => owner === player).length;
/** Lanes that still have a star. The dice show no others, so that no roll is wasted. */
export const openLanes = (game: Game) => game.stars.flatMap((owner, lane) => (owner === null ? [lane] : []));

/** The first with three stars; null while the game goes on. */
export const winnerOf = (game: Game): Player | null =>
  ([0, 1] as const).find((p) => starsOf(game, p) >= ENOUGH) ?? null;
export const isOver = (game: Game) => winnerOf(game) !== null;

/** One lane is walked at once; between two the player still has to choose. */
export function rolled(game: Game, lanes: number[]): Game {
  const different = [...new Set(lanes)];
  if (game.choice !== null || isOver(game) || different.some((lane) => game.stars[lane] !== null)) return game;
  return different.length === 1 ? walk({ ...game, choice: different }, different[0]) : { ...game, choice: different };
}

/** One step in a lane. Whoever has made all steps first takes the star. */
export function walk(game: Game, lane: number): Game {
  if (!game.choice?.includes(lane)) return game;
  const player = game.turn;
  const mine = game.made[player].with(lane, game.made[player][lane] + 1);
  const star = mine[lane] === game.steps;
  return {
    ...game,
    made: player === 0 ? [mine, game.made[1]] : [game.made[0], mine],
    stars: star ? game.stars.with(lane, player) : game.stars,
    choice: null,
    turn: game.rolls > 1 ? player : ((1 - player) as Player),
    rolls: game.rolls > 1 ? game.rolls - 1 : ROLLS,
    last: { player, lane, star },
  };
}
