import { memo } from 'react';
import { Crown, CheckCircle2 } from 'lucide-react';
import type { Player } from '../logic/types';
import { playerColor } from '../logic/constants';
import { Fold } from './Fold';
import { countFilled, totalSlots } from '../logic/engine';

interface PlayerBoardProps {
  player: Player;
  active: boolean;
  freshSlot?: [number, number] | null;
  className?: string;
}

function PlayerBoardBase({ player, active, freshSlot, className = '' }: PlayerBoardProps) {
  const color = playerColor(player.colorIndex);
  const filled = countFilled(player);
  const total = totalSlots(player);
  const done = player.finished;

  return (
    <div
      className={`flex min-h-0 flex-col rounded-2xl border-2 bg-ink/6 p-3 sm:p-4 sideways:p-2 ${className} ${
        active ? `${color.border} ring-2 ${color.ring} shadow-pop` : 'border-ink/15'
      } ${done ? 'opacity-90' : ''}`}
    >
      {!active && (
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${color.bg} text-sm font-extrabold text-white no-select`}>
              {player.name.charAt(0).toUpperCase()}
            </span>
            <span className="truncate text-sm font-extrabold text-ink sm:text-base">{player.name}</span>
            {done && (
              <span className="flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">
                <Crown className="h-3 w-3" /> Done
              </span>
            )}
          </div>
          <span className="shrink-0 text-xs font-bold tabular-nums text-ink/70">
            {filled}/{total}
          </span>
        </div>
      )}

      {/* the slots are as large as the width and the number of folds allow */}
      <div className="fold-area">
        <div role="group" className="folds" style={{ '--folds': player.folds.length } as React.CSSProperties} aria-label={`${player.name}'s board`}>
          {player.folds.map((fold, f) => (
            <Fold key={fold.id} fold={fold} colorIndex={player.colorIndex} freshSlot={freshSlot} foldIndex={f} label={`Fold ${f + 1}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export const PlayerBoard = memo(PlayerBoardBase);

/** Compact summary used in the side rail / overview list. */
function PlayerSummaryBase({
  player,
  active,
  narrow,
}: {
  player: Player;
  active: boolean;
  /** Many players in one row: the name goes under the letter. */
  narrow: boolean;
}) {
  const color = playerColor(player.colorIndex);
  const filled = countFilled(player);
  const total = totalSlots(player);
  const pct = total ? Math.round((filled / total) * 100) : 0;

  return (
    <div
      className={`@container flex items-center gap-2 rounded-xl border px-2.5 py-1.5 transition-all ${narrow ? 'max-sm:flex-col max-sm:gap-0 max-sm:px-0.5 max-sm:py-1 sideways:flex-col sideways:gap-0 sideways:px-0.5 sideways:py-0.5' : ''} ${
        active ? `${color.border} bg-ink/10` : 'border-line bg-tint'
      }`}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${color.bg} text-xs font-extrabold text-white no-select ${narrow ? 'max-sm:hidden sideways:hidden' : ''}`}
      >
        {player.name.charAt(0).toUpperCase()}
      </span>
      <span className="max-w-full min-w-0 flex-1 truncate text-xs font-bold" style={
          narrow
            ? // smaller letters rather than a name cut short
              { color: color.solid, fontSize: `clamp(8px, calc(100cqw / ${player.name.length * 0.6}), 12px)` }
            : undefined
        }>
        {player.name}
      </span>
      {player.finished && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />}
      {!player.finished && <span className="shrink-0 text-[10px] font-bold tabular-nums text-ink/70">{pct}%</span>}
    </div>
  );
}

export const PlayerSummary = memo(PlayerSummaryBase);
