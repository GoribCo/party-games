import type { SetupProps } from '../../shared/GameFlow';
import { SimpleSetup } from '../../shared/SimpleSetup';
import { MAX_PLAYERS, type GameConfig } from '../logic/engine';

export function GameSetup(props: SetupProps<GameConfig>) {
  return <SimpleSetup {...props} min={2} max={MAX_PLAYERS} />;
}
