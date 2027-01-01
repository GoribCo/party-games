import { Repeat, VenetianMask } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, MIN_PLAYERS, ROUNDS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={MIN_PLAYERS}
      max={MAX_PLAYERS}
      choices={[
        { key: 'rule', icon: <VenetianMask className="h-4 w-4" />, title: s.rules, ways: s.rulesOf },
        { key: 'rounds', icon: <Repeat className="h-4 w-4" />, title: s.rounds, values: ROUNDS },
      ]}
    />
  );
}
