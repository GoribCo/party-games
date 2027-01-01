import { GameHome } from '@/games/shared/flow/GameHome';
import { useGameTexts } from '@/games/shared/texts';
import { biskutBox } from '../info';
import { TEXTS } from '../texts';

interface HomeScreenProps {
  onNewGame: () => void;
  /** Set when an unfinished game can be picked up again. */
  onContinue?: () => void;
}

export function HomeScreen({ onNewGame, onContinue }: HomeScreenProps) {
  const { s } = useGameTexts(TEXTS);
  return (
    <GameHome info={biskutBox} facts={[...s.facts, s.offline]} onNewGame={onNewGame} onContinue={onContinue}>
      <ol className="mt-2 flex list-decimal flex-col pl-6 sm:text-lg sm:gap-1 font-semibold text-ink/80 marker:font-bold marker:text-accent">
        {s.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <p className="font-semibold sm:mt-2 sm:text-lg sideways:hidden text-ink/80">{s.most}</p>
    </GameHome>
  );
}
