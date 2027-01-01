import { memo, useEffect, useState } from 'react';
import { every } from '../clock';
import { Dice } from './Dice';
import { rollDice, type DiceFace } from './rollDice';

interface DiceRollAnimationProps {
  rolling: boolean;
  value: DiceFace;
  size?: number;
}

/** Dice that shuffles through faces while rolling, then settles on the final value. */
function DiceRollAnimationBase({ rolling, value, size = 140 }: DiceRollAnimationProps) {
  const [shuffled, setShuffled] = useState<DiceFace>(value);

  useEffect(() => {
    if (!rolling) return;
    return every(() => setShuffled(rollDice()), 80);
  }, [rolling]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className={rolling ? 'animate-shake' : ''} style={{ width: size, height: size }}>
        <Dice value={rolling ? shuffled : value} rolling={rolling} size={size} />
      </div>
    </div>
  );
}

export const DiceRollAnimation = memo(DiceRollAnimationBase);
