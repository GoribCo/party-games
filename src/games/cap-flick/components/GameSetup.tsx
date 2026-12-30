import { ArrowLeft, Play, Users, Target } from 'lucide-react';
import { useState } from 'react';
import { SectionTitle, Stepper } from '../../shared/SetupControls';
import type { GameConfig } from '../logic/types';
import { MAX_PLAYERS, MAX_TARGET, MIN_PLAYERS, MIN_TARGET, playerColor } from '../logic/constants';
import { useText } from '@/i18n/settings';
import { useGameTexts } from '../../shared/texts';
import { TEXTS } from '../texts';
import { clamp } from '../logic/engine';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { t } = useText();
  const { s, fill, num } = useGameTexts(TEXTS);
  const [playerCount, setPlayerCount] = useState(initial.playerNames.length);
  const [targetScore, setTargetScore] = useState(initial.targetScore);
  const [names, setNames] = useState<string[]>(() =>
    Array.from({ length: MAX_PLAYERS }, (_, i) => initial.playerNames[i] ?? '')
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
    const playerNames = names.slice(0, playerCount).map((n) => n.trim());
    onStart({ playerNames, targetScore });
  };

  return (
    <div className="min-h-(--screen) bg-paper px-4 pt-4 sm:pt-6">
      <div className="mx-auto flex max-w-lg flex-col gap-3 sm:gap-5">
        <header className="flex items-center justify-between">
          <button
            onClick={onCancel}
            className="flex items-center gap-1.5 rounded-xl bg-ink/10 px-3 py-2 text-sm font-bold text-ink transition hover:bg-ink/20 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" /> {s.back}
          </button>
          <h1 className="font-display text-2xl font-bold text-ink">{s.setup}</h1>
          <span className="w-16" />
        </header>

        {/* Players */}
        <section className="rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<Users className="h-4 w-4" />} title={t('people')}>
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
                    {num(i + 1)}
                  </span>
                  <input
                    type="text"
                    value={names[i]}
                    onChange={(e) => updateName(i, e.target.value)}
                    maxLength={14}
                    aria-label={fill(s.nameOf, { n: i + 1 })}
                    placeholder={s.colorNames[i]}
                    className="w-full rounded-xl border border-ink/25 bg-paper px-3 py-2 text-sm font-semibold text-ink placeholder:text-ink/70 outline-none transition focus:border-accent"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Score circles */}
        <section className="rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<Target className="h-4 w-4" />} title={s.circles}>
            <Stepper value={targetScore} min={MIN_TARGET} max={MAX_TARGET} onDec={() => adjustTarget(-1)} onInc={() => adjustTarget(1)} />
          </SectionTitle>

          <p className="mt-3 text-xs font-semibold text-ink/70">
            {fill(s.circlesText, { n: targetScore })}
          </p>

          <div className="mt-3 flex flex-wrap gap-1">
            {Array.from({ length: targetScore }, (_, i) => (
              <span key={i} className="h-4 w-4 rounded-full border-2 border-ink/40" />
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
            {s.start}
          </button>
        </div>
      </div>
    </div>
  );
}
