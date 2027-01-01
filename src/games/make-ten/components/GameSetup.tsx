import { Grid3x3 } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { maxPlayers, minPlayers, type GameConfig } from '../logic/config';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={minPlayers}
      max={maxPlayers}
      choices={[{ key: 'rule', icon: <Grid3x3 className="h-4 w-4" />, title: s.rules, ways: s.rulesOf }]}
    />
  );
}
