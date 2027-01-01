import type { GameState, Vec } from '../logic/types';
import { BarBack } from '@/games/shared/flow/BarBack';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { Board } from './Board';

interface GameBoardProps {
  state: GameState;
  onFlick: (drag: Vec) => void;
  onQuit: () => void;
}

export function GameBoard({ state, onFlick, onQuit }: GameBoardProps) {
  const { s, fill } = useGameTexts(TEXTS);

  return (
    <div className="flex min-h-(--screen) flex-col bg-paper">
      <BarBack playing onBack={onQuit} />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-3 py-3 sideways:py-2">
        <p className="sr-only" aria-live="polite">
          {fill(s.turn, { name: state.players[state.active].name })}
        </p>
        <Board state={state} onFlick={onFlick} />
      </main>
    </div>
  );
}
