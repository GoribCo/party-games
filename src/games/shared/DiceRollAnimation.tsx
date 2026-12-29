import { memo, useEffect, useState } from 'react';
import { Dices } from 'lucide-react';
import { Dice } from './Dice';
import { rollDice, type DiceFace } from './rollDice';

interface DiceRollAnimationProps {
  rolling: boolean;
  value: DiceFace;
  size?: number;
  showLabel?: boolean;
}

/** Dice that shuffles through faces while rolling, then settles on the final value. */
function DiceRollAnimationBase({ rolling, value, size = 140, showLabel = true }: DiceRollAnimationProps) {
  const [shuffled, setShuffled] = useState<DiceFace>(value);

  useEffect(() => {
    if (!rolling) return;
    const interval = window.setInterval(() => setShuffled(rollDice()), 80);
    return () => window.clearInterval(interval);
  }, [rolling]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className={rolling ? 'animate-shake' : ''} style={{ width: size, height: size }}>
        <Dice value={rolling ? shuffled : value} rolling={rolling} size={size} />
      </div>
      {showLabel && (
        <div className="flex items-center gap-2 text-sm font-semibold text-white/70">
          <Dices className="h-4 w-4" />
          <span>{rolling ? 'Rolling…' : `Showing ${value}`}</span>
        </div>
      )}
    </div>
  );
}

export const DiceRollAnimation = memo(DiceRollAnimationBase);
