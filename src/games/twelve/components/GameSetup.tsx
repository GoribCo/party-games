import type { SetupProps } from '@/games/shared/flow/GameFlow';
import { SimpleSetup } from '@/games/shared/setup/SimpleSetup';
import { MAX_PLAYERS, type GameConfig } from '../logic/engine';

export function GameSetup(props: SetupProps<GameConfig>) {
  return <SimpleSetup {...props} min={2} max={MAX_PLAYERS} />;
}
