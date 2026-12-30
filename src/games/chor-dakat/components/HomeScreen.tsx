import { RotateCcw } from 'lucide-react';
import { useText } from '@/i18n/settings';
import { GameHome } from '../../shared/GameHome';
import { chorDakat } from '../info';
import { useTexts } from '../texts';

export function HomeScreen({
  onNewGame,
  onContinue,
}: {
  onNewGame: () => void;
  /** Set when an unfinished game can be picked up again. */ onContinue?: () => void;
}) {
  const { game } = useText();
  const { s } = useTexts();
  return (
    <GameHome
      slug="chor-dakat"
      title={game(chorDakat).name}
      facts={s.facts}
      onNewGame={onNewGame}
      extra={
        onContinue && (
          <button
            onClick={onContinue}
            className="flex items-center gap-2 rounded-full border border-ink/25 px-6 py-4 text-lg font-extrabold transition-transform active:scale-95"
          >
            <RotateCcw className="h-5 w-5" />
            {s.continueGame}
          </button>
        )
      }
    >
      <p className="mt-2 max-w-md font-semibold text-ink/80 sm:text-lg">{s.intro}</p>
    </GameHome>
  );
}
