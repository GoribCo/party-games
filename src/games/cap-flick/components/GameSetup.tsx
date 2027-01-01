import { Shapes, Target } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, MAX_TARGET, MIN_PLAYERS, MIN_TARGET, playerColor } from '../logic/constants';
import type { GameConfig } from '../logic/types';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s, fill } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={MIN_PLAYERS}
      max={MAX_PLAYERS}
      colorClass={(i) => playerColor(i).bg}
      unnamed={(i) => s.colorNames[i]}
      choices={({ rule, targetScore }) => [
        { key: 'rule', icon: <Shapes className="h-4 w-4" />, title: s.rules, ways: s.rulesOf },
        {
          key: 'targetScore',
          icon: <Target className="h-4 w-4" />,
          title: s.circles,
          from: MIN_TARGET,
          to: MAX_TARGET,
          note: rule === 'bump' ? undefined : fill(s.circlesText, { n: targetScore }),
        },
      ]}
    />
  );
}
