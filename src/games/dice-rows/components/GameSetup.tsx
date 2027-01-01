import { Grid3x3 } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={2}
      max={({ rule }) => (rule === 'boards' ? 2 : MAX_PLAYERS)}
      choices={[{ key: 'rule', icon: <Grid3x3 className="h-4 w-4" />, title: s.rules, ways: s.rulesOf }]}
    />
  );
}
