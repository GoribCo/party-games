import { NumberCard } from '@/games/shared/cards/NumberCard';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { SUITS, SuitMark } from '@/games/shared/cards/suits';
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
              <NumberCard
                value={card.number}
                color={SUITS[card.suit].color}
                mark={<SuitMark suit={card.suit} />}
                className="h-full w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** The cards of everybody, one row each, for a card that is called for all. */
export function AllHands({ hands, names, thrown }: { hands: Card[][]; names: string[]; thrown: Card[] }) {
  // with few players there is room for two lines each, so that the cards can be larger
  const most = Math.max(...hands.map((hand) => hand.length));
  const inLine = hands.length < 4 && most > 5 ? 5 : most;
  return (
    <div className="hand-table">
      <div className="hand-room">
        <ul
          className="all-hands"
          style={
            { '--rows': hands.length, '--cols': inLine, '--lines': Math.ceil(most / inLine) } as React.CSSProperties
          }
        >
          {hands.map((hand, p) => (
            <li key={p} aria-label={`${names[p]}: ${hand.map((card) => card.number).join(', ')}`}>
              <span className="all-hands-player" style={{ background: PLAYER_COLORS[p] }} aria-hidden="true" />
              <span className="all-hands-cards">
                {hand.map((card) => (
                  <NumberCard
                    key={card.id}
                    value={card.number}
                    color={SUITS[card.suit].color}
                    mark={<SuitMark suit={card.suit} />}
                    className={`all-hands-card ${thrown.includes(card) ? 'hand-thrown' : ''}`}
                  />
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
