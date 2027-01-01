import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { twelve } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function Twelve() {
  return <GameFlow info={twelve} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
