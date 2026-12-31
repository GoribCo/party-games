import { Route } from 'lucide-react';
import type { SetupProps } from '../../shared/GameFlow';
import { SimpleSetup } from '../../shared/SimpleSetup';
import { useGameTexts } from '../../shared/texts';
import { ROADS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return <SimpleSetup {...props} min={2} max={2} choices={[{ key: 'road', icon: <Route className="h-4 w-4" />, title: s.roadTitle, values: ROADS }]} />;
}
