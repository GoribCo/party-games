import type { GameState, Vec } from '../logic/types';
import { GameActions, QuitButton } from '@/games/shared/flow/GameActions';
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
  const quit = () => {
    if (window.confirm(s.quitAsk)) onQuit();
  };

  return (
    <div className="flex min-h-(--screen) flex-col bg-paper">
      <GameActions unsaved>
        <QuitButton onClick={quit} />
      </GameActions>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-3 py-3 sideways:py-2">
        <p className="sr-only" aria-live="polite">
          {fill(s.turn, { name: state.players[state.active].name })}
        </p>
        <Board state={state} onFlick={onFlick} />
      </main>
    </div>
  );
}
