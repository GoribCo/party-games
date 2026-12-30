import { RotateCcw } from 'lucide-react';
import { useText } from '@/i18n/settings';
import { GameHome } from '../../shared/GameHome';
import { useGameTexts } from '../../shared/texts';
import { biskutBox } from '../info';
import { TEXTS } from '../texts';

interface HomeScreenProps {
  onNewGame: () => void;
  /** Set when an unfinished game can be picked up again. */
  onContinue?: () => void;
}

export function HomeScreen({ onNewGame, onContinue }: HomeScreenProps) {
  const { game } = useText();
  const { s } = useGameTexts(TEXTS);
  return (
      <GameHome
        slug="biskut-box"
        title={game(biskutBox).name}
        facts={[...s.facts, s.offline]}
        onNewGame={onNewGame}
        extra={
          onContinue && (
            <button
              onClick={onContinue}
              className="flex items-center gap-2 rounded-full border border-ink/25 px-6 py-4 text-lg font-extrabold transition-transform active:scale-95"
            >
              <RotateCcw className="h-5 w-5" />
              {s.resume}
            </button>
          )
        }
      >
        <ol className="mt-2 flex list-decimal flex-col pl-6 sm:text-lg sm:gap-1 font-semibold text-ink/80 marker:font-bold marker:text-accent">
          {s.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="font-semibold sm:mt-2 sm:text-lg sideways:hidden text-ink/80">{s.most}</p>
      </GameHome>
  );
}
