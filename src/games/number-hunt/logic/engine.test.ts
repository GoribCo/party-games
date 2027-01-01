import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { find, newClock, startHunt, timeUp } from './clock';
import { fillSquare, HEAD_START, newDuel, other, seek, SQUARES, turnCard, type Duel } from './duel';
import { scatter } from './map';

test('every number is on the map once, inside it and not on top of another', () => {
  for (let seed = 1; seed <= 40; seed++) {
    for (const count of [30, 40]) {
      const map = scatter(count, seeded(seed));
      expect(map.map((s) => s.n)).toEqual(Array.from({ length: count }, (_, i) => i + 1));
      for (const a of map) {
        expect(Math.min(a.x, a.y)).toBeGreaterThan(0.03);
        expect(Math.max(a.x, a.y)).toBeLessThan(0.97);
        // on a map of 350 by 260
        for (const b of map) if (a !== b) expect(Math.hypot((a.x - b.x) * 350, (a.y - b.y) * 260)).toBeGreaterThan(18);
      }
    }
  }
});

test('duel: only the lit square counts, and finding the number swaps the roles', () => {
  const game = newDuel(0, seeded(1));
  expect(game.filled.map((f) => f.length)).toEqual([HEAD_START, 0]);
  expect(fillSquare(game, (game.lit + 1) % SQUARES)).toBe(game);
  const one = fillSquare(game, game.lit, seeded(2));
  expect(one.filled[1]).toEqual([game.lit]);
  expect(one.lit).not.toBe(game.lit);
  const wrong = seek(one, one.target === 1 ? 2 : 1, seeded(3));
  expect([wrong.seeker, wrong.target, wrong.filled[1].length]).toEqual([0, one.target, 2]);
  const right = seek(wrong, wrong.target, seeded(4));
  expect([right.seeker, right.found]).toEqual([1, [wrong.target]]);
  expect(right.found).not.toContain(right.target);
  expect(right.filled[0]).not.toContain(right.lit);
  expect(seek(right, wrong.target)).toBe(right);
});

/** Taps a square about every 0.6 seconds and looks for a number for about 7. */
function playDuel(random: () => number): Duel {
  let game = newDuel(0, random);
  const wait = (mean: number) => mean * (0.4 - 0.6 * Math.log(1 - random()));
  let found = wait(7);
  let now = 0;
  while (game.winner === null) {
    now += wait(0.6);
    if (now < found) game = fillSquare(game, game.lit, random);
    else {
      game = seek(game, game.target, random);
      now = found;
      found = now + wait(7);
    }
    expect(now).toBeLessThan(2000);
  }
  return game;
}

test('duel: games end, and it does not matter much who looks first', () => {
  const random = seeded(7);
  const games = Array.from({ length: 2000 }, () => playDuel(random));
  for (const g of games) expect(new Set(g.filled[g.winner!]).size).toBe(SQUARES);
  const first = games.filter((g) => g.winner === 0).length / games.length;
  expect(first).toBeGreaterThan(0.45);
  expect(first).toBeLessThan(0.55);
  expect(other(0)).toBe(1);
});

test('clock: a point for each number, a new map for each player, and an end', () => {
  const random = seeded(5);
  let game = newClock(3, 1, random);
  expect(find(game, game.target)).toBe(game);
  const maps = new Set();
  for (let p = 0; p < 3; p++) {
    expect(game.turn).toBe((1 + p) % 3);
    maps.add(JSON.stringify(game.map));
    game = startHunt(game);
    const wrong = game.target === 1 ? 2 : 1;
    expect(find(game, wrong)).toBe(game);
    for (let i = 0; i < 41 + p; i++) game = find(game, game.target, random);
    game = timeUp(game, random);
  }
  expect(maps.size).toBe(3);
  expect([game.phase, game.scores]).toEqual(['over', [43, 41, 42]]);
  expect(timeUp(game)).toBe(game);
});

test('cards: the right number swaps the roles, and it always comes', () => {
  const random = seeded(12);
  let game = newDuel(0, random, true);
  expect([...game.deck!].sort((a, b) => a - b)).toEqual(Array.from({ length: 20 }, (_, i) => Math.floor(i / 2) + 1));
  const turned: number[] = [];
  for (let i = 0; i < 2000; i++) {
    let n = 0;
    const { seeker } = game;
    while (game.seeker === seeker) {
      const { target } = game;
      game = turnCard(game, random);
      n++;
      expect(game.seeker === seeker).toBe(game.card !== target);
    }
    expect(game.target).not.toBe(game.card);
    turned.push(n);
  }
  expect(Math.max(...turned)).toBeLessThan(20);
  expect(turned.reduce((sum, n) => sum + n) / turned.length).toBeCloseTo(7, 0);
  expect(turnCard(newDuel(0, random)).card).toBeNull();
});

test('cards: it does not matter much who turns first', () => {
  const random = seeded(21);
  const wins = [0, 0];
  for (let i = 0; i < 2000; i++) {
    let game = newDuel(0, random, true);
    // two cards in the time of one to two squares
    while (game.winner === null) {
      game = turnCard(game, random);
      if (random() < 0.7) game = fillSquare(game, game.lit, random);
    }
    wins[game.winner]++;
  }
  expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.35);
});
