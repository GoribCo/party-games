import { Eye, Images, Repeat } from 'lucide-react';
import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import { MAX_PLAYERS, ROUNDS, SECONDS, SIZES, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={1}
      max={MAX_PLAYERS}
      alone={s.alone}
      choices={[
        { key: 'size', icon: <Images className="h-4 w-4" />, title: s.size, values: SIZES },
        { key: 'seconds', icon: <Eye className="h-4 w-4" />, title: s.seconds, values: SECONDS },
        { key: 'rounds', icon: <Repeat className="h-4 w-4" />, title: s.rounds, values: ROUNDS },
      ]}
    />
  );
}
