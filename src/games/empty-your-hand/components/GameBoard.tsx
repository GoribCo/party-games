import { Dices, Layers2 } from 'lucide-react';
import { Message } from '../../shared/BoardParts';
import { DiceRollAnimation } from '../../shared/DiceRollAnimation';
import { GameActions, QuitButton } from '../../shared/GameActions';
import { NumberCard } from '../../shared/NumberCard';
import { PLAYER_COLORS } from '../../shared/playerColors';
import { PlayerList } from '../../shared/PlayerList';
import { ResultButtons } from '../../shared/ResultButtons';
import { ResultList } from '../../shared/ResultList';
import type { DiceFace } from '../../shared/rollDice';
import { useGameTexts } from '../../shared/texts';
import { ranking, type Game } from '../logic/engine';
import { TEXTS } from '../texts';
import { AllHands, Hand } from './Hand';

interface GameBoardProps {
  game: Game;
  /** The game before the latest roll, while everybody looks at what the roll did. */
  before: Game | null;
  rolling: DiceFace | null;
  names: string[];
  onRoll: () => void;
  onAgain: () => void;
  onHome: () => void;
  onQuit: () => void;
}

export function GameBoard({ game, before, rolling, names, onRoll, onAgain, onHome, onQuit }: GameBoardProps) {
  const { s, fill, count, num, winTitle } = useGameTexts(TEXTS);
  const { last, winners } = game;
  const called = game.rule === 'called';
  const over = winners.length > 0 && before === null;
  // whose hand is on the table: the player who has just rolled, and after that the next one
  const player = before && last ? last.player : game.turn;
  const cards = before && last && last.thrown.length > 0 ? before.hands[player] : game.hands[player];
  const quit = () => {
    if (over || window.confirm(s.quitAsk)) onQuit();
  };
  const what = last && (called ? count(s.calledN, last.thrown.length, { number: last.number }) : last.thrown.length > 0 ? count(s.threw, last.thrown.length) : last.drawn ? fill(s.drew, { n: last.number }) : fill(s.nothing, { n: last.number }));
  const news = over ? s.empty : called ? (what ?? s.startCalled) : before ? what : last ? `${names[last.player]}: ${what}` : s.start;

  return (
    <div className="bg-paper text-ink">
      <GameActions unsaved={!over}>
        <QuitButton onClick={quit} />
      </GameActions>
      {/* one screen without scrolling; on a phone held sideways the hand is on the right, over the full height */}
      <div className="mx-auto grid h-(--screen) max-w-3xl grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-4 sideways:max-w-none sideways:grid-cols-[17rem_minmax(0,1fr)] sideways:grid-rows-[auto_minmax(0,1fr)_auto] sideways:gap-2 sideways:p-2">
        <PlayerList names={names} active={called && !over ? null : over ? (winners.length === 1 ? winners[0] : null) : player} value={(p) => num(game.hands[p].length)} valueLabel={(p) => count(s.left, game.hands[p].length)} />
        <Message title={over ? winTitle(winners.map((p) => names[p])) : called ? s.forAll : fill(s.turn, { name: names[player] })} warn={before !== null && last !== null && last.thrown.length === 0}>
          {news}
        </Message>
        {over ? (
          <div className="grid content-center sideways:col-start-2 sideways:row-span-3 sideways:row-start-1">
            <ResultList names={names} rows={ranking(game).map((p) => ({ player: p, won: winners.includes(p), text: count(s.left, game.hands[p].length) }))} />
          </div>
        ) : called ? (
          <AllHands hands={(before ?? game).hands} names={names} thrown={before ? last!.thrown : []} />
        ) : (
          <Hand key={player} cards={cards} thrown={before ? last!.thrown : []} drawn={before ? last!.drawn : null} label={fill(s.handOf, { name: names[player] })} />
        )}
        {over ? (
          <div className="grid min-h-20 w-full max-w-md place-items-center justify-self-center sideways:*:flex-col sideways:*:gap-2">
            <ResultButtons onAgain={onAgain} onHome={onHome} />
          </div>
        ) : (
          <div className="flex min-h-20 w-full max-w-md items-center gap-4 justify-self-center">
            {called ? <NumberCard value={last?.number ?? null} /> : <DiceRollAnimation rolling={rolling !== null} value={(last?.number ?? 1) as DiceFace} size={64} />}
            <button
              disabled={rolling !== null || before !== null}
              onClick={onRoll}
              className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-4 text-lg leading-tight font-extrabold text-white transition active:scale-95 disabled:opacity-60 sideways:py-3"
              style={{ background: called ? '#24407c' : PLAYER_COLORS[player] }}
            >
              {called ? <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" /> : <Dices className="h-5 w-5 shrink-0" aria-hidden="true" />} {called ? s.drawCard : s.roll}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
