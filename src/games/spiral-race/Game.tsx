import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { spiralRace } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function SpiralRace() {
  return <GameFlow info={spiralRace} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
