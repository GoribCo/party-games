import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { GAMES } from './catalogue';
import { KINDS } from './types';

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
