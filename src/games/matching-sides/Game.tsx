import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { matchingSides } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function MatchingSides() {
  return (
    <GameFlow info={matchingSides} texts={TEXTS} setup={GameSetup} play={GameBoard} defaultConfig={defaultConfig} />
  );
}
