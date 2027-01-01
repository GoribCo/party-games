import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GamePlay } from './components/GamePlay';
import { GameSetup } from './components/GameSetup';
import { luckyLudu } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function LuckyLudu() {
  return <GameFlow info={luckyLudu} texts={TEXTS} setup={GameSetup} play={GamePlay} defaultConfig={defaultConfig} />;
}
