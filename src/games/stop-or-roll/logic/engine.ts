import type { DiceFace } from '@/games/shared/dice/rollDice';

/** `one`: one die, and a 1 loses what the turn has brought. `two`: two dice; a 1 does the same, and two of them lose everything. */
export type Rule = 'one' | 'two';

export interface GameConfig {
  rule: Rule;
  /** The points to reach. */
  goal: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const MAX_PLAYERS = 6;
export const GOALS = [30, 50, 100] as const;
/** When nobody reaches the goal, most points win after this many rounds. */
export const MAX_ROUNDS = 30;

export interface Game {
  rule: Rule;
  goal: number;
  /** What everybody has put away. */
  totals: number[];
  first: number;
  turn: number;
  /** The rounds that are finished. */
  rounds: number;
  /** What this turn has brought so far. It is not safe yet. */
  pot: number;
  /** The end of the turn before: points put away, or lost by one 1 or by two. */
  last: { player: number; kind: 'kept' | 'lost' | 'all'; points: number } | null;
  winners: number[];
}

export const defaultConfig = (): GameConfig => ({ rule: 'one', goal: 50, names: ['', ''] });
export const newGame = (rule: Rule, goal: number, players: number, first = 0): Game => ({
  rule,
  goal,
  totals: Array(players).fill(0),
  first,
  turn: first,
  rounds: 0,
  pot: 0,
  last: null,
  winners: [],
});

/** The next player's turn. A round is always finished, and everybody who reaches the goal in it wins: who goes last has no advantage. */
function endTurn(game: Game, totals: number[], last: NonNullable<Game['last']>): Game {
  const turn = (game.turn + 1) % totals.length;
  const roundOver = turn === game.first;
  const rounds = game.rounds + (roundOver ? 1 : 0);
  const most = Math.max(...totals);
  const over = roundOver && (most >= game.goal || rounds === MAX_ROUNDS);
  const enough = Math.min(game.goal, most);
  return {
    ...game,
    totals,
    turn,
    rounds,
    pot: 0,
    last,
    winners: over ? totals.flatMap((n, p) => (n >= enough ? [p] : [])) : [],
  };
}

export function rolled(game: Game, dice: DiceFace[]): Game {
  if (game.winners.length > 0) return game;
  const ones = dice.filter((d) => d === 1).length;
  if (ones === 0) return { ...game, pot: game.pot + dice.reduce((sum, d) => sum + d, 0), last: null };
  if (ones === 1) return endTurn(game, game.totals, { player: game.turn, kind: 'lost', points: game.pot });
  return endTurn(game, game.totals.with(game.turn, 0), {
    player: game.turn,
    kind: 'all',
    points: game.totals[game.turn] + game.pot,
  });
}

/** Puts the points of this turn away. */
export function stop(game: Game): Game {
  if (game.pot === 0 || game.winners.length > 0) return game;
  return endTurn(game, game.totals.with(game.turn, game.totals[game.turn] + game.pot), {
    player: game.turn,
    kind: 'kept',
    points: game.pot,
  });
}
