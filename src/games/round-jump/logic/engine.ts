export type Player = 0 | 1;
/** 0 to 7 around the circle, starting at the top; 8 is the middle. */
export type Place = number;

export interface GameConfig {
  /** Two names, or one to play against the computer. Empty for a player without a name. */
  names: string[];
}

export interface Move {
  /** Which of the player's four pieces. */
  piece: number;
  to: Place;
}

export interface Game {
  /** The places of each player's pieces; null for a piece that was taken. */
  pieces: readonly [readonly (Place | null)[], readonly (Place | null)[]];
  turn: Player;
  /** Moves made by both players together. */
  moves: number;
  last: { player: Player; from: Place; to: Place; took: boolean } | null;
}

export const RING = 8;
export const MIDDLE = 8;
export const PIECES = 4;
/** Two careful players could go round for ever. */
export const MAX_MOVES = 40;

export const defaultConfig = (): GameConfig => ({ names: ['', ''] });
export const other = (player: Player): Player => (player === 0 ? 1 : 0);

/**
 * The colours take turns around the circle. The computer played itself with other starts and with jumps along the
 * circle too: with all pieces of one player side by side, whoever starts loses a piece at once and nearly always the game.
 */
export const newGame = (first: Player = 0): Game => ({
  pieces: [
    [0, 2, 4, 6],
    [1, 3, 5, 7],
  ],
  turn: first,
  moves: 0,
  last: null,
});

export const left = ({ pieces }: Game, player: Player) => pieces[player].filter((place) => place !== null).length;

const ownerOf = ({ pieces }: Game, place: Place): Player | null =>
  pieces[0].includes(place) ? 0 : pieces[1].includes(place) ? 1 : null;
const nextTo = (place: Place) =>
  place === MIDDLE
    ? Array.from({ length: RING }, (_, i) => i)
    : [(place + 1) % RING, (place + RING - 1) % RING, MIDDLE];

/** One step to a free place, or straight over the other player's piece in the middle. */
export function movesOf(game: Game, player: Player = game.turn): Move[] {
  return game.pieces[player].flatMap((from, piece) => {
    if (from === null) return [];
    const across = (from + RING / 2) % RING;
    const jump =
      from !== MIDDLE && ownerOf(game, MIDDLE) === other(player) && ownerOf(game, across) === null ? [across] : [];
    return [...nextTo(from).filter((place) => ownerOf(game, place) === null), ...jump].map((to) => ({ piece, to }));
  });
}

export const isJump = (from: Place, to: Place) => from !== MIDDLE && to !== MIDDLE && Math.abs(from - to) === RING / 2;

/** Whoever cannot move has lost. */
export const isStuck = (game: Game) => movesOf(game).length === 0;
export const isOver = (game: Game) => game.moves >= MAX_MOVES || isStuck(game);

/** Null for a draw. */
export function winnerOf(game: Game): Player | null {
  if (isStuck(game)) return other(game.turn);
  const lead = left(game, 0) - left(game, 1);
  return lead === 0 ? null : lead > 0 ? 0 : 1;
}

export function play(game: Game, { piece, to }: Move): Game {
  const { turn, pieces } = game;
  if (isOver(game) || !movesOf(game).some((move) => move.piece === piece && move.to === to)) return game;
  const from = pieces[turn][piece]!;
  const took = isJump(from, to);
  const mine = pieces[turn].with(piece, to);
  const theirs = pieces[other(turn)].map((place) => (took && place === MIDDLE ? null : place));
  return {
    pieces: turn === 0 ? [mine, theirs] : [theirs, mine],
    turn: other(turn),
    moves: game.moves + 1,
    last: { player: turn, from, to, took },
  };
}
