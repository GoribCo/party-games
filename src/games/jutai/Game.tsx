import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GamePlay } from './components/GamePlay';
import { GameSetup } from './components/GameSetup';
import { jutai } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function Jutai() {
  return <GameFlow info={jutai} texts={TEXTS} setup={GameSetup} play={GamePlay} defaultConfig={defaultConfig} />;
}
