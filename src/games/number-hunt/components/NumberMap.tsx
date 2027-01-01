import { useGameTexts } from '@/games/shared/texts';
import type { Spot } from '../logic/map';
import { TEXTS } from '../texts';

/** Quick on purpose: a tap counts when the finger comes down. A click without a finger comes from the keyboard. */
export const onPress = (action: () => void) => ({
  onPointerDown: action,
  onClick: (e: React.MouseEvent) => {
    if (e.detail === 0) action();
  },
});

interface NumberMapProps {
  map: Spot[];
  found: number[];
  /** The last wrong number, which shakes. */
  wrong: number | null;
  onNumber: (n: number) => void;
}

/** All the numbers, tilted and in different colours. Found ones get a ring. */
export function NumberMap({ map, found, wrong, onNumber }: NumberMapProps) {
  const { num, fill, s } = useGameTexts(TEXTS);
  return (
    <div className="hunt-map">
      <div className="hunt-numbers">
        {map.map(({ n, x, y, tilt }) => (
          <button
            key={n}
            disabled={found.includes(n)}
            aria-label={found.includes(n) ? fill(s.foundNumber, { n }) : num(n)}
            className={`hunt-number hunt-color-${n % 4} ${found.includes(n) ? 'hunt-found' : ''} ${wrong === n ? 'hunt-wrong' : ''}`}
            style={{ left: `${x * 100}%`, top: `${y * 100}%`, rotate: `${tilt}deg` }}
            {...onPress(() => onNumber(n))}
          >
            {num(n)}
          </button>
        ))}
      </div>
    </div>
  );
}
