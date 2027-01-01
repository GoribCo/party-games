import { useState } from 'react';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { MIDDLE, movesOf, RING, type Game, type Move, type Place, type Player } from '../logic/engine';
import { TEXTS } from '../texts';

const at = (place: Place): [x: number, y: number] => {
  if (place === MIDDLE) return [0, 0];
  const angle = (place / RING) * 2 * Math.PI;
  return [40 * Math.sin(angle), -40 * Math.cos(angle)];
};
const press = (act: () => void) => ({
  onClick: act,
  onKeyDown: (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') act();
  },
});

interface CircleProps {
  game: Game;
  names: string[];
  /** Absent while nobody may move. */
  onMove?: (move: Move) => void;
}

/** Eight places in a circle, joined with each other and with the middle. */
export function Circle({ game, names, onMove }: CircleProps) {
  const { s, fill } = useGameTexts(TEXTS);
  const moves = onMove ? movesOf(game) : [];
  const [picked, setPicked] = useState<{ move: number; piece: number } | null>(null);
  const movable = [...new Set(moves.map((m) => m.piece))];
  // a choice counts only for the move it was made in; with one piece able to move there is nothing to choose
  const piece =
    picked?.move === game.moves && movable.includes(picked.piece)
      ? picked.piece
      : movable.length === 1
        ? movable[0]
        : null;

  return (
    <div className="board-table">
      <svg viewBox="-54 -54 108 108" className="h-full w-full select-none">
        <circle r="40" className="jump-line" />
        {[0, 1, 2, 3].map((place) => {
          const [x, y] = at(place);
          return <path key={place} d={`M${x} ${y}L${-x} ${-y}`} className="jump-line" />;
        })}
        {Array.from({ length: RING + 1 }, (_, place) => (
          <circle key={place} cx={at(place)[0]} cy={at(place)[1]} r="4.5" className="jump-place" />
        ))}
        {([0, 1] as Player[]).map((player) =>
          game.pieces[player].map((place, i) => {
            const mine = player === game.turn && movable.includes(i);
            // a taken piece fades out in the middle
            const [x, y] = at(place ?? MIDDLE);
            return (
              <g
                key={`${player}-${i}`}
                className={`jump-piece ${place === null ? 'jump-taken' : ''} ${mine ? 'jump-movable' : ''} ${mine && piece === i ? 'jump-picked' : ''}`}
                style={{ transform: `translate(${x}px, ${y}px)` }}
                role={mine ? 'button' : undefined}
                tabIndex={mine ? 0 : undefined}
                aria-pressed={mine ? piece === i : undefined}
                aria-label={place === null ? undefined : fill(s.pieceOn, { name: names[player], n: place + 1 })}
                aria-hidden={place === null || undefined}
                {...(mine && press(() => setPicked({ move: game.moves, piece: i })))}
              >
                <circle r="9" fill={PLAYER_COLORS[player]} />
                {/* a ring for one player and a dot for the other, so colour is not the only sign */}
                {player === 0 ? (
                  <circle r="4.2" fill="none" stroke="#fff" strokeWidth="1.8" />
                ) : (
                  <circle r="2.8" fill="#fff" />
                )}
              </g>
            );
          })
        )}
        {moves
          .filter((m) => m.piece === piece)
          .map((m) => (
            <circle
              key={m.to}
              cx={at(m.to)[0]}
              cy={at(m.to)[1]}
              r="8"
              className="jump-target"
              role="button"
              tabIndex={0}
              aria-label={fill(s.moveTo, { n: m.to + 1 })}
              {...press(() => onMove?.(m))}
            />
          ))}
      </svg>
    </div>
  );
}
