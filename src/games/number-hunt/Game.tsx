import { GameFlow, type PlayProps } from '../shared/GameFlow';
import { ClockGame } from './components/ClockGame';
import { DuelGame } from './components/DuelGame';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { defaultConfig, type GameConfig } from './logic/config';
import './number-hunt.css';

const Play = (props: PlayProps<GameConfig>) => (props.config.rule === 'clock' ? <ClockGame {...props} /> : <DuelGame {...props} />);

export default function NumberHunt() {
  return <GameFlow home={HomeScreen} setup={GameSetup} play={Play} defaultConfig={defaultConfig} />;
}
