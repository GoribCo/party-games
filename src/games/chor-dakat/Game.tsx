import { useCallback, useEffect, useState } from 'react';
import { rememberGame } from '@/games/shared/scores';
import { BarBack } from '@/games/shared/flow/BarBack';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import { later } from '@/games/shared/clock';
import { GameBoard } from './components/GameBoard';
import { GameResults } from './components/GameResults';
import { GameSetup } from './components/GameSetup';
import { HomeScreen } from './components/HomeScreen';
import {
  accuse,
  computerChit,
  computerGuess,
  defaultConfig,
  isCorrect,
  isLastRound,
  newGame,
  nextPicker,
  nextRound,
  playerWith,
  ranking,
  takeChit,
  type Game,
  type GameConfig,
  type Player,
} from './logic/engine';
import { loadConfig, loadGame, saveConfig, saveGame } from './logic/storage';
import { useTexts } from './texts';
import './chor-dakat.css';

const COMPUTER_CHIT_MS = 900;
const COMPUTER_GUESS_MS = 2200;

export default function ChorDakat() {
  const { defaultName } = useTexts();
  const [status, setStatus] = useState<'home' | 'setup' | 'playing' | 'results'>('home');
  const [config, setConfig] = useState<GameConfig>(() => loadConfig() ?? defaultConfig());
  const [game, setGame] = useState<Game | null>(null);
  // not saved: after closing the browser nobody else should open it on somebody's secret chit
  const [viewing, setViewing] = useState<Player | null>(null);
  const [saved, setSaved] = useState(loadGame);

  const start = (cfg: GameConfig) => {
    setConfig(cfg);
    saveConfig(cfg);
    setViewing(null);
    setGame(newGame(cfg.alwaysChor));
    setStatus('playing');
  };
  const continueGame = () => {
    if (!saved) return;
    setConfig(saved.config);
    setViewing(null);
    setGame(saved.game);
    setStatus('playing');
  };

  // Keep an unfinished game, so closing the browser or a phone call does not lose it.
  useEffect(() => {
    if (status === 'playing' && game) saveGame({ config, game });
  }, [status, game, config]);

  const take = useCallback((g: Game, player: Player, chit: number) => {
    playSound('paper');
    setGame(takeChit(g, player, chit));
  }, []);
  const point = useCallback((g: Game, suspect: Player) => {
    const next = accuse(g, suspect);
    playSound(isCorrect(next) ? 'good' : 'bad');
    vibrate(isCorrect(next) ? 40 : [30, 60, 30]);
    setGame(next);
  }, []);

  // Computers take what is left once every person has a chit, and point at someone when they are the Police.
  useEffect(() => {
    if (status !== 'playing' || !game || viewing !== null || game.guess !== null) return;
    const picker = nextPicker(game, config.seats);
    if (config.seats[picker ?? playerWith(game, 'police')].kind === 'human') return;
    return later(
      () => (picker === null ? point(game, computerGuess(game)) : take(game, picker, computerChit(game))),
      picker === null ? COMPUTER_GUESS_MS : COMPUTER_CHIT_MS
    );
  }, [status, game, config, viewing, take, point]);

  const goHome = () => {
    setSaved(loadGame());
    setStatus('home');
  };
  const next = () => {
    if (!game) return;
    if (isLastRound(game, config)) {
      saveGame(null);
      playSound('win');
      rememberGame(
        'chor-dakat',
        config.seats.map(({ kind, name }) => (kind === 'human' ? name : null)),
        ranking(game).flatMap((r) => (r.place === 1 ? [r.player] : []))
      );
      setStatus('results');
    } else setGame(nextRound(game));
  };

  // seats without a name of their own get one in the site's language
  const named = {
    ...config,
    seats: config.seats.map((seat, i) => ({ ...seat, name: seat.name || defaultName(i, seat.kind) })),
  };

  return (
    <>
      {status === 'home' && (
        <HomeScreen onNewGame={() => setStatus('setup')} onContinue={saved ? continueGame : undefined} />
      )}
      {status === 'setup' && <GameSetup initial={config} onCancel={goHome} onStart={start} />}
      {status === 'playing' && game && (
        <GameBoard
          game={game}
          config={named}
          viewing={viewing}
          onTake={(chit) => {
            const picker = nextPicker(game, config.seats);
            if (picker === null) return;
            take(game, picker, chit);
            setViewing(picker);
          }}
          onHide={() => setViewing(null)}
          onAccuse={(suspect) => point(game, suspect)}
          onNext={next}
          onQuit={goHome}
        />
      )}
      {status === 'results' && game && (
        <>
          <Confetti />
          <BarBack onBack={goHome} />
          <GameResults game={game} seats={named.seats} onPlayAgain={() => start(config)} onNewGame={goHome} />
        </>
      )}
    </>
  );
}
