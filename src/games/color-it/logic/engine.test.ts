import { expect, test } from 'vitest';
import { seeded } from '../../shared/testRandom';
import { drawCard, newFill, partsOf, rollPair, type FillRule } from './fill';
import { color, isOver, kitesOf, newKites, PARTS, rolled, winnersOf, type Kites } from './kites';

test('kites: the die gives parts, and the last part gives the kite', () => {
  let game = rolled(newKites(2), 3);
  expect(rolled(game, 6)).toBe(game);
  game = [5, 5, 5].reduce(color, game);
  expect([game.left, game.turn, game.kites[5]]).toEqual([0, 1, [0, 0, 0]]);
  expect(color(game, 5)).toBe(game);
  game = color(rolled(game, 2), 5);
  expect([kitesOf(game, 0), kitesOf(game, 1), game.last?.full, game.turn]).toEqual([0, 1, true, 1]);
  expect(color(game, 5)).toBe(game);
});

test('kites: at the end no more parts than there are', () => {
  const almost: Kites = { ...newKites(2), kites: newKites(2).kites.map((_, i) => (i === 0 ? [0, 1, 0] : [0, 0, 0, i % 3 === 0 ? 0 : 1])) };
  const game = color(rolled(almost, 6), 0);
  expect([isOver(game), winnersOf(game)]).toEqual([true, [1]]);
});

test('kites: every game ends, and careful players win equally often', () => {
  const random = seeded(3);
  const wins = [0, 0];
  for (let i = 0; i < 1500; i++) {
    let game = newKites(2);
    while (!isOver(game)) {
      game = rolled(game, Math.floor(random() * 6) + 1);
      while (game.left > 0) {
        const open = game.kites.flatMap((kite, k) => (kite.length < PARTS ? [k] : []));
        const done = open.filter((k) => PARTS - game.kites[k].length <= game.left);
        const safe = open.filter((k) => game.kites[k].length === 0);
        const from = done.length > 0 ? done : safe.length > 0 ? safe : open;
        game = color(game, from[Math.floor(random() * from.length)]);
        if (game.kites.every((kite) => kite.length === PARTS)) break;
      }
    }
    const winners = winnersOf(game);
    if (winners.length === 1) wins[winners[0]]++;
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.35);
});

test('caterpillars: the difference of the dice is colored', () => {
  let game = rollPair(newFill('caterpillars', 2), 2, 6);
  expect([game.filled, game.last]).toEqual([[4, 0], { player: 0, shown: [6, 2], added: 4 }]);
  game = rollPair(game, 3, 3);
  expect(game.filled).toEqual([4, 0]);
  const end = rollPair(rollPair({ ...game, filled: [partsOf('caterpillars') - 1, 0] }, 1, 6), 1, 2);
  expect([end.filled, end.winners]).toEqual([[partsOf('caterpillars'), 1], [0]]);
  expect(rollPair(end, 1, 6)).toBe(end);
});

test('lines: a card that is too high does nothing', () => {
  const game = { ...newFill('lines', 2), filled: [36, 0], piles: [[5, 4], [9, 9]] };
  const one = drawCard(game);
  expect([one.filled, one.last?.added]).toEqual([[36, 0], 0]);
  expect(drawCard(drawCard(one)).filled).toEqual([40, 9]);
});

test.each(['caterpillars', 'lines'] as FillRule[])('%s: every game ends, and nobody waits for ever', (rule) => {
  const random = seeded(5);
  for (const players of [2, 4]) {
    const wins = Array(players).fill(0);
    const rounds: number[] = [];
    for (let i = 0; i < 1500; i++) {
      let game = newFill(rule, players, 0, random);
      let turns = 0;
      while (game.winners.length === 0) {
        game = rule === 'lines' ? drawCard(game, random) : rollPair(game, Math.floor(random() * 6) + 1, Math.floor(random() * 6) + 1);
        turns++;
      }
      game.winners.forEach((p) => wins[p]++);
      rounds.push(turns / players);
    }
    rounds.sort((a, b) => a - b);
    expect(rounds[750]).toBeLessThan(18);
    expect(rounds[1485]).toBeLessThan(45);
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.25);
  }
});
