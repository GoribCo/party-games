import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { HandCards } from '@/games/shared/cards/HandCards';
import { HandOver } from '@/games/shared/flow/HandOver';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { SuitMark, SUITS } from '@/games/shared/cards/suits';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { fits, mustSwap, newGame, play, type Card, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../take-the-row.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(names.length, first), byWinners);
  const secret = config.hands === 'secret';
  const [ready, setReady] = useState(false);
  const { winners, turn, last } = game;
  const over = winners.length > 0;
  const shown = useLag(turn, secret ? 0 : 1000);
  const waiting = shown !== turn;

  const nameOf = (card: Card) => `${s.suits[card.color]} ${num(card.value)}`;
  const news = last && fill(s[last.how], { name: names[last.player], card: nameOf(last.card) });
  if (secret && !ready && !over)
    return <HandOver name={names[turn]} player={turn} news={news} onReady={() => setReady(true)} onQuit={onQuit} />;

  const hand = game.hands[shown];
  const swap = mustSwap(game);
  const pick = (index: number) => {
    const next = play(game, index);
    if (next === game) return;
    playSound(next.winners.length > 0 ? 'win' : next.last!.how === 'took' ? 'good' : 'card');
    vibrate(20);
    setReady(false);
    setGame(next);
  };

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : shown}
      value={(p) => num(game.taken[p])}
      valueLabel={(p) => count(s.rowsTaken, game.taken[p])}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[shown] })}
      news={over ? s.allTaken : waiting && news ? news : swap ? s.changeOne : (!secret && news) || s.playOne}
      warn={!over && !waiting && swap}
      over={over}
      action={<p className="text-center font-semibold text-dim">{count(s.pileLeft, game.pile.length)}</p>}
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div
        className="board-table card-table ttr-table"
        style={{ '--player': PLAYER_COLORS[shown] } as React.CSSProperties}
      >
        <div className="fit-room">
          <div
            className="fit-grid"
            style={
              { '--columns': 4.6, '--rows': 4, gridTemplateColumns: 'calc(var(--cell) * 4.6)' } as React.CSSProperties
            }
          >
            {game.rows.map((row, color) => (
              <ul
                key={color}
                className={`ttr-row ${row ? '' : 'ttr-gone'}`}
                style={{ '--color': SUITS[color].color } as React.CSSProperties}
                aria-label={s.suits[color]}
              >
                <li className="ttr-mark" aria-hidden="true">
                  <SuitMark suit={color} />
                  {game.more[color] > 0 && <span>+{num(game.more[color])}</span>}
                </li>
                {(row ?? [false, false, false, false]).map((on, i) => (
                  <li key={i} className={`ttr-cell ${on ? 'ttr-on' : ''}`}>
                    <span className="fit-number">{num(i + 1)}</span>
                    {!on && <span className="sr-only">{s.missing}</span>}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        {!over && (
          <HandCards
            cards={hand.map((card) => ({
              value: card.value,
              color: SUITS[card.color].color,
              mark: <SuitMark suit={card.color} />,
              label: nameOf(card),
            }))}
            disabled={waiting}
            pale={(i) => !waiting && !swap && !fits(game, hand[i])}
            onPick={pick}
          />
        )}
      </div>
    </BoardLayout>
  );
}
