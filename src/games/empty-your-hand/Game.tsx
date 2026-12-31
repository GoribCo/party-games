import { useState } from 'react';
import { Confetti } from '../shared/Confetti';
import { rollDice, type DiceFace } from '../shared/rollDice';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { useDelay } from '../shared/useDelay';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { call, defaultConfig, newGame, play, type Game, type GameConfig } from './logic/engine';
import { TEXTS } from './texts';
import './empty-your-hand.css';

const ROLL_MS = 800;
/** How long everybody sees what a roll did before the next player's hand comes. */
const SEE_MS = 1600;

export default function EmptyYourHand() {
  const { playerName } = useGameTexts(TEXTS);
  const [status, setStatus] = useState<'home' | 'setup' | 'playing'>('home');
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const [game, setGame] = useState<Game | null>(null);
  /** The game before the roll that is being shown, so that thrown cards can still be seen. */
  const [before, setBefore] = useState<Game | null>(null);
  const [rolling, setRolling] = useState<DiceFace | null>(null);
  // somebody else starts each time the same people play again
  const [first, setFirst] = useState(0);
  const delay = useDelay();

  const start = (cfg: GameConfig, starter: number) => {
    delay.cancel();
    setConfig(cfg);
    setFirst(starter);
    setGame(newGame(cfg, starter));
    setBefore(null);
    setRolling(null);
    setStatus('playing');
  };

  /** Lets everybody see what happened before the game goes on. */
  const show = (g: Game, next: Game) => {
    const { thrown, drawn } = next.last!;
    playSound(thrown.length > 0 ? 'good' : drawn ? 'paper' : 'bad');
    if (thrown.length > 0) vibrate(25);
    setGame(next);
    setBefore(g);
    setRolling(null);
    delay.run(() => {
      setBefore(null);
      if (next.winners.length > 0) playSound('win');
    }, SEE_MS);
  };

  const roll = (g: Game) => {
    if (rolling !== null || before !== null || g.winners.length > 0) return;
    if (g.rule === 'called') return show(g, call(g));
    const number = rollDice();
    setRolling(number);
    playSound('roll');
    delay.run(() => show(g, play(g, number)), ROLL_MS);
  };

  return (
    <>
      {status === 'home' && <HomeScreen onNewGame={() => setStatus('setup')} />}
      {status === 'setup' && <GameSetup initial={config} onCancel={() => setStatus('home')} onStart={(cfg) => start(cfg, 0)} />}
      {status === 'playing' && game && (
        <>
          {game.winners.length > 0 && before === null && <Confetti />}
          <GameBoard
            game={game}
            before={before}
            rolling={rolling}
            names={config.names.map(playerName)}
            onRoll={() => roll(game)}
            onAgain={() => start(config, (first + 1) % config.names.length)}
            onHome={() => setStatus('home')}
            onQuit={() => {
              delay.cancel();
              setStatus('setup');
            }}
          />
        </>
      )}
    </>
  );
}
