import type { GameState, Vec } from '../logic/types';
import { GameActions, QuitButton } from '../../shared/GameActions';
import { Board } from './Board';

interface GameBoardProps {
  state: GameState;
  onFlick: (drag: Vec) => void;
  onQuit: () => void;
}

export function GameBoard({ state, onFlick, onQuit }: GameBoardProps) {
  const quit = () => {
    if (window.confirm('Quit this game?')) onQuit();
  };

  return (
    <div className="flex min-h-(--screen) flex-col bg-linear-to-b from-felt-800 via-felt-900 to-felt-950">
      <GameActions unsaved>
        <QuitButton onClick={quit} />
      </GameActions>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-3 px-3 py-3">
        <p className="sr-only" aria-live="polite">
          {state.players[state.active].name}&apos;s turn
        </p>
        <Board state={state} onFlick={onFlick} />
      </main>
    </div>
  );
}
