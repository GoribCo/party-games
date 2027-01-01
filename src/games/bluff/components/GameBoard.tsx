import { useState } from 'react';
import { ArrowRight, Eye, ThumbsUp } from 'lucide-react';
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
import { believe, doubt, MOST_CARDS, newGame, put, type Game, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../bluff.css';

export function GameBoard({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newGame(names.length, first), byWinners);
  const [ready, setReady] = useState(false);
  // the cards that were turned over lie open until somebody goes on
  const [reveal, setReveal] = useState(false);
  const [chosen, setChosen] = useState<number[]>([]);
  const [said, setSaid] = useState<number | null>(null);
  const { turn, claim, number, shown, winners } = game;
  const over = winners.length > 0;

  const says =
    claim && number !== null && fill(s.says, { name: names[claim.player], count: claim.cards.length, n: number });
  if (!ready && !over && !reveal)
    return <HandOver name={names[turn]} player={turn} news={says} onReady={() => setReady(true)} onQuit={onQuit} />;

  const show = (next: Game, sound: 'tap' | 'paper' | 'good' | 'bad') => {
    playSound(next.winners.length > 0 ? 'win' : sound);
    vibrate(25);
    setChosen([]);
    setSaid(null);
    setGame(next);
  };
  const turnOver = () => {
    const next = doubt(game);
    show(next, next.shown!.honest ? 'bad' : 'good');
    setReveal(true);
  };
  const toggle = (i: number) => {
    playSound('tap');
    setChosen(chosen.includes(i) ? chosen.filter((c) => c !== i) : [...chosen, i].slice(-MOST_CARDS));
  };
  const hand = game.hands[turn];
  const call = number ?? said;
  const revealed = (reveal || over) && shown !== null;
  const pile = game.under.length + (claim?.cards.length ?? 0);
  const result =
    shown &&
    `${fill(shown.honest ? s.wasTrue : s.wasLie, { name: names[shown.claim.player] })} ${over ? '' : fill(s.takes, { name: names[shown.taker], n: shown.count })}`;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : revealed ? shown.taker : turn}
      value={(p) => num(game.hands[p].length)}
      valueLabel={(p) => count(s.cards, game.hands[p].length)}
      title={
        over
          ? winTitle(winners.map((p) => names[p]))
          : revealed
            ? shown.honest
              ? s.truth
              : s.lie
            : claim
              ? s.believeIt
              : fill(s.turn, { name: names[turn] })
      }
      news={
        revealed
          ? result
          : over
            ? game.hands[winners[0]].length === 0
              ? s.rid
              : s.fewest
            : says || (number === null ? s.openPile : fill(s.sayAgain, { n: number }))
      }
      warn={revealed && !over && !shown.honest}
      over={over}
      action={
        revealed ? (
          <Button
            onClick={() => {
              playSound('tap');
              setReveal(false);
              // whoever was right has the phone already
              setReady(!shown.honest);
            }}
            wide
          >
            {s.goOn} <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        ) : claim ? (
          <div className="flex w-full max-w-md gap-2">
            <button onClick={() => show(believe(game), 'tap')} className="bluff-answer border border-ink/25">
              <ThumbsUp className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.believe}
            </button>
            <button onClick={turnOver} className="bluff-answer bg-ink text-paper">
              <Eye className="h-5 w-5 shrink-0" aria-hidden="true" /> {s.doubt}
            </button>
          </div>
        ) : (
          <Button
            disabled={chosen.length === 0 || call === null}
            onClick={() => {
              show(put(game, chosen, call!), 'paper');
              setReady(false);
            }}
            wide
          >
            {chosen.length > 0 && call !== null ? fill(s.putAs, { count: chosen.length, n: call }) : s.choose}
          </Button>
        )
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <div
        className="board-table card-table bluff-table"
        style={{ '--player': PLAYER_COLORS[turn] } as React.CSSProperties}
      >
        {revealed ? (
          <section className="card-part">
            <h3>
              {fill(s.says, { name: names[shown.claim.player], count: shown.claim.cards.length, n: shown.number })}
            </h3>
            <HandCards
              cards={shown.claim.cards.map((value) => ({
                value,
                color: value === shown.number ? '#157d62' : '#b3261e',
              }))}
            />
          </section>
        ) : (
          <>
            <section className="bluff-pile">
              {pile > 0 ? (
                <>
                  <NumberCard value={null} className="bluff-back" />
                  <span className="font-bold">
                    {count(s.inPile, pile)}
                    {number !== null && (
                      <span className="block font-display text-2xl">{fill(s.called, { n: number })}</span>
                    )}
                  </span>
                </>
              ) : (
                !over && (
                  <div className="bluff-say" role="group" aria-label={s.whichNumber}>
                    <p>{s.whichNumber}</p>
                    {Array.from({ length: game.highest }, (_, i) => i + 1).map((n) => (
                      <button
                        key={n}
                        aria-pressed={said === n}
                        onClick={() => {
                          playSound('tap');
                          setSaid(n);
                        }}
                      >
                        {num(n)}
                      </button>
                    ))}
                  </div>
                )
              )}
            </section>
            {!over && (
              <section className="card-part">
                <h3>{s.yours}</h3>
                <HandCards
                  cards={hand.map((value) => ({ value, color: PLAYER_COLORS[turn] }))}
                  chosen={chosen}
                  disabled={claim !== null}
                  onPick={toggle}
                />
              </section>
            )}
          </>
        )}
      </div>
    </BoardLayout>
  );
}
