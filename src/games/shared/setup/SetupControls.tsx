import { Minus, Plus } from 'lucide-react';
import { useText } from '@/i18n/settings';
import { COMMON } from '../texts';

export function SectionTitle({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-ink">
        <span className="text-accent">{icon}</span>
        <h2 className="text-base font-extrabold">{title}</h2>
      </div>
      {children}
    </div>
  );
}

interface StepperProps {
  value: number;
  min: number;
  max: number;
  onDec: () => void;
  onInc: () => void;
}

const stepButton =
  'flex h-8 w-8 items-center justify-center rounded-lg bg-ink/10 text-ink transition hover:bg-ink/20 active:scale-90 disabled:opacity-30';

export function Stepper({ value, min, max, onDec, onInc }: StepperProps) {
  const { lang, num } = useText();
  return (
    <div className="flex items-center gap-2">
      <button onClick={onDec} aria-label={COMMON[lang].less} disabled={value <= min} className={stepButton}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-lg font-extrabold tabular-nums text-ink">{num(value)}</span>
      <button onClick={onInc} aria-label={COMMON[lang].more} disabled={value >= max} className={stepButton}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
