import type { GameInfo } from './types';

/** Small letters without accents, so that "numeros" finds "números". Signs of Bangla and Hindi letters stay. */
const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** True when every word of the query is in a name of the game, in any language, or in its text in this language. */
export function matchesSearch(game: GameInfo, query: string, about: string) {
  const names = Object.values(game.text).map((text) => text.name ?? '');
  const text = plain([game.name, game.bangla, ...names, about].join(' '));
  return plain(query)
    .split(/[\s-]+/)
    .every((word) => text.includes(word));
}
