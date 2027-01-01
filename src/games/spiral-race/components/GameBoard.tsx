import type { PlayProps } from '@/games/shared/flow/GameFlow';
import type { GameConfig } from '../logic/engine';
import { SpiralGame } from './SpiralGame';
import { StarGame } from './StarGame';

export function GameBoard(props: PlayProps<GameConfig>) {
  const { road } = props.config;
  return road === 'star' ? <StarGame {...props} /> : <SpiralGame {...props} road={road} />;
}
