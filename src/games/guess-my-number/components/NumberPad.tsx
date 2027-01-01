import { useState } from 'react';
import { Check, Delete } from 'lucide-react';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';

interface NumberPadProps {
  digits: number;
  color: string;
  /** What the button does with the number. */
  action: string;
  onDone: (number: string) => void;
}

/** Places for the digits, and the keys to fill them. A digit that is in the number already cannot be used again. */
export function NumberPad({ digits, color, action, onDone }: NumberPadProps) {
  const { s, num, fill } = useGameTexts(TEXTS);
  const [number, setNumber] = useState('');
  const full = number.length === digits;
  return (
    <div className="mx-auto grid w-full max-w-sm gap-2.5 sideways:gap-2">
      <div
        className="flex justify-center gap-2"
        role="img"
        aria-label={number ? [...number].map((d) => num(+d)).join(' ') : s.empty}
      >
        {Array.from({ length: digits }, (_, i) => (
          <span key={i} className="guess-slot" style={i === number.length ? { borderColor: color } : undefined}>
            {number[i] && num(+number[i])}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-6 gap-1.5">
        {[1, 2, 3, 4, 5].map((d) => key(d))}
        <button
          onClick={() => setNumber(number.slice(0, -1))}
          disabled={!number}
          aria-label={s.erase}
          className="guess-key row-span-2 h-auto"
        >
          <Delete className="h-5 w-5" aria-hidden="true" />
        </button>
        {[6, 7, 8, 9, 0].map((d) => key(d))}
      </div>
      <button
        disabled={!full}
        onClick={() => {
          onDone(number);
          setNumber('');
        }}
        className="flex items-center justify-center gap-2 rounded-full px-6 py-3 text-lg font-extrabold text-white transition active:scale-95 disabled:opacity-40 sideways:py-2"
        style={{ background: color }}
      >
        <Check className="h-5 w-5 shrink-0" aria-hidden="true" /> {action}
      </button>
    </div>
  );

  function key(d: number) {
    return (
      <button
        key={d}
        onClick={() => setNumber(number + d)}
        disabled={full || number.includes(String(d))}
        aria-label={fill(s.digit, { n: d })}
        className="guess-key"
      >
        {num(d)}
      </button>
    );
  }
}
