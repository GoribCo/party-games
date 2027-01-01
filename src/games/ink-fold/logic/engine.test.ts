import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { DEPTH, dropInk, MEN, menLeft, MOST_DROPS, newGame, winner, type Game } from './engine';

const target = (game: Game) => game.men[game.turn === 0 ? 1 : 0].find((m) => !m.out);

test('the men stand apart, also after folding', () => {
  for (const men of MEN)
    for (let seed = 1; seed <= 50; seed++) {
      const all = newGame({ men }, 0, seeded(seed)).men.flat();
      expect(all).toHaveLength(2 * men);
      for (const a of all)
        for (const b of all) if (a !== b) expect(Math.hypot(a.along - b.along, a.away - b.away)).toBeGreaterThan(0.119);
    }
});

test('ink on the mirrored place puts a man out, and ink on an own man too', () => {
  const start = newGame({ men: 3 }, 0, seeded(1));
  const hit = dropInk(start, target(start)!);
  expect([menLeft(hit, 0), menLeft(hit, 1), hit.turn]).toEqual([3, 2, 1]);
  expect(hit.last).toEqual({ player: 0, hits: 1, own: 0 });
  const own = dropInk(start, start.men[0][0]);
  expect([menLeft(own, 0), menLeft(own, 1)]).toEqual([2, 3]);
  const miss = dropInk(start, { along: 0, away: 0 });
  expect(miss.last).toEqual({ player: 0, hits: 0, own: 0 });
  expect(dropInk(start, { along: 1.2, away: 0 })).toBe(start);
  expect(dropInk(start, { along: 0.5, away: DEPTH + 0.1 })).toBe(start);
});

test('the second player has a last drop, so both can end without men', () => {
  let game = newGame({ men: 3 }, 1, seeded(2));
  for (let i = 0; i < 5; i++) game = dropInk(game, target(game)!);
  expect([menLeft(game, 0), menLeft(game, 1), game.over]).toEqual([0, 1, false]);
  const draw = dropInk(game, target(game)!);
  expect([draw.over, winner(draw)]).toEqual([true, null]);
  const won = dropInk(game, { along: 0, away: 0 });
  expect([won.over, winner(won)]).toEqual([true, 1]);
  expect(dropInk(won, { along: 0, away: 0 })).toBe(won);
});

test('games end, and people who aim about as well win about as often', () => {
  const random = seeded(3);
  const normal = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  const wins = [0, 0];
  const drops: number[] = [];
  for (let i = 0; i < 2000; i++) {
    let game = newGame({ men: MEN[i % 2] }, 0, random);
    while (!game.over) {
      const t = target(game) ?? { along: 0.5, away: 0.3 };
      const near = (v: number, max: number) => Math.min(max, Math.max(0, v + normal() * 0.05));
      game = dropInk(game, { along: near(t.along, 1), away: near(t.away, DEPTH) });
      expect(game.drops.length).toBeLessThanOrEqual(2 * MOST_DROPS);
    }
    drops.push(game.drops.length);
    const w = winner(game);
    if (w !== null) wins[w]++;
  }
  expect(wins[0] / (wins[0] + wins[1])).toBeGreaterThan(0.45);
  expect(wins[0] / (wins[0] + wins[1])).toBeLessThan(0.55);
  expect(drops.sort((a, b) => a - b)[1000]).toBeGreaterThan(6);
});
