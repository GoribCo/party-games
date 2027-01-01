export interface GameConfig {
  /** How many dominoes a full chain has. */
  dominoes: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export type Domino = [number, number];

export interface Game {
  dominoes: number;
  /** Everybody's chain; the domino all start with is not in it. */
  chains: Domino[][];
  first: number;
  turn: number;
  /** Rolls left in this turn. */
  tries: number;
  last: { player: number; dice: Domino; fits: boolean } | null;
  winners: number[];
}

export const LENGTHS = [5, 7] as const;
export const MAX_PLAYERS = 4;
/** A roll fits less than one time in three, so there is a second one. */
export const TRIES = 2;
export const START: Domino = [3, 6];

export const defaultConfig = (): GameConfig => ({ dominoes: 5, names: ['', ''] });

export const newGame = (dominoes: number, players: number, first = 0): Game => ({
  dominoes,
  chains: Array.from({ length: players }, () => []),
  first,
  turn: first,
  tries: TRIES,
  last: null,
  winners: [],
});

/** The number at the end of a chain: the next domino must have it. */
export const endOf = (chain: Domino[]) => (chain.at(-1) ?? START)[1];

/** The dice as a domino that fits the end, or null. */
export const fit = (end: number, [a, b]: Domino): Domino | null => (a === end ? [a, b] : b === end ? [b, a] : null);

/** A roll that fits is added and ends the turn; otherwise there is another try. */
export function rolled(game: Game, dice: Domino): Game {
  if (game.winners.length > 0) return game;
  const player = game.turn;
  const domino = fit(endOf(game.chains[player]), dice);
  const last = { player, dice, fits: domino !== null };
  if (!domino && game.tries > 1) return { ...game, tries: game.tries - 1, last };
  const chains = domino ? game.chains.with(player, [...game.chains[player], domino]) : game.chains;
  const turn = (player + 1) % chains.length;
  // the round is always finished, so that everybody has had equally many turns
  return {
    ...game,
    chains,
    turn,
    tries: TRIES,
    last,
    winners: turn === game.first ? chains.flatMap((chain, p) => (chain.length === game.dominoes ? [p] : [])) : [],
  };
}
