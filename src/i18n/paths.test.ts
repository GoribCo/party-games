import { expect, test } from 'vitest';
import { localPath, splitPath } from './paths';
import { LANGUAGES, type Lang } from './strings';

test('an address and its language come apart the way they were put together', () => {
  for (const path of ['/', '/help/', '/g/push/'])
    for (const lang of Object.keys(LANGUAGES) as Lang[])
      expect(splitPath(localPath(lang, path))).toEqual({ lang: lang === 'en' ? null : lang, path });
});

test('only a language of the site counts as one', () => {
  expect(splitPath('/bn')).toEqual({ lang: 'bn', path: '/' });
  for (const path of ['/en/', '/fr/help/', '/g/push/', '/bingo/', '/']) expect(splitPath(path).lang).toBeNull();
});
