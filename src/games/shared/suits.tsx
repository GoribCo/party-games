/** The four colours of cards, each with a shape of its own. */
export const SUITS = [
  { color: '#1f5fd0', shape: <circle cx="12" cy="12" r="9.5" /> },
  { color: '#157d62', shape: <path d="M12 2.5 22.5 21h-21z" /> },
  { color: '#a8690a', shape: <rect x="3" y="3" width="18" height="18" rx="2.5" /> },
  { color: '#c0392b', shape: <path d="M12 1 22 12 12 23 2 12z" /> },
] as const;

export function SuitMark({ suit, className }: { suit: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={SUITS[suit].color} aria-hidden="true">
      {SUITS[suit].shape}
    </svg>
  );
}
