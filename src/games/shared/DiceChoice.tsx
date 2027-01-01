import { MAIN_BUTTON } from './BoardParts';
import { Dice } from './Dice';
import type { DiceFace } from './rollDice';

interface DiceChoiceProps {
  dice: DiceFace[];
  /** What the button does, for people who listen to the screen. */
  label: (value: DiceFace) => string;
  onChoose: (value: DiceFace) => void;
}

/** After a roll of two dice: the player takes one of them. */
export function DiceChoice({ dice, label, onChoose }: DiceChoiceProps) {
  return (
    <div className="flex w-full max-w-md gap-3">
      {dice.map((value, i) => (
        <button key={i} onClick={() => onChoose(value)} aria-label={label(value)} className={MAIN_BUTTON}>
          <Dice value={value} rolling={false} size={40} />
        </button>
      ))}
    </div>
  );
}
