import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { colorIt } from './info';
import { defaultConfig } from './logic/config';
import { TEXTS } from './texts';

export default function ColorIt() {
  return <GameFlow info={colorIt} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
