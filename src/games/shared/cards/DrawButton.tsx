import { Layers2 } from 'lucide-react';
import { NumberCard } from './NumberCard';
import { useCommonTexts } from '../texts';
import { Button } from '../ui/Button';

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
  const { s } = useCommonTexts();
  return (
    <div className="flex w-full max-w-md items-center justify-center gap-3">
      {cards.map((card, i) => (
        <span key={i} className="contents">
          {i > 0 && between}
          <NumberCard value={card} color={color} mark={mark} className="h-19 w-14 sideways:h-14 sideways:w-10" />
        </span>
      ))}
      {children || (
        <Button onClick={onDraw} disabled={disabled} wide>
          <Layers2 className="h-5 w-5 shrink-0" aria-hidden="true" /> {cards.length > 1 ? s.drawCards : s.drawCard}
        </Button>
      )}
    </div>
  );
}
