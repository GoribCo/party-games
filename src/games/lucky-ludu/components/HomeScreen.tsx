import { GameHome } from '../../shared/GameHome';

export function HomeScreen({ onNewGame }: { onNewGame: () => void }) {
  return (
    <GameHome slug="lucky-ludu" title="Lucky Ludu" facts={['2–6 players', '1–6 folds', 'One phone', 'Works offline']} onNewGame={onNewGame}>
      <p className="mt-2 max-w-md font-semibold sm:text-lg text-ink/80">
        Roll the dice, fill your folds, and race to be the first to cover every number. Pure luck, pure fun.
      </p>
    </GameHome>
  );
}
