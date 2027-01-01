import { expect, test } from 'vitest';
import { dayStart, readScores, totals, type Finished } from './scores';

const game = (players: Finished['players'], winners: number[], at = 0): Finished => ({
  at,
  slug: 'x',
  players,
  winners,
});
const table = (...games: Finished[]) => totals(games).map(({ name, seat, won, played }) => [name || seat, won, played]);

test('wins add up over different games, whatever the seat and the capitals', () => {
  expect(table(game(['Ana', 'Ben'], [0]), game(['ben ', 'Cem', 'ANA'], [0, 2]))).toEqual([
    ['Ana', 2, 2],
    ['Ben', 1, 2],
    ['Cem', 0, 1],
  ]);
});

test('people without a name are told apart by their seat', () => {
  expect(table(game(['', ''], [1]), game(['', ''], [1]))).toEqual([
    [1, 2, 2],
    [0, 0, 2],
  ]);
});

test('a draw and a game together are played but not won; games of one person do not count', () => {
  expect(table(game(['Ana', 'Ben'], []), game(['Ana', 'Ben'], [0, 1]))).toEqual([
    ['Ana', 0, 2],
    ['Ben', 0, 2],
  ]);
  expect(table(game(['Ana'], [0]), game(['Ana', null], [0]))).toEqual([]);
  expect(table(game(['Ana', null, 'Ben'], [1]))).toEqual([
    ['Ana', 0, 1],
    ['Ben', 0, 1],
  ]);
});

test('only today, yesterday and the day before are left, and broken data is no game', () => {
  const now = new Date(2027, 0, 10, 9).getTime();
  const at = (day: number, hour: number) => game(['a', 'b'], [0], new Date(2027, 0, day, hour).getTime());
  const saved = [at(10, 8), at(9, 1), at(8, 0), at(7, 23)];
  expect(readScores(JSON.stringify(saved), now)).toEqual(saved.slice(0, 3));
  expect(dayStart(now, 2)).toBe(saved[2].at);
  for (const broken of [null, '', '{', '{}', '[null]', '[{"at":1}]', JSON.stringify([{ ...saved[0], players: [3] }])])
    expect(readScores(broken, now)).toEqual([]);
});
