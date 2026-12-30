import { useState } from 'react';
import { Confetti } from '../shared/Confetti';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { useDelay } from '../shared/useDelay';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { defaultConfig, newGame, nextRow, other, push, type Game, type GameConfig, type Player } from './logic/engine';
import { TEXTS } from './texts';
import './push.css';

const ROLL_MS = 800;
const CARD_MS = 350;

export default function Push() {
  const { playerName } = useGameTexts(TEXTS);
  const [status, setStatus] = useState<'home' | 'setup' | 'playing'>('home');
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const [game, setGame] = useState<Game | null>(null);
  // the other player starts when the same two play again
  const [first, setFirst] = useState<Player>(0);
  /** The number that is on its way, while the die rolls or the card turns. */
  const [coming, setComing] = useState<number | null>(null);
  const delay = useDelay();

  const start = (cfg: GameConfig, starter: Player) => {
    setConfig(cfg);
    setFirst(starter);
    setGame(newGame(cfg.rule, starter));
    setComing(null);
    setStatus('playing');
  };

  const roll = (g: Game) => {
    if (coming !== null || g.winner !== null) return;
    const row = nextRow(g);
    setComing(row);
    playSound(g.rule === 'dice' ? 'roll' : 'paper');
    delay.run(
      () => {
        const next = push(g, row);
        playSound(next.winner !== null ? 'win' : next.last?.moved ? 'bump' : 'bad');
        if (next.last?.moved) vibrate(25);
        setGame(next);
        setComing(null);
      },
      g.rule === 'dice' ? ROLL_MS : CARD_MS
    );
  };

  const quit = () => {
    delay.cancel();
    setStatus('setup');
  };

  return (
    <>
      {status === 'home' && <HomeScreen onNewGame={() => setStatus('setup')} />}
      {status === 'setup' && <GameSetup initial={config} onCancel={() => setStatus('home')} onStart={(cfg) => start(cfg, 0)} />}
      {status === 'playing' && game && (
        <>
          {game.winner !== null && <Confetti />}
          <GameBoard
            game={game}
            coming={coming}
            names={config.names.map(playerName)}
            onRoll={() => roll(game)}
            onAgain={() => start(config, other(first))}
            onHome={() => setStatus('home')}
            onQuit={quit}
          />
        </>
      )}
    </>
  );
}
