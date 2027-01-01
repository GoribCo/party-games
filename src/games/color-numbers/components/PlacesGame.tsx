import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { OwnBoards } from '@/games/shared/board/OwnBoards';
import { playSound, vibrate } from '@/games/shared/sound';
import { SuitMark, SUITS } from '@/games/shared/cards/suits';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import type { GameConfig } from '../logic/engine';
import { colorOf, COLORS, doneCount, newPlaces, NUMBERS, numberOf, PLACES, tap } from '../logic/places';
import { TEXTS } from '../texts';

/** Face-down cards: every card goes to its own place, and the card that lay there comes next. */
export function PlacesGame({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newPlaces(names.length, first), byWinners);
  // a wrong tap: the place shakes
  const [miss, setMiss] = useState<{ place: number; n: number } | null>(null);
  const { winners, held, hole } = game;
  const over = winners.length > 0;
  const shown = useLag(game.turn, 1100);
  const active = over && names.length > 2 ? winners[0] : shown;
  const waiting = shown !== game.turn;

  const pick = (place: number) => {
    const next = tap(game, place);
    if (next === game) {
      playSound('bad');
      setMiss({ place, n: (miss?.n ?? 0) + 1 });
      return;
    }
    playSound(next.winners.length > 0 ? 'win' : held === null ? 'card' : 'good');
    vibrate(20);
    setMiss(null);
    setGame(next);
  };
  const news = over ? s.complete : waiting ? s.closed : held === null ? s.pickAny : s.putHere;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : active}
      value={(p) => `${num(doneCount(game.done[p]))}/${num(PLACES)}`}
      valueLabel={(p) => fill(s.placed, { n: doneCount(game.done[p]), all: PLACES })}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[active] })}
      news={news}
      over={over}
      action={
        <div
          className="flex items-center gap-3"
          role="status"
          aria-label={held === null ? undefined : `${s.suits[colorOf(held)]} ${num(numberOf(held))}`}
        >
          <NumberCard
            value={held === null ? null : numberOf(held)}
            color={held === null ? undefined : SUITS[colorOf(held)].color}
            mark={held === null ? undefined : <SuitMark suit={colorOf(held)} />}
            className={`h-19 w-14 sideways:h-14 sideways:w-10 ${held === null ? 'opacity-0' : ''}`}
          />
        </div>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <OwnBoards players={names.length} active={active}>
        {(p) => (
          <div className="fit-room">
            <ul
              className="fit-grid cn-places"
              style={{ '--columns': COLORS, '--rows': (NUMBERS + 0.6) * 1.3 } as React.CSSProperties}
            >
              {SUITS.map((_, color) => (
                <li key={`h${color}`} className="cn-head" aria-hidden="true">
                  <SuitMark suit={color} />
                </li>
              ))}
              {game.done[p].map((done, i) => {
                const empty = p === game.turn && hole === i && !waiting;
                const name = `${s.suits[colorOf(i)]} ${num(numberOf(i))}`;
                return (
                  <li key={i} className={miss?.place === i && p === active ? 'shake-no' : ''}>
                    <button
                      disabled={done || over || waiting || p !== game.turn || (held === null && empty)}
                      onClick={() => pick(i)}
                      aria-label={done ? `${name}, ${s.isOut}` : name}
                      className={`cn-place ${done ? 'cn-done' : empty ? 'cn-hole' : 'cn-back'}`}
                      style={{ '--color': SUITS[colorOf(i)].color } as React.CSSProperties}
                    >
                      <span className="fit-number">{num(numberOf(i))}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </OwnBoards>
    </BoardLayout>
  );
}
