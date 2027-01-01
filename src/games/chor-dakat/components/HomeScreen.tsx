import { GameHome } from '@/games/shared/flow/GameHome';
import { chorDakat } from '../info';
import { useTexts } from '../texts';

export function HomeScreen({
  onNewGame,
  onContinue,
}: {
  onNewGame: () => void;
  /** Set when an unfinished game can be picked up again. */ onContinue?: () => void;
}) {
  const { s } = useTexts();
  return (
    <GameHome info={chorDakat} facts={s.facts} onNewGame={onNewGame} onContinue={onContinue}>
      <p className="mt-2 max-w-md font-semibold text-ink/80 sm:text-lg">{s.intro}</p>
    </GameHome>
  );
}
