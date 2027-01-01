import { Dices, IceCream } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, MAX_STACK, MIN_PLAYERS, MIN_STACK, playerColor } from '../logic/constants';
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
      choices={({ stackSize }) => [
        { key: 'rule', icon: <Dices className="h-4 w-4" />, title: s.rules, ways: s.rulesOf },
        {
          key: 'stackSize',
          icon: <IceCream className="h-4 w-4" />,
          title: s.scoops,
          from: MIN_STACK,
          to: MAX_STACK,
          note: fill(s.scoopsText, { n: stackSize }),
        },
      ]}
    />
  );
}
