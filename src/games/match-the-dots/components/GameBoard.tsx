import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { useKept } from '@/games/shared/flow/useKept';
import {
  boardsFor,
  draw,
  finishedBoards,
  isDone,
  isOver,
  join,
  newGame,
  next,
  type Game,
  type GameConfig,
} from '../logic/engine';
import { TEXTS } from '../texts';
import { CopyBoard } from './CopyBoard';
import { PairsBoard } from './PairsBoard';
import '../match-the-dots.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(config.rule, names.length, first),
    (g) => (isOver(g) ? [] : null)
  );
  const [wrong, setWrong] = useState(false);
  const { board, players, turn } = game;
  const over = isOver(game);
  const done = isDone(board);
  const all = boardsFor(players);

  /** True when the line was right. */
  const attempt = (after: Game) => {
    const right = after !== game;
    setWrong(!right);
    playSound(!right ? 'bad' : isOver(after) ? 'win' : isDone(after.board) ? 'good' : 'line');
    if (right) vibrate(20);
    setGame(after);
    return right;
  };
  /** Boards this player has finished. */
  const boardsOf = (p: number) => {
    const place = (p - first + players) % players;
    return Math.max(0, Math.ceil((finishedBoards(game) - place) / players));
  };

  return (
    <BoardLayout
      names={names}
      active={over ? null : turn}
      value={(p) => `${num(boardsOf(p))}/${num(all / players)}`}
      valueLabel={(p) => fill(s.boardsOf, { n: boardsOf(p), all: all / players })}
      title={
        over
          ? s.wellDone
          : players > 1
            ? fill(s.turn, { name: names[turn] })
            : fill(s.boardOf, { n: game.finished + 1, all })
      }
      news={over ? s.allBoards : done ? s.right : wrong ? s.tryAgain : s.how[config.rule]}
      over={over}
      action={
        done ? (
          <Button
            onClick={() => {
              playSound('paper');
              setGame(next(game));
            }}
            wide
          >
            {s.nextBoard} <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        ) : (
          <p className="text-center font-bold text-dim">{config.rule === 'copy' ? s.dragDots : s.dragPairs}</p>
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table">
        {board.kind === 'pairs' ? (
          <PairsBoard
            key={game.finished}
            rule={config.rule === 'color' ? 'color' : 'count'}
            board={board}
            onJoin={(a, b) => attempt(join(game, a, b))}
          />
        ) : (
          <CopyBoard key={game.finished} board={board} player={turn} onDraw={(a, b) => attempt(draw(game, a, b))} />
        )}
      </div>
    </BoardLayout>
  );
}
