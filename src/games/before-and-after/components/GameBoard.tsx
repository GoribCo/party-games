import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { OwnBoards } from '@/games/shared/board/OwnBoards';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { draw, filled, newGame, put, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { Column } from './Column';
import '../before-and-after.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.numbers, names.length, first), byWinners);
  // a place that was tapped by mistake
  const [wrong, setWrong] = useState<{ place: number; times: number } | null>(null);
  const over = game.winners.length > 0;
  const shown = useLag(game.turn, 700);
  const active = over && names.length > 2 ? game.winners[0] : shown;
  const waiting = shown !== game.turn;
  const all = config.numbers * 2;
  const { last } = game;

  const drawCard = () => {
    const next = draw(game);
    playSound(next.card === null ? 'bad' : 'paper');
    setWrong(null);
    setGame(next);
    if (next.winners.length > 0) playSound('win');
  };
  const choose = (place: number) => {
    const next = put(game, place);
    if (next === game) {
      playSound('bad');
      return setWrong({ place, times: (wrong?.times ?? 0) + 1 });
    }
    playSound(next.winners.length > 0 ? 'win' : 'good');
    vibrate(25);
    setWrong(null);
    setGame(next);
  };

  const news = over
    ? s.full
    : game.card !== null
      ? wrong
        ? fill(s.wrong, { n: game.card })
        : fill(s.where, { n: game.card })
      : last
        ? fill(last.place === null ? s.noPlace : last.place % 2 === 0 ? s.before : s.after, {
            n: last.card,
            m: last.place === null ? 0 : Math.floor(last.place / 2) + 1,
          })
        : s.start;

  return (
    <BoardLayout
      names={names}
      active={over ? (game.winners.length === 1 ? game.winners[0] : null) : active}
      value={(p) => `${num(filled(game.boards[p]))}/${num(all)}`}
      valueLabel={(p) => fill(s.filled, { n: filled(game.boards[p]), all })}
      title={over ? winTitle(game.winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={news}
      warn={wrong !== null}
      over={over}
      action={
        <DrawButton cards={[game.card ?? last?.card ?? null]} disabled={waiting} onDraw={drawCard}>
          {game.card !== null && <p className="max-w-52 font-bold">{s.tap}</p>}
        </DrawButton>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <OwnBoards players={names.length} active={active}>
        {(p) => (
          <Column
            board={game.boards[p]}
            last={last?.player === p ? last.place : null}
            wrong={p === active ? wrong : null}
            onPut={p === game.turn && game.card !== null ? choose : undefined}
          />
        )}
      </OwnBoards>
    </BoardLayout>
  );
}
