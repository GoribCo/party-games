import type { PlayProps } from '@/games/shared/flow/GameFlow';
import type { GameConfig } from '../logic/engine';
import { DrawGame } from './DrawGame';
import { PlacesGame } from './PlacesGame';
import '../color-numbers.css';

export function GameBoard(props: PlayProps<GameConfig>) {
  return props.config.rule === 'places' ? <PlacesGame {...props} /> : <DrawGame {...props} rule={props.config.rule} />;
}
