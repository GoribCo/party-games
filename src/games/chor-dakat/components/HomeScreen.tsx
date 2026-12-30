import { RotateCcw } from 'lucide-react';
import { GameHome } from '../../shared/GameHome';

export function HomeScreen({ onNewGame, onContinue }: { onNewGame: () => void; /** Set when an unfinished game can be picked up again. */ onContinue?: () => void }) {
  return (
    <GameHome
      slug="chor-dakat"
      title="Chor Dakat"
      facts={['1–4 people', 'Computer fills empty seats', 'One phone', 'Works offline']}
      onNewGame={onNewGame}
      extra={
        onContinue && (
          <button
            onClick={onContinue}
            className="flex items-center gap-2 rounded-full border border-ink/25 px-6 py-4 text-lg font-extrabold transition-transform active:scale-95"
          >
            <RotateCcw className="h-5 w-5" />
            Continue
          </button>
        )
      }
    >
      <p className="mt-2 max-w-md font-semibold text-ink/80 sm:text-lg">
        Take a folded chit and keep it secret. Babu and Police show theirs. Can the Police find the thief?
      </p>
    </GameHome>
  );
}
