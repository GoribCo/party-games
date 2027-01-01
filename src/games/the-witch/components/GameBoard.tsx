import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { HandCards, type CardFace } from '@/games/shared/cards/HandCards';
import { HandOver } from '@/games/shared/flow/HandOver';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { useKept } from '@/games/shared/flow/useKept';
import { drawFrom, endTurn, newGame, source, WITCH, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import { WitchFace } from './WitchFace';

export function GameBoard({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(
    () => newGame(names.length, first),
    (g) => (g.loser === null ? null : g.hands.flatMap((_, p) => (p === g.loser ? [] : [p])))
  );
  const [ready, setReady] = useState(false);
  const { turn, drawn, last, loser } = game;
  const over = loser !== null;
  const from = over || drawn !== null ? last!.from : source(game);

  const news =
    last &&
    fill(last.pair === null ? s.kept : s.pair, { name: names[last.player], from: names[last.from], n: last.pair ?? 0 });
  if (!ready && !over)
    return <HandOver name={names[turn]} player={turn} news={news} onReady={() => setReady(true)} onQuit={onQuit} />;

  const face = (card: number): CardFace =>
    card === WITCH
      ? { value: 0, picture: <WitchFace className="w-4/5" />, label: s.witch }
      : { value: card, color: PLAYER_COLORS[turn] };
  const draw = (index: number) => {
    const next = drawFrom(game, index);
    playSound(next.loser !== null ? 'win' : next.last!.pair !== null ? 'good' : next.drawn === WITCH ? 'bad' : 'card');
    vibrate(next.drawn === WITCH ? 80 : 20);
    setGame(next);
  };
  const others = names.flatMap((name, p) => (p === loser ? [] : [name])).join(' & ');

  return (
    <BoardLayout
      names={names}
      active={over ? null : turn}
      value={(p) => (game.hands[p].length === 0 ? '✓' : num(game.hands[p].length))}
      valueLabel={(p) => (game.hands[p].length === 0 ? s.safe : count(s.cards, game.hands[p].length))}
      title={over ? fill(s.lost, { name: names[loser] }) : fill(s.turn, { name: names[turn] })}
      news={
        over
          ? fill(s.safeNow, { name: others })
          : drawn === null
            ? fill(s.drawOne, { name: names[from] })
            : drawn === WITCH
              ? s.gotWitch
              : last!.pair !== null
                ? fill(s.gotPair, { n: last!.pair })
                : s.noPair
      }
      warn={!over && drawn === WITCH}
      over={over}
      action={
        <Button
          disabled={drawn === null}
          onClick={() => {
            playSound('tap');
            setReady(false);
            setGame(endTurn(game));
          }}
          wide
        >
          {s.goOn} <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Button>
      }
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      {over ? (
        <div className="board-table grid place-items-center">
          <WitchFace className="h-full max-h-72 w-full" />
        </div>
      ) : (
        <div className="board-table card-table" style={{ '--player': PLAYER_COLORS[turn] } as React.CSSProperties}>
          <section className="card-part">
            <h3>{fill(s.cardsOf, { name: names[from] })}</h3>
            <HandCards
              cards={game.hands[from].map((_, i) => ({ value: null, label: fill(s.cardN, { n: i + 1 }) }))}
              disabled={drawn !== null}
              onPick={draw}
              largest={80}
            />
          </section>
          <section className="card-part">
            <h3>{s.yours}</h3>
            <HandCards
              cards={game.hands[turn].map(face)}
              fresh={drawn === null || last!.pair !== null ? null : game.hands[turn].indexOf(drawn)}
              chosen={drawn === null || last!.pair !== null ? [] : [game.hands[turn].indexOf(drawn)]}
              largest={80}
            />
          </section>
        </div>
      )}
    </BoardLayout>
  );
}
