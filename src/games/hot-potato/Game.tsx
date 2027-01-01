import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { hotPotato } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function HotPotato() {
  return <GameFlow info={hotPotato} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
