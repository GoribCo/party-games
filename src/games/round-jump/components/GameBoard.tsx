import { useCallback, useEffect } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { oneOrNobody, useKept } from '@/games/shared/flow/useKept';
import { computerMove } from '../logic/computer';
import {
  isOver,
  isStuck,
  left,
  MAX_MOVES,
  newGame,
  play,
  winnerOf,
  type Game,
  type GameConfig,
  type Move,
  type Player,
} from '../logic/engine';
import { TEXTS } from '../texts';
import { Circle } from './Circle';
import '../round-jump.css';

const COMPUTER_MS = 900;

export function GameBoard({ names: people, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(first as Player),
    (g) => (isOver(g) ? oneOrNobody(winnerOf(g)) : null)
  );
  const computer: Player | null = people.length === 1 ? 1 : null;
  const names = computer === null ? people : [people[0], s.computer];
  const over = isOver(game);
  const winner = over ? winnerOf(game) : null;
  const thinking = !over && game.turn === computer;
  const { last } = game;

  const move = useCallback(
    (g: Game, m: Move) => {
      const next = play(g, m);
      const lost = isOver(next) && computer !== null && winnerOf(next) === computer;
      playSound(lost ? 'bad' : isOver(next) ? 'win' : next.last?.took ? 'good' : 'tap');
      vibrate(next.last?.took ? 50 : 15);
      setGame(next);
    },
    [computer, setGame]
  );
  useEffect(() => {
    if (!thinking) return;
    const t = window.setTimeout(() => move(game, computerMove(game)), COMPUTER_MS);
    return () => window.clearTimeout(t);
  }, [thinking, game, move]);

  const news = over
    ? isStuck(game)
      ? fill(s.stuck, { name: names[game.turn] })
      : s.movesOver
    : thinking
      ? s.thinking
      : last?.took
        ? fill(s.took, { name: names[last.player] })
        : s.how;
  return (
    <BoardLayout
      names={names}
      active={over ? winner : game.turn}
      value={(p) => num(left(game, p as Player))}
      valueLabel={(p) => count(s.piecesN, left(game, p as Player))}
      title={
        !over
          ? fill(s.turn, { name: names[game.turn] })
          : winner === null
            ? s.itsDraw
            : fill(s.wins, { name: names[winner] })
      }
      news={news}
      over={over}
      joy={winner === null || winner !== computer}
      action={<p className="text-center font-bold text-dim">{count(s.movesLeft, MAX_MOVES - game.moves)}</p>}
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <Circle game={game} names={names} onMove={thinking || over ? undefined : (m) => move(game, m)} />
    </BoardLayout>
  );
}
