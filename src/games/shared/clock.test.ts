import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { every, gameNow, later, pauseGame } from './clock';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  pauseGame(false);
  vi.useRealTimers();
});

test('a pause makes everything that waits wait longer', () => {
  const done = vi.fn();
  const begin = gameNow();
  later(done, 1000);
  vi.advanceTimersByTime(600);
  pauseGame(true);
  vi.advanceTimersByTime(60_000);
  expect(gameNow() - begin).toBe(600);
  pauseGame(false);
  vi.advanceTimersByTime(399);
  expect(done).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(done).toHaveBeenCalledOnce();
  expect(gameNow() - begin).toBe(1000);
});

test('what starts during a pause waits for its end, and can be stopped there', () => {
  const [kept, stopped] = [vi.fn(), vi.fn()];
  pauseGame(true);
  later(kept, 100);
  later(stopped, 100)();
  vi.advanceTimersByTime(5000);
  expect(kept).not.toHaveBeenCalled();
  pauseGame(false);
  vi.advanceTimersByTime(100);
  expect(kept).toHaveBeenCalledOnce();
  expect(stopped).not.toHaveBeenCalled();
});

test('something repeated goes on after two pauses, until it is stopped, even by itself', () => {
  const tick = vi.fn();
  const stop = every(tick, 1000);
  for (let i = 0; i < 2; i++) {
    vi.advanceTimersByTime(1500);
    pauseGame(true);
    vi.advanceTimersByTime(7000);
    pauseGame(false);
  }
  expect(tick).toHaveBeenCalledTimes(3);
  stop();
  vi.advanceTimersByTime(5000);
  expect(tick).toHaveBeenCalledTimes(3);

  let n = 0;
  const stopAtTwo = every(() => ++n === 2 && stopAtTwo(), 10);
  vi.advanceTimersByTime(1000);
  expect(n).toBe(2);
});
