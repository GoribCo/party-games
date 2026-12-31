import { expect, test } from 'vitest';
import { seeded } from '../../shared/testRandom';
import { canBeSolved, giveUp, isOver, mirrored, newGame, newPuzzle, nextPlayer, SIZES, slide, solved, winners } from './engine';

/** The fewest moves for every order of the small puzzle that can be solved. */
function distances(): Map<string, number> {
  const goal = [1, 2, 3, 4, 5, 6, 7, 8, 0];
  const far = new Map([[goal.join(''), 0]]);
  let edge = [goal];
  for (let d = 1; edge.length > 0; d++) {
    const next: number[][] = [];
    for (const tiles of edge) {
      const gap = tiles.indexOf(0);
      for (const to of [gap - 3, gap + 3, ...(gap % 3 > 0 ? [gap - 1] : []), ...(gap % 3 < 2 ? [gap + 1] : [])]) {
        if (to < 0 || to > 8) continue;
        const moved = tiles.with(gap, tiles[to]).with(to, 0);
        const key = moved.join('');
        if (far.has(key)) continue;
        far.set(key, d);
        next.push(moved);
      }
    }
    edge = next;
  }
  return far;
}

test('every puzzle can be solved, and the mirrored one needs equally many moves', () => {
  const far = distances();
  expect(far.size).toBe(181440);
  const random = seeded(1);
  for (let i = 0; i < 500; i++) {
    const puzzle = newPuzzle(3, random);
    expect(far.get(puzzle.join(''))).toBe(far.get(mirrored(puzzle, 3).join('')));
    expect(far.get(puzzle.join(''))).toBeGreaterThan(5);
  }
});

test.each([...SIZES])('size %i: moves never lead to an order that cannot be solved', (size) => {
  const random = seeded(2);
  let game = newGame(size, 1, random);
  for (let i = 0; i < 500; i++) {
    game = slide(game, Math.floor(random() * size * size));
    expect(canBeSolved(game.tiles, size)).toBe(true);
    expect(canBeSolved(mirrored(game.tiles, size), size)).toBe(true);
  }
  expect(canBeSolved(game.tiles.map((n) => (n === 1 ? 2 : n === 2 ? 1 : n)), size)).toBe(false);
});

test('sliding a row counts every number, and fewest moves wins', () => {
  let game = { ...newGame(3, 2), tiles: [1, 2, 3, 4, 5, 6, 0, 7, 8] };
  expect(slide(game, 0)).not.toBe(game);
  expect(slide(game, 1)).toBe(game);
  game = slide(game, 8);
  expect([solved(game.tiles), game.moves, game.results]).toEqual([true, 2, [2]]);
  expect(slide(game, 5)).toBe(game);
  game = nextPlayer(game);
  expect([game.turn, game.moves, game.tiles]).toEqual([1, 0, game.puzzles[1]]);
  game = giveUp(game);
  expect([isOver(game), winners(game)]).toEqual([true, [0]]);
});
