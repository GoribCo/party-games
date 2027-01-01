import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GamePlay } from './components/GamePlay';
import { GameSetup } from './components/GameSetup';
import { capFlick } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function CapFlick() {
  return <GameFlow info={capFlick} texts={TEXTS} setup={GameSetup} play={GamePlay} defaultConfig={defaultConfig} />;
}
