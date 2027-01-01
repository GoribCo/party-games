import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { secretCode } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function SecretCode() {
  return <GameFlow info={secretCode} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
