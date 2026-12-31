import { Hash } from 'lucide-react';
import type { SetupProps } from '../../shared/GameFlow';
import { SimpleSetup } from '../../shared/SimpleSetup';
import { useGameTexts } from '../../shared/texts';
import { MAX_PLAYERS, NUMBERS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return <SimpleSetup {...props} min={2} max={MAX_PLAYERS} choices={[{ key: 'numbers', icon: <Hash className="h-4 w-4" />, title: s.numbers, values: NUMBERS }]} />;
}
