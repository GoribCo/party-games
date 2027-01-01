import { useState } from 'react';
import { Layers2 } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import {
  draw,
  keep,
  makesSeven,
  mustPutAway,
  newGame,
  putAway,
  sevensLeft,
  stackOf,
  take,
  targetOf,
  type Game,
  type GameConfig,
} from '../logic/engine';
import { TEXTS } from '../texts';
import '../make-seven.css';

const SEVEN_COLOR = '#24407c';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(config.rule, names.length, first), byWinners);
  // the hand is secret: between two turns the phone is handed over
  const [ready, setReady] = useState(false);
  const [chosen, setChosen] = useState<number[]>([]);
  const { winners, turn, last } = game;
  const over = winners.length > 0;
  const hand = game.hands[turn];
  const cards = chosen.map((i) => hand[i]);
  const terms = makesSeven(game.rule, cards);
  const full = mustPutAway(game);
  const t = targetOf(game.rule);
  const countN = game.rule === 'fives' ? s.fivesN : s.sevensN;

  const equation = (numbers: number[]) =>
    `${numbers.map((n, i) => `${i === 0 ? '' : n < 0 ? ' − ' : ' + '}${num(Math.abs(n))}`).join('')} = ${num(t)}`;
  const whatHappened =
    last &&
    (last.terms
      ? fill(s.took, { t, name: names[last.player], how: equation(last.terms) })
      : fill(s.kept, { t, name: names[last.player] }));

  if (!ready && !over)
    return (
      <GameFrame onQuit={onQuit}>
        <div className="h-(--screen)">
          <PassPhone
            name={names[turn]}
            color={PLAYER_COLORS[turn]}
            onReady={() => {
              playSound('tap');
              setReady(true);
            }}
          >
            {whatHappened && <span className="mb-1 block text-ink">{whatHappened}</span>}
            {s.secret}
          </PassPhone>
        </div>
      </GameFrame>
    );

  const end = (next: Game) => {
    playSound(next.winners.length > 0 ? 'win' : next.last?.terms ? 'good' : 'card');
    vibrate(25);
    setChosen([]);
    setReady(false);
    setGame(next);
  };
  const toggle = (i: number) => {
    playSound('tap');
    setChosen(chosen.includes(i) ? chosen.filter((c) => c !== i) : [...chosen, i]);
  };

  const news = over
    ? whatHappened
    : game.drawn === null
      ? s.start
      : terms
        ? equation(terms)
        : fill(full ? s.full : s.choose, { t });
  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : turn}
      value={(p) => num(game.sevens[p])}
      valueLabel={(p) => count(countN, game.sevens[p])}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[turn] })}
      news={news}
      over={over}
      action={
        game.drawn === null ? (
          <div className="flex w-full max-w-md">
            <Button
              onClick={() => {
                playSound('paper');
                setGame(draw(game));
              }}
              wide
            >
              <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.drawCard}
            </Button>
          </div>
        ) : (
          <div className="flex w-full max-w-md gap-2">
            <button
              onClick={() => end(take(game, chosen))}
              disabled={!terms}
              className="min-w-0 flex-1 rounded-full bg-ink px-3 py-3 leading-tight font-extrabold text-paper transition active:scale-95 disabled:opacity-40"
            >
              {fill(s.take, { t })}
            </button>
            <button
              onClick={() => end(full ? putAway(game, chosen[0]) : keep(game))}
              disabled={full && chosen.length !== 1}
              className="min-w-0 flex-1 rounded-full border border-ink/25 px-3 py-3 leading-tight font-extrabold disabled:opacity-40"
            >
              {full ? s.putAway : s.done}
            </button>
          </div>
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div className="board-table seven-table">
        <div
          className="seven-row"
          style={{ '--n': stackOf(game.rule) } as React.CSSProperties}
          role="img"
          aria-label={count(countN, sevensLeft(game))}
        >
          {Array.from({ length: stackOf(game.rule) }, (_, i) => (
            <span key={i} className={i < sevensLeft(game) ? '' : 'seven-gone'}>
              <NumberCard value={t} color={SEVEN_COLOR} className="seven-card" />
            </span>
          ))}
        </div>
        {over ? (
          <div className="seven-row">
            {/* everybody's sevens */}
            {game.sevens.map((n, p) => (
              <p key={p} className="flex min-w-0 items-center gap-2 font-bold">
                <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: PLAYER_COLORS[p] }} />{' '}
                {count(countN, n)}
              </p>
            ))}
          </div>
        ) : (
          <div className="seven-hand" style={{ '--player': PLAYER_COLORS[turn] } as React.CSSProperties}>
            {hand.map((n, i) => (
              <button
                key={i}
                disabled={game.drawn === null}
                onClick={() => toggle(i)}
                aria-pressed={chosen.includes(i)}
                className={`seven-pick ${chosen.includes(i) ? 'seven-chosen' : ''} ${game.drawn === i ? 'seven-new' : ''}`}
              >
                <NumberCard value={n} color={PLAYER_COLORS[turn]} className="seven-card" />
              </button>
            ))}
          </div>
        )}
      </div>
    </BoardLayout>
  );
}
