import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { GAMES } from './catalogue';
import { AGES, KINDS, LEVELS, TRAINS } from './types';

test('every game has its own address, a sensible player count and a folder', () => {
  expect(new Set(GAMES.map((g) => g.slug)).size).toBe(GAMES.length);
  for (const { slug, players, text } of GAMES) {
    expect(slug).toMatch(/^[a-z0-9-]+$/);
    expect(players.min).toBeGreaterThanOrEqual(1);
    expect(players.max).toBeGreaterThanOrEqual(players.min);
    for (const { rules } of Object.values(text)) expect(rules).toHaveLength(text.en.rules.length);
    expect(existsSync(`src/games/${slug}/Game.tsx`)).toBe(true);
    expect(existsSync(`public/games/${slug}.webp`)).toBe(true);
    expect(existsSync(`public/games/${slug}.jpg`)).toBe(true);
  }
});

test('every kind in the filter has games, and no game names a kind twice', () => {
  for (const kind of KINDS) expect(GAMES.some((g) => g.kinds.includes(kind))).toBe(true);
  for (const { kinds } of GAMES) expect(new Set<string>(kinds).size).toBe(kinds.length);
});

test('every level, age and thing to learn in the filter has games', () => {
  for (const level of LEVELS) expect(GAMES.some((g) => g.level === level)).toBe(true);
  for (const age of AGES) expect(GAMES.some((g) => g.age === age)).toBe(true);
  for (const thing of TRAINS) expect(GAMES.some((g) => g.trains?.includes(thing))).toBe(true);
  for (const { trains = [] } of GAMES) expect(new Set<string>(trains).size).toBe(trains.length);
});
