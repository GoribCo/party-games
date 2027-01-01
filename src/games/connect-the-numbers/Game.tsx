import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { connectTheNumbers } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function ConnectTheNumbers() {
  return (
    <GameFlow info={connectTheNumbers} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
