import { memo } from 'react';

interface CoinProps {
  label: string;
  /** highlight as freshly placed */
  fresh?: boolean;
  color: string;
}

/** A glossy token that fills most of its slot. */
function CoinBase({ label, fresh = false, color }: CoinProps) {
  return (
    <span
      role="img"
      aria-label={label}
      className={`relative h-[82%] w-[82%] rounded-full no-select ${fresh ? 'animate-popIn' : ''}`}
      style={{
        background: `radial-gradient(circle at 35% 28%, #ffffff 0%, ${color} 55%, rgba(0,0,0,0.35) 100%)`,
        boxShadow: 'inset 0 -3px 4px rgba(0,0,0,0.35), inset 0 3px 3px rgba(255,255,255,0.6), 0 2px 4px rgba(0,0,0,0.2)',
      }}
    >
      <span className="absolute inset-[18%] rounded-full border-[1.5px] border-white/55" />
      <span className="absolute top-[16%] left-[22%] h-[18%] w-[28%] rounded-full bg-white/70 blur-[1px]" />
    </span>
  );
}

export const Coin = memo(CoinBase);
