import { ArrowLeft, Play, Users } from 'lucide-react';
import { useText } from '@/i18n/settings';
import { NAME_LENGTH } from '../players/names';
import { SectionTitle, Stepper } from './SetupControls';
import { COMMON } from '../texts';
import { Button } from '../ui/Button';

interface SetupScreenProps {
  onBack: () => void;
  onStart: () => void;
  children: React.ReactNode;
}

/** The screen before a game, with the start button always in reach. */
export function SetupScreen({ onBack, onStart, children }: SetupScreenProps) {
  const { lang } = useText();
  const s = COMMON[lang];
  return (
    <div className="min-h-(--screen) bg-paper px-4 pt-4 sm:pt-6">
      <div className="mx-auto flex max-w-lg animate-rise flex-col gap-3 sm:gap-5">
        <header className="flex items-center justify-between gap-2">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 rounded-xl bg-ink/10 px-3 py-2 text-sm font-bold text-ink transition hover:bg-ink/20 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" /> {s.back}
          </button>
          <h1 className="font-display text-2xl font-bold text-ink">{s.setup}</h1>
          <span className="w-16 max-sm:w-8" />
        </header>
        {children}
        <div className="sticky bottom-0 bg-paper py-3 sm:pb-6">
          <Button onClick={onStart} size="large" className="w-full hover:scale-[1.02]">
            <Play className="h-5 w-5" /> {s.start}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function SetupSection({
  icon,
  title,
  side,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  side?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-tint p-4">
      <SectionTitle icon={icon} title={title}>
        {side}
      </SectionTitle>
      {children}
    </section>
  );
}

interface PlayerNamesProps {
  count: number;
  min: number;
  max: number;
  onCount: (count: number) => void;
  /** One for every possible player. */
  names: string[];
  onNames: (names: string[]) => void;
  /** The name a player gets who types none. */
  unnamed: (player: number) => string;
  /** The player's colour, as a class or as a CSS colour. */
  colorClass?: (player: number) => string;
  color?: (player: number) => string;
  /** A line under the names. */
  note?: string;
}

/** How many people play, and their names. */
export function PlayerNames({
  count,
  min,
  max,
  onCount,
  names,
  onNames,
  unnamed,
  colorClass,
  color,
  note,
}: PlayerNamesProps) {
  const { t, lang, num } = useText();
  return (
    <SetupSection
      icon={<Users className="h-4 w-4" />}
      title={t('people')}
      side={
        <Stepper value={count} min={min} max={max} onDec={() => onCount(count - 1)} onInc={() => onCount(count + 1)} />
      }
    >
      <div className="mt-3 flex flex-col gap-2">
        {names.slice(0, count).map((name, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white no-select ${colorClass?.(i) ?? ''}`}
              style={{ background: color?.(i) }}
            >
              {num(i + 1)}
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => onNames(names.map((n, j) => (j === i ? e.target.value : n)))}
              maxLength={NAME_LENGTH}
              aria-label={COMMON[lang].nameOf.replace('{n}', num(i + 1))}
              placeholder={unnamed(i)}
              className="w-full min-w-0 rounded-xl border border-ink/25 bg-paper px-3 py-2 text-base font-semibold text-ink outline-none transition placeholder:text-ink/70 focus:border-accent"
            />
          </div>
        ))}
      </div>
      {note && <p className="mt-2 text-sm font-semibold text-dim">{note}</p>}
    </SetupSection>
  );
}

/** The look of one choice of several; put a radio button inside. */
export const OPTION =
  'cursor-pointer rounded-xl border border-line bg-paper text-ink transition has-checked:border-accent has-checked:bg-accent/12 has-focus-visible:ring-2 has-focus-visible:ring-accent';

interface PickProps<K extends string> {
  label: string;
  value: K;
  options: Record<K, { title: string; text: string }>;
  onChange: (value: K) => void;
}

/** The ways to play one game, each with a line that says what is different. */
export function RulePicker<K extends string>({ label, value, options, onChange }: PickProps<K>) {
  return (
    <div role="radiogroup" aria-label={label} className="mt-3 grid gap-2">
      {(Object.keys(options) as K[]).map((key) => (
        <label key={key} className={`${OPTION} px-3.5 py-2.5`}>
          <input type="radio" name={label} checked={value === key} onChange={() => onChange(key)} className="sr-only" />
          <span className="block font-extrabold">{options[key].title}</span>
          <span className="block text-sm leading-snug font-semibold text-dim">{options[key].text}</span>
        </label>
      ))}
    </div>
  );
}

/** A few short values side by side, such as 5, 10 or 15 rounds. */
export function ValuePicker({
  label,
  value,
  options,
  show,
  onChange,
}: {
  label: string;
  value: number;
  options: readonly number[];
  show: (n: number) => string;
  onChange: (n: number) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="mt-3 grid auto-cols-fr grid-flow-col gap-2">
      {options.map((n) => (
        <label key={n} className={`${OPTION} grid h-11 place-items-center text-lg font-extrabold tabular-nums`}>
          <input type="radio" name={label} checked={value === n} onChange={() => onChange(n)} className="sr-only" />
          {show(n)}
        </label>
      ))}
    </div>
  );
}
