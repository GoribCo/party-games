import { ArrowRight } from 'lucide-react';
import { MAIN_BUTTON, Message } from '../../shared/BoardParts';
import { GameActions, QuitButton } from '../../shared/GameActions';
import { PassPhone } from '../../shared/PassPhone';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerList } from '../../shared/PlayerList';
import { ResultButtons } from '../../shared/ResultButtons';
import { useGameTexts } from '../../shared/texts';
import { isFaceUp, isOver, isSecret, winners, type Game } from '../logic/engine';
import { TEXTS } from '../texts';

interface GameBoardProps {
  game: Game;
  names: string[];
  /** Whether the player whose turn it is has the phone. */
  here: boolean;
  onHere: () => void;
  onFlip: (place: number) => void;
  onTurnBack: () => void;
  onAgain: () => void;
  onHome: () => void;
  onQuit: () => void;
}

export function GameBoard({ game, names, here, onHere, onFlip, onTurnBack, onAgain, onHome, onQuit }: GameBoardProps) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const { wrong, rule, found } = game;
  const over = isOver(game);
  const alone = names.length === 1;
  const best = winners(game);
  const quit = () => {
    if (over || window.confirm(s.quitAsk)) onQuit();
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
      <div className="h-(--screen) bg-paper">
        <GameActions unsaved>
          <QuitButton onClick={quit} />
        </GameActions>
        <PassPhone key={game.mistakes} name={names[game.turn]} color={PLAYER_COLORS[game.turn]} onReady={onHere}>
          {s.secret}
        </PassPhone>
      </div>
    );
  }

  return (
    <div className="bg-paper text-ink">
      <GameActions unsaved={!over}>
        <QuitButton onClick={quit} />
      </GameActions>
      {/* one screen without scrolling; on a phone held sideways the cards are on the right, over the full height */}
      <div className="mx-auto grid h-(--screen) max-w-4xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:max-w-none sideways:grid-cols-[17rem_minmax(0,1fr)] sideways:grid-rows-[auto_minmax(0,1fr)_auto] sideways:gap-2 sideways:p-2">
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
                      onClick={() => onFlip(place)}
                      className={`order-card ${up ? 'order-up' : ''} ${place === wrong ? 'order-wrong' : ''}`}
                      aria-label={up ? fill(place === wrong ? s.wrongCard : s.card, { n }) : fill(s.hidden, { n: place + 1 })}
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
            <button onClick={onTurnBack} className={MAIN_BUTTON}>
              {isSecret(game) ? s.hide : rule === 'keep' ? s.backOne : s.backAll} <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <p className="text-center text-sm font-semibold text-dim">{s.tap}</p>
          )}
        </div>
      </div>
    </div>
  );
}
