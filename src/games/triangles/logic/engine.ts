import { toSegment, type Point } from '@/games/shared/logic/strokes';

/** `die`: the die says how many lines. `one`: one line, and another one after every triangle. */
export type Rule = 'die' | 'one';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export interface Line {
  ends: [number, number];
  player: number;
}

export interface Triangle {
  corners: [number, number, number];
  player: number;
}

export interface Game {
  rule: Rule;
  players: number;
  /** On a drawing of 100 by 100. */
  dots: Point[];
  lines: Line[];
  triangles: Triangle[];
  first: number;
  turn: number;
  /** Lines the player may still draw; 0 means that the die comes first. */
  left: number;
  /** Triangles closed with the latest line. */
  closed: number;
  /** Most triangles; empty while the game goes on. */
  winners: number[];
}

export const MAX_PLAYERS = 4;
export const DOTS = 14;
const EDGE = 7;
/** No two dots closer than this, and no line closer than `GAP` to a dot it does not belong to. */
const APART = 17;
const GAP = 4;

export const defaultConfig = (): GameConfig => ({ rule: 'die', names: ['', ''] });

export function newDots(random: () => number = Math.random): Point[] {
  for (;;) {
    const dots: Point[] = [];
    for (let tries = 0; tries < 400 && dots.length < DOTS; tries++) {
      const dot = { x: EDGE + random() * (100 - 2 * EDGE), y: EDGE + random() * (100 - 2 * EDGE) };
      if (dots.every((d) => Math.hypot(d.x - dot.x, d.y - dot.y) >= APART)) dots.push(dot);
    }
    if (dots.length === DOTS) return dots;
  }
}

export const newGame = (rule: Rule, players: number, first = 0, random: () => number = Math.random): Game => ({
  rule,
  players,
  dots: newDots(random),
  lines: [],
  triangles: [],
  first,
  turn: first,
  left: rule === 'one' ? 1 : 0,
  closed: 0,
  winners: [],
});

const side = (a: Point, b: Point, p: Point) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
const cross = (a: Point, b: Point, c: Point, d: Point) =>
  side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0;
const isLine = (line: Line, a: number, b: number) => line.ends.includes(a) && line.ends.includes(b);

/** A line may not cross another one, nor run over a dot. */
export function canJoin({ dots, lines }: Game, a: number, b: number): boolean {
  if (a === b || lines.some((line) => isLine(line, a, b))) return false;
  if (dots.some((dot, i) => i !== a && i !== b && toSegment(dot, dots[a], dots[b]) < GAP)) return false;
  return !lines.some(
    ({ ends: [c, d] }) => c !== a && c !== b && d !== a && d !== b && cross(dots[a], dots[b], dots[c], dots[d])
  );
}

export const partners = (game: Game, a: number) => game.dots.flatMap((_, b) => (canJoin(game, a, b) ? [b] : []));
const anyLine = (game: Game) => game.dots.some((_, a) => partners(game, a).length > 0);

const inside = (p: Point, [a, b, c]: Point[]) => {
  const turns = [side(a, b, p), side(b, c, p), side(c, a, p)];
  return turns.every((t) => t > 0) || turns.every((t) => t < 0);
};

export const pointsOf = (game: Game, player: number) => game.triangles.filter((t) => t.player === player).length;

export const rolled = (game: Game, value: number): Game =>
  game.rule !== 'die' || game.left > 0 || game.winners.length > 0 ? game : { ...game, left: value, closed: 0 };

/** Draws a line. Every triangle it closes, with no dot inside, belongs to the player. */
export function join(game: Game, a: number, b: number): Game {
  if (game.left === 0 || game.winners.length > 0 || !canJoin(game, a, b)) return game;
  const { dots, turn } = game;
  const joined = (c: number, d: number) => game.lines.some((line) => isLine(line, c, d));
  const closed = dots.flatMap((_, c): Triangle[] => {
    if (!joined(a, c) || !joined(b, c)) return [];
    const corners: [number, number, number] = [a, b, c];
    return dots.some(
      (dot, i) =>
        !corners.includes(i) &&
        inside(
          dot,
          corners.map((k) => dots[k])
        )
    )
      ? []
      : [{ corners, player: turn }];
  });
  const next: Game = {
    ...game,
    lines: [...game.lines, { ends: [a, b], player: turn }],
    triangles: [...game.triangles, ...closed],
    closed: closed.length,
  };
  if (!anyLine(next)) {
    const points = Array.from({ length: game.players }, (_, p) => pointsOf(next, p));
    return { ...next, left: 0, winners: points.flatMap((n, p) => (n === Math.max(...points) ? [p] : [])) };
  }
  const left = game.rule === 'one' ? (closed.length > 0 ? 1 : 0) : game.left - 1;
  return left > 0 ? { ...next, left } : { ...next, left: game.rule === 'one' ? 1 : 0, turn: (turn + 1) % game.players };
}
