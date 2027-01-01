import { BOARDS, type Board, type BoardName, type Place } from './boards';

/** 0 starts on the left, 1 on the right. */
export type Player = 0 | 1;

export interface GameConfig {
  board: BoardName;
  /** Two names, or one to play against the computer. Empty for a player without a name. */
  names: string[];
}

export interface Move {
  /** Which of the player's pieces. */
  piece: number;
  to: Place;
}

export interface Game {
  board: BoardName;
  /** The places of each player's pieces. */
  pieces: readonly [readonly Place[], readonly Place[]];
  turn: Player;
  /** Moves made by both players together. */
  moves: number;
  /** True when the other player could not move and was passed over. */
  skipped: boolean;
}

/** Far more than a game needs. It only stops two players who slide up and down for ever. */
export const MAX_MOVES = 120;

export const defaultConfig = (): GameConfig => ({ board: 'line', names: ['', ''] });

export const newGame = (board: BoardName, first: Player = 0): Game => ({
  board,
  pieces: BOARDS[board].homes,
  turn: first,
  moves: 0,
  skipped: false,
});

/** How many pieces each player has on this board. */
export const piecesOn = (board: BoardName) => BOARDS[board].homes[0].length;

export const other = (player: Player): Player => (player === 0 ? 1 : 0);

/** Where this player's pieces have to go. */
export const goalOf = (board: Board, player: Player) => board.homes[other(player)];

/** Along every line through a place, the places that follow, nearest first. */
const waysFrom = ({ lines }: Board, from: Place): Place[][] =>
  lines
    .filter((line) => line.includes(from))
    .flatMap((line) => [line.slice(line.indexOf(from) + 1), line.slice(0, line.indexOf(from)).reverse()]);

/** Everything a player can do: move to the next empty place along a line, over any pieces in between, but never back. */
export function movesOf({ board: name, pieces }: Game, player: Player): Move[] {
  const board = BOARDS[name];
  const taken = (place: Place) => pieces[0].includes(place) || pieces[1].includes(place);
  const [toGoal, toHome] = [STEPS[name][player], STEPS[name][other(player)]];
  const isBack = (from: Place, to: Place) => {
    // along the edge of the board only outwards from the own side, and only deeper into the other one: sliding to and fro there would block for ever
    if (board.homes.some((home) => home.includes(from) && home.includes(to)))
      return toGoal[to] >= toGoal[from] && toHome[to] <= toHome[from];
    const right = board.places[to][0] - board.places[from][0];
    return player === 0 ? right < 0 : right > 0;
  };
  return pieces[player].flatMap((from, piece) =>
    waysFrom(board, from).flatMap((way) => {
      const to = way.find((place) => !taken(place));
      return to === undefined || isBack(from, to) ? [] : [{ piece, to }];
    })
  );
}

/** For each place, how many steps it is from the nearest place in the goal. */
function stepsToGoal(board: Board, goal: readonly Place[]): number[] {
  const steps: number[] = board.places.map(() => Infinity);
  let edge = goal;
  for (let n = 0; edge.length > 0; n++) {
    for (const place of edge) steps[place] = n;
    edge = edge
      .flatMap((place) => waysFrom(board, place).flatMap((way) => way.slice(0, 1)))
      .filter((place) => steps[place] === Infinity);
  }
  return steps;
}

const STEPS = Object.fromEntries(
  Object.entries(BOARDS).map(([name, board]) => [
    name,
    [stepsToGoal(board, goalOf(board, 0)), stepsToGoal(board, goalOf(board, 1))],
  ])
) as Record<BoardName, [number[], number[]]>;

/** How many steps all pieces of a player still are from the other side. */
export const stepsLeft = ({ board, pieces }: Game, player: Player) =>
  pieces[player].reduce((sum, place) => sum + STEPS[board][player][place], 0);

export const across = ({ board, pieces }: Game, player: Player) =>
  pieces[player].filter((place) => goalOf(BOARDS[board], player).includes(place)).length;

/** Over when somebody is across with every piece. Rarely, nobody can move any more. */
export const isOver = (game: Game) =>
  game.moves >= MAX_MOVES ||
  ([0, 1] as const).some((player) => across(game, player) === piecesOn(game.board)) ||
  ([0, 1] as const).every((player) => movesOf(game, player).length === 0);

/** More pieces across wins, then being closer. Null when that is equal too. */
export function winnerOf(game: Game): Player | null {
  const lead = across(game, 0) - across(game, 1) || stepsLeft(game, 1) - stepsLeft(game, 0);
  return lead === 0 ? null : lead > 0 ? 0 : 1;
}

/** Moves a piece of the player whose turn it is. The other player is passed over when they cannot move. */
export function play(game: Game, { piece, to }: Move): Game {
  const { turn, pieces } = game;
  if (isOver(game) || !movesOf(game, turn).some((move) => move.piece === piece && move.to === to)) return game;
  const mine = pieces[turn].map((place, i) => (i === piece ? to : place));
  const after: Game = {
    ...game,
    pieces: turn === 0 ? [mine, pieces[1]] : [pieces[0], mine],
    turn: other(turn),
    moves: game.moves + 1,
    skipped: false,
  };
  return isOver(after) || movesOf(after, after.turn).length > 0 ? after : { ...after, turn, skipped: true };
}
