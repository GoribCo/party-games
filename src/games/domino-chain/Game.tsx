import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { dominoChain } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function DominoChain() {
  return <GameFlow info={dominoChain} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
