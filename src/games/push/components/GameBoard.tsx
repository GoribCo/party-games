import { Dices, Layers2 } from 'lucide-react';
import { Message } from '../../shared/BoardParts';
import { DiceRollAnimation } from '../../shared/DiceRollAnimation';
import { GameActions, QuitButton } from '../../shared/GameActions';
import { NumberCard } from '../../shared/NumberCard';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerList } from '../../shared/PlayerList';
import { ResultButtons } from '../../shared/ResultButtons';
import type { DiceFace } from '../../shared/rollDice';
import { useGameTexts } from '../../shared/texts';
import { isOff, pairsOf, RULES, type Game, type Player } from '../logic/engine';
import { TEXTS } from '../texts';
import { Rows } from './Rows';

interface GameBoardProps {
  game: Game;
  /** The number that is on its way, while the die rolls or the card turns. */
  coming: number | null;
  names: string[];
  onRoll: () => void;
  onAgain: () => void;
  onHome: () => void;
  onQuit: () => void;
}

export function GameBoard({ game, coming, names, onRoll, onAgain, onHome, onQuit }: GameBoardProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const { last, winner } = game;
  const { goal } = RULES[game.rule];
  const over = winner !== null;
  const dice = game.rule === 'dice';
  const quit = () => {
    if (over || window.confirm(s.quitAsk)) onQuit();
  };
  const news = over
    ? fill(s.wonBy, { n: goal })
    : last === null
      ? fill(dice ? s.startDice : s.startCards, { n: goal })
      : fill(!last.moved ? s.gone : isOff(game, last.row) ? s.off : s.pushed, { n: last.row + 1, name: names[last.player] });

  return (
    <div className="bg-paper text-ink">
      <GameActions unsaved={!over}>
        <QuitButton onClick={quit} />
      </GameActions>
      {/* one screen without scrolling; on a phone held sideways the table is on the right, over the full height */}
      <div className="mx-auto grid h-(--screen) max-w-3xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:max-w-none sideways:grid-cols-[17rem_minmax(0,1fr)] sideways:grid-rows-[auto_minmax(0,1fr)_auto] sideways:gap-2 sideways:p-2">
        <PlayerList
          names={names}
          active={over ? winner : game.turn}
          value={(p) => `${num(pairsOf(game, p as Player))}/${num(goal)}`}
          valueLabel={(p) => fill(s.pairsN, { n: pairsOf(game, p as Player), total: goal })}
        />
        <Message title={over ? fill(s.wins, { name: names[winner] }) : fill(s.turn, { name: names[game.turn] })} warn={!over && last?.moved === false}>
          {news}
        </Message>
        <Rows game={game} names={names} />
        {over ? (
          <div className="grid min-h-20 w-full max-w-md place-items-center justify-self-center sideways:*:flex-col sideways:*:gap-2">
            <ResultButtons onAgain={onAgain} onHome={onHome} />
          </div>
        ) : (
          <div className="flex min-h-20 w-full max-w-md items-center gap-4 justify-self-center">
            {dice ? (
              <DiceRollAnimation rolling={coming !== null} value={(last ? last.row + 1 : 1) as DiceFace} size={64} />
            ) : (
              <NumberCard value={coming === null && last ? last.row + 1 : null} />
            )}
            <button
              disabled={coming !== null}
              onClick={onRoll}
              className="flex min-w-0 flex-1 flex-col items-center rounded-2xl px-4 py-2.5 text-lg leading-tight font-extrabold text-white transition active:scale-95 disabled:opacity-60"
              style={{ background: PLAYER_COLORS[game.turn] }}
            >
              <span className="flex items-center gap-2">
                {dice ? <Dices className="h-5 w-5 shrink-0" aria-hidden="true" /> : <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" />} {dice ? s.roll : s.draw}
              </span>
              <span className="text-sm font-bold">{fill(s.left, { n: game.pushes })}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
