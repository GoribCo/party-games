import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import {
  giveUp,
  isSolved,
  matches,
  newGame,
  newPuzzle,
  nextPlayer,
  swap,
  turned,
  turnTile,
  winnersOf,
  type Rule,
  type Tile,
} from './engine';

/** Tries every place and every turn. */
function solve(rule: Rule, tiles: Tile[], laid: Tile[] = [], used = new Set<number>()): Tile[] | null {
  if (laid.length === 9) return laid;
  const at = laid.length;
  for (const i of rule === 'turn' ? [at] : tiles.keys()) {
    if (used.has(i)) continue;
    for (let times = 0; times < 4; times++) {
      const tile = turned(tiles[i], times);
      if ((at % 3 > 0 && laid[at - 1][1] !== tile[3]) || (at > 2 && laid[at - 3][2] !== tile[0])) continue;
      const done = solve(rule, tiles, [...laid, tile], new Set([...used, i]));
      if (done) return done;
    }
  }
  return null;
}

test('a turned tile', () => {
  expect(turned([0, 1, 2, 3])).toEqual([3, 0, 1, 2]);
  expect(turned([0, 1, 2, 3], 4)).toEqual([0, 1, 2, 3]);
});

test.each(['turn', 'all'] as const)('%s: every puzzle starts unsolved and has a solution', (rule) => {
  const random = seeded(4);
  for (let i = 0; i < 60; i++) {
    const puzzle = newPuzzle(rule, random);
    expect(matches(puzzle).length).toBeLessThanOrEqual(6);
    const done = solve(rule, puzzle);
    expect(done && isSolved(done)).toBe(true);
  }
});

test('turning and swapping count as moves, and the last one finishes the puzzle', () => {
  const start = newGame('turn', seeded(2));
  expect(swap(start, 0, 1)).toBe(start);
  const done = solve('turn', start.start)!;
  let game = start;
  let moves = 0;
  done.forEach((tile, at) => {
    while (game.tiles[at].join() !== tile.join()) {
      game = turnTile(game, at);
      moves++;
    }
  });
  expect(game.results).toEqual([moves]);
  expect(turnTile(game, 0)).toBe(game);
  const second = nextPlayer(game);
  expect([second.tiles, second.turn, second.moves]).toEqual([start.start, 1, 0]);
  expect(giveUp(second).results).toEqual([moves, null]);
  expect(swap(newGame('all', seeded(2)), 0, 4).moves).toBe(1);
});

test('fewest moves wins', () => {
  expect(winnersOf([12, null, 9, 9])).toEqual([2, 3]);
  expect(winnersOf([null, null])).toEqual([]);
});
