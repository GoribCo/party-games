import { GameFlow } from '@/games/shared/flow/GameFlow';
import { GamePlay } from './components/GamePlay';
import { GameSetup } from './components/GameSetup';
import { diceRace } from './info';
import { defaultConfig } from './logic/engine';
import { TEXTS } from './texts';

export default function DiceRace() {
  return <GameFlow info={diceRace} texts={TEXTS} setup={GameSetup} play={GamePlay} defaultConfig={defaultConfig} />;
}
