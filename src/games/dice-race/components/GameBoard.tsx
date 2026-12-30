import { useEffect } from 'react';
import { Dices } from 'lucide-react';
import type { GameState } from '../logic/types';
import { playerColor } from '../logic/constants';
import { GameActions, isBarKey, QuitButton } from '../../shared/GameActions';
import { TurnIndicator } from './TurnIndicator';
import { PaperBoard } from './PlayerBoard';
import { DiceRollAnimation } from '../../shared/DiceRollAnimation';

interface GameBoardProps {
  state: GameState;
  freshId: string | null;
  onRoll: () => void;
  onQuit: () => void;
}

export function GameBoard({ state, freshId, onRoll, onQuit }: GameBoardProps) {
  const active = state.players[state.activePlayerIndex];
  const color = playerColor(active.colorIndex);
  const canRoll = !state.rolling;

  // Space or Enter rolls, so a shared device needs no aiming.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isBarKey(e)) return;
      if ((e.key === ' ' || e.key === 'Enter') && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        onRoll();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onRoll]);

  return (
    // one screen without scrolling; a phone held sideways has the board on the left
    <div className="mx-auto grid h-(--screen) max-w-3xl grid-rows-[auto_minmax(0,1fr)_auto] gap-2.5 bg-paper p-3 sm:gap-4 sm:p-4 sideways:max-w-none sideways:grid-cols-[minmax(0,1fr)_17rem] sideways:grid-rows-[auto_1fr] sideways:gap-2 sideways:p-2">
      <GameActions unsaved>
        <QuitButton onClick={onQuit} />
      </GameActions>

      <TurnIndicator player={active} stackSize={state.stackSize} turnNumber={state.turnNumber} rolling={state.rolling} />

      <div className="min-h-0 min-w-0 sideways:col-start-1 sideways:row-span-2 sideways:row-start-1">
        <PaperBoard fit players={state.players} stackSize={state.stackSize} activeId={active.id} freshId={freshId} />
      </div>

      <div className="sideways:col-start-2 sideways:self-end">
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="shrink-0">
            <DiceRollAnimation rolling={state.rolling} value={state.lastRoll ?? 6} size={64} showLabel={false} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div key={state.message} className="flex min-h-10 items-center justify-center text-center font-hand text-lg leading-tight text-ink animate-floatUp">
              {state.message}
            </div>
            <button
              onClick={onRoll}
              disabled={!canRoll}
              className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-xl font-extrabold transition-all ${
                canRoll
                  ? `text-white bg-linear-to-r ${color.gradient} hover:scale-[1.02] active:scale-95 animate-glow`
                  : 'cursor-not-allowed bg-ink/10 opacity-60'
              }`}
            >
              <Dices className="h-6 w-6 shrink-0" />
              <span className="truncate">{state.rolling ? 'Rolling…' : `Roll, ${active.name}`}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
