import { Repeat } from 'lucide-react';
import type { SetupProps } from '../../shared/GameFlow';
import { SimpleSetup } from '../../shared/SimpleSetup';
import { useGameTexts } from '../../shared/texts';
import { ROUNDS, MAX_PLAYERS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return <SimpleSetup {...props} min={2} max={MAX_PLAYERS} choices={[{ key: 'rounds', icon: <Repeat className="h-4 w-4" />, title: s.roundsTitle, values: ROUNDS }]} />;
}
