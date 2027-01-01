import { useText } from '@/i18n/settings';

interface NumberCardProps {
  /** Null shows the back. */
  value: number | null;
  color?: string;
  /** A small sign in the corner, so that colour is not the only difference. */
  mark?: React.ReactNode;
  className?: string;
}

/** A number card of our own design. */
export function NumberCard({ value, color = '#1f5fd0', mark, className = 'h-20 w-14' }: NumberCardProps) {
  const { num } = useText();
  return (
    <span
      className={`number-card ${className}`}
      style={{ '--card': color } as React.CSSProperties}
      data-back={value === null || undefined}
    >
      {value !== null && mark && <span className="number-card-mark">{mark}</span>}
      {value !== null && (
        <span key={value} className="number-card-value">
          {num(value)}
        </span>
      )}
    </span>
  );
}
