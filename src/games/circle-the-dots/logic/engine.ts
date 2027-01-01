export interface GameConfig {
  /** Dots in a row, and rows. */
  size: number;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const SIZES = [6, 7, 8] as const;
export const MAX_PLAYERS = 4;

export interface Group {
  player: number;
  dots: number[];
}

export interface Game {
  size: number;
  players: number;
  groups: Group[];
  first: number;
  /** Turns that are over, of everybody together. */
  turns: number;
  turn: number;
  /** How many dots the player has to circle; 0 means that the die comes first. */
  die: number;
  /** Somebody found no room: this round is the last one. */
  ending: boolean;
  /** What the last turn brought; 0 dots when there was no room for the number. */
  last: { player: number; value: number; dots: number } | null;
  winners: number[];
}

export const defaultConfig = (): GameConfig => ({ size: 7, names: ['', ''] });
export const newGame = (size: number, players: number, first = 0): Game => ({
  size,
  players,
  groups: [],
  first,
  turns: 0,
  turn: first,
  die: 0,
  ending: false,
  last: null,
  winners: [],
});

export const pointsOf = (game: Game, player: number) =>
  game.groups.reduce((sum, g) => sum + (g.player === player ? g.dots.length : 0), 0);

/** The dots beside, above and below. */
export function besides(dot: number, size: number): number[] {
  const column = dot % size;
  return [
    ...(dot >= size ? [dot - size] : []),
    ...(column > 0 ? [dot - 1] : []),
    ...(column < size - 1 ? [dot + 1] : []),
    ...(dot < size * (size - 1) ? [dot + size] : []),
  ];
}

const freeDots = (game: Game) => {
  const free = Array(game.size * game.size).fill(true);
  for (const { dots } of game.groups) for (const dot of dots) free[dot] = false;
  return free as boolean[];
};

/** For every dot, how many free dots hang together with it; 0 for a dot that is taken. */
export function roomOf(game: Game): number[] {
  const free = freeDots(game);
  const room = free.map(() => 0);
  free.forEach((open, start) => {
    if (!open || room[start] > 0) return;
    const island = new Set([start]);
    for (const dot of island) for (const next of besides(dot, game.size)) if (free[next]) island.add(next);
    for (const dot of island) room[dot] = island.size;
  });
  return room;
}

/** The dots that can come next: in a place with enough room, and then always beside one already chosen. */
export function nextDots(game: Game, chosen: number[]): number[] {
  const room = roomOf(game);
  const open =
    chosen.length === 0
      ? room.map((_, i) => i)
      : [...new Set(chosen.flatMap((dot) => besides(dot, game.size)))].filter((dot) => !chosen.includes(dot));
  return game.die > chosen.length ? open.filter((dot) => room[dot] >= game.die) : [];
}

/** Without room for the number the turn is over. The round is played to the end, so that everybody has rolled equally often. */
export function rolled(game: Game, value: number): Game {
  if (game.die > 0 || game.winners.length > 0) return game;
  if (Math.max(...roomOf(game)) >= value) return { ...game, die: value };
  return next({ ...game, ending: true, last: { player: game.turn, value, dots: 0 } });
}

export function circle(game: Game, dots: number[]): Game {
  if (game.die === 0 || dots.length !== game.die || new Set(dots).size !== dots.length) return game;
  for (let i = 0; i < dots.length; i++) if (!nextDots(game, dots.slice(0, i)).includes(dots[i])) return game;
  return next({
    ...game,
    groups: [...game.groups, { player: game.turn, dots }],
    die: 0,
    last: { player: game.turn, value: game.die, dots: dots.length },
  });
}

/** Every second round goes the other way round. Otherwise the last player would always find the least room. */
function playerAt(turns: number, players: number, first: number): number {
  const place = turns % players;
  return (first + (Math.floor(turns / players) % 2 === 0 ? place : players - 1 - place)) % players;
}

function next(game: Game): Game {
  const full = game.groups.reduce((sum, g) => sum + g.dots.length, 0) === game.size * game.size;
  const turns = game.turns + 1;
  if (!full && !(game.ending && turns % game.players === 0))
    return { ...game, turns, turn: playerAt(turns, game.players, game.first) };
  const points = Array.from({ length: game.players }, (_, p) => pointsOf(game, p));
  return { ...game, winners: points.flatMap((n, p) => (n === Math.max(...points) ? [p] : [])) };
}
