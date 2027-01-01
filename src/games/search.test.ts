import { expect, test } from 'vitest';
import { GAMES, findGame } from './catalogue';
import { matchesSearch } from './search';

const find = (query: string) => GAMES.filter((g) => matchesSearch(g, query, g.text.en.about)).map((g) => g.slug);

test('a game is found by its name in any language, in any order, with or without capitals', () => {
  expect(find('TWELVE')).toContain('twelve');
  expect(find('doce')).toContain('twelve');
  expect(find('বারো')).toContain('twelve');
  expect(find('बारह')).toContain('twelve');
  expect(find(' toe  number ')).toEqual(['number-tic-tac-toe']);
  for (const g of GAMES) for (const name of [g.name, g.bangla]) expect(find(name)).toContain(g.slug);
});

test('accents do not matter', () => {
  const game = findGame('twelve')!;
  expect(matchesSearch(game, 'numeros', game.text.es!.about)).toBe(true);
  expect(matchesSearch(game, 'números', game.text.es!.about)).toBe(true);
});

test('nothing typed shows every game, nonsense shows none', () => {
  expect(find('  ')).toHaveLength(GAMES.length);
  expect(find('qqxyz')).toEqual([]);
});
