import { useState } from 'react';
import { ArrowRight, Fish } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { HandCards } from '@/games/shared/cards/HandCards';
import { HandOver } from '@/games/shared/flow/HandOver';
import { NumberCard } from '@/games/shared/cards/NumberCard';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import { ask, endTurn, newGame, type Ask, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../go-fish.css';

export function GameBoard({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(names.length, first), byWinners);
  const [ready, setReady] = useState(false);
  const [number, setNumber] = useState<number | null>(null);
  const [from, setFrom] = useState<number | null>(null);
  // what everybody asked in the turn before; the next player hears it
  const [before, setBefore] = useState<Ask[]>([]);
  const { turn, asks, drawn, done, winners } = game;
  const over = winners.length > 0;

  const tell = (a: Ask) => {
    const asked = fill(a.got > 0 ? s.gave : s.noneOf, {
      name: names[a.player],
      from: names[a.from],
      n: a.number,
      count: a.got,
    });
    return a.set === null ? asked : `${asked} ${fill(s.setDone, { name: names[a.player], n: a.set })}`;
  };
  const heard = before.map((a, i) => (
    <span key={i} className="block">
      {tell(a)}
    </span>
  ));
  if (!ready && !over)
    return (
      <HandOver
        name={names[turn]}
        player={turn}
        news={before.length > 0 && heard}
        onReady={() => setReady(true)}
        onQuit={onQuit}
      />
    );

  const hand = game.hands[turn];
  const others = names.flatMap((_, p) => (p !== turn && game.hands[p].length > 0 ? [p] : []));
  const target = others.length === 1 ? others[0] : from !== null && others.includes(from) ? from : null;
  const latest = asks.at(-1);
  const wanted = number !== null && hand.includes(number) ? number : null;

  const go = () => {
    const next = ask(game, target!, wanted!);
    const result = next.asks.at(-1)!;
    playSound(next.winners.length > 0 ? 'win' : result.got > 0 || result.set !== null ? 'good' : 'bad');
    vibrate(25);
    setNumber(null);
    setGame(next);
  };
  const news = over
    ? s.allDown
    : done
      ? latest!.got > 0
        ? tell(latest!)
        : drawn === null
          ? fill(s.noneLeft, { from: names[latest!.from] })
          : `${fill(s.fish, { from: names[latest!.from], n: drawn })} ${latest!.set === null ? '' : s.set}`
      : latest
        ? `${tell(latest)} ${s.again}`
        : s.chooseNumber;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : turn}
      value={(p) => num(game.sets[p].length)}
      valueLabel={(p) => count(s.setsN, game.sets[p].length)}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[turn] })}
      news={news}
      over={over}
      action={
        done ? (
          <Button
            onClick={() => {
              playSound('tap');
              setBefore(asks);
              setFrom(null);
              setReady(false);
              setGame(endTurn(game));
            }}
            wide
          >
            {s.goOn} <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        ) : (
          <Button disabled={wanted === null || target === null} onClick={go} wide>
            <Fish className="h-5 w-5 shrink-0" aria-hidden="true" />{' '}
            {wanted === null || target === null ? s.askBlank : fill(s.askFor, { from: names[target], n: wanted })}
          </Button>
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div
        className="board-table card-table fish-table"
        style={{ '--player': PLAYER_COLORS[turn] } as React.CSSProperties}
      >
        <ul className="fish-others">
          {names.map((name, p) => {
            if (p === turn && !over) return null;
            const cards = game.hands[p].length;
            return (
              <li key={p} style={{ '--player': PLAYER_COLORS[p] } as React.CSSProperties}>
                <button
                  disabled={over || done || others.length < 2 || cards === 0}
                  aria-pressed={!over && !done && target === p}
                  onClick={() => setFrom(p)}
                >
                  <span className="truncate">{name}</span>
                  <span className="text-sm opacity-75">{count(s.cards, cards)}</span>
                  <span className="fish-sets">
                    {game.sets[p].map((n) => (
                      <NumberCard key={n} value={n} color={PLAYER_COLORS[p]} className="fish-set" />
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {!over && (
          <section className="card-part">
            <h3>{count(s.pileLeft, game.pile.length)}</h3>
            <HandCards
              cards={hand.map((value) => ({ value, color: PLAYER_COLORS[turn] }))}
              chosen={wanted === null ? [] : hand.flatMap((c, i) => (c === wanted ? [i] : []))}
              fresh={drawn === null ? null : hand.indexOf(drawn)}
              disabled={done}
              onPick={(i) => {
                playSound('tap');
                setNumber(hand[i]);
              }}
            />
          </section>
        )}
      </div>
    </BoardLayout>
  );
}
