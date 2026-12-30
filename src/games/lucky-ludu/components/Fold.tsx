import { memo } from 'react';
import type { Fold as FoldType } from '../logic/types';
import { useGameTexts } from '../../shared/texts';
import { TEXTS } from '../texts';
import { Coin } from './Coin';
import { playerColor } from '../logic/constants';

interface FoldProps {
  fold: FoldType;
  colorIndex: number;
  /** [foldIndex, slotIndex] freshly placed, to animate */
  freshSlot?: [number, number] | null;
  foldIndex: number;
  label?: string;
}

function FoldBase({ fold, colorIndex, freshSlot, foldIndex, label }: FoldProps) {
  const { s, num } = useGameTexts(TEXTS);
  const color = playerColor(colorIndex);
  return (
    <div role="group" aria-label={label} className="contents">
      {fold.slots.map((slot, i) => {
        const isFresh = freshSlot?.[0] === foldIndex && freshSlot?.[1] === i;
        return (
          <div
            key={i}
            className={`relative flex aspect-square items-center justify-center rounded-[22%] border-2 text-[length:calc(var(--slot)*0.42)] font-extrabold ${
              slot.filled ? `${color.border} bg-ink/10 text-transparent` : 'border-ink/20 bg-ink/6 text-ink/70'
            }`}
          >
            {!slot.filled && <span>{num(slot.value)}</span>}
            {slot.filled && <Coin label={`${num(slot.value)} ${s.coin}`} fresh={isFresh} color={color.solid} />}
          </div>
        );
      })}
    </div>
  );
}

export const Fold = memo(FoldBase);
