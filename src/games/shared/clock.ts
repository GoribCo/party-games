// The time in the games. It stands still while the menu or the rules are open, so everything in a game that waits or
// measures uses this and not setTimeout or performance.now().

interface Waiting {
  action: () => void;
  /** In game time. */
  due: number;
  id?: ReturnType<typeof setTimeout>;
}
const waiting = new Set<Waiting>();
/** When the pause began; null while the time runs. */
let pausedAt: number | null = null;
/** How long all pauses were together. */
let paused = 0;

/** Milliseconds, without the pauses. Only differences mean something. */
export const gameNow = () => (pausedAt ?? performance.now()) - paused;

const start = (w: Waiting) => {
  w.id = setTimeout(
    () => {
      waiting.delete(w);
      w.action();
    },
    Math.max(0, w.due - gameNow())
  );
};

export function pauseGame(on: boolean) {
  if (on === (pausedAt !== null)) return;
  if (on) {
    pausedAt = performance.now();
    waiting.forEach((w) => clearTimeout(w.id));
  } else {
    paused += performance.now() - pausedAt!;
    pausedAt = null;
    waiting.forEach(start);
  }
}

/** Does something after a while. Returns what stops it. */
export function later(action: () => void, ms: number) {
  const w: Waiting = { action, due: gameNow() + ms };
  waiting.add(w);
  if (pausedAt === null) start(w);
  return () => {
    clearTimeout(w.id);
    waiting.delete(w);
  };
}

/** Does something again and again. Returns what stops it. */
export function every(action: () => void, ms: number) {
  let stop = () => {};
  const next = () => {
    stop = later(() => {
      next(); // first, so that the action can stop it
      action();
    }, ms);
  };
  next();
  return () => stop();
}

/** Calls `draw` for every picture on the screen until it returns false. Returns what stops it. */
export function everyFrame(draw: (now: number) => boolean | void) {
  let id = 0;
  const frame = () => {
    if (pausedAt === null && draw(gameNow()) === false) return;
    id = requestAnimationFrame(frame);
  };
  id = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(id);
}
