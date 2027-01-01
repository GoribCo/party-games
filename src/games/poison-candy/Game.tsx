import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { poisonCandy } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function PoisonCandy() {
  return <GameFlow info={poisonCandy} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
