import { expect, test } from 'vitest';
import { readEvening, withGame, type Score } from './evening';

const wins = (scores: Score[] | null) => scores?.map(({ name, seat, wins }) => [name || seat, wins]);

test('wins add up over different games, whatever the seat and the capitals', () => {
  const one = withGame([], ['Ana', 'Ben'], [0])!;
  expect(wins(one)).toEqual([
    ['Ana', 1],
    ['Ben', 0],
  ]);
  expect(wins(withGame(one, ['ben ', 'Cem', 'ANA'], [0, 2]))).toEqual([
    ['Ana', 2],
    ['Ben', 1],
    ['Cem', 0],
  ]);
});

test('people without a name are told apart by their seat', () => {
  expect(wins(withGame(withGame([], ['', ''], [1])!, ['', ''], [1]))).toEqual([
    [0, 0],
    [1, 2],
  ]);
});

test('only games between people with a real winner count', () => {
  expect(withGame([], ['Ana'], [0])).toBeNull();
  expect(withGame([], ['Ana', null], [0])).toBeNull();
  expect(withGame([], ['Ana', 'Ben'], [])).toBeNull();
  expect(withGame([], ['Ana', 'Ben'], [0, 1])).toBeNull();
  expect(wins(withGame([], ['Ana', null, 'Ben'], [1]))).toEqual([
    ['Ana', 0],
    ['Ben', 0],
  ]);
});

test('the evening ends twelve hours after the last game, and broken data is no evening', () => {
  const hour = 60 * 60 * 1000;
  const saved = JSON.stringify({ at: 0, scores: [...withGame([], ['Ana', 'Ben'], [1])!, { name: 3 }] });
  expect(wins(readEvening(saved, 11 * hour))).toEqual([
    ['Ben', 1],
    ['Ana', 0],
  ]);
  expect(readEvening(saved, 13 * hour)).toEqual([]);
  for (const broken of [null, '', '{', '[]', '{"at":0}']) expect(readEvening(broken, 1)).toEqual([]);
});
