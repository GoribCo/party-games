import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { oddAndEven } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function OddAndEven() {
  return <GameFlow info={oddAndEven} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
