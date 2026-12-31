import { useText } from '@/i18n/settings';
import { GameHome } from '../../shared/GameHome';
import { useGameTexts } from '../../shared/texts';
import { connectTheNumbers } from '../info';
import { TEXTS } from '../texts';

export function HomeScreen({ onNewGame }: { onNewGame: () => void }) {
  const { game } = useText();
  const { s } = useGameTexts(TEXTS);
  return (
    <GameHome slug="connect-the-numbers" title={game(connectTheNumbers).name} facts={[...s.facts, s.onePhone, s.offline]} onNewGame={onNewGame}>
      <p className="mt-2 max-w-md font-semibold text-ink/80 sm:text-lg">{s.intro}</p>
    </GameHome>
  );
}
