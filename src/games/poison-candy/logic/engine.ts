/** Who knows where the poison is: each player chooses one in secret, or the phone hides them and nobody knows. */
export type Rule = 'secret' | 'hidden';
/** Index of a player, from 0. */
export type Player = number;
/** Index of a candy on the table, from 0. */
export type Candy = number;

export interface GameConfig {
  rule: Rule;
  candies: number;
  /** One for each player, empty for a player without a name. */
  names: string[];
}

export interface Game {
  rule: Rule;
  players: number;
  /** The poison each player chose. In the hidden game: the ones the phone chose, which belong to nobody. */
  poisons: Candy[];
  /** Who took each candy, null while it is on the table. */
  takenBy: (Player | null)[];
  /** Players who took a poison, the first one first. */
  out: Player[];
  /** The candy taken last. */
  last: Candy | null;
  /** Whose turn it is. */
  turn: Player;
}

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 6;
export const CANDY_CHOICES = [12, 16, 20, 24] as const;

type Random = () => number;

export const defaultConfig = (): GameConfig => ({ rule: 'secret', candies: 16, names: ['', ''] });

/** `candies` different places, chosen by chance. */
function hide(count: number, candies: number, random: Random): Candy[] {
  const left = Array.from({ length: candies }, (_, i) => i);
  return Array.from({ length: count }, () => left.splice(Math.floor(random() * left.length), 1)[0]);
}

/** The hidden game has one poison fewer than players, so exactly one player is left. */
export const newGame = (
  { rule, candies, names }: GameConfig,
  first: Player = 0,
  random: Random = Math.random
): Game => ({
  rule,
  players: names.length,
  poisons: rule === 'hidden' ? hide(names.length - 1, candies, random) : [],
  takenBy: Array(candies).fill(null),
  out: [],
  last: null,
  turn: first,
});

/** Who has to choose a poison next, or null when all have. */
export const nextChooser = (game: Game): Player | null =>
  game.rule === 'secret' && game.poisons.length < game.players ? game.poisons.length : null;

/** Two players may choose the same candy: telling the second one would give the first one's secret away. */
export function choosePoison(game: Game, candy: Candy): Game {
  if (nextChooser(game) === null || !(candy in game.takenBy)) return game;
  return { ...game, poisons: [...game.poisons, candy] };
}

export const isPoison = (game: Game, candy: Candy) => game.poisons.includes(candy);

/** The players who poisoned this candy. Nobody did in the hidden game. */
export const poisonersOf = (game: Game, candy: Candy): Player[] =>
  game.rule === 'hidden' ? [] : game.poisons.flatMap((c, player) => (c === candy ? [player] : []));

export const playersLeft = (game: Game): Player[] =>
  Array.from({ length: game.players }, (_, p) => p).filter((p) => !game.out.includes(p));

/** Over when one player is left, or when no poison is: then those left win together. */
export const isOver = (game: Game) =>
  nextChooser(game) === null && (playersLeft(game).length === 1 || game.poisons.every((c) => game.takenBy[c] !== null));

/** The player whose turn it is takes a candy. A poison puts that player out, even their own. */
export function takeCandy(game: Game, candy: Candy): Game {
  if (nextChooser(game) !== null || isOver(game) || game.takenBy[candy] !== null) return game;
  const after = {
    ...game,
    takenBy: game.takenBy.map((p, c) => (c === candy ? game.turn : p)),
    out: isPoison(game, candy) ? [...game.out, game.turn] : game.out,
    last: candy,
  };
  let turn = game.turn;
  do turn = (turn + 1) % game.players;
  while (after.out.includes(turn));
  return { ...after, turn };
}

/** The poison that put this player out, null for a player who is still in. */
export const poisonTakenBy = (game: Game, player: Player): Candy | null =>
  game.poisons.find((c) => game.takenBy[c] === player) ?? null;

/** Best first: those still in, then the last one out, and so on. */
export const ranking = (game: Game): Player[] => [...playersLeft(game), ...[...game.out].reverse()];
