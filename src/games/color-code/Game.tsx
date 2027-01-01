import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { colorCode } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function ColorCode() {
  return <GameFlow info={colorCode} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
