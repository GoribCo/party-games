import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GamePlay } from './components/GamePlay';
import { GameSetup } from './components/GameSetup';
import { drawAndRemember } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function DrawAndRemember() {
  return (
    <GameFlow info={drawAndRemember} texts={TEXTS} setup={GameSetup} play={GamePlay} defaultConfig={defaultConfig} />
  );
}
