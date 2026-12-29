import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { GAMES } from './catalogue';

test('every game has its own address, a sensible player count and a folder', () => {
  expect(new Set(GAMES.map((g) => g.slug)).size).toBe(GAMES.length);
  for (const { slug, players, rules } of GAMES) {
    expect(slug).toMatch(/^[a-z0-9-]+$/);
    expect(players.min).toBeGreaterThanOrEqual(1);
    expect(players.max).toBeGreaterThanOrEqual(players.min);
    expect(rules.length).toBeGreaterThan(0);
    expect(existsSync(`src/games/${slug}/Game.tsx`)).toBe(true);
  }
});
