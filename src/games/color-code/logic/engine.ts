import { shuffle } from '@/games/shared/logic/shuffle';

export type Rule = 'arrows' | 'drops' | 'numbers' | 'table' | 'shapes';

export interface GameConfig {
  rule: Rule;
  /** One for each player; empty for a player without a name of their own. */
  names: string[];
}

export const MAX_PLAYERS = 4;
export const TASKS = 10;
/** Colors in the color row of `numbers`. */
export const ROW = 4;
export const TABLE_NUMBERS = [4, 5, 6] as const;

export const defaultConfig = (): GameConfig => ({ rule: 'arrows', names: [''] });

export interface Task {
  /**
   * What is asked. arrows: the direction, 0 up, 1 right, 2 down, 3 left. drops: how many. numbers: four colors.
   * table: color and number. shapes: the first figure, 1 for plus or −1 for minus, and the second figure; a figure is a sum of strokes.
   */
  ask: number[];
  /** What can be tapped. */
  options: number[];
  /** What is right, one after another. */
  right: number[];
}

export interface Game {
  rule: Rule;
  /** The key at the top. arrows and drops: the color of each direction or count. numbers: the number of each color. */
  key: number[];
  task: Task;
  /** Right answers already given in this task. */
  given: number[];
  /** Wrong answers since the last right one: they fade. */
  wrong: number[];
  done: number;
  turn: number;
  players: number;
}

/** Strokes of a figure: lying, standing, two slanting, a circle and a square. */
export const STROKES = [1, 2, 4, 8, 16, 32] as const;

const between = (n: number, random: () => number) => Math.floor(random() * n);
const upTo = (n: number) => Array.from({ length: n }, (_, i) => i);

/** How many colors a key has. */
export const colorsOf = (rule: Rule) => (rule === 'arrows' || rule === 'table' ? 4 : 5);

function makeKey(rule: Rule, random: () => number): number[] {
  if (rule === 'numbers') return shuffle(upTo(5), random).map((n) => n + 1);
  return rule === 'shapes' ? [] : shuffle(upTo(colorsOf(rule)), random);
}

function makeTask(rule: Rule, key: number[], random: () => number): Task {
  if (rule === 'arrows' || rule === 'drops') {
    const ask = between(key.length, random);
    return { ask: [rule === 'drops' ? ask + 1 : ask], options: upTo(key.length), right: [key[ask]] };
  }
  if (rule === 'numbers') {
    const ask = shuffle(upTo(5), random).slice(0, ROW);
    return { ask, options: [1, 2, 3, 4, 5], right: ask.map((color) => key[color]) };
  }
  if (rule === 'table') {
    const [color, number] = [between(4, random), between(TABLE_NUMBERS.length, random)];
    return {
      ask: [color, TABLE_NUMBERS[number]],
      options: upTo(4 * TABLE_NUMBERS.length),
      right: [number * 4 + color],
    };
  }
  // two or three strokes; the second figure has one or two of them
  const strokes = shuffle(STROKES, random).slice(0, 2 + between(2, random));
  const all = strokes.reduce((a, b) => a + b, 0);
  const second = strokes.slice(0, strokes.length === 3 ? 1 + between(2, random) : 1).reduce((a, b) => a + b, 0);
  const plus = random() < 0.5;
  const right = plus ? all : all - second;
  const others = shuffle(
    [second, all - second, all, all ^ STROKES[between(6, random)], right ^ STROKES[between(6, random)], ...STROKES],
    random
  ).filter((f) => f > 0 && f !== right);
  return {
    ask: [plus ? all - second : all, plus ? 1 : -1, second],
    options: shuffle([right, ...new Set(others)].slice(0, 4), random),
    right: [right],
  };
}

export function newGame(rule: Rule, players: number, first = 0, random: () => number = Math.random): Game {
  const key = makeKey(rule, random);
  return {
    rule,
    key,
    task: makeTask(rule, key, random),
    given: [],
    wrong: [],
    done: 0,
    turn: first % players,
    players,
  };
}

/** A wrong answer costs nothing, it only fades. The next task asks something else. */
export function answer(game: Game, option: number, random: () => number = Math.random): Game {
  const { task, given } = game;
  if (game.done === TASKS || game.wrong.includes(option) || !task.options.includes(option)) return game;
  if (option !== task.right[given.length]) return { ...game, wrong: [...game.wrong, option] };
  if (given.length + 1 < task.right.length) return { ...game, given: [...given, option], wrong: [] };
  const done = game.done + 1;
  if (done === TASKS) return { ...game, given: [...given, option], wrong: [], done };
  let next = task;
  while (String(next.ask) === String(task.ask)) next = makeTask(game.rule, game.key, random);
  return { ...game, task: next, given: [], wrong: [], done, turn: (game.turn + 1) % game.players };
}
