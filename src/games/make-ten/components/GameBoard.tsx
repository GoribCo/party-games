import type { PlayProps } from '@/games/shared/flow/GameFlow';
import type { GameConfig } from '../logic/config';
import { ClockGame } from './ClockGame';
import { TurnsGame } from './TurnsGame';
import '../make-ten.css';

export function GameBoard(props: PlayProps<GameConfig>) {
  return props.config.rule === 'clock' ? <ClockGame {...props} /> : <TurnsGame {...props} />;
}
