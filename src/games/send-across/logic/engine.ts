import type { DiceFace } from '@/games/shared/dice/rollDice';

export type Player = 0 | 1;
/** `one`: a die decides. `choose`: two dice, and the player takes one of them. */
export type Rule = 'one' | 'choose';

export interface GameConfig {
  rule: Rule;
  discs: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Game {
  rule: Rule;
  /** The discs on each side, by number, so that each can be followed on its way across. */
  sides: [number[], number[]];
  turn: Player;
  /** The dice on the table while the player still has to choose. */
  dice: DiceFace[] | null;
  /** How often anybody has rolled. */
  rolls: number;
  /** What the last turn did; `moved` is 0 when the player had too few discs. */
  last: { player: Player; moved: number } | null;
  winner: Player | null;
}

export const DISCS = [6, 8] as const;
/** After this many rolls each, whoever has fewer discs wins. */
export const MOST_ROLLS = 15;

export const defaultConfig = (): GameConfig => ({ rule: 'one', discs: 6, names: ['', ''] });
export const other = (player: Player): Player => (player === 0 ? 1 : 0);

/** The starter has one disc more. That makes up for the first roll, and the odd number of discs rules out a draw. */
export function newGame({ rule, discs }: Pick<GameConfig, 'rule' | 'discs'>, first: Player = 0): Game {
  const all = Array.from({ length: 2 * discs + 1 }, (_, i) => i);
  const start = discs + (first === 0 ? 1 : 0);
  return {
    rule,
    sides: [all.slice(0, start), all.slice(start)],
    turn: first,
    dice: null,
    rolls: 0,
    last: null,
    winner: null,
  };
}

export const diceCount = (rule: Rule) => (rule === 'one' ? 1 : 2);

/** Only as many discs as the player has can go across. */
export const canMove = (game: Game, count: number) => count <= game.sides[game.turn].length;

function endTurn(game: Game, moved: number): Game {
  const player = game.turn;
  const mine = game.sides[player];
  const left = mine.slice(0, mine.length - moved);
  const theirs = [...game.sides[other(player)], ...mine.slice(mine.length - moved)];
  const sides: Game['sides'] = player === 0 ? [left, theirs] : [theirs, left];
  const next: Game = { ...game, sides, dice: null, turn: other(player), last: { player, moved } };
  if (left.length === 0) return { ...next, winner: player };
  if (next.rolls < 2 * MOST_ROLLS) return next;
  return { ...next, winner: sides[0].length < sides[1].length ? 0 : 1 };
}

/** The dice are on the table. One die moves at once; with two the player chooses, unless neither fits. */
export function roll(game: Game, dice: DiceFace[]): Game {
  if (game.winner !== null || game.dice || dice.length !== diceCount(game.rule)) return game;
  const next = { ...game, rolls: game.rolls + 1 };
  if (!dice.some((d) => canMove(game, d))) return endTurn(next, 0);
  return dice.length === 1 ? endTurn(next, dice[0]) : { ...next, dice };
}

export function choose(game: Game, value: DiceFace): Game {
  return game.dice?.includes(value) && canMove(game, value) ? endTurn(game, value) : game;
}
