import { BOARDS, type BoardName } from './boards';

export type Player = 0 | 1;
export interface GameConfig {
  board: BoardName;
  /** One name: the computer plays the other side. */
  names: string[];
}

export interface Move {
  from: number;
  to: number;
  /** The place of the piece that is jumped over and taken. */
  over: number | null;
}

export interface Game {
  board: BoardName;
  /** Whose piece stands on each place. */
  places: (Player | null)[];
  turn: Player;
  /** The piece that has just taken one and may jump again. */
  jumping: number | null;
  /** All moves so far. */
  moves: number;
  /** The moves since a piece was last taken. */
  quiet: number;
  last: (Move & { player: Player }) | null;
  /** `all`: every piece is taken. `stuck`: no move left. `quiet`: nobody takes any more, and more pieces win; null is a draw. */
  end: { winner: Player | null; why: 'all' | 'stuck' | 'quiet' } | null;
}

/** After so many moves without a piece being taken the game ends. */
export const MAX_QUIET = 40;

export const defaultConfig = (): GameConfig => ({ board: 'sixteen', names: ['', ''] });
export const other = (player: Player): Player => (player === 0 ? 1 : 0);
export const newGame = (board: BoardName, first: Player = 0): Game => ({
  board,
  places: BOARDS[board].start,
  turn: first,
  jumping: null,
  moves: 0,
  quiet: 0,
  last: null,
  end: null,
});
export const piecesOf = ({ places }: Pick<Game, 'places'>, player: Player) =>
  places.reduce<number>((n, p) => n + (p === player ? 1 : 0), 0);

/** Everything the player can do, jumps first. While a piece goes on jumping, only its jumps count. */
export function movesOf({ board, places, turn, jumping }: Game): Move[] {
  const { steps, jumps } = BOARDS[board];
  const enemy = other(turn);
  const takes: Move[] = [];
  const plain: Move[] = [];
  for (let from = 0; from < places.length; from++) {
    if (places[from] !== turn || (jumping !== null && jumping !== from)) continue;
    for (const [over, to] of jumps[from])
      if (places[over] === enemy && places[to] === null) takes.push({ from, to, over });
    if (jumping === null) for (const to of steps[from]) if (places[to] === null) plain.push({ from, to, over: null });
  }
  return takes.concat(plain);
}

/** Whether there is any move, without listing them all. */
function canMove({ board, places, turn }: Game): boolean {
  const { steps, jumps } = BOARDS[board];
  const enemy = other(turn);
  return places.some(
    (owner, from) =>
      owner === turn &&
      (steps[from].some((to) => places[to] === null) ||
        jumps[from].some(([over, to]) => places[to] === null && places[over] === enemy))
  );
}

/** The other player's turn, or the end. */
function handOn(game: Game): Game {
  const next: Game = { ...game, turn: other(game.turn), jumping: null };
  if (piecesOf(next, next.turn) === 0) return { ...next, end: { winner: game.turn, why: 'all' } };
  if (!canMove(next)) return { ...next, end: { winner: game.turn, why: 'stuck' } };
  if (next.quiet < MAX_QUIET) return next;
  const [a, b] = [piecesOf(next, 0), piecesOf(next, 1)];
  return { ...next, end: { winner: a === b ? null : a > b ? 0 : 1, why: 'quiet' } };
}

export function play(game: Game, { from, to }: Pick<Move, 'from' | 'to'>): Game {
  const move = game.end ? undefined : movesOf(game).find((m) => m.from === from && m.to === to);
  if (!move) return game;
  const places = game.places.slice();
  places[from] = null;
  places[to] = game.turn;
  if (move.over !== null) places[move.over] = null;
  const next: Game = {
    ...game,
    places,
    moves: game.moves + 1,
    last: { ...move, player: game.turn },
    quiet: move.over === null ? game.quiet + 1 : 0,
    jumping: move.over === null ? null : to,
  };
  return next.jumping !== null && movesOf(next).length > 0 ? next : handOn(next);
}

/** Jumping again is never a must. */
export const stop = (game: Game): Game => (game.jumping === null ? game : handOn(game));
