import { expect, test } from 'vitest';
import type { Lang } from '@/i18n/strings';
import { GAMES } from '@/games/catalogue';
import { COMMON } from './texts';

const modules = import.meta.glob<{ TEXTS: Record<Lang, object> }>('../*/texts.ts', { eager: true });
const games = Object.entries(modules)
  .filter(([, module]) => module.TEXTS)
  .map(([path, module]) => [path.split('/')[1], module.TEXTS] as const);

test('every game has its texts in texts.ts', () => {
  expect(games.map(([slug]) => slug).sort()).toEqual(GAMES.map(({ slug }) => slug as string).sort());
});

const flat = (value: unknown, path = ''): [string, string][] =>
  typeof value === 'string'
    ? [[path, value]]
    : Object.entries(value as object).flatMap(([key, v]) => flat(v, `${path}.${key}`));
const holes = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

test.each<readonly [string, Record<Lang, object>]>([['the shared texts', COMMON], ...games])(
  '%s says the same in every language, with the same names and numbers',
  (_, texts) => {
    const english = new Map(flat(texts.en));
    for (const [lang, own] of Object.entries(texts)) {
      const all = flat(own);
      expect(all.map(([path]) => path).sort(), lang).toEqual([...english.keys()].sort());
      for (const [path, text] of all) {
        expect(text.trim(), lang + path).not.toBe('');
        expect(holes(text), lang + path).toEqual(holes(english.get(path)!));
      }
    }
  }
);
