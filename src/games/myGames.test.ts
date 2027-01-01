import { expect, test } from 'vitest';
import { GAMES } from './catalogue';
import { playedNow, toggled, validSlugs } from './myGames';

test('only real games are read from what was saved, each once', () => {
  expect(validSlugs('["push","gone",3,null,"push","bingo"]')).toEqual(['push', 'bingo']);
  for (const broken of [null, '', '{', '{}', '"push"', 'null']) expect(validSlugs(broken)).toEqual([]);
});

test('a favorite is added and taken away', () => {
  expect(toggled(['push'], 'bingo')).toEqual(['bingo', 'push']);
  expect(toggled(['bingo', 'push'], 'bingo')).toEqual(['push']);
});

test('the game played last comes first, and only six are kept', () => {
  expect(playedNow(['push', 'bingo'], 'bingo')).toEqual(['bingo', 'push']);
  const many = GAMES.slice(0, 8).reduce<ReturnType<typeof playedNow>>((list, g) => playedNow(list, g.slug), []);
  expect(many).toHaveLength(6);
  expect(many[0]).toBe(GAMES[7].slug);
});
