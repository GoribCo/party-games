import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BOARD_SCREEN, Message } from '@/games/shared/board/BoardParts';
import { GameFrame } from '@/games/shared/flow/GameFrame';
import { PassPhone } from '@/games/shared/flow/PassPhone';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { PlayerList } from '@/games/shared/board/PlayerList';
import { ResultButtons } from '@/games/shared/results/ResultButtons';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { Button } from '@/games/shared/ui/Button';
import { useKept } from '@/games/shared/flow/useKept';
import { flip, isFaceUp, isOver, isSecret, newGame, turnBack, winners, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';
import '../find-in-order.css';

export function GameBoard({ config, names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const [game, setGame] = useKept(
    () => newGame(config, first),
    (g) => (isOver(g) ? winners(g) : null)
  );
  // with secret turns, the board stays hidden until the next player has the phone
  const [here, setHere] = useState(false);
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const { wrong, rule, found } = game;
  const over = isOver(game);
  const alone = names.length === 1;
  const best = winners(game);

  const turnOver = (place: number) => {
    const next = flip(game, place);
    if (next === game) return;
    playSound(next.wrong !== null ? 'bad' : isOver(next) ? 'win' : 'good');
    if (next.wrong !== null) vibrate([30, 60, 30]);
    setGame(next);
  };
  const hideAgain = () => {
    playSound('card');
    setGame(turnBack(game));
    setHere(false);
  };

  const title = over
    ? rule === 'together' || alone
      ? s.allFound
      : fill(best.length > 1 ? s.winTogether : s.wins, { name: best.map((p) => names[p]).join(' & ') })
    : alone
      ? fill(s.find, { n: found + 1 })
      : fill(s.turn, { name: names[game.turn] });
  const news = over
    ? count(s.mistakes, game.mistakes)
    : wrong !== null
      ? fill(rule === 'keep' ? s.wrongKeep : s.wrong, { n: game.cards[wrong], want: found + 1 })
      : found === 0
        ? s.start
        : fill(s.next, { n: found + 1 });

  if (isSecret(game) && !over && !here) {
    return (
      <GameFrame onQuit={onQuit}>
        <div className="h-(--screen)">
          <PassPhone
            key={game.mistakes}
            name={names[game.turn]}
            color={PLAYER_COLORS[game.turn]}
            onReady={() => setHere(true)}
          >
            {s.secret}
          </PassPhone>
        </div>
      </GameFrame>
    );
  }

  return (
    <GameFrame onQuit={onQuit}>
      {over && <Confetti />}
      <div className={BOARD_SCREEN}>
        <PlayerList
          names={names}
          active={over ? (best.length === 1 ? best[0] : null) : game.turn}
          value={(p) => num(game.scores[p])}
          valueLabel={(p) => fill(rule === 'keep' ? s.foundN : s.bestN, { n: game.scores[p] })}
        />
        <Message title={title} warn={wrong !== null}>
          {news}
        </Message>
        <div className="order-table">
          <div className="order-room">
            <ul className="order-cards" style={{ '--count': game.cards.length } as React.CSSProperties}>
              {game.cards.map((n, place) => {
                const up = isFaceUp(game, place);
                return (
                  <li key={place}>
                    <button
                      disabled={up || wrong !== null}
                      onClick={() => turnOver(place)}
                      className={`order-card ${up ? 'order-up' : ''} ${place === wrong ? 'order-wrong' : ''}`}
                      aria-label={
                        up ? fill(place === wrong ? s.wrongCard : s.card, { n }) : fill(s.hidden, { n: place + 1 })
                      }
                    >
                      {up && <span>{num(n)}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="grid min-h-14 w-full place-items-center">
          {over ? (
            <div className="w-full max-w-md sideways:*:flex-col sideways:*:gap-2">
              <ResultButtons onAgain={onAgain} onHome={onHome} />
            </div>
          ) : wrong !== null ? (
            <Button onClick={hideAgain} wide>
              {isSecret(game) ? s.hide : rule === 'keep' ? s.backOne : s.backAll}{' '}
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </Button>
          ) : (
            <p className="text-center text-sm font-semibold text-dim">{s.tap}</p>
          )}
        </div>
      </div>
    </GameFrame>
  );
}
