import { expect, test } from 'vitest';
import { MAX_NAMES, validNames } from './names';

test('names from a small game leave room for the players of a bigger one', () => {
  expect(validNames(['Rina', '', 'Tom'])).toEqual(['Rina', '', 'Tom', '', '', '', '', '']);
});

test('broken saved names do no harm', () => {
  expect(validNames(null)).toBeNull();
  expect(validNames({ 0: 'Rina' })).toBeNull();
  expect(validNames([5, 'x'.repeat(40), ...Array(9).fill('y')])).toEqual([
    '',
    'x'.repeat(14),
    'y',
    'y',
    'y',
    'y',
    'y',
    'y',
  ]);
  expect(validNames([])).toHaveLength(MAX_NAMES);
});
