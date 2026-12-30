import { appendFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { seeded } from '../../shared/testRandom';
import { claim, draw, isOver, newGame, winnerOf, type Board, type Game } from './engine';

/** Plays these squares in turn, whatever is in the deck. */
const played = (board: Board, squares: number[]) => squares.reduce<Game>((g, square) => claim({ ...g, drawn: [square], deck: g.deck.filter((s) => s !== square) }, square), newGame({ board, choice: 1 }, 0, seeded(1)));

test('there is one card for every square', () => {
  const g = newGame({ board: 'numbers', choice: 1 }, 0, seeded(2));
  expect([...g.numbers].sort()).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  expect([...g.deck].sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  const colors = newGame({ board: 'colors', choice: 1 });
  expect(colors.numbers.slice(0, 5)).toEqual([1, 1, 1, 1, 2]);
  expect(colors.deck).toHaveLength(24);
});

test('a drawn card gives its square, and only drawn cards can be played', () => {
  const g = draw(newGame({ board: 'numbers', choice: 1 }, 0, seeded(3)));
  expect(draw(g)).toBe(g);
  expect(claim(g, g.deck[0])).toBe(g);
  const next = claim(g, g.drawn[0]);
  expect(next).toMatchObject({ drawn: [], turn: 1, last: { player: 0, square: g.drawn[0] } });
  expect(next.owners[g.drawn[0]]).toBe(0);
});

test('of two cards, the other one goes back into the deck', () => {
  const g = draw(newGame({ board: 'numbers', choice: 2 }, 0, seeded(4)));
  const next = claim(g, g.drawn[1]);
  expect(next.deck).toHaveLength(8);
  expect(next.deck).toContain(g.drawn[0]);
});

test('three in a row win: across, down and slanting', () => {
  expect(played('numbers', [0, 3, 1, 4, 2])).toMatchObject({ line: [0, 1, 2] });
  expect(winnerOf(played('numbers', [0, 2, 1, 4, 5, 6]))).toBe(1);
  expect(played('colors', [4, 0, 8, 1, 12]).line).toEqual([4, 8, 12]);
  expect(played('colors', [1, 0, 6, 4, 11]).line).toEqual([1, 6, 11]);
  // the end of one row and the start of the next are not beside each other
  expect(played('colors', [2, 9, 3, 13, 4]).line).toBeNull();
});

test('a full board without three in a row is a draw', () => {
  const g = played('numbers', [0, 1, 2, 4, 3, 5, 7, 6, 8]);
  expect(isOver(g)).toBe(true);
  expect(winnerOf(g)).toBeNull();
});

test.each([
  ['numbers', 1],
  ['numbers', 2],
  ['colors', 1],
  ['colors', 2],
] as [Board, number][])('every game on the %s board with %i card(s) ends', (board, choice) => {
  const wins = [0, 0, 0];
  let turns = 0;
  for (let seed = 1; seed <= 1000; seed++) {
    const random = seeded(seed);
    let g = newGame({ board, choice }, 0, random);
    while (!isOver(g)) {
      g = draw(g);
      expect(g.drawn.length).toBeGreaterThan(0);
      g = claim(g, g.drawn[Math.floor(random() * g.drawn.length)], random);
      turns++;
    }
    wins[winnerOf(g) ?? 2]++;
  }
  if (process.env.MEASURE) appendFileSync(process.env.MEASURE, `ttt ${board} ${choice} turns ${turns / 1000} wins ${wins}\n`);
  expect(wins[2]).toBeLessThan(200);
});
