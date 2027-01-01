import { appendFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import {
  boardsWon,
  claim,
  draw,
  isClosed,
  isOver,
  newGame,
  openSquares,
  winnerOf,
  type Board,
  type Game,
} from './engine';

/** Plays these squares in turn, whatever is in the deck. */
const played = (board: Board, squares: number[]) =>
  squares.reduce<Game>(
    (g, square) => claim({ ...g, drawn: [square], deck: g.deck.filter((s) => s !== square) }, square),
    newGame({ board, choice: 1 }, 0, seeded(1))
  );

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
  expect(played('numbers', [0, 3, 1, 4, 2])).toMatchObject({ lines: [[0, 1, 2]] });
  expect(winnerOf(played('numbers', [0, 2, 1, 4, 5, 6]))).toBe(1);
  expect(played('colors', [4, 0, 8, 1, 12]).lines).toEqual([[4, 8, 12]]);
  expect(played('colors', [1, 0, 6, 4, 11]).lines).toEqual([[1, 6, 11]]);
  // the end of one row and the start of the next are not beside each other
  expect(played('colors', [2, 9, 3, 13, 4]).lines).toEqual([]);
});

test('a full board without three in a row is a draw', () => {
  const g = played('numbers', [0, 1, 2, 4, 3, 5, 7, 6, 8]);
  expect(isOver(g)).toBe(true);
  expect(winnerOf(g)).toBeNull();
});

test('on the three boards a card opens the free squares of its column', () => {
  const start = newGame({ board: 'three', choice: 1 }, 0, seeded(5));
  expect(start.numbers.slice(0, 10)).toEqual([1, 2, 3, 1, 2, 3, 1, 2, 3, 4]);
  expect(start.deck).toHaveLength(27);
  const g: Game = { ...start, drawn: [9], deck: start.deck.filter((card) => card !== 9) };
  expect(openSquares(g)).toEqual([9, 12, 15]);
  expect(claim(g, 10)).toBe(g);
  const next = claim(g, 12);
  // two cards with the number 4 are left, for two free squares
  expect(next.deck.filter((card) => next.numbers[card] === 4)).toHaveLength(2);
  expect(openSquares({ ...next, drawn: next.deck.filter((card) => next.numbers[card] === 4).slice(0, 1) })).toEqual([
    9, 15,
  ]);
});

test('a board with three in a row is closed, and two boards win', () => {
  const wins = (squares: number[]) =>
    squares.reduce<Game>(
      (g, square) => claim({ ...g, turn: 0, drawn: [square], deck: g.deck.filter((s) => s !== square) }, square),
      newGame({ board: 'three', choice: 1 }, 0, seeded(1))
    );
  const one = wins([0, 1, 2]);
  expect([isOver(one), winnerOf(one), boardsWon(one, 0), isClosed(one, 8), isClosed(one, 9)]).toEqual([
    false,
    null,
    1,
    true,
    false,
  ]);
  expect([...one.deck].sort((a, b) => a - b)).toEqual(Array.from({ length: 18 }, (_, i) => i + 9));
  // the end of one board and the start of the next are not beside each other
  expect(wins([7, 8, 9]).lines).toEqual([]);
  expect(winnerOf(wins([0, 1, 2, 18, 22, 26]))).toBe(0);
});

test('on the nine boards a card opens the free squares of its board, and the most boards win', () => {
  const start = newGame({ board: 'nine', choice: 1 }, 0, seeded(5));
  expect(start.numbers).toHaveLength(81);
  const g: Game = { ...start, drawn: [40], deck: start.deck.filter((card) => card !== 40) };
  expect(openSquares(g)).toEqual([36, 37, 38, 39, 40, 41, 42, 43, 44]);
  const next = claim(g, 36);
  expect(next.deck.filter((card) => next.numbers[card] === 5)).toHaveLength(8);
  const lines = (...boards: number[]) => boards.map((b) => [b * 9, b * 9 + 1, b * 9 + 2]);
  const owners = start.owners.map((_, i) => (i % 9 < 3 ? (i < 45 ? 0 : 1) : null)) as Game['owners'];
  expect(winnerOf({ ...start, owners, lines: lines(0, 1, 2, 3, 4) })).toBe(0);
  expect(isOver({ ...start, owners, lines: lines(0, 1, 2, 3, 5) })).toBe(false);
  expect(winnerOf({ ...start, owners, deck: [], lines: lines(0, 5, 6) })).toBe(1);
});

test('two cards on the three boards are always different', () => {
  for (let seed = 1; seed < 60; seed++) {
    const g = draw(newGame({ board: 'three', choice: 2 }, 0, seeded(seed)));
    expect(new Set(g.drawn.map((card) => g.numbers[card])).size).toBe(2);
  }
});

test.each([
  ['numbers', 1],
  ['numbers', 2],
  ['colors', 1],
  ['colors', 2],
  ['three', 1],
  ['three', 2],
  ['nine', 1],
  ['nine', 2],
] as [Board, number][])('every game on the %s board with %i card(s) ends', (board, choice) => {
  const wins = [0, 0, 0];
  let turns = 0;
  for (let seed = 1; seed <= 1000; seed++) {
    const random = seeded(seed);
    let g = newGame({ board, choice }, 0, random);
    while (!isOver(g)) {
      g = draw(g);
      expect(g.drawn.length).toBeGreaterThan(0);
      const open = openSquares(g);
      g = claim(g, open[Math.floor(random() * open.length)], random);
      turns++;
    }
    wins[winnerOf(g) ?? 2]++;
  }
  if (process.env.MEASURE)
    appendFileSync(process.env.MEASURE, `ttt ${board} ${choice} turns ${turns / 1000} wins ${wins}\n`);
  expect(wins[2]).toBeLessThan(200);
  // whoever starts has a little more luck, and the starter changes
  expect(Math.min(wins[0], wins[1])).toBeGreaterThan(200);
});
