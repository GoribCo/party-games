import { Minus, Plus } from 'lucide-react';

export function SectionTitle({ icon, title, children }: { icon: React.ReactNode; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 text-white">
        <span className="text-gold-300">{icon}</span>
        <h2 className="text-sm font-extrabold uppercase tracking-wide">{title}</h2>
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
  'flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20 active:scale-90 disabled:opacity-30';

export function Stepper({ value, min, max, onDec, onInc }: StepperProps) {
  return (
    <div className="flex items-center gap-2">
      <button onClick={onDec} aria-label="Decrease" disabled={value <= min} className={stepButton}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-8 text-center text-lg font-extrabold tabular-nums text-white">{value}</span>
      <button onClick={onInc} aria-label="Increase" disabled={value >= max} className={stepButton}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
