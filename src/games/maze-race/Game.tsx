import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { mazeRace } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function MazeRace() {
  return <GameFlow info={mazeRace} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
