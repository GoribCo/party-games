import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { beforeAndAfter } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function BeforeAndAfter() {
  return (
    <GameFlow info={beforeAndAfter} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
