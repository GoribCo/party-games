import { useCallback, useEffect, useState } from 'react';
import { Confetti } from '../shared/Confetti';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { GameBoard } from './components/GameBoard';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import { computerMove } from './logic/computer';
import { defaultConfig, isOver, newGame, other, play, winnerOf, type Game, type GameConfig, type Move, type Player } from './logic/engine';
import { TEXTS } from './texts';
import './swap-sides.css';

const COMPUTER_MS = 900;

export default function SwapSides() {
  const { s, playerName } = useGameTexts(TEXTS);
  const [status, setStatus] = useState<'home' | 'setup' | 'playing'>('home');
  const [config, setConfig] = useState<GameConfig>(defaultConfig);
  const [game, setGame] = useState<Game | null>(null);
  // the other player starts when the same two play again
  const [first, setFirst] = useState<Player>(0);
  const computer: Player | null = config.names.length === 1 ? 1 : null;

  const start = (cfg: GameConfig, starter: Player) => {
    setConfig(cfg);
    setFirst(starter);
    setGame(newGame(cfg.board, starter));
    setStatus('playing');
  };

  const move = useCallback(
    (g: Game, m: Move) => {
      const next = play(g, m);
      const lost = isOver(next) && winnerOf(next) === computer && computer !== null;
      playSound(!isOver(next) ? 'tap' : lost ? 'bad' : 'win');
      if (isOver(next)) vibrate(40);
      setGame(next);
    },
    [computer]
  );

  useEffect(() => {
    if (status !== 'playing' || !game || game.turn !== computer || isOver(game)) return;
    const t = window.setTimeout(() => move(game, computerMove(game)), COMPUTER_MS);
    return () => window.clearTimeout(t);
  }, [status, game, computer, move]);

  const names = [playerName(config.names[0], 0), computer === null ? playerName(config.names[1], 1) : s.computer];
  const winner = game && isOver(game) ? winnerOf(game) : null;

  return (
    <>
      {status === 'home' && <HomeScreen onNewGame={() => setStatus('setup')} />}
      {status === 'setup' && <GameSetup initial={config} onCancel={() => setStatus('home')} onStart={(cfg) => start(cfg, 0)} />}
      {status === 'playing' && game && (
        <>
          {winner !== null && winner !== computer && <Confetti />}
          <GameBoard
            game={game}
            names={names}
            computer={computer}
            onMove={(m) => move(game, m)}
            onAgain={() => start(config, other(first))}
            onHome={() => setStatus('home')}
            onQuit={() => setStatus('setup')}
          />
        </>
      )}
    </>
  );
}
