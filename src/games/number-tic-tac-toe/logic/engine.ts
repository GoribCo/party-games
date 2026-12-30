import { shuffle } from '../../shared/shuffle';

export type Player = 0 | 1;
/** `numbers`: the numbers 1 to 9 on three by three squares. `colors`: four colours with the numbers 1 to 6. */
export type Board = 'numbers' | 'colors';

export interface GameConfig {
  board: Board;
  /** Cards in a turn: one that decides by itself, or two to choose from. */
  choice: number;
  names: string[];
}

export interface Game {
  board: Board;
  choice: number;
  /** The number on each square, row by row. On the colour board the column is the colour. */
  numbers: number[];
  owners: (Player | null)[];
  /** Cards still in the deck. There is one card for each square, so a card is the place of its square. */
  deck: number[];
  /** Cards the player may choose from now. */
  drawn: number[];
  turn: Player;
  last: { player: Player; square: number } | null;
  /** The three squares in a row that won. */
  line: number[] | null;
}

export const BOARDS: Record<Board, { columns: number; rows: number }> = { numbers: { columns: 3, rows: 3 }, colors: { columns: 4, rows: 6 } };
export const CHOICES = [1, 2] as const;
export const IN_A_ROW = 3;

export const defaultConfig = (): GameConfig => ({ board: 'numbers', choice: 1, names: ['', ''] });
export const other = (player: Player): Player => (player === 0 ? 1 : 0);

export function newGame({ board, choice }: Pick<GameConfig, 'board' | 'choice'>, first: Player = 0, random: () => number = Math.random): Game {
  const { columns, rows } = BOARDS[board];
  const squares = Array.from({ length: columns * rows }, (_, i) => i);
  return {
    board,
    choice,
    numbers: board === 'numbers' ? shuffle(squares, random).map((n) => n + 1) : squares.map((i) => Math.floor(i / columns) + 1),
    owners: squares.map(() => null),
    deck: shuffle(squares, random),
    drawn: [],
    turn: first,
    last: null,
    line: null,
  };
}

export const isOver = (game: Game) => game.line !== null || game.owners.every((owner) => owner !== null);
export const winnerOf = (game: Game): Player | null => (game.line ? game.owners[game.line[0]] : null);

/** Takes the cards for this turn from the deck. */
export function draw(game: Game): Game {
  if (isOver(game) || game.drawn.length > 0) return game;
  return { ...game, drawn: game.deck.slice(0, game.choice), deck: game.deck.slice(game.choice) };
}

/** Plays one of the drawn cards: its square is the player's. The other card goes back into the deck. */
export function claim(game: Game, square: number, random: () => number = Math.random): Game {
  if (isOver(game) || !game.drawn.includes(square)) return game;
  const owners = game.owners.with(square, game.turn);
  return {
    ...game,
    owners,
    drawn: [],
    deck: shuffle([...game.deck, ...game.drawn.filter((card) => card !== square)], random),
    turn: other(game.turn),
    last: { player: game.turn, square },
    line: findLine(game.board, owners, square),
  };
}

/** Three squares of one player in a row through this square: across, down or slanting. */
function findLine(board: Board, owners: Game['owners'], square: number): number[] | null {
  const { columns, rows } = BOARDS[board];
  const x = square % columns;
  const y = Math.floor(square / columns);
  const at = (step: number, dx: number, dy: number) => {
    const [cx, cy] = [x + step * dx, y + step * dy];
    return cx >= 0 && cx < columns && cy >= 0 && cy < rows ? cy * columns + cx : null;
  };
  for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
    for (let start = 1 - IN_A_ROW; start <= 0; start++) {
      const line = Array.from({ length: IN_A_ROW }, (_, i) => at(start + i, dx, dy));
      if (line.every((s): s is number => s !== null && owners[s] === owners[square])) return line;
    }
  }
  return null;
}
