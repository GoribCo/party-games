import { useState } from 'react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { HandCards } from '@/games/shared/cards/HandCards';
import { HandOver } from '@/games/shared/flow/HandOver';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { effect, newGame, play, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../steal-the-pile.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(names.length, first), byWinners);
  const secret = config.hands === 'secret';
  const [ready, setReady] = useState(false);
  const { winners, turn, last } = game;
  const over = winners.length > 0;
  const shown = useLag(turn, secret ? 0 : 1100);
  const waiting = shown !== turn;

  const news =
    last &&
    fill(s[last.how], {
      name: names[last.player],
      n: last.card,
      count: last.count,
      from: last.from === null ? '' : names[last.from],
    });
  if (secret && !ready && !over)
    return <HandOver name={names[turn]} player={turn} news={news} onReady={() => setReady(true)} onQuit={onQuit} />;

  const hand = game.hands[shown];
  const pick = (index: number) => {
    const next = play(game, index);
    playSound(next.winners.length > 0 ? 'win' : next.last!.how === 'left' ? 'card' : 'good');
    vibrate(next.last!.how === 'stole' ? 60 : 20);
    setReady(false);
    setGame(next);
  };

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : shown}
      value={(p) => num(game.piles[p].length)}
      valueLabel={(p) => count(s.cards, game.piles[p].length)}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[shown] })}
      news={over ? s.mostWins : (waiting || !secret) && news ? news : s.begin}
      over={over}
      action={<p className="text-center font-semibold text-dim">{count(s.pileLeft, game.pile.length)}</p>}
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table card-table" style={{ '--player': PLAYER_COLORS[shown] } as React.CSSProperties}>
        <section className="card-part">
          <h3>{s.piles}</h3>
          <ul className="stp-piles">
            {game.piles.map((pile, p) => (
              <li
                key={p}
                style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}
                className={last?.how !== 'left' && last?.player === p ? 'stp-got' : ''}
              >
                {pile.length > 0 ? (
                  <NumberCard key={pile.length} value={pile.at(-1)!} color={PLAYER_COLORS[p]} className="stp-card" />
                ) : (
                  <span className="stp-card stp-none" />
                )}
                <span className="stp-name">{names[p]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="card-part">
          <h3>{s.table}</h3>
          <HandCards cards={game.table.map((value) => ({ value, color: '#17203a' }))} largest={64} />
        </section>
        {!over && (
          <section className="card-part">
            <h3>{s.hand}</h3>
            <HandCards
              cards={hand.map((value) => ({ value, color: PLAYER_COLORS[shown] }))}
              chosen={waiting ? [] : hand.flatMap((c, i) => (effect(game, c).how === 'left' ? [] : [i]))}
              disabled={waiting}
              onPick={pick}
            />
          </section>
        )}
      </div>
    </BoardLayout>
  );
}
