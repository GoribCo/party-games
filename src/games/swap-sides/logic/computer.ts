import { isOver, movesOf, other, play, stepsLeft, winnerOf, type Game, type Move, type Player } from './engine';

const WIN = 1000;
/** Moves the computer looks ahead: enough to be a good opponent, not so many that nobody can beat it. */
const DEPTH = 4;

/** How good the game is for this player. A win soon is better than a win later. */
function worth(game: Game, player: Player, depth: number, low: number, high: number): number {
  if (isOver(game)) {
    const winner = winnerOf(game);
    return winner === null ? 0 : winner === player ? WIN + depth : -WIN - depth;
  }
  if (depth === 0) return stepsLeft(game, other(player)) - stepsLeft(game, player);
  const mine = game.turn === player;
  let best = mine ? -Infinity : Infinity;
  for (const move of movesOf(game, game.turn)) {
    const value = worth(play(game, move), player, depth - 1, low, high);
    if (mine) low = Math.max(low, (best = Math.max(best, value)));
    else high = Math.min(high, (best = Math.min(best, value)));
    if (low >= high) break;
  }
  return best;
}

/** One of the best moves, by chance, so that games differ. */
export function computerMove(game: Game, random: () => number = Math.random, depth = DEPTH): Move {
  const moves = movesOf(game, game.turn).map((move) => ({
    move,
    value: worth(play(game, move), game.turn, depth - 1, -Infinity, Infinity),
  }));
  const top = Math.max(...moves.map(({ value }) => value));
  const best = moves.filter(({ value }) => value === top);
  return best[Math.floor(random() * best.length)].move;
}
