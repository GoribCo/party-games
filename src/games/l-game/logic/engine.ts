export interface GameConfig {
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const SIZE = 4;
/** Two careful players could go on for ever. After this many turns, whoever has more room wins. */
export const TURNS = 40;

export interface Game {
  /** The four squares of each player's L, in order. */
  pieces: [number[], number[]];
  /** The squares of the two round stones, which belong to nobody. */
  stones: [number, number];
  turn: number;
  /** Turns that are over, of both players together. */
  turns: number;
  /** First the L has to move, then a stone may. */
  step: 'piece' | 'stone';
  /** Both for a draw; empty while the game goes on. */
  winners: number[];
}

export const defaultConfig = (): GameConfig => ({ names: ['', ''] });

/** Every way an L can lie on the board: eight ways round, in six places each. */
export const PLACES: number[][] = (() => {
  const found = new Map<string, number[]>();
  const shape = [
    [0, 0],
    [0, 1],
    [0, 2],
    [1, 2],
  ];
  for (let way = 0; way < 8; way++) {
    let cells = shape.map(([x, y]) => (way >= 4 ? [-x, y] : [x, y]));
    for (let i = 0; i < way % 4; i++) cells = cells.map(([x, y]) => [-y, x]);
    for (let dx = -3; dx < SIZE + 3; dx++)
      for (let dy = -3; dy < SIZE + 3; dy++) {
        const at = cells.map(([x, y]) => [x + dx, y + dy]);
        if (at.some(([x, y]) => x < 0 || y < 0 || x >= SIZE || y >= SIZE)) continue;
        const place = at.map(([x, y]) => y * SIZE + x).sort((a, b) => a - b);
        found.set(place.join(), place);
      }
  }
  return [...found.values()];
})();

export const newGame = (first = 0): Game => ({
  pieces: [
    [1, 2, 6, 10],
    [5, 9, 13, 14],
  ],
  stones: [0, 15],
  turn: first,
  turns: 0,
  step: 'piece',
  winners: [],
});

const same = (a: number[], b: number[]) => a.every((cell, i) => cell === b[i]);

/** Everywhere a player's L can go: on free squares and its own, but not where it lies now. */
export function movesOf({ pieces, stones }: Game, player: number): number[][] {
  const taken = [...pieces[1 - player], ...stones];
  return PLACES.filter((place) => !same(place, pieces[player]) && place.every((cell) => !taken.includes(cell)));
}

/** The squares that can still be added to the ones already chosen. */
export const nextSquares = (game: Game, chosen: number[]) => [
  ...new Set(
    movesOf(game, game.turn)
      .filter((place) => chosen.every((cell) => place.includes(cell)))
      .flat()
      .filter((cell) => !chosen.includes(cell))
  ),
];

export function movePiece(game: Game, squares: number[]): Game {
  const to = [...squares].sort((a, b) => a - b);
  if (
    game.winners.length > 0 ||
    game.step !== 'piece' ||
    to.length !== 4 ||
    !movesOf(game, game.turn).some((place) => same(place, to))
  )
    return game;
  return { ...game, pieces: game.pieces.with(game.turn, to) as Game['pieces'], step: 'stone' };
}

export const isFree = ({ pieces, stones }: Game, square: number) =>
  !pieces.flat().includes(square) && !(stones as number[]).includes(square);

export function moveStone(game: Game, stone: number, to: number): Game {
  if (game.step !== 'stone' || game.winners.length > 0 || !isFree(game, to)) return game;
  return endTurn({ ...game, stones: game.stones.with(stone, to) as Game['stones'] });
}

export const leaveStones = (game: Game): Game =>
  game.step !== 'stone' || game.winners.length > 0 ? game : endTurn(game);

/** Whoever cannot move their L any more has lost. */
function endTurn(game: Game): Game {
  const next: Game = { ...game, step: 'piece', turn: 1 - game.turn, turns: game.turns + 1 };
  if (movesOf(next, next.turn).length === 0) return { ...next, winners: [game.turn] };
  if (next.turns < TURNS) return next;
  const [a, b] = [0, 1].map((p) => movesOf(next, p).length);
  return { ...next, winners: a === b ? [0, 1] : [a > b ? 0 : 1] };
}
