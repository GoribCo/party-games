import type { PlayProps } from '@/games/shared/flow/GameFlow';
import type { GameConfig } from '../logic/config';
import { FillGame } from './FillGame';
import { KitesGame } from './KitesGame';
import '../color-it.css';

export function GameBoard(props: PlayProps<GameConfig>) {
  return props.config.rule === 'kites' ? <KitesGame {...props} /> : <FillGame {...props} rule={props.config.rule} />;
}
