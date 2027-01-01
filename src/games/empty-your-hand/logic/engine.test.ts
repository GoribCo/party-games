import { appendFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { call, MAX_HAND, newGame, play, ranking, type Card, type Game, type Rule } from './engine';

const hand = (...numbers: number[]): Card[] =>
  numbers.map((number, i) => ({ id: 100 + i + number * 10, number, suit: 0 }));
const game = (rule: Rule, ...hands: Card[][]): Game => ({
  ...newGame({ rule, cards: 5, names: hands.map(() => '') }),
  hands,
});

test('every card with the number goes, and the next player rolls', () => {
  const g = play(game('draw', hand(2, 3, 3, 5), hand(1)), 3);
  expect(g.hands[0].map((c) => c.number)).toEqual([2, 5]);
  expect(g).toMatchObject({ turn: 1, winners: [], last: { player: 0, number: 3, drawn: null } });
  expect(g.last!.thrown).toHaveLength(2);
});

test('without that number the player draws a card, or nothing happens', () => {
  const drew = play(game('draw', hand(2, 5), hand(1)), 3, seeded(1));
  expect(drew.hands[0]).toHaveLength(3);
  expect(drew.hands[0]).toContain(drew.last!.drawn);
  const plain = play(game('plain', hand(2, 5), hand(1)), 3);
  expect(plain.hands[0]).toHaveLength(2);
  expect(plain.last!.drawn).toBeNull();
});

test('a full hand does not grow', () => {
  const full = game('draw', hand(...Array<number>(MAX_HAND).fill(2)), hand(1));
  expect(play(full, 3)).toMatchObject({ last: { drawn: null }, turn: 1 });
});

test('the first empty hand wins, and the others follow by the cards they have left', () => {
  const g = play({ ...game('draw', hand(1, 2, 3), hand(4, 4), hand(5)), turn: 1 }, 4);
  expect(g.winners).toEqual([1]);
  expect(play(g, 5)).toBe(g);
  expect(ranking(g)).toEqual([1, 2, 0]);
});

test.each(['draw', 'plain'] as Rule[])('every "%s" game ends', (rule) => {
  const lengths: number[] = [];
  for (let seed = 1; seed <= 1000; seed++) {
    const random = seeded(seed);
    let g = newGame({ rule, cards: 5 + (seed % 3) * 2, names: Array(2 + (seed % 5)).fill('') }, 0, random);
    let rolls = 0;
    while (g.winners.length === 0) {
      g = play(g, Math.floor(random() * 6) + 1, random);
      expect(new Set(g.hands.flat().map((c) => c.id)).size).toBe(g.hands.flat().length);
      expect(++rolls).toBeLessThan(2000);
    }
    lengths.push(rolls);
  }
  lengths.sort((a, b) => a - b);
  if (process.env.MEASURE)
    appendFileSync(
      process.env.MEASURE,
      `hand ${rule} median ${lengths[500]} 95% ${lengths[950]} max ${lengths[999]}\n`
    );
});

test('a called card is for everybody, and several can be finished at once', () => {
  const g = { ...game('called', hand(3, 3), hand(1, 3), hand(3)), deck: [3, 1] };
  expect(play(g, 3)).toBe(g);
  const next = call(g);
  expect(next).toMatchObject({ winners: [0, 2], deck: [1], turn: 1, last: { player: 0, number: 3 } });
  expect(next.hands[1].map((c) => c.number)).toEqual([1]);
  expect(next.last!.thrown).toHaveLength(4);
  expect(call(next)).toBe(next);
});

test('every game with called cards ends, and everybody wins about as often', () => {
  const wins = [0, 0, 0];
  let calls = 0;
  for (let seed = 1; seed <= 1500; seed++) {
    let g = newGame({ rule: 'called', cards: 7, names: ['', '', ''] }, 0, seeded(seed));
    while (g.winners.length === 0) {
      g = call(g);
      calls++;
    }
    g.winners.forEach((p) => wins[p]++);
  }
  expect(calls / 1500).toBeGreaterThan(5);
  expect(calls / 1500).toBeLessThan(9);
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.2);
});
