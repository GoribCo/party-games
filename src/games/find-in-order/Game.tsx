import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { findInOrder } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function FindInOrder() {
  return <GameFlow info={findInOrder} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
