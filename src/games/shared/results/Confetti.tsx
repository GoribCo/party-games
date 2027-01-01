import { useState } from 'react';

const COLORS = ['#f43f6a', '#229c6a', '#efad1f', '#0ea5e9', '#8b5cf6', '#f59e0b'];

/** Lightweight CSS confetti. Each piece falls once and ends below the screen. */
export function Confetti({ count = 80 }: { count?: number }) {
  const [pieces] = useState(() =>
    Array.from({ length: count }, (_, id) => ({
      id,
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      duration: 2.5 + Math.random() * 2.5,
      size: 6 + Math.random() * 8,
      color: COLORS[id % COLORS.length],
      round: Math.random() > 0.5,
    }))
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 animate-confetti"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * (p.round ? 1 : 1.6),
            background: p.color,
            borderRadius: p.round ? '50%' : '2px',
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
