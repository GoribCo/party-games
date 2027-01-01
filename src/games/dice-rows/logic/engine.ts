/**
 * `three`: three of your own in a row. `pattern`: a round, a square and a round in a row, whoever put them there.
 * `most`: no rows; whoever has the most marks after equally many rolls. A full column costs the turn.
 * `boards`: two boards of three by three, any free square of the column, and the first three in a row wins.
 */
export type Rule = 'three' | 'pattern' | 'most' | 'boards';
export type Sign = 'round' | 'square';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Mark {
  player: number;
  sign: Sign;
}

export interface Line {
  player: number;
  /** Three squares in a row. */
  squares: number[];
}

export interface Game {
  rule: Rule;
  players: number;
  /** Row by row, six squares in each. */
  marks: (Mark | null)[];
  lines: Line[];
  /** The column the die gave, while the player still has to choose a sign or a square. */
  column: number | null;
  turn: number;
  /** Rolls so far, by everybody together. */
  rolls: number;
  /** `square` is null when the column was full. */
  last: { player: number; column: number; square: number | null; points: number } | null;
}

export const COLUMNS = 6;
/** 24 squares: two, three or four players all get equally many turns. The two boards have 18. */
export const rowsOf = (rule: Rule) => (rule === 'boards' ? 3 : 4);
export const MAX_PLAYERS = 4;
/** When only marks count, everybody rolls equally often: this many rolls for two, three or four players together. */
export const ROLLS = 36;

export const defaultConfig = (): GameConfig => ({ rule: 'three', names: ['', ''] });

export function newGame(rule: Rule, players: number, first = 0): Game {
  return {
    rule,
    players,
    marks: Array(COLUMNS * rowsOf(rule)).fill(null),
    lines: [],
    column: null,
    turn: first,
    rolls: 0,
    last: null,
  };
}

export const isOver = (game: Game) =>
  game.marks.every((mark) => mark !== null) ||
  (game.rule === 'boards' && game.lines.length > 0) ||
  (game.rule === 'most' && game.rolls >= ROLLS);
/** Rows of three, or marks when only those count. */
export const pointsOf = (game: Game, player: number) =>
  (game.rule === 'most'
    ? game.marks.filter((mark) => mark?.player === player)
    : game.lines.filter((line) => line.player === player)
  ).length;

/** The next free square of a column, from the top; null when the column is full. */
export function freeSquare(game: Game, column: number): number | null {
  for (let row = 0; row < rowsOf(game.rule); row++)
    if (game.marks[row * COLUMNS + column] === null) return row * COLUMNS + column;
  return null;
}

/** Columns the die may give, from 0: those that still have room, or all of them when a full one costs the turn. */
export const openColumns = (game: Game) =>
  Array.from({ length: COLUMNS }, (_, c) => c).filter((c) => game.rule === 'most' || freeSquare(game, c) !== null);

/** The free squares of the column the die gave, where the player may choose one. */
export const openSquares = (game: Game) =>
  game.rule !== 'boards' || game.column === null
    ? []
    : game.marks.flatMap((m, square) => (m === null && square % COLUMNS === game.column ? [square] : []));

/**
 * Who comes next. When a full column costs the turn, being late in a round is worse,
 * so every second round goes the other way round: the last player of one round starts the next.
 */
function nextTurn({ rule, rolls, turn, players }: Game): number {
  if (rule !== 'most') return (turn + 1) % players;
  if ((rolls + 1) % players === 0) return turn;
  return (turn + (Math.floor(rolls / players) % 2 === 0 ? 1 : players - 1)) % players;
}

/** The die has given a column. With two signs, the player still has to choose one. */
export function rolled(game: Game, column: number): Game {
  if (isOver(game) || game.column !== null || !openColumns(game).includes(column)) return game;
  if (freeSquare(game, column) === null)
    return {
      ...game,
      turn: nextTurn(game),
      rolls: game.rolls + 1,
      last: { player: game.turn, column, square: null, points: 0 },
    };
  return game.rule === 'three' || game.rule === 'most' ? mark({ ...game, column }, 'round') : { ...game, column };
}

/** Puts a sign on the next free square of the column, or on the chosen one of the two boards. */
export function mark(game: Game, sign: Sign, chosen?: number): Game {
  const square =
    game.column === null
      ? null
      : game.rule !== 'boards'
        ? freeSquare(game, game.column)
        : (openSquares(game).find((s) => s === chosen) ?? null);
  if (square === null) return game;
  const player = game.turn;
  const marks = game.marks.with(square, { player, sign });
  const lines = windows(square, game.rule).filter((squares) =>
    counts(
      game.rule,
      squares.map((s) => marks[s])
    )
  );
  return {
    ...game,
    marks,
    lines: game.rule === 'most' ? [] : [...game.lines, ...lines.map((squares) => ({ player, squares }))],
    column: null,
    turn: nextTurn(game),
    rolls: game.rolls + 1,
    last: { player, column: game.column!, square, points: game.rule === 'most' ? 0 : lines.length },
  };
}

function counts(rule: Rule, three: (Mark | null)[]): boolean {
  if (rule !== 'pattern') return three.every((m) => m !== null && m.player === three[0]?.player);
  return three[0]?.sign === 'round' && three[1]?.sign === 'square' && three[2]?.sign === 'round';
}

/** Every three squares in a row through this one: across, down and slanting. A row never goes from one board to the other. */
function windows(square: number, rule: Rule): number[][] {
  const x = square % COLUMNS;
  const y = Math.floor(square / COLUMNS);
  const found: number[][] = [];
  for (const [dx, dy] of [
    [1, 0],
    [0, 1],
    [1, 1],
    [1, -1],
  ])
    for (let start = -2; start <= 0; start++) {
      const three = [0, 1, 2].map((i) => [x + (start + i) * dx, y + (start + i) * dy]);
      if (
        three.every(
          ([cx, cy]) =>
            cx >= 0 &&
            cx < COLUMNS &&
            cy >= 0 &&
            cy < rowsOf(rule) &&
            (rule !== 'boards' || Math.floor(cx / 3) === Math.floor(x / 3))
        )
      )
        found.push(three.map(([cx, cy]) => cy * COLUMNS + cx));
    }
  return found;
}

/** Everybody with the most points; empty while the game goes on. */
export function winnersOf(game: Game): number[] {
  if (!isOver(game)) return [];
  const points = Array.from({ length: game.players }, (_, p) => pointsOf(game, p));
  return points.flatMap((n, p) => (n === Math.max(...points) ? [p] : []));
}
