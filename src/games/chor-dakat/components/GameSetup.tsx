import { useState } from 'react';
import { ArrowLeft, Bot, Play, Repeat, Users } from 'lucide-react';
import { SectionTitle, Stepper } from '../../shared/SetupControls';
import { defaultName, PLAYERS, POINTS, ROLES, ROUND_CHOICES, type GameConfig } from '../logic/engine';
import { PlayerBadge, ROLE_LOOK } from './Chit';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const [people, setPeople] = useState(() => initial.seats.filter((s) => s.kind === 'human').length);
  const [rounds, setRounds] = useState(initial.rounds);
  // names left at their default stay empty, so the field shows them as a hint
  const [names, setNames] = useState(() => initial.seats.map((s, i) => (s.kind === 'computer' || s.name === defaultName(i, 'human') ? '' : s.name)));

  const start = () => {
    onStart({
      seats: names.map((name, i) => {
        const kind = i < people ? 'human' : 'computer';
        return { kind, name: (kind === 'human' && name.trim()) || defaultName(i, kind) };
      }),
      rounds,
    });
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

        <section className="rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<Users className="h-4 w-4" />} title="People">
            <Stepper value={people} min={1} max={PLAYERS} onDec={() => setPeople((n) => n - 1)} onInc={() => setPeople((n) => n + 1)} />
          </SectionTitle>
          <div className="mt-3 flex flex-col gap-2">
            {names.map((name, i) => (
              <div key={i} className="flex h-11 items-center gap-2">
                <PlayerBadge player={i} name={(i < people && name.trim()) || defaultName(i, i < people ? 'human' : 'computer')} className="h-9 w-9" />
                {i < people ? (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setNames((all) => all.map((n, j) => (j === i ? e.target.value : n)))}
                    maxLength={14}
                    aria-label={`Name of player ${i + 1}`}
                    placeholder={defaultName(i, 'human')}
                    className="w-full min-w-0 rounded-xl border border-ink/25 bg-paper px-3 py-2 text-base font-semibold text-ink outline-none transition placeholder:text-ink/70 focus:border-accent"
                  />
                ) : (
                  <span className="flex items-center gap-2 px-3 font-semibold text-dim">
                    <Bot className="h-4 w-4" aria-hidden="true" /> {defaultName(i, 'computer')}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<Repeat className="h-4 w-4" />} title="Rounds" />
          <div role="radiogroup" aria-label="Rounds" className="mt-3 grid grid-cols-4 gap-2">
            {ROUND_CHOICES.map((n) => (
              <label
                key={n}
                className="grid h-11 cursor-pointer place-items-center rounded-xl border border-line bg-paper text-lg font-extrabold text-ink tabular-nums transition has-checked:border-accent has-checked:bg-accent/15 has-focus-visible:ring-2 has-focus-visible:ring-accent"
              >
                <input type="radio" name="rounds" checked={rounds === n} onChange={() => setRounds(n)} className="sr-only" />
                {n}
              </label>
            ))}
          </div>
          <ul className="mt-3 flex flex-wrap justify-between gap-x-3 text-sm font-semibold text-dim">
            {ROLES.map((role) => (
              <li key={role}>
                {ROLE_LOOK[role].name} <b className="text-ink">{POINTS[role]}</b>
              </li>
            ))}
          </ul>
        </section>

        {/* stays in reach on small screens */}
        <div className="sticky bottom-0 bg-paper py-3 sm:pb-6">
          <button
            onClick={start}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-lg font-extrabold text-paper transition-all hover:scale-[1.02] active:scale-95"
          >
            <Play className="h-5 w-5" />
            Start Game
          </button>
        </div>
      </div>
    </div>
  );
}
