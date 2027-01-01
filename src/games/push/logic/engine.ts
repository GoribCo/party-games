/** 0 sits on the left and pushes to the right, 1 sits on the right and pushes to the left. */
export type Player = 0 | 1;
/** `dice`: six rows and a die, three pairs off the table win. `cards`: ten rows and number cards, five pairs win. */
export type Rule = 'dice' | 'cards';

export interface GameConfig {
  rule: Rule;
  /** One for each side; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  rule: Rule;
  /** Where each pair stands: 0 in the middle, above 0 towards player 1, below 0 towards player 0. At `REACH` it is off the table. */
  rows: number[];
  turn: Player;
  /** Pushes left in this turn. */
  pushes: number;
  /** The latest number and what it did. */
  last: { player: Player; row: number; moved: boolean } | null;
  winner: Player | null;
}

/** Pushes that take a pair from the middle off the table. */
export const REACH = 2;
export const PUSHES = 2;
export const RULES: Record<Rule, { rows: number; /** Pairs to push off. */ goal: number }> = {
  dice: { rows: 6, goal: 3 },
  cards: { rows: 10, goal: 5 },
};

export const defaultConfig = (): GameConfig => ({ rule: 'dice', names: ['', ''] });
export const other = (player: Player): Player => (player === 0 ? 1 : 0);

/** The very first turn has one push less, which makes the game fair for both. */
export const newGame = (rule: Rule, first: Player = 0): Game => ({
  rule,
  rows: Array(RULES[rule].rows).fill(0),
  turn: first,
  pushes: PUSHES - 1,
  last: null,
  winner: null,
});

const direction = (player: Player) => (player === 0 ? 1 : -1);

export const isOff = (game: Game, row: number) => Math.abs(game.rows[row]) === REACH;
/** Pairs this player has pushed off the table. */
export const pairsOf = (game: Game, player: Player) =>
  game.rows.filter((at) => at === direction(player) * REACH).length;

/** The next number, as a row counted from 0. The die can show a pair that is gone; cards of those pairs are out of the deck. */
export function nextRow(game: Game, random: () => number = Math.random): number {
  const rows = game.rows.map((_, row) => row).filter((row) => game.rule === 'dice' || !isOff(game, row));
  return rows[Math.floor(random() * rows.length)];
}

/** Pushes the pair in that row one step away from the player whose turn it is. */
export function push(game: Game, row: number): Game {
  if (game.winner !== null || !(row in game.rows)) return game;
  const player = game.turn;
  const moved = !isOff(game, row);
  const over = game.pushes === 1;
  const next: Game = {
    ...game,
    rows: moved ? game.rows.with(row, game.rows[row] + direction(player)) : game.rows,
    turn: over ? other(player) : player,
    pushes: over ? PUSHES : game.pushes - 1,
    last: { player, row, moved },
  };
  return pairsOf(next, player) === RULES[game.rule].goal ? { ...next, turn: player, winner: player } : next;
}
