import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { wordLadder } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function WordLadder() {
  return <GameFlow info={wordLadder} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
