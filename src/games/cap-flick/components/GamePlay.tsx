import { useEffect, useMemo } from 'react';
import type { GameConfig, Vec } from '../logic/types';
import { advance, applyResult, launchVelocity, newGame } from '../logic/engine';
import { DT, RESULT_MS } from '../logic/constants';
import { GameBoard } from './GameBoard';
import { GameResults } from './GameResults';
import { Confetti } from '@/games/shared/results/Confetti';
import { playSound, vibrate } from '@/games/shared/sound';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { useGameTexts } from '@/games/shared/texts';
import { useKept } from '@/games/shared/flow/useKept';
import { TEXTS } from '../texts';
import '../cap-flick.css';

/** The game and its end; the setup comes before it. */
export function GamePlay({ config, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const [state, setState] = useKept(
    () => newGame(config),
    (g) => (g.status === 'results' ? [g.active] : null), // between two flicks
    (g, kept) => g.players !== kept.players && !g.lastResult && !g.caps.some((c) => c.moving)
  );

  const handleFlick = (drag: Vec) => {
    const vel = launchVelocity(drag);
    if (!vel) return;
    if (state.lastResult || state.caps.some((c) => c.moving)) return;
    playSound('flick');
    setState((s) => ({
      ...s,
      stillIn: false,
      caps: s.caps.map((c, i) => (i === s.active ? { ...c, vel, moving: true } : c)),
    }));
  };

  // Physics loop: fixed DT steps, independent of frame rate (FR-14).
  const moving =
    state.status === 'playing' && !state.lastResult && (state.rule === 'moving' || state.caps.some((c) => c.moving));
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
  }, [moving, setState]);

  // Show the result, then score it and pass the turn (FR-16, FR-17).
  const lastResult = state.lastResult;
  useEffect(() => {
    if (!lastResult) return;
    playSound(lastResult === 'miss' ? 'tap' : 'good');
    if (lastResult !== 'miss') vibrate(40);
    const t = window.setTimeout(() => setState((s) => applyResult(s, lastResult === 'hit')), RESULT_MS);
    return () => window.clearTimeout(t);
  }, [lastResult, setState]);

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

  const { s: texts } = useGameTexts(TEXTS);
  // what the screens show: players without a name of their own are called by the colour of their cap
  const named = useMemo(
    () => ({ ...state, players: state.players.map((p) => ({ ...p, name: p.name || texts.colorNames[p.colorIndex] })) }),
    [state, texts]
  );

  if (state.status === 'results')
    return (
      <>
        <Confetti />
        <GameResults state={named} onPlayAgain={onAgain} onNewGame={onHome} />
      </>
    );
  return <GameBoard state={named} onFlick={handleFlick} onQuit={onQuit} />;
}
