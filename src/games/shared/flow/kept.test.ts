import { expect, test } from 'vitest';
import { readKept, writeKept } from './kept';

const kept = { config: { names: ['', 'Ana'], rule: 'x' }, round: 2, state: { turn: 1, last: null } };

test('a kept game comes back as it was', () => {
  expect(readKept(writeKept(kept))).toEqual(kept);
});

test('nothing comes back from another version or from broken data', () => {
  const other = JSON.stringify({ ...kept, version: 0 });
  for (const saved of [null, '', '{', 'null', '{}', other, JSON.stringify(kept)]) expect(readKept(saved)).toBeNull();
});
