import { Palette } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { maxPlayers, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={2}
      max={(config) => maxPlayers(config.rule)}
      choices={[{ key: 'rule', icon: <Palette className="h-4 w-4" />, title: s.rules, ways: s.rulesOf }]}
    />
  );
}
