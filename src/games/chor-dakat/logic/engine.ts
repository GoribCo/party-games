export type Role = 'babu' | 'police' | 'dakat' | 'chor';
/** Whom the Police must find. */
export type Target = 'chor' | 'dakat';
/** Index of a player, 0 to 3. */
export type Player = number;

export interface Seat {
  /** Empty for a seat without a name of its own, such as "Player 2". */
  name: string;
  kind: 'human' | 'computer';
}

export interface GameConfig {
  seats: Seat[];
  rounds: number;
  /** The Police look for the Chor in every round, not for the Dakat in every second one. */
  alwaysChor?: boolean;
}

export interface Game {
  /** Counts from 1. */
  round: number;
  alwaysChor?: boolean;
  /** The role written on each folded chit on the table. */
  chits: Role[];
  /** The chit each player took, null before that. */
  picks: (number | null)[];
  /** The player the Police pointed at. */
  guess: Player | null;
  /** Points of every finished round, by player. */
  history: number[][];
}

export const PLAYERS = 4;
export const ROUND_CHOICES = [5, 10, 15, 20] as const;
export const ROLES: readonly Role[] = ['babu', 'police', 'dakat', 'chor'];
export const POINTS: Record<Role, number> = { babu: 100, police: 80, dakat: 60, chor: 40 };

type Random = () => number;
const pickOne = <T>(items: readonly T[], random: Random) => items[Math.floor(random() * items.length)];

function shuffled<T>(items: readonly T[], random: Random): T[] {
  const all = [...items];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}

export const defaultConfig = (): GameConfig => ({
  seats: Array.from({ length: PLAYERS }, () => ({ name: '', kind: 'human' })),
  rounds: 10,
});

const deal = (round: number, history: number[][], random: Random, alwaysChor = false): Game => ({
  round,
  alwaysChor,
  chits: shuffled(ROLES, random),
  picks: Array(PLAYERS).fill(null),
  guess: null,
  history,
});

export const newGame = (alwaysChor = false, random: Random = Math.random) => deal(1, [], random, alwaysChor);

/** Unless it is always the Chor: the Chor in the first round, the Dakat in the second, and so on in turn. */
export const target = (game: Game): Target => (game.alwaysChor || game.round % 2 === 1 ? 'chor' : 'dakat');

/** Who takes the next chit. A different person starts each round, and computers take what is left. */
export function nextPicker(game: Game, seats: Seat[]): Player | null {
  const order = seats.map((_, i) => (game.round - 1 + i) % seats.length);
  const waiting = order.filter((p) => game.picks[p] === null);
  return waiting.find((p) => seats[p].kind === 'human') ?? waiting[0] ?? null;
}

export function takeChit(game: Game, player: Player, chit: number): Game {
  if (game.picks[player] !== null || game.picks.includes(chit) || !(chit in game.chits)) return game;
  return { ...game, picks: game.picks.map((c, p) => (p === player ? chit : c)) };
}

export function roleOf(game: Game, player: Player): Role | null {
  const chit = game.picks[player];
  return chit === null ? null : game.chits[chit];
}

export const playerWith = (game: Game, role: Role): Player => game.picks.indexOf(game.chits.indexOf(role));

export const everyoneHasChit = (game: Game) => !game.picks.includes(null);

/** The two players the Police choose between. */
export const suspects = (game: Game): Player[] =>
  game.picks.flatMap((_, p) => (['chor', 'dakat'].includes(roleOf(game, p) ?? '') ? [p] : []));

export const isCorrect = (game: Game) => game.guess !== null && roleOf(game, game.guess) === target(game);

/** The Police point at a suspect, which ends the round. */
export function accuse(game: Game, suspect: Player): Game {
  if (game.guess !== null || !everyoneHasChit(game) || !suspects(game).includes(suspect)) return game;
  const after = { ...game, guess: suspect };
  const loser = isCorrect(after) ? suspect : playerWith(game, 'police');
  const points = game.picks.map((_, p) => (p === loser ? 0 : POINTS[roleOf(game, p)!]));
  return { ...after, history: [...game.history, points] };
}

export const nextRound = (game: Game, random: Random = Math.random) =>
  game.guess === null ? game : deal(game.round + 1, game.history, random, game.alwaysChor);

export const isLastRound = (game: Game, config: GameConfig) => game.round >= config.rounds;

export const totals = (game: Game) =>
  Array.from({ length: PLAYERS }, (_, p) => game.history.reduce((sum, points) => sum + points[p], 0));

/** Best first; equal points share a place. */
export function ranking(game: Game) {
  const all = totals(game);
  return all
    .map((total, player) => ({ player, total, place: 1 + all.filter((t) => t > total).length }))
    .sort((a, b) => a.place - b.place);
}

/** Computers know no more than anyone else at the table, so they take any chit and point at either suspect. */
export const computerChit = (game: Game, random: Random = Math.random) =>
  pickOne(
    game.chits.map((_, i) => i).filter((i) => !game.picks.includes(i)),
    random
  );
export const computerGuess = (game: Game, random: Random = Math.random) => pickOne(suspects(game), random);
