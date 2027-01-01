import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { spiderWeb } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function SpiderWeb() {
  return <GameFlow info={spiderWeb} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
