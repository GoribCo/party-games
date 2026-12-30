import { useText } from '@/i18n/settings';
import { GameHome } from '../../shared/GameHome';
import { useGameTexts } from '../../shared/texts';
import { diceRace } from '../info';
import { TEXTS } from '../texts';

export function HomeScreen({ onNewGame }: { onNewGame: () => void }) {
  const { game } = useText();
  const { s } = useGameTexts(TEXTS);
  return (
    <GameHome slug="dice-race" title={game(diceRace).name} facts={[...s.facts, s.onePhone, s.offline]} onNewGame={onNewGame}>
      <p className="mt-2 max-w-md font-semibold sm:text-lg text-ink/80">{s.intro}</p>
    </GameHome>
  );
}
