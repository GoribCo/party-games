import { Hash } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { DIGIT_CHOICES, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s, fill } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={1}
      max={2}
      note={s.secret}
      alone={s.alone}
      choices={[
        {
          key: 'digits',
          icon: <Hash className="h-4 w-4" />,
          title: s.length,
          values: DIGIT_CHOICES,
          show: (n) => fill(s.digits, { n }),
          note: s.lengthText,
        },
      ]}
    />
  );
}
