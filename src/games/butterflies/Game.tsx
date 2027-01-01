import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { butterflies } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function Butterflies() {
  return <GameFlow info={butterflies} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
