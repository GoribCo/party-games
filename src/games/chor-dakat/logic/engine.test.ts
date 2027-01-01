import { expect, test } from 'vitest';
import * as e from './engine';
import { validSave } from './storage';

const seats = (...kinds: e.Seat['kind'][]): e.Seat[] => kinds.map((kind, i) => ({ name: `P${i}`, kind }));
/** Player 0 is Babu, 1 Police, 2 Dakat, 3 Chor. */
const dealt = (round = 1): e.Game => ({ round, chits: [...e.ROLES], picks: [0, 1, 2, 3], guess: null, history: [] });

test('every deal has one chit of each role, and a chit can be taken once', () => {
  let game = e.newGame();
  expect([...game.chits].sort()).toEqual([...e.ROLES].sort());
  game = e.takeChit(game, 0, 2);
  expect(e.takeChit(game, 1, 2)).toBe(game);
  expect(e.takeChit(game, 0, 1)).toBe(game);
  expect(e.roleOf(game, 0)).toBe(game.chits[2]);
});

test('a different player starts each round, and people choose before computers', () => {
  expect(e.nextPicker(e.newGame(), seats('human', 'human', 'human', 'human'))).toBe(0);
  expect(e.nextPicker({ ...e.newGame(), round: 3 }, seats('human', 'human', 'human', 'human'))).toBe(2);
  let game = { ...e.newGame(), round: 2 };
  const mixed = seats('human', 'computer', 'human', 'computer');
  const order: number[] = [];
  for (let p; (p = e.nextPicker(game, mixed)) !== null; game = e.takeChit(game, p, e.computerChit(game))) order.push(p);
  expect(order).toEqual([2, 0, 1, 3]);
});

test('finding the right one scores for the Police, and the one found gets nothing', () => {
  expect(e.accuse(dealt(1), 3).history).toEqual([[100, 80, 60, 0]]);
  expect(e.accuse(dealt(2), 2).history).toEqual([[100, 80, 0, 40]]);
});

test('a wrong guess costs only the Police', () => {
  expect(e.accuse(dealt(1), 2).history).toEqual([[100, 0, 60, 40]]);
  expect(e.accuse(dealt(2), 3).history).toEqual([[100, 0, 60, 40]]);
});

test('the Police can only point at a suspect, once, and after everyone has a chit', () => {
  const game = dealt();
  expect(e.accuse(game, 0)).toBe(game);
  const early = { ...game, picks: [0, 1, 2, null] };
  expect(e.accuse(early, 2)).toBe(early);
  const done = e.accuse(game, 3);
  expect(e.accuse(done, 2)).toBe(done);
  expect(e.nextRound(game)).toBe(game);
  expect(e.nextRound(done)).toMatchObject({
    round: 2,
    picks: [null, null, null, null],
    guess: null,
    history: done.history,
  });
});

test('equal totals share a place', () => {
  const game = {
    ...dealt(),
    history: [
      [100, 80, 60, 0],
      [0, 20, 60, 40],
    ],
  };
  expect(e.ranking(game).map((r) => [r.player, r.total, r.place])).toEqual([
    [2, 120, 1],
    [0, 100, 2],
    [1, 100, 2],
    [3, 40, 4],
  ]);
});

test('a saved game survives storage, and a damaged one is refused', () => {
  const config = e.defaultConfig();
  const saved = JSON.parse(JSON.stringify({ config, game: e.accuse(dealt(), 3) }));
  expect(validSave(saved)).toEqual(saved);
  expect(validSave({ config, game: { ...saved.game, chits: ['chor', 'chor', 'babu', 'police'] } })).toBeNull();
  expect(validSave({ config, game: { ...saved.game, history: [] } })).toBeNull();
  expect(validSave({ config: { ...config, rounds: 7 }, game: saved.game })).toBeNull();
});

test('the Police look for the Chor and the Dakat in turn, or always for the Chor', () => {
  const targets = (alwaysChor: boolean) => {
    const first = { ...dealt(), alwaysChor };
    const second = e.nextRound(e.accuse(first, 3));
    return [e.target(first), e.target(second)];
  };
  expect(targets(false)).toEqual(['chor', 'dakat']);
  expect(targets(true)).toEqual(['chor', 'chor']);
});
