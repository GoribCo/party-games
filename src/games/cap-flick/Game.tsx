import { useEffect, useMemo, useState } from 'react';
import type { GameConfig, GameState, Vec } from './logic/types';
import { applyResult, defaultConfig, isHit, launchVelocity, newGame, restingCap } from './logic/engine';
import { step } from './logic/physics';
import { DT, RESULT_MS } from './logic/constants';
import { HomeScreen } from './components/HomeScreen';
import { GameSetup } from './components/GameSetup';
import { GameBoard } from './components/GameBoard';
import { GameResults } from './components/GameResults';
import './cap-flick.css';
import { Confetti } from '../shared/Confetti';
import { useGameTexts } from '../shared/texts';
import { TEXTS } from './texts';

function homeState(): GameState {
  return {
    status: 'home',
    players: [],
    active: 0,
    cap: restingCap(0),
    lastResult: null,
    targetScore: defaultConfig().targetScore,
  };
}

/** Moves the cap a number of physics steps, and judges the flick once it stops. */
function advance(s: GameState, steps: number): GameState {
  if (!s.cap.moving) return s;
  let cap = s.cap;
  for (let i = 0; i < steps && cap.moving; i++) cap = step(cap, DT);
  return cap.moving ? { ...s, cap } : { ...s, cap, lastResult: isHit(cap.pos) ? 'hit' : 'miss' };
}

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
    setState((s) =>
      s.cap.moving || s.lastResult ? s : { ...s, cap: { ...s.cap, vel, moving: true } }
    );
  };

  // Physics loop: fixed DT steps, independent of frame rate (FR-14).
  const moving = state.cap.moving;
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
    const t = window.setTimeout(() => setState((s) => applyResult(s, lastResult === 'hit')), RESULT_MS);
    return () => window.clearTimeout(t);
  }, [lastResult]);

  const goHome = () => {
    setState(homeState());
  };
  const toSetup = () => {
    setState((s) => ({ ...s, status: 'setup', cap: restingCap(0), lastResult: null }));
  };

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
