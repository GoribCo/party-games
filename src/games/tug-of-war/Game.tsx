import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { tugOfWar } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function TugOfWar() {
  return <GameFlow info={tugOfWar} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
