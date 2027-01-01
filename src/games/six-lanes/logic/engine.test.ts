import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { isOver, newGame, openLanes, rolled, STEPS, starsOf, walk, winnerOf, type Game, type Rule } from './engine';

test('the die gives a step, and the last step the star', () => {
  let game = newGame(3);
  for (const lane of [2, 5, 5, 2]) game = rolled(game, [lane]);
  expect([game.made[0][2], game.made[1][5], game.turn]).toEqual([2, 2, 0]);
  game = rolled(game, [2]);
  expect([game.stars[2], starsOf(game, 0), game.last]).toEqual([0, 1, { player: 0, lane: 2, star: true }]);
  // this lane is done
  expect(openLanes(game)).toEqual([0, 1, 3, 4, 5]);
  expect(rolled(game, [2])).toBe(game);
});

test('between two dice the player chooses', () => {
  const game = rolled(newGame(4), [1, 4]);
  expect([game.choice, game.turn]).toEqual([[1, 4], 0]);
  expect(walk(game, 2)).toBe(game);
  expect(rolled(game, [3, 3])).toBe(game);
  expect(walk(game, 4)).toMatchObject({ turn: 1, rolls: 2, choice: null });
  // two equal dice leave nothing to choose
  expect(rolled(newGame(4), [3, 3])).toMatchObject({ turn: 1, choice: null });
});

test('one roll at the start, then two for everybody; three stars win', () => {
  let game = newGame(5);
  const turns = [0, 1, 2, 3, 4, 5, 0].map((lane) => {
    const { turn } = game;
    game = rolled(game, [lane]);
    return turn;
  });
  expect(turns).toEqual([0, 1, 1, 0, 0, 1, 1]);
  const stars: Game = { ...game, stars: [0, 0, 1, 1, null, null] };
  expect([isOver(stars), winnerOf(stars)]).toEqual([false, null]);
  expect(winnerOf({ ...stars, stars: [0, 0, 1, 1, 1, null] })).toBe(1);
});

test.each(['one', 'two'] as Rule[])('%s: every game ends, and the first player has no big advantage', (rule) => {
  const random = seeded(8);
  for (const steps of STEPS) {
    const wins = [0, 0];
    let rolls = 0;
    for (let i = 0; i < 1500; i++) {
      let game = newGame(steps);
      while (!isOver(game)) {
        const open = openLanes(game);
        const die = () => open[Math.floor(random() * open.length)];
        game = rolled(game, rule === 'one' ? [die()] : [die(), die()]);
        // further on in a lane is better
        if (game.choice)
          game = walk(game, [...game.choice].sort((a, b) => game.made[game.turn][b] - game.made[game.turn][a])[0]);
        rolls++;
      }
      wins[winnerOf(game)!]++;
    }
    expect(rolls / 1500).toBeLessThan(50);
    expect(Math.max(...wins) / Math.min(...wins)).toBeLessThan(1.2);
  }
});
