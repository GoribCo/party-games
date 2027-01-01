import { GameFlow, type PlayProps } from '@/games/shared/flow/GameFlow';
import { ClockGame } from './components/ClockGame';
import { DuelGame } from './components/DuelGame';
import { GameSetup } from './components/GameSetup';
import { numberHunt } from './info';
import { defaultConfig, type GameConfig } from './logic/config';
import { TEXTS } from './texts';
import './number-hunt.css';

const Play = (props: PlayProps<GameConfig>) =>
  props.config.rule === 'clock' ? <ClockGame {...props} /> : <DuelGame {...props} />;

export default function NumberHunt() {
  return <GameFlow info={numberHunt} texts={TEXTS} setup={GameSetup} play={Play} defaultConfig={defaultConfig} />;
}
