import { useEffect, useEffectEvent } from 'react';
import { Hand } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { oneOrNobody, useKept } from '@/games/shared/flow/useKept';
import { computerMove } from '../logic/computer';
import {
  MAX_QUIET,
  movesOf,
  newGame,
  piecesOf,
  play,
  stop,
  type Game,
  type GameConfig,
  type Player,
} from '../logic/engine';
import { TEXTS } from '../texts';
import { Board } from './Board';
import '../sholo-guti.css';

const COMPUTER_MS = 800;
/** From here on the players are told that the game ends soon. */
const WARN_QUIET = 10;

export function GameBoard({ config, names: people, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.board, first as Player),
    (g) => (g.end ? oneOrNobody(g.end.winner) : null)
  );
  const computer: Player | null = people.length === 1 ? 1 : null;
  const names = computer === null ? people : [people[0], s.computer];
  const { turn, end, last, jumping, moves } = game;
  const thinking = !end && turn === computer;

  const show = (next: Game) => {
    const lost = next.end && computer !== null && next.end.winner === computer;
    playSound(next.end ? (lost ? 'bad' : 'win') : next.moves > moves && next.last?.over != null ? 'bump' : 'tap');
    if (next.moves > moves && next.last?.over != null) vibrate(30);
    setGame(next);
  };
  const think = useEffectEvent(() => {
    const move = computerMove(game);
    show(move ? play(game, move) : stop(game));
  });
  useEffect(() => {
    if (!thinking) return;
    const id = window.setTimeout(think, COMPUTER_MS);
    return () => window.clearTimeout(id);
  }, [thinking, moves, jumping]);

  const left = MAX_QUIET - game.quiet;
  const canTake = !end && !thinking && movesOf(game)[0]?.over != null;
  const news = end
    ? s.ends[end.why]
    : thinking
      ? s.thinking
      : jumping !== null
        ? s.again
        : left <= WARN_QUIET
          ? count(s.quiet, left)
          : canTake
            ? s.canTake
            : last?.over != null
              ? fill(s.tookOne, { name: names[last.player] })
              : s.howTo;

  return (
    <BoardLayout
      names={names}
      active={end ? end.winner : turn}
      value={(p) => num(piecesOf(game, p as Player))}
      valueLabel={(p) => count(s.pieces, piecesOf(game, p as Player))}
      title={
        !end
          ? fill(s.turn, { name: names[turn] })
          : end.winner === null
            ? s.itsDraw
            : fill(s.wins, { name: names[end.winner] })
      }
      news={news}
      over={end !== null}
      joy={end !== null && end.winner !== null && end.winner !== computer}
      action={
        jumping !== null && !thinking ? (
          <Button onClick={() => show(stop(game))} wide>
            <Hand className="h-5 w-5" aria-hidden="true" /> {s.stop}
          </Button>
        ) : null
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <Board game={game} names={names} onMove={thinking ? undefined : (move) => show(play(game, move))} />
    </BoardLayout>
  );
}
