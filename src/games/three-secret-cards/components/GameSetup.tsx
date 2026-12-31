import { Layers } from 'lucide-react';
import type { SetupProps } from '../../shared/GameFlow';
import { SimpleSetup } from '../../shared/SimpleSetup';
import { useGameTexts } from '../../shared/texts';
import { COUNTS, MAX_PLAYERS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return <SimpleSetup {...props} min={2} max={MAX_PLAYERS} choices={[{ key: 'cards', icon: <Layers className="h-4 w-4" />, title: s.cardsTitle, values: COUNTS }]} />;
}
