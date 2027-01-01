import { Dices, Target } from 'lucide-react';
import type { SetupProps } from '../../shared/GameFlow';
import { SimpleSetup } from '../../shared/SimpleSetup';
import { useGameTexts } from '../../shared/texts';
import { GOALS, MAX_PLAYERS, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={2}
      max={MAX_PLAYERS}
      choices={[
        { key: 'rule', icon: <Dices className="h-4 w-4" />, title: s.rules, ways: s.rulesOf },
        { key: 'goal', icon: <Target className="h-4 w-4" />, title: s.goal, values: GOALS },
      ]}
    />
  );
}
