import { useState } from 'react';
import { Dices } from 'lucide-react';
import { MAIN_BUTTON } from './BoardParts';
import { DiceRollAnimation } from './DiceRollAnimation';
import { rollDice, type DiceFace } from './rollDice';
import { playSound } from './sound';
import { useGameTexts } from './texts';
import { useDelay } from './useDelay';

const NONE = { en: {}, bn: {}, es: {}, pt: {}, hi: {} };
const ROLL_MS = 700;

interface RollButtonProps {
  /** How many dice. */
  dice?: 1 | 2;
  disabled?: boolean;
  /** Only for dice that may not show every number. */
  roll?: () => DiceFace;
  /** Called when the dice have come to rest. */
  onRolled: (values: DiceFace[]) => void;
}

/** One or two dice and the button to roll them. */
export function RollButton({ dice = 1, disabled = false, roll = rollDice, onRolled }: RollButtonProps) {
  const { s } = useGameTexts(NONE);
  const [values, setValues] = useState<DiceFace[]>(() => Array(dice).fill(6));
  const [rolling, setRolling] = useState(false);
  const { run } = useDelay();
  const start = () => {
    const next = values.map(roll);
    playSound('roll');
    setValues(next);
    setRolling(true);
    run(() => {
      setRolling(false);
      onRolled(next);
    }, ROLL_MS);
  };
  return (
    <div className="flex w-full max-w-md items-center gap-3">
      {values.map((value, i) => (
        <DiceRollAnimation key={i} rolling={rolling} value={value} size={48} />
      ))}
      <button onClick={start} disabled={disabled || rolling} className={MAIN_BUTTON}>
        <Dices className="h-5 w-5" aria-hidden="true" /> {s.roll}
      </button>
    </div>
  );
}
