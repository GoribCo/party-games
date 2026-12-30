import { useEffect, useMemo, useState } from 'react';
import type { GameConfig, GameState, Vec } from './logic/types';
import { advance, applyResult, defaultConfig, launchVelocity, newGame } from './logic/engine';
import { DT, RESULT_MS } from './logic/constants';
import { HomeScreen } from './components/HomeScreen';
import { GameSetup } from './components/GameSetup';
import { GameBoard } from './components/GameBoard';
import { GameResults } from './components/GameResults';
import './cap-flick.css';
import { Confetti } from '../shared/Confetti';
import { playSound, vibrate } from '../shared/sound';
import { useGameTexts } from '../shared/texts';
import { TEXTS } from './texts';

const homeState = (): GameState => ({ ...newGame(defaultConfig()), status: 'home' });

export default function CapFlick() {
  const [state, setState] = useState<GameState>(homeState);
  const [config, setConfig] = useState<GameConfig>(defaultConfig);

  const startGame = (cfg: GameConfig) => {
    setConfig(cfg);
    setState(newGame(cfg));
  };

  const handleFlick = (drag: Vec) => {
    const vel = launchVelocity(drag);
    if (!vel) return;
    if (state.lastResult || state.caps.some((c) => c.moving)) return;
    playSound('flick');
    setState((s) => ({ ...s, stillIn: false, caps: s.caps.map((c, i) => (i === s.active ? { ...c, vel, moving: true } : c)) }));
  };

  // Physics loop: fixed DT steps, independent of frame rate (FR-14).
  const moving = state.status === 'playing' && !state.lastResult && (state.rule === 'moving' || state.caps.some((c) => c.moving));
  useEffect(() => {
    if (!moving) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const frame = (now: number) => {
      acc += Math.min((now - last) / 1000, 0.1); // clamp so a background tab does not jump
      last = now;
      const steps = Math.floor(acc / DT);
      acc -= steps * DT;
      setState((s) => advance(s, steps));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [moving]);

  // Show the result, then score it and pass the turn (FR-16, FR-17).
  const lastResult = state.lastResult;
  useEffect(() => {
    if (!lastResult) return;
    playSound(lastResult === 'miss' ? 'tap' : 'good');
    if (lastResult !== 'miss') vibrate(40);
    const t = window.setTimeout(() => setState((s) => applyResult(s, lastResult === 'hit')), RESULT_MS);
    return () => window.clearTimeout(t);
  }, [lastResult]);

  const { bumps, status, stillIn } = state;
  useEffect(() => {
    if (bumps) {
      playSound('bump');
      vibrate(15);
    }
  }, [bumps]);
  useEffect(() => {
    if (stillIn) playSound('good');
  }, [stillIn]);
  useEffect(() => {
    if (status === 'results') playSound('win');
  }, [status]);

  const goHome = () => {
    setState(homeState());
  };
  const toSetup = () => setState({ ...homeState(), status: 'setup' });

  const { s: texts } = useGameTexts(TEXTS);
  // what the screens show: players without a name of their own are called by the colour of their cap
  const named = useMemo(
    () => ({ ...state, players: state.players.map((p) => ({ ...p, name: p.name || texts.colorNames[p.colorIndex] })) }),
    [state, texts]
  );

  return (
    <>
      {state.status === 'home' && <HomeScreen onNewGame={toSetup} />}
      {state.status === 'setup' && <GameSetup initial={config} onCancel={goHome} onStart={startGame} />}
      {state.status === 'playing' && <GameBoard state={named} onFlick={handleFlick} onQuit={toSetup} />}
      {state.status === 'results' && (
        <>
          <Confetti />
          <GameResults state={named} onPlayAgain={() => startGame(config)} onNewGame={goHome} />
        </>
      )}
    </>
  );
}
