import { useEffect, useRef, useState } from 'react';
import { NumberCard } from './NumberCard';
import './hand-cards.css';

export interface CardFace {
  /** Null shows the back. */
  value: number | null;
  color?: string;
  mark?: React.ReactNode;
  /** Takes the place of the number. */
  picture?: React.ReactNode;
  /** What a screen reader says, when the number alone is not enough. */
  label?: string;
}

interface HandCardsProps {
  cards: CardFace[];
  /** Without it the cards can only be looked at. */
  onPick?: (index: number) => void;
  /** Cards that are chosen now. */
  chosen?: number[];
  /** Cards that cannot be played; they are pale. */
  pale?: (index: number) => boolean;
  /** A card that has just come. */
  fresh?: number | null;
  disabled?: boolean;
  /** The largest width of a card in pixels. */
  largest?: number;
}

const TALL = 1.4;
const GAP = 8;

/** The width with which this many cards fill the room best, and how many are in a row. */
function fit(count: number, width: number, height: number, largest: number): { width: number; columns: number } {
  let best = { width: 0, columns: 1 };
  for (let columns = 1; columns <= count; columns++) {
    const rows = Math.ceil(count / columns);
    const size = Math.min(
      (width - GAP * (columns - 1)) / columns,
      (height - GAP * (rows - 1) - GAP) / rows / TALL,
      largest
    );
    if (size > best.width) best = { width: size, columns };
  }
  return best;
}

/** Any number of cards, as large as the room around them allows. */
export function HandCards({
  cards,
  onPick,
  chosen = [],
  pale,
  fresh = null,
  disabled = false,
  largest = 92,
}: HandCardsProps) {
  const room = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height })
    );
    observer.observe(room.current!);
    return () => observer.disconnect();
  }, []);
  const { width, columns } = fit(cards.length, size.width, size.height, largest);
  return (
    <div ref={room} className="cards-room">
      <ul
        className="cards"
        style={{ '--w': `${Math.floor(width)}px`, maxWidth: columns * (width + GAP) } as React.CSSProperties}
      >
        {cards.map((card, i) => {
          const face = card.picture ? (
            <span className="number-card cards-face">{card.picture}</span>
          ) : (
            <NumberCard value={card.value} color={card.color} mark={card.mark} className="cards-face" />
          );
          const look = `cards-one ${chosen.includes(i) ? 'cards-chosen' : ''} ${pale?.(i) ? 'cards-pale' : ''} ${fresh === i ? 'cards-fresh' : ''}`;
          return (
            <li key={i}>
              {onPick ? (
                <button
                  onClick={() => onPick(i)}
                  disabled={disabled}
                  aria-pressed={chosen.includes(i)}
                  aria-label={card.label}
                  className={look}
                >
                  {face}
                </button>
              ) : (
                <span className={look} role={card.label ? 'img' : undefined} aria-label={card.label}>
                  {face}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
