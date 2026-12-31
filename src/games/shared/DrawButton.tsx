import { Layers2 } from 'lucide-react';
import { MAIN_BUTTON } from './BoardParts';
import { NumberCard } from './NumberCard';
import { useGameTexts } from './texts';

const NONE = { en: {}, bn: {}, es: {}, pt: {}, hi: {} };

interface DrawButtonProps {
  /** The latest cards; null shows the back. */
  cards: (number | null)[];
  color?: string;
  /** A small sign on the card, so that color is not the only difference. */
  mark?: React.ReactNode;
  /** What stands between two cards. */
  between?: React.ReactNode;
  disabled?: boolean;
  onDraw: () => void;
  /** Takes the place of the button while the cards are being played. */
  children?: React.ReactNode;
}

/** The cards just drawn, and the button to draw. */
export function DrawButton({ cards, color, mark, between, disabled, onDraw, children }: DrawButtonProps) {
  const { s } = useGameTexts(NONE);
  return (
    <div className="flex w-full max-w-md items-center justify-center gap-3">
      {cards.map((card, i) => (
        <span key={i} className="contents">
          {i > 0 && between}
          <NumberCard value={card} color={color} mark={mark} className="h-19 w-14 sideways:h-14 sideways:w-10" />
        </span>
      ))}
      {children || (
        <button onClick={onDraw} disabled={disabled} className={MAIN_BUTTON}>
          <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" /> {cards.length > 1 ? s.drawCards : s.drawCard}
        </button>
      )}
    </div>
  );
}
