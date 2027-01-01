export interface GameConfig {
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

/** After a roll: cross out the two numbers of the dice, or their sum. */
export type Choice = 'pair' | 'sum';

export interface Game {
  /** For each player: which of the numbers 1 to 12 are crossed out. */
  boards: boolean[][];
  first: number;
  turn: number;
  /** Rounds that are over. */
  rounds: number;
  /** The dice, while the player still has to choose. */
  dice: [number, number] | null;
  /** The numbers crossed out last; none when nothing was left to cross out. */
  last: { player: number; dice: [number, number]; numbers: number[] } | null;
  winners: number[];
}

export const NUMBERS = 12;
/** A 12 comes only with two sixes, so nobody has to wait for it for ever. */
export const ROUNDS = 12;
export const MAX_PLAYERS = 4;

export const defaultConfig = (): GameConfig => ({ names: ['', ''] });

export const newGame = (players: number, first = 0): Game => ({
  boards: Array.from({ length: players }, () => Array(NUMBERS).fill(false)),
  first,
  turn: first,
  rounds: 0,
  dice: null,
  last: null,
  winners: [],
});

export const crossed = (board: boolean[]) => board.filter(Boolean).length;

/** What a choice would cross out: only numbers that are still open. */
export function numbersFor(board: boolean[], [a, b]: [number, number], choice: Choice): number[] {
  return [...new Set(choice === 'sum' ? [a + b] : [a, b])].filter((n) => !board[n - 1]);
}

/** With nothing left to cross out the turn is over at once. */
export function rolled(game: Game, dice: [number, number]): Game {
  if (game.dice || game.winners.length > 0) return game;
  const board = game.boards[game.turn];
  const any = numbersFor(board, dice, 'pair').length + numbersFor(board, dice, 'sum').length > 0;
  return any ? { ...game, dice } : endTurn({ ...game, last: { player: game.turn, dice, numbers: [] } });
}

export function cross(game: Game, choice: Choice): Game {
  if (!game.dice) return game;
  const board = game.boards[game.turn];
  const numbers = numbersFor(board, game.dice, choice);
  if (numbers.length === 0) return game;
  return endTurn({
    ...game,
    boards: game.boards.with(
      game.turn,
      board.map((on, i) => on || numbers.includes(i + 1))
    ),
    dice: null,
    last: { player: game.turn, dice: game.dice, numbers },
  });
}

/** The round is always finished. The game ends with a full board or after the last round; most numbers wins. */
function endTurn(game: Game): Game {
  const turn = (game.turn + 1) % game.boards.length;
  if (turn !== game.first) return { ...game, turn };
  const rounds = game.rounds + 1;
  const counts = game.boards.map(crossed);
  const best = Math.max(...counts);
  return {
    ...game,
    turn,
    rounds,
    winners: best === NUMBERS || rounds === ROUNDS ? counts.flatMap((n, p) => (n === best ? [p] : [])) : [],
  };
}
