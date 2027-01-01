import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { starRows } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function StarRows() {
  return <GameFlow info={starRows} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
