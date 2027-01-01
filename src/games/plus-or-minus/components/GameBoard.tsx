import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { OwnBoards } from '@/games/shared/board/OwnBoards';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { cross, draw, newGame, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../plus-or-minus.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.numbers, names.length, first), byWinners);
  // a number that was tapped by mistake
  const [wrong, setWrong] = useState<{ n: number; times: number } | null>(null);
  const over = game.winners.length > 0;
  const shown = useLag(game.turn, 1000);
  const active = over && names.length > 2 ? game.winners[0] : shown;
  const waiting = shown !== game.turn;
  const { last, cards, numbers } = game;

  const show = (next: Game, sound: 'good' | 'bad' | 'paper') => {
    playSound(next.winners.length > 0 ? 'win' : sound);
    setWrong(null);
    setGame(next);
  };
  const drawCards = () => {
    const next = draw(game);
    show(next, next.cards ? 'paper' : 'bad');
  };
  const choose = (n: number) => {
    const next = cross(game, n);
    if (next === game) {
      playSound('bad');
      return setWrong({ n, times: (wrong?.times ?? 0) + 1 });
    }
    vibrate(25);
    show(next, 'good');
  };

  const sums = ([a, b]: [number, number]) => ({ a, b, sum: a + b, less: a - b });
  const news = over
    ? s.allCrossed
    : cards
      ? wrong
        ? fill(s.wrong, { n: wrong.n })
        : s.plusOrMinus
      : !last
        ? s.start
        : last.number === null
          ? fill(s.nothing, sums(last.cards))
          : fill(
              last.number === last.cards[0] + last.cards[1] ? '{a} + {b} = {sum}' : '{a} − {b} = {less}',
              sums(last.cards)
            );

  return (
    <BoardLayout
      names={names}
      active={over ? (game.winners.length === 1 ? game.winners[0] : null) : active}
      value={(p) => `${num(game.crossed[p].length)}/${num(numbers)}`}
      valueLabel={(p) => fill(s.crossed, { n: game.crossed[p].length, all: numbers })}
      title={over ? winTitle(game.winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={news}
      warn={wrong !== null}
      over={over}
      action={
        <DrawButton
          cards={cards ?? last?.cards ?? [null, null]}
          between={<span className="font-display text-2xl font-bold">±</span>}
          disabled={waiting}
          onDraw={drawCards}
        >
          {cards && <p className="max-w-40 font-bold">{s.tap}</p>}
        </DrawButton>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <OwnBoards players={names.length} active={active}>
        {(p) => (
          <div className="fit-room">
            <div className="fit-grid pm-grid" style={{ '--across': 3, '--down': numbers / 3 } as React.CSSProperties}>
              {Array.from({ length: numbers }, (_, i) => i + 1).map((n) => {
                const done = game.crossed[p].includes(n);
                const mine = p === game.turn && cards !== null && !done;
                return (
                  <button
                    key={`${n}-${wrong?.n === n && mine ? wrong.times : 0}`}
                    disabled={!mine}
                    onClick={() => choose(n)}
                    aria-label={done ? fill(s.done, { n }) : num(n)}
                    className={`pm-number ${done ? 'pm-done' : ''} ${mine && wrong?.n === n ? 'shake-no' : ''}`}
                  >
                    <span className="fit-number">{num(n)}</span>
                    {done && (
                      <svg viewBox="0 0 40 40" className="pm-cross" aria-hidden="true">
                        <path d="M7 33 33 7" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </OwnBoards>
    </BoardLayout>
  );
}
