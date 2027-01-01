import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { useGameTexts } from '@/games/shared/texts';
import type { GameConfig } from '../logic/engine';
import { TEXTS } from '../texts';

export function GameSetup(props: SetupProps<GameConfig>) {
  const { s } = useGameTexts(TEXTS);
  return <SimpleSetup {...props} min={1} max={2} alone={s.alone} />;
}
