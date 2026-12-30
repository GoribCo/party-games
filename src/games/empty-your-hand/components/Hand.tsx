import { NumberCard } from '../../shared/NumberCard';
import { SUITS, SuitMark } from '../../shared/suits';
import type { Card } from '../logic/engine';

interface HandProps {
  cards: Card[];
  /** Cards that are being thrown away, and the one that has just been drawn. */
  thrown: Card[];
  drawn: Card | null;
  label: string;
}

/** The cards of one player, open for everybody. */
export function Hand({ cards, thrown, drawn, label }: HandProps) {
  return (
    <div className="hand-table">
      <div className="hand-room">
        <ul className="hand-cards" data-many={cards.length > 6 || undefined} aria-label={label}>
          {cards.map((card) => (
            <li key={card.id} className={thrown.includes(card) ? 'hand-thrown' : card === drawn ? 'hand-drawn' : ''}>
              <NumberCard value={card.number} color={SUITS[card.suit].color} mark={<SuitMark suit={card.suit} />} className="h-full w-full" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
