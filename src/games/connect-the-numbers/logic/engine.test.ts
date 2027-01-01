import { expect, test } from 'vitest';
import { between, toSegment, type Point } from '@/games/shared/logic/strokes';
import { seeded } from '@/games/shared/logic/testRandom';
import { join, miss, newGame, PAIRS, SIZE, touches, type Game, type Rule } from './engine';

const p = (x: number, y: number): Point => ({ x, y });

test('distances between lines', () => {
  expect(between(p(0, 0), p(10, 10), p(0, 10), p(10, 0))).toBe(0);
  expect(between(p(0, 0), p(10, 0), p(0, 3), p(10, 3))).toBe(3);
  expect(toSegment(p(5, 4), p(0, 0), p(10, 0))).toBe(4);
  expect(toSegment(p(13, 4), p(0, 0), p(10, 0))).toBe(5);
});

/** A small board: 1 at the left and right, 2 at the top and bottom, and a 3 in each lower corner. */
const small = (rule: Rule, players = 2): Game => ({
  ...newGame({ rule, pairs: 6 }, players, 0, seeded(1)),
  dots: [
    { n: 1, x: 10, y: 50 },
    { n: 1, x: 90, y: 50 },
    { n: 2, x: 50, y: 10 },
    { n: 2, x: 50, y: 80 },
    { n: 3, x: 10, y: 95 },
    { n: 3, x: 90, y: 95 },
  ],
});

test('a free line joins two numbers; one that crosses or touches is a mistake', () => {
  const start = small('points');
  const one = join(start, start.dots[0], [p(10, 50), p(90, 50)]);
  expect([one.scores, one.turn, one.lines.length]).toEqual([[1, 0], 1, 1]);
  expect(join(start, start.dots[0], [p(10, 50), p(70, 50)])).toBe(start);
  const crossed = join(one, one.dots[2], [p(50, 10), p(50, 80)]);
  expect([crossed.scores, crossed.turn, crossed.last]).toEqual([[1, 0], 0, { player: 1, did: 'touched' }]);
  // around the left end of the first line
  const round = join(one, one.dots[2], [p(50, 10), p(3, 40), p(3, 60), p(50, 80)]);
  expect(round.scores).toEqual([1, 1]);
  expect(touches(one, 3, p(10, 95), p(50, 82))).toBe(true);
  expect(join(round, round.dots[0], [p(10, 50), p(90, 50)])).toBe(round);
});

test('points: the game ends when nobody finds a way or everything is joined', () => {
  const start = small('points');
  const one = join(start, start.dots[0], [p(10, 50), p(90, 50)]);
  const end = miss(miss(one, 'touched'), 'skipped');
  expect(end.winners).toEqual([0]);
  expect(miss(end, 'skipped')).toBe(end);
  const all = join(join(one, one.dots[4], [p(10, 95), p(90, 95)]), one.dots[2], [
    p(50, 10),
    p(3, 40),
    p(3, 60),
    p(50, 80),
  ]);
  expect([all.scores, all.winners]).toEqual([[2, 1], [0]]);
});

test('last one: a mistake puts a player out', () => {
  let game = miss(small('last', 3), 'touched');
  expect([game.out, game.turn, game.winners]).toEqual([[true, false, false], 1, []]);
  game = join(game, game.dots[0], [p(10, 50), p(90, 50)]);
  game = join(game, game.dots[4], [p(10, 95), p(90, 95)]);
  expect(game.turn).toBe(1);
  expect(miss(game, 'skipped').winners).toEqual([2]);
  expect(join(game, game.dots[2], [p(50, 10), p(3, 40), p(3, 60), p(50, 80)]).winners).toEqual([1, 2]);
});

/** The shortest way for a line on a grid, or null. */
function findWay(game: Game, n: number): Point[] | null {
  const STEP = 2;
  const N = SIZE / STEP;
  const [from, to] = game.dots.filter((d) => d.n === n);
  const at = (i: number) => p((i % (N + 1)) * STEP, Math.floor(i / (N + 1)) * STEP);
  const near = (d: Point) => Math.round(d.y / STEP) * (N + 1) + Math.round(d.x / STEP);
  const [start, end] = [near(from), near(to)];
  const before = new Map([[start, -1]]);
  for (const queue = [start]; queue.length;) {
    const i = queue.shift()!;
    if (i === end) {
      const way: Point[] = [];
      for (let k = i; k !== -1; k = before.get(k)!) way.unshift(at(k));
      return way;
    }
    const x = i % (N + 1);
    for (const next of [x > 0 ? i - 1 : -1, x < N ? i + 1 : -1, i - N - 1, i + N + 1])
      if (next >= 0 && next < (N + 1) ** 2 && !before.has(next) && !touches(game, n, at(i), at(next))) {
        before.set(next, i);
        queue.push(next);
      }
  }
  return null;
}

test('there is nearly always a way for careful players, in any order', () => {
  for (const pairs of PAIRS) {
    let joined = 0;
    for (let seed = 1; seed <= 3; seed++) {
      let game = newGame({ rule: 'points', pairs }, 2, 0, seeded(seed));
      expect(game.dots).toHaveLength(2 * pairs);
      for (const a of game.dots)
        for (const b of game.dots) if (a !== b) expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(9);
      for (let n = 1; n <= pairs && game.winners.length === 0; n++) {
        const way = findWay(game, n);
        game = way
          ? join(
              game,
              game.dots.find((d) => d.n === n)!,
              way
            )
          : miss(game, 'skipped');
        if (way) joined++;
      }
    }
    expect(joined / 3 / pairs).toBeGreaterThan(0.75);
  }
}, 60_000);
