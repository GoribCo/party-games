import { memo } from 'react';
import type { Fold as FoldType } from '../logic/types';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { Pawn } from './Pawn';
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
            className={`relative fold-slot flex items-center justify-center rounded-[22%] font-display text-[length:calc(var(--slot)*0.42)] font-bold ${
              slot.filled ? 'bg-white/35' : 'bg-white/80 text-navy'
            }`}
            style={{
              boxShadow: `inset 0 0 0 max(1.5px, calc(var(--slot) * 0.04)) ${color.solid}${slot.filled ? '' : '80'}`,
            }}
          >
            {!slot.filled && <span>{num(slot.value)}</span>}
            {slot.filled && <Pawn label={`${num(slot.value)} ${s.coin}`} fresh={isFresh} color={color.solid} />}
          </div>
        );
      })}
    </div>
  );
}

export const Fold = memo(FoldBase);
