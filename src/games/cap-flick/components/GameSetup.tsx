import { ArrowLeft, Play, Users, Target } from 'lucide-react';
import { useState } from 'react';
import { SectionTitle, Stepper } from '../../shared/SetupControls';
import type { GameConfig } from '../logic/types';
import { MAX_PLAYERS, MAX_TARGET, MIN_PLAYERS, MIN_TARGET, playerColor } from '../logic/constants';
import { clamp, defaultName } from '../logic/engine';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const [playerCount, setPlayerCount] = useState(initial.playerNames.length);
  const [targetScore, setTargetScore] = useState(initial.targetScore);
  const [names, setNames] = useState<string[]>(() =>
    Array.from({ length: MAX_PLAYERS }, (_, i) => initial.playerNames[i] ?? defaultName(i))
  );

  const updateName = (i: number, value: string) => {
    setNames((prev) => {
      const next = [...prev];
      next[i] = value;
      return next;
    });
  };

  const adjustPlayers = (delta: number) => {
    setPlayerCount((prev) => clamp(prev + delta, MIN_PLAYERS, MAX_PLAYERS));
  };
  const adjustTarget = (delta: number) => {
    setTargetScore((prev) => clamp(prev + delta, MIN_TARGET, MAX_TARGET));
  };

  const start = () => {
    const playerNames = names.slice(0, playerCount).map((n, i) => n.trim() || defaultName(i));
    onStart({ playerNames, targetScore });
  };

  return (
    <div className="min-h-(--screen) bg-linear-to-b from-felt-800 via-felt-900 to-felt-950 px-4 py-6">
      <div className="mx-auto flex max-w-lg flex-col gap-5">
        <header className="flex items-center justify-between">
          <button
            onClick={onCancel}
            className="flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-sm font-bold text-white transition hover:bg-white/20 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <h1 className="font-display text-2xl font-bold text-white">Game Setup</h1>
          <span className="w-16" />
        </header>

        {/* Players */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <SectionTitle icon={<Users className="h-4 w-4" />} title="Players">
            <Stepper value={playerCount} min={MIN_PLAYERS} max={MAX_PLAYERS} onDec={() => adjustPlayers(-1)} onInc={() => adjustPlayers(1)} />
          </SectionTitle>

          <div className="mt-3 flex flex-col gap-2">
            {Array.from({ length: playerCount }, (_, i) => {
              const color = playerColor(i);
              return (
                <div key={i} className="flex items-center gap-2">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${color.bg} text-sm font-extrabold text-white no-select`}
                  >
                    {i + 1}
                  </span>
                  <input
                    type="text"
                    value={names[i]}
                    onChange={(e) => updateName(i, e.target.value)}
                    maxLength={14}
                    placeholder={defaultName(i)}
                    className="w-full rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-sm font-semibold text-white placeholder:text-white/40 outline-none transition focus:border-white/40 focus:bg-white/15"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Score circles */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <SectionTitle icon={<Target className="h-4 w-4" />} title="Circles to fill">
            <Stepper value={targetScore} min={MIN_TARGET} max={MAX_TARGET} onDec={() => adjustTarget(-1)} onInc={() => adjustTarget(1)} />
          </SectionTitle>

          <p className="mt-3 text-xs font-semibold text-white/55">
            Each cap that stops inside the big circle fills one of your circles. First to fill all{' '}
            <span className="font-extrabold text-gold-300">{targetScore}</span> wins.
          </p>

          <div className="mt-3 flex flex-wrap gap-1">
            {Array.from({ length: targetScore }, (_, i) => (
              <span key={i} className="h-4 w-4 rounded-full border-2 border-white/40" />
            ))}
          </div>
        </section>

        <button
          onClick={start}
          className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-lucky-400 to-lucky-600 px-6 py-4 text-lg font-extrabold text-white shadow-pop transition-all hover:scale-[1.02] active:scale-95"
        >
          <Play className="h-5 w-5" />
          Start Game
        </button>
      </div>
    </div>
  );
}
