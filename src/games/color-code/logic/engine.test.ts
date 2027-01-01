import { expect, test } from 'vitest';
import { seeded } from '@/games/shared/logic/testRandom';
import { answer, newGame, ROW, STROKES, TASKS } from './engine';

test.each(['arrows', 'drops', 'numbers', 'table', 'shapes'] as const)(
  '%s: every task has one right answer among the options',
  (rule) => {
    const random = seeded(3);
    for (let i = 0; i < 300; i++) {
      let game = newGame(rule, 2, 0, random);
      let taps = 0;
      while (game.done < TASKS) {
        const { task, given } = game;
        expect(new Set(task.options).size).toBe(task.options.length);
        const right = task.right[given.length];
        expect(task.options).toContain(right);
        const wrong = task.options.find((o) => o !== right)!;
        const after = answer(game, wrong, random);
        expect([after.wrong, after.done]).toEqual([[wrong], game.done]);
        expect(answer(after, wrong, random)).toBe(after);
        game = answer(after, right, random);
        taps++;
        if (game.done > 0 && game.done < TASKS && game.given.length === 0) expect(game.task.ask).not.toEqual(task.ask);
      }
      expect(taps).toBe(rule === 'numbers' ? TASKS * ROW : TASKS);
      expect(answer(game, 1, random)).toBe(game);
    }
  }
);

test('the key decides', () => {
  const random = seeded(5);
  const arrows = newGame('arrows', 1, 0, random);
  expect(arrows.task.right[0]).toBe(arrows.key[arrows.task.ask[0]]);
  const numbers = newGame('numbers', 1, 0, random);
  expect(numbers.task.right).toEqual(numbers.task.ask.map((c) => numbers.key[c]));
});

test('figures are added or taken away', () => {
  const random = seeded(6);
  for (let i = 0; i < 300; i++) {
    const { task } = newGame('shapes', 1, 0, random);
    const [a, sign, b] = task.ask;
    expect(sign > 0 ? a & b : b & ~a).toBe(0);
    expect(task.right[0]).toBe(a + sign * b);
    expect(task.right[0]).toBeGreaterThan(0);
    expect(task.options).toHaveLength(4);
  }
  expect(STROKES).toHaveLength(6);
});
