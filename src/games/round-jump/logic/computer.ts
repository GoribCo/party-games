import { isOver, isStuck, left, movesOf, other, play, winnerOf, type Game, type Move, type Player } from './engine';

const WIN = 1000;
/** Its own move and the answer: it gives nothing away, but somebody who plans further can beat it. */
const DEPTH = 2;

function worth(game: Game, player: Player, depth: number): number {
  if (isOver(game)) {
    const winner = winnerOf(game);
    if (winner === null) return 0;
    // a win soon is better than a win later
    return (winner === player ? 1 : -1) * ((isStuck(game) ? WIN : WIN / 2) + depth);
  }
  if (depth === 0) return 10 * (left(game, player) - left(game, other(player)));
  const values = movesOf(game).map((move) => worth(play(game, move), player, depth - 1));
  return game.turn === player ? Math.max(...values) : Math.min(...values);
}

/** One of the best moves, by chance, so that games differ. */
export function computerMove(game: Game, random: () => number = Math.random, depth = DEPTH): Move {
  const moves = movesOf(game).map((move) => ({ move, value: worth(play(game, move), game.turn, depth - 1) }));
  const top = Math.max(...moves.map(({ value }) => value));
  const best = moves.filter(({ value }) => value === top);
  return best[Math.floor(random() * best.length)].move;
}
