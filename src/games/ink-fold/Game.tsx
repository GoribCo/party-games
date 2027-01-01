import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { inkFold } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';
import './ink-fold.css';

export default function InkFold() {
  return <GameFlow info={inkFold} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />;
}
