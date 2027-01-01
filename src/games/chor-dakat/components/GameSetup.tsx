import { useState } from 'react';
import { ArrowLeft, Bot, Play, Repeat, Search, Users } from 'lucide-react';
import { SectionTitle, Stepper } from '@/games/shared/setup/SetupControls';
import { NAME_LENGTH, useNames } from '@/games/shared/players/names';
import { RulePicker } from '@/games/shared/setup/SetupScreen';
import { PLAYERS, POINTS, ROLES, ROUND_CHOICES, type GameConfig } from '../logic/engine';
import { useText } from '@/i18n/settings';
import { Button } from '@/games/shared/ui/Button';
import { useTexts } from '../texts';
import { PlayerBadge } from './Chit';

interface GameSetupProps {
  initial: GameConfig;
  onCancel: () => void;
  onStart: (config: GameConfig) => void;
}

export function GameSetup({ initial, onCancel, onStart }: GameSetupProps) {
  const { t } = useText();
  const { s, fill, num, defaultName } = useTexts();
  const [people, setPeople] = useState(() => initial.seats.filter((seat) => seat.kind === 'human').length);
  const [rounds, setRounds] = useState(initial.rounds);
  const [who, setWho] = useState<'turns' | 'chor'>(initial.alwaysChor ? 'chor' : 'turns');
  const [names, setNames] = useNames(initial.seats.map((seat) => (seat.kind === 'human' ? seat.name : '')));

  const start = () => {
    onStart({
      seats: names
        .slice(0, PLAYERS)
        .map((name, i) => (i < people ? { kind: 'human', name: name.trim() } : { kind: 'computer', name: '' })),
      rounds,
      alwaysChor: who === 'chor',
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
            <ArrowLeft className="h-4 w-4" /> {s.back}
          </button>
          <h1 className="font-display text-2xl font-bold text-ink">{s.setup}</h1>
          <span className="w-16" />
        </header>

        <section className="rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<Users className="h-4 w-4" />} title={t('people')}>
            <Stepper
              value={people}
              min={1}
              max={PLAYERS}
              onDec={() => setPeople((n) => n - 1)}
              onInc={() => setPeople((n) => n + 1)}
            />
          </SectionTitle>
          <div className="mt-3 flex flex-col gap-2">
            {names.slice(0, PLAYERS).map((name, i) => (
              <div key={i} className="flex h-11 items-center gap-2">
                <PlayerBadge
                  player={i}
                  name={(i < people && name.trim()) || defaultName(i, i < people ? 'human' : 'computer')}
                  className="h-9 w-9"
                />
                {i < people ? (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
                    maxLength={NAME_LENGTH}
                    aria-label={fill(s.nameOf, { n: i + 1 })}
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
          <SectionTitle icon={<Repeat className="h-4 w-4" />} title={s.rounds} />
          <div role="radiogroup" aria-label={s.rounds} className="mt-3 grid grid-cols-4 gap-2">
            {ROUND_CHOICES.map((n) => (
              <label
                key={n}
                className="grid h-11 cursor-pointer place-items-center rounded-xl border border-line bg-paper text-lg font-extrabold text-ink tabular-nums transition has-checked:border-accent has-checked:bg-accent/15 has-focus-visible:ring-2 has-focus-visible:ring-accent"
              >
                <input
                  type="radio"
                  name="rounds"
                  checked={rounds === n}
                  onChange={() => setRounds(n)}
                  className="sr-only"
                />
                {num(n)}
              </label>
            ))}
          </div>
          <ul className="mt-3 flex flex-wrap justify-between gap-x-3 text-sm font-semibold text-dim">
            {ROLES.map((role) => (
              <li key={role}>
                {s.roles[role]} <b className="text-ink">{num(POINTS[role])}</b>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-tint p-4">
          <SectionTitle icon={<Search className="h-4 w-4" />} title={s.lookFor} />
          <RulePicker label={s.lookFor} value={who} options={s.lookForOptions} onChange={setWho} />
        </section>

        {/* stays in reach on small screens */}
        <div className="sticky bottom-0 bg-paper py-3 sm:pb-6">
          <Button onClick={start} size="large" className="w-full hover:scale-[1.02]">
            <Play className="h-5 w-5" />
            {s.start}
          </Button>
        </div>
      </div>
    </div>
  );
}
