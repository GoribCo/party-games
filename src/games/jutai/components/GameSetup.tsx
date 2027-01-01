import { Footprints, Timer } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, OOPS_POINTS, ROUND_SECONDS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s, fill } = useGameTexts(TEXTS);
  const { classic, trick } = s.rulesOf;
  return (
    <SimpleSetup
      {...props}
      min={1}
      max={MAX_PLAYERS}
      choices={[
        {
          key: 'rule',
          icon: <Footprints className="h-4 w-4" />,
          title: s.rules,
          ways: { classic, trick: { ...trick, text: fill(trick.text, { n: OOPS_POINTS }) } },
        },
        {
          key: 'seconds',
          icon: <Timer className="h-4 w-4" />,
          title: s.length,
          values: ROUND_SECONDS,
          show: (n) => fill(s.seconds, { n }),
        },
      ]}
    />
  );
}
