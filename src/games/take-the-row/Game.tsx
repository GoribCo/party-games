import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { takeTheRow } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function TakeTheRow() {
  return <GameFlow info={takeTheRow} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
