import { Grid3x3, Layers2 } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { RulePicker } from '@/games/shared/setup/SetupScreen';
import type { GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={2}
      max={2}
      choices={[
        { key: 'board', icon: <Grid3x3 className="h-4 w-4" />, title: s.board, ways: s.boards },
        {
          key: 'choice',
          icon: <Layers2 className="h-4 w-4" />,
          title: s.cards,
          custom: (value, change) => (
            <RulePicker
              label={s.cards}
              value={value === 1 ? 'one' : 'two'}
              options={s.choices}
              onChange={(key) => change(key === 'one' ? 1 : 2)}
            />
          ),
        },
      ]}
    />
  );
}
