import { Grid3x3, Shuffle } from 'lucide-react';
import type { SetupProps } from '../../shared/GameFlow';
import { SimpleSetup } from '../../shared/SimpleSetup';
import { useGameTexts } from '../../shared/texts';
import { MAX_PLAYERS, SIZES, type GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return (
    <SimpleSetup
      {...props}
      min={1}
      max={MAX_PLAYERS}
      choices={[
        { key: 'rule', icon: <Shuffle className="h-4 w-4" />, title: s.rules, ways: s.rulesOf },
        { key: 'size', icon: <Grid3x3 className="h-4 w-4" />, title: s.pieces, values: SIZES },
      ]}
      alone={s.alone}
    />
  );
}
