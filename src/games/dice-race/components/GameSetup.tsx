import { ArrowLeft, Play, Users, IceCream } from 'lucide-react';
import { useState } from 'react';
import { SectionTitle, Stepper } from '../../shared/SetupControls';
import type { GameConfig } from '../logic/types';
import {
  MAX_PLAYERS,
  MAX_STACK,
  MIN_PLAYERS,
  MIN_STACK,
  PLAYER_COLORS,
  playerColor,
} from '../logic/constants';
import { clamp } from '../logic/engine';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const [playerCount, setPlayerCount] = useState(initial.playerCount);
  const [stackSize, setStackSize] = useState(initial.stackSize);
  const [names, setNames] = useState<string[]>(() => {
    const base = [...initial.playerNames];
    while (base.length < MAX_PLAYERS) base.push(`Player ${base.length + 1}`);
    return base;
  });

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
  const adjustStack = (delta: number) => {
    setStackSize((prev) => clamp(prev + delta, MIN_STACK, MAX_STACK));
  };

  const start = () => {
    const finalNames = names.slice(0, playerCount).map((n, i) => n.trim() || `Player ${i + 1}`);
    onStart({ playerCount, stackSize, playerNames: finalNames });
  };

  return (
    <div className="min-h-(--screen) bg-paper px-4 pt-4 sm:pt-6">
      <div className="mx-auto flex max-w-lg flex-col gap-3 sm:gap-5">
        <header className="flex items-center justify-between">
          <button
            onClick={onCancel}
            className="flex items-center gap-1.5 rounded-xl bg-ink/10 px-3 py-2 text-sm font-bold text-ink transition hover:bg-ink/20 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <h1 className="font-display text-2xl font-bold text-ink">Game Setup</h1>
          <span className="w-16" />
        </header>

        {/* Players */}
        <section className="rounded-2xl border border-line bg-tint p-4">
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
                    placeholder={`Player ${i + 1}`}
                    className="w-full rounded-xl border border-ink/25 bg-paper px-3 py-2 text-sm font-semibold text-ink placeholder:text-ink/70 outline-none transition focus:border-accent"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Scoops */}
        <section className="rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<IceCream className="h-4 w-4" />} title="Scoops per cone">
            <Stepper value={stackSize} min={MIN_STACK} max={MAX_STACK} onDec={() => adjustStack(-1)} onInc={() => adjustStack(1)} />
          </SectionTitle>

          <p className="mt-3 text-xs font-semibold text-ink/70">
            Everyone rolls <span className="font-extrabold text-accent">{stackSize}</span> times. Each roll is added
            to your total and written in the next scoop.
          </p>

          <div className="mt-3 flex flex-wrap gap-1">
            {Array.from({ length: stackSize }, (_, i) => (
              <span key={i} className="h-4 w-5 rounded-[50%] border-2 border-ink/40" />
            ))}
          </div>
        </section>

        {/* Color preview */}
        <section className="max-sm:hidden rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<span className="h-3 w-3 rounded-full bg-linear-to-r from-lucky-400 to-gold-400" />} title="Player colors">
            <span />
          </SectionTitle>
          <div className="mt-3 flex flex-wrap gap-2">
            {PLAYER_COLORS.slice(0, playerCount).map((c, i) => (
              <span
                key={i}
                className={`flex items-center gap-1.5 rounded-full ${c.bgSoft} px-2.5 py-1 text-xs font-bold ${c.text}`}
              >
                <span className={`h-3 w-3 rounded-full ${c.bg}`} />
                {names[i]?.trim() || `Player ${i + 1}`}
              </span>
            ))}
          </div>
        </section>

        {/* stays in reach however long the list of players is */}
        <div className="sticky bottom-0 bg-paper py-3 sm:pb-6">
          <button
            onClick={start}
            className="w-full flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-lg font-extrabold text-paper transition-all hover:scale-[1.02] active:scale-95"
          >
            <Play className="h-5 w-5" />
            Start Game
          </button>
        </div>
      </div>
    </div>
  );
}
