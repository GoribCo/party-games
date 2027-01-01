import { shuffle } from '@/games/shared/logic/shuffle';

export type Player = 0 | 1;
/**
 * `numbers`: the numbers 1 to 9 on three by three squares. `colors`: four colours with the numbers 1 to 6.
 * `three`: three boards beside each other, with a number for each of the nine columns.
 * `nine`: nine boards with a number each. */
export type Board = 'numbers' | 'colors' | 'three' | 'nine';

export interface GameConfig {
  board: Board;
  /** Cards in a turn: one that decides by itself, or two to choose from. */
  choice: number;
  names: string[];
}

export interface Game {
  board: Board;
  choice: number;
  /** The number on each square, row by row and board by board. On the colour board the column is the colour. */
  numbers: number[];
  owners: (Player | null)[];
  /** Cards still in the deck. There is one card for each square, so a card is the place of its square. With several boards the cards of a column or board are all the same. */
  deck: number[];
  /** Cards the player may choose from now. */
  drawn: number[];
  turn: Player;
  last: { player: Player; square: number } | null;
  /** Three squares in a row. With several boards there may be one on each. */
  lines: number[][];
}

export const BOARDS: Record<Board, { columns: number; rows: number; boards: number }> = {
  numbers: { columns: 3, rows: 3, boards: 1 },
  colors: { columns: 4, rows: 6, boards: 1 },
  three: { columns: 3, rows: 3, boards: 3 },
  nine: { columns: 3, rows: 3, boards: 9 },
};
export const CHOICES = [1, 2] as const;
export const IN_A_ROW = 3;
/** With several boards a card names a column or a board, and the player chooses a square in it. */
export const isMany = (board: Board) => BOARDS[board].boards > 1;

export const defaultConfig = (): GameConfig => ({ board: 'numbers', choice: 1, names: ['', ''] });
export const other = (player: Player): Player => (player === 0 ? 1 : 0);

export function newGame(
  { board, choice }: Pick<GameConfig, 'board' | 'choice'>,
  first: Player = 0,
  random: () => number = Math.random
): Game {
  const { columns, rows, boards } = BOARDS[board];
  const squares = Array.from({ length: columns * rows * boards }, (_, i) => i);
  return {
    board,
    choice,
    numbers:
      board === 'numbers'
        ? shuffle(squares, random).map((n) => n + 1)
        : board === 'colors'
          ? squares.map((i) => Math.floor(i / columns) + 1)
          : board === 'nine'
            ? squares.map((i) => boardOf(board, i) + 1)
            : squares.map((i) => boardOf(board, i) * columns + (i % columns) + 1),
    owners: squares.map(() => null),
    deck: shuffle(squares, random),
    drawn: [],
    turn: first,
    last: null,
    lines: [],
  };
}

/** Which of the boards a square is on. */
export const boardOf = (board: Board, square: number) =>
  Math.floor(square / (BOARDS[board].columns * BOARDS[board].rows));
/** Boards this player has won. */
export const boardsWon = (game: Game, player: Player) =>
  game.lines.filter(([square]) => game.owners[square] === player).length;
/** Whether somebody has three in a row on the board of this square, so that nobody can go there any more. */
export const isClosed = (game: Game, square: number) =>
  game.lines.some((line) => boardOf(game.board, line[0]) === boardOf(game.board, square));

/** One of one board, two of three, or five of nine. */
const enough = (board: Board) => Math.ceil(BOARDS[board].boards / 2);
export const isOver = (game: Game) =>
  ([0, 1] as const).some((player) => boardsWon(game, player) >= enough(game.board)) ||
  game.deck.length + game.drawn.length === 0;
/** Null for a draw, and while the game goes on. */
export function winnerOf(game: Game): Player | null {
  const lead = boardsWon(game, 0) - boardsWon(game, 1);
  return !isOver(game) || lead === 0 ? null : lead > 0 ? 0 : 1;
}

/** Takes the cards for this turn from the deck. Two cards are never the same. */
export function draw(game: Game): Game {
  if (isOver(game) || game.drawn.length > 0) return game;
  const drawn = game.deck
    .filter((card, i) =>
      isMany(game.board) ? game.deck.findIndex((c) => game.numbers[c] === game.numbers[card]) === i : true
    )
    .slice(0, game.choice);
  return { ...game, drawn, deck: game.deck.filter((card) => !drawn.includes(card)) };
}

/** The squares the player may take now: those of the drawn cards, and with several boards any free one in their column or board. */
export const openSquares = (game: Game): number[] =>
  !isMany(game.board)
    ? game.drawn
    : game.owners.flatMap((owner, square) =>
        owner === null &&
        !isClosed(game, square) &&
        game.drawn.some((card) => game.numbers[card] === game.numbers[square])
          ? [square]
          : []
      );

/** Plays one of the drawn cards. The other card goes back into the deck. */
export function claim(game: Game, square: number, random: () => number = Math.random): Game {
  if (isOver(game) || !openSquares(game).includes(square)) return game;
  const owners = game.owners.with(square, game.turn);
  const line = findLine(game.board, owners, square);
  const after: Game = {
    ...game,
    owners,
    drawn: [],
    turn: other(game.turn),
    last: { player: game.turn, square },
    lines: line ? [...game.lines, line] : game.lines,
  };
  const played = game.drawn.find(
    (card) => game.numbers[card] === game.numbers[square] && (isMany(game.board) || card === square)
  );
  // the deck keeps as many cards of a number as there are free squares for it
  const spare = [...game.deck, ...game.drawn.filter((card) => card !== played)].map((card) =>
    card === square ? played! : card
  );
  return {
    ...after,
    deck: shuffle(
      spare.filter((card) => !isClosed(after, card)),
      random
    ),
  };
}

/** Three squares of one player in a row through this square: across, down or slanting. */
function findLine(board: Board, owners: Game['owners'], square: number): number[] | null {
  const { columns, rows } = BOARDS[board];
  const start = boardOf(board, square) * columns * rows;
  const x = (square - start) % columns;
  const y = Math.floor((square - start) / columns);
  const at = (step: number, dx: number, dy: number) => {
    const [cx, cy] = [x + step * dx, y + step * dy];
    return cx >= 0 && cx < columns && cy >= 0 && cy < rows ? start + cy * columns + cx : null;
  };
  for (const [dx, dy] of [
    [1, 0],
    [0, 1],
    [1, 1],
    [1, -1],
  ]) {
    for (let from = 1 - IN_A_ROW; from <= 0; from++) {
      const line = Array.from({ length: IN_A_ROW }, (_, i) => at(from + i, dx, dy));
      if (line.every((s): s is number => s !== null && owners[s] === owners[square])) return line;
    }
  }
  return null;
}
