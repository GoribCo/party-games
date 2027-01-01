import { BOARDS } from './boards';
import { movesOf, play, stop, type Game, type Move, type Player } from './engine';

const WIN = 10_000;
const PIECE = 100;
/** For every row towards the other player, up to just past the middle. Without it nobody would ever attack. */
const FORWARD = 2;
/** Moves the computer looks ahead: enough to see a trap, not so many that nobody can beat it. */
const DEPTH = 4;

/** What the player can do; null is to stop jumping. */
const choices = (game: Game): (Move | null)[] => (game.jumping === null ? movesOf(game) : [...movesOf(game), null]);
const after = (game: Game, move: Move | null) => (move ? play(game, move) : stop(game));

/** More pieces, and pieces further forward, are better. */
function standing({ board, places }: Game, player: Player): number {
  const { places: at, rows } = BOARDS[board];
  return places.reduce<number>((sum, owner, i) => {
    if (owner === null) return sum;
    const forward = Math.min(owner === 0 ? rows - 1 - at[i][1] : at[i][1], (rows + 1) / 2);
    return sum + (owner === player ? 1 : -1) * (PIECE + FORWARD * forward);
  }, 0);
}

/** How good the game is for this player. A win soon is better than a win later. */
function worth(game: Game, player: Player, depth: number, low: number, high: number): number {
  if (game.end) return game.end.winner === null ? 0 : (game.end.winner === player ? 1 : -1) * (WIN + depth);
  if (depth <= 0 && game.jumping === null) return standing(game, player);
  const mine = game.turn === player;
  let best = mine ? -Infinity : Infinity;
  for (const move of choices(game)) {
    const next = after(game, move);
    // a row of jumps is one move
    const value = worth(next, player, next.jumping === null ? depth - 1 : depth, low, high);
    if (mine) low = Math.max(low, (best = Math.max(best, value)));
    else high = Math.min(high, (best = Math.min(best, value)));
    if (low >= high) break;
  }
  return best;
}

/** One of the best moves, by chance, so that games differ. Null: stop jumping. */
export function computerMove(game: Game, random: () => number = Math.random, depth = DEPTH): Move | null {
  const moves = choices(game).map((move) => {
    const next = after(game, move);
    return { move, value: worth(next, game.turn, next.jumping === null ? depth - 1 : depth, -Infinity, Infinity) };
  });
  const top = Math.max(...moves.map(({ value }) => value));
  const best = moves.filter(({ value }) => value === top);
  return best[Math.floor(random() * best.length)].move;
}
