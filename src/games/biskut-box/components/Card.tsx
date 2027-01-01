import { useRef, useState } from 'react';
import { CardFace } from './CardFace';
import { CookieShape } from './Cookie';

function CardBack() {
  return (
    <svg viewBox="0 0 60 84" className="block w-full" aria-hidden="true">
      <rect x={0.5} y={0.5} width={59} height={83} rx={5} fill="#fff" stroke="#c9c2b4" strokeWidth={0.6} />
      <rect x={4} y={4} width={52} height={76} rx={3} fill="#8fbbdc" />
      <rect x={6.5} y={6.5} width={47} height={71} rx={2} fill="none" stroke="#ffffff" strokeWidth={0.7} />
      {[17, 42, 67].map((y, r) =>
        (r === 1 ? [30] : [18, 42]).map((x) => (
          <g key={`${x},${y}`} transform={`translate(${x} ${y}) scale(${r === 1 ? 1.35 : 0.8})`}>
            <CookieShape bitten={r === 1} />
          </g>
        ))
      )}
    </svg>
  );
}

interface FlipCardProps {
  /** The number once the card is turned over, null while it lies face down. */
  value: number | null;
  canFlip: boolean;
  /** Called when the card passes halfway, so nobody can peek and put it back. */
  onFlip: () => void;
  label: string;
  /** Shows more cards underneath. */
  stack?: boolean;
  className?: string;
}

/** Fingers move less than this on a tap. */
const TAP = 8;

/**
 * A card with a real front and back. Drag it sideways and it turns with the finger; let go early and
 * it falls back. A tap or Enter turns it over in one go. Give it a new key for the next card.
 */
export function FlipCard({ value, canFlip, onFlip, label, stack = false, className = '' }: FlipCardProps) {
  const startX = useRef<number | null>(null);
  const [angle, setAngle] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [side, setSide] = useState(1); // turns over to the right (1) or to the left (-1)
  const up = value !== null;

  const turn = (direction: number) => {
    startX.current = null;
    setDragging(false);
    setAngle(0);
    setSide(direction);
    onFlip();
  };

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startX.current === null || !canFlip) return;
    const dx = e.clientX - startX.current;
    if (!dragging && Math.abs(dx) < TAP) return;
    // dragging one card width turns it halfway
    const next = (dx / e.currentTarget.offsetWidth) * 90;
    if (Math.abs(next) >= 90) turn(Math.sign(next));
    else {
      setDragging(true);
      setAngle(next);
    }
  };
  const letGo = () => {
    startX.current = null;
    setDragging(false);
    setAngle(0);
  };

  return (
    <button
      type="button"
      disabled={!canFlip}
      aria-label={label}
      className={`flip-card relative block no-select ${canFlip ? 'cursor-grab' : ''} ${className}`}
      style={{ touchAction: 'none' }}
      onPointerDown={(e) => {
        if (!canFlip) return;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        startX.current = e.clientX;
      }}
      onPointerMove={onMove}
      onPointerUp={() => {
        if (startX.current === null) return;
        if (dragging) letGo();
        else turn(1);
      }}
      onPointerCancel={letGo}
      onClick={(e) => {
        // keyboard and screen readers; taps are handled on pointer up
        if (e.detail === 0 && canFlip) turn(1);
      }}
    >
      {stack &&
        [3, 2, 1].map((n) => (
          <span
            key={n}
            className="absolute inset-0"
            style={{ transform: `translate(${n * 1.5}px, ${n * 2}px)` }}
            aria-hidden="true"
          >
            <CardBack />
          </span>
        ))}
      <span className={`relative block ${up ? 'card-lift' : ''}`}>
        <span
          className={`flip-inner relative block ${dragging ? 'is-dragging' : ''}`}
          style={{ transform: `rotateY(${up ? side * 180 : angle}deg)` }}
        >
          <span className="flip-side block">
            <CardBack />
          </span>
          <span className="flip-side flip-front absolute inset-0 block">{up && <CardFace value={value} />}</span>
        </span>
      </span>
    </button>
  );
}
