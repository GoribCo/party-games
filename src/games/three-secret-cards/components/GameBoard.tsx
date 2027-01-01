import { useState } from 'react';
import { ArrowRight, Trash2 } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import { DrawButton } from '@/games/shared/cards/DrawButton';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { HandCards } from '@/games/shared/cards/HandCards';
import { HandOver } from '@/games/shared/flow/HandOver';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { choose, draw, newGame, total, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.cards, names.length, first), byWinners);
  const [ready, setReady] = useState(false);
  // the end is shown only when everybody is looking
  const [open, setOpen] = useState(false);
  const { turn, drawn, last, winners } = game;
  const over = winners.length > 0;

  const news =
    last &&
    fill(last.place === null ? s.threw : s.swapped, {
      name: names[last.player],
      n: last.thrown,
      place: (last.place ?? 0) + 1,
    });
  if (!ready && !over)
    return <HandOver name={names[turn]} player={turn} news={news} onReady={() => setReady(true)} onQuit={onQuit} />;

  const finish = (place: number | null) => {
    playSound('card');
    vibrate(20);
    setReady(false);
    setGame(choose(game, place));
  };
  const revealed = over && open;
  const seats = over ? names.map((_, p) => p) : [turn];

  return (
    <BoardLayout
      names={names}
      active={revealed ? (winners.length === 1 ? winners[0] : null) : over ? null : turn}
      value={(p) => (revealed ? num(total(game.hands[p])) : '?')}
      valueLabel={(p) => (revealed ? count(s.pointsN, total(game.hands[p])) : s.hidden)}
      title={revealed ? winTitle(winners.map((p) => names[p])) : over ? s.ready : fill(s.turn, { name: names[turn] })}
      news={
        revealed
          ? s.highest
          : over
            ? s.lookAll
            : drawn === null
              ? fill(s.roundOf, { n: game.round + 1, all: game.rounds })
              : s.where
      }
      over={revealed}
      action={
        over ? (
          <Button
            onClick={() => {
              playSound('win');
              setOpen(true);
            }}
            wide
          >
            {s.turnAll} <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        ) : (
          <DrawButton
            cards={[drawn]}
            color={PLAYER_COLORS[turn]}
            onDraw={() => {
              playSound('card');
              setGame(draw(game));
            }}
          >
            {drawn !== null && (
              <button
                onClick={() => finish(null)}
                className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full border border-ink/25 px-4 py-3.5 font-extrabold active:scale-95"
              >
                <Trash2 className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.throwAway}
              </button>
            )}
          </DrawButton>
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table card-table">
        {seats.map((p) => (
          <section key={p} className="card-part" style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}>
            <h3>{over ? (revealed ? `${names[p]}: ${num(total(game.hands[p]))}` : names[p]) : s.remember}</h3>
            <HandCards
              cards={game.hands[p].map((value, i) => ({
                value: revealed ? value : null,
                color: PLAYER_COLORS[p],
                label: revealed ? undefined : fill(s.cardN, { n: i + 1 }),
              }))}
              disabled={drawn === null}
              onPick={over ? undefined : finish}
              largest={over ? 76 : 120}
            />
          </section>
        ))}
      </div>
    </BoardLayout>
  );
}
