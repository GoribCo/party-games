import { Footprints, Users } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, MAX_RACERS, STEPS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={({ rule }) => (rule === 'race' ? 2 : 1)}
      max={({ rule }) => (rule === 'race' ? MAX_RACERS : MAX_PLAYERS)}
      choices={[
        { key: 'rule', icon: <Users className="h-4 w-4" />, title: s.rules, ways: s.rulesOf },
        { key: 'steps', icon: <Footprints className="h-4 w-4" />, title: s.steps, values: STEPS },
      ]}
    />
  );
}
