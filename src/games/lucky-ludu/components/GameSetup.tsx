import { Dices, Layers } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_FOLDS, MAX_PLAYERS, MIN_FOLDS, MIN_PLAYERS, playerColor } from '../logic/constants';
import { usesCards } from '../logic/engine';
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
      choices={({ rule, foldCount }) => [
        { key: 'rule', icon: <Dices className="h-4 w-4" />, title: s.rules, ways: s.rulesOf },
        ...(usesCards(rule)
          ? []
          : [
              {
                key: 'foldCount',
                icon: <Layers className="h-4 w-4" />,
                title: s.rows,
                from: MIN_FOLDS,
                to: MAX_FOLDS,
                note: fill(s.rowsText, { n: foldCount * 6 }),
              } as const,
            ]),
      ]}
    />
  );
}
