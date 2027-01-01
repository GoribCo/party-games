import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { call, drawNumber, fullLines, LINES_TO_WIN, newGame, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { Card } from './Card';
import '../bingo.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(names.length, first), byWinners);
  const over = game.winners.length > 0;
  const inTurn = config.rule === 'turns';
  // after a call the caller sees their own board for a moment
  const shown = useLag(game.turn, 1100);
  const waiting = shown !== game.turn;
  const active = over ? game.winners[0] : shown;
  const latest = game.called.at(-1) ?? null;
  const lines = (p: number) => fullLines(game.boards[p], game.called);

  const show = (next: Game) => {
    const more = next.boards.some((board, p) => fullLines(board, next.called).length > lines(p).length);
    playSound(next.winners.length > 0 ? 'win' : more ? 'good' : inTurn ? 'tap' : 'paper');
    vibrate(more ? 50 : 20);
    setGame(next);
  };
  const card = (p: number, onCall?: (n: number) => void, small = false) => (
    <Card
      key={p}
      name={names[p]}
      player={p}
      numbers={game.boards[p]}
      called={game.called}
      lines={lines(p)}
      small={small}
      onCall={onCall}
    />
  );
  const others = names.map((_, p) => p).filter((p) => p !== active);

  return (
    <BoardLayout
      names={names}
      active={over ? (game.winners.length === 1 ? game.winners[0] : null) : inTurn ? active : null}
      value={(p) => `${num(Math.min(LINES_TO_WIN, lines(p).length))}/${num(LINES_TO_WIN)}`}
      valueLabel={(p) => fill(s.linesOf, { n: lines(p).length, all: LINES_TO_WIN })}
      title={
        over
          ? winTitle(game.winners.map((p) => names[p]))
          : inTurn
            ? fill(s.turn, { name: names[active] })
            : latest === null
              ? s.drawFirst
              : fill(s.number, { n: latest })
      }
      news={
        over
          ? s.bingo
          : inTurn
            ? latest === null
              ? s.choose
              : fill(waiting ? s.crossed : s.lastCall, { n: latest })
            : s.watch
      }
      over={over}
      action={
        inTurn ? (
          <div className="bingo-others">{others.map((p) => card(p, undefined, true))}</div>
        ) : (
          <DrawButton cards={[latest]} onDraw={() => show(drawNumber(game))} />
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      {inTurn && !over ? (
        <div className="board-table">{card(active, waiting ? undefined : (n) => show(call(game, n)))}</div>
      ) : (
        <div className="bingo-all" data-players={names.length}>
          {names.map((_, p) => card(p))}
        </div>
      )}
    </BoardLayout>
  );
}
