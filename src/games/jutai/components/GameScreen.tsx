import { useCallback, useEffect, useRef, useState } from 'react';
import { SWING_MS, startRound, tap, tick, type GameConfig, type Round, type Stats } from '../logic/engine';
import { Confetti } from '@/games/shared/results/Confetti';
import { GameActions, isBarKey, QuitButton } from '@/games/shared/flow/GameActions';
import { playSound, vibrate } from '@/games/shared/sound';
import { useDelay } from '@/games/shared/hooks/useDelay';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { Sandal } from './Character';
import { Scene } from './Scene';

interface GameScreenProps {
  /** Whose round it is, when several people play. */
  name?: string;
  config: GameConfig;
  best: number;
  onFinish: (stats: Stats) => void;
  onQuit: () => void;
}

export function GameScreen({ name, config, best, onFinish, onQuit }: GameScreenProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const [round, setRound] = useState<Round>(() =>
    startRound(performance.now(), Math.random, config.rule, config.seconds * 1000)
  );
  const roundRef = useRef(round);
  const [shaking, setShaking] = useState(false);
  const { run: later } = useDelay();
  const [secondsLeft, setSecondsLeft] = useState(config.seconds);

  // Single rAF loop; state is only set when the round actually changed (tick returns the same object otherwise).
  useEffect(() => {
    let raf = 0;
    const loop = (now: number) => {
      const next = tick(roundRef.current, now);
      if (next !== roundRef.current) {
        roundRef.current = next;
        setRound(next);
      }
      setSecondsLeft(
        Math.min(next.lengthMs / 1000, Math.max(0, Math.ceil((next.lengthMs - (now - next.startedAt)) / 1000)))
      );
      if (!next.over) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const finished = useRef(false);
  useEffect(() => {
    if (round.over && !finished.current) {
      finished.current = true;
      onFinish(round.stats);
    }
  }, [round, onFinish]);

  const onTap = useCallback(() => {
    const next = tap(roundRef.current, performance.now());
    if (next !== roundRef.current) {
      roundRef.current = next;
      setRound(next);
      if (next.event?.type === 'hit') {
        setShaking(true);
        later(() => setShaking(false), 250);
      }
    }
  }, [later]);

  const eventId = round.event?.id;
  const eventType = round.event?.type;
  useEffect(() => {
    if (eventType === 'spit' || eventType === 'talk') playSound(eventType === 'spit' ? 'spit' : 'tap');
    if (eventType === 'hit') {
      playSound('slap');
      vibrate(40);
    }
    if (eventType === 'oops') {
      playSound('bad');
      vibrate([30, 60, 30]);
    }
  }, [eventId, eventType]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isBarKey(e)) return;
      if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) {
        e.preventDefault();
        onTap();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onTap]);

  const { stats, event } = round;
  // the words that fly up over the auto
  const word =
    event &&
    { hit: s.shout, oops: s.oops, escaped: s.escaped, spit: null, talk: null, talked: null, early: null }[event.type];
  return (
    <div className="grid h-(--screen) grid-rows-[auto_minmax(0,1fr)_auto] sideways:grid-cols-[minmax(0,1fr)_17rem] sideways:grid-rows-[1fr_auto]">
      <GameActions unsaved>
        <QuitButton onClick={onQuit} />
      </GameActions>
      <div className="px-3 py-2 sideways:col-start-2 sideways:row-start-1 sideways:self-center">
        {name && <p className="mb-1 truncate text-center font-display text-xl leading-tight font-bold">{name}</p>}
        <div className="mx-auto grid max-w-lg grid-cols-4 gap-2 text-center sideways:grid-cols-2">
          <Stat label={s.time} value={fill(s.seconds, { n: secondsLeft })} />
          <Stat label={s.hits} value={num(stats.hits)} />
          <Stat label={s.spits} value={num(stats.spits)} />
          <Stat label={s.score} value={num(stats.score)} sub={fill(s.best, { n: Math.max(best, stats.score) })} />
        </div>
      </div>

      <div
        className={`relative min-h-0 overflow-hidden sideways:row-span-2 sideways:row-start-1 ${shaking ? 'hit-shake' : ''}`}
      >
        <Scene
          spitter={round.spit?.spitter ?? null}
          innocent={round.spit?.innocent ?? false}
          event={event}
          onSpitterTap={onTap}
        />
        {word && (
          <div key={event.id} className="float-text pointer-events-none absolute inset-x-0 top-[12%] text-center">
            <span
              className={`inline-block rounded-full px-5 py-1 font-display text-4xl font-bold text-white sm:text-5xl ${
                event.type === 'hit' ? 'bg-[#1f55b5]' : event.type === 'oops' ? 'bg-[#a83219]' : 'bg-[#53627c]'
              }`}
            >
              {word}
            </span>
          </div>
        )}
        {event?.type === 'hit' && <Confetti key={`confetti-${event.id}`} count={16} />}
      </div>

      <div className="p-3 sideways:col-start-2 sideways:row-start-2">
        <button
          onPointerDown={onTap}
          aria-label={fill(s.shoe, { shout: s.shout })}
          className="mx-auto flex h-24 w-full max-w-lg touch-none items-center justify-center gap-3 rounded-3xl bg-[#1f55b5] font-display text-4xl font-bold text-white active:scale-95 active:bg-[#17428f] sideways:h-20 sideways:text-3xl"
        >
          <span
            key={event?.type === 'early' ? event.id : 0}
            className={`flex items-center gap-3 ${event?.type === 'early' ? 'swing-back' : ''}`}
            style={{ animationDuration: `${SWING_MS}ms` }}
          >
            <svg viewBox="-30 -56 60 112" className="h-16 rotate-[25deg]" aria-hidden="true">
              <Sandal />
            </svg>
            {s.shout}
          </span>
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div>
      <div className="text-xs leading-tight font-bold text-dim">{label}</div>
      <div className="font-display text-2xl leading-tight font-bold tabular-nums">{value}</div>
      {sub && <div className="truncate text-xs leading-tight font-semibold text-dim">{sub}</div>}
    </div>
  );
}
