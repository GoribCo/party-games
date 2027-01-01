import { Bot } from 'lucide-react';
import type { Player, Seat } from '../logic/types';
import { playerStyle } from '../logic/constants';
import { nameWidth, useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { CookieIcon } from './Cookie';
import { MarkBadge } from './Mark';

interface ScoreBarProps {
  seats: Seat[];
  scores: number[];
  /** The player whose turn it is, null when the game is over. */
  active: Player | null;
}

export function ScoreBar({ seats, scores, active }: ScoreBarProps) {
  const { s, num } = useGameTexts(TEXTS);
  return (
    <ul className="grid gap-2" style={{ gridTemplateColumns: `repeat(${seats.length}, minmax(0, 1fr))` }}>
      {seats.map((seat, i) => (
        <li
          key={i}
          data-score={i}
          aria-current={i === active || undefined}
          className={`@container flex flex-col items-center rounded-2xl border px-1 py-1.5 transition-colors ${
            i === active ? 'border-accent bg-accent/10 name-glow' : 'border-line bg-tint'
          }`}
        >
          <span
            className="flex w-full items-center justify-center gap-1 text-sm font-bold"
            style={{ color: playerStyle(i).name }}
          >
            {seat.kind !== 'human' && <Bot className="h-3 w-3 shrink-0" aria-label={s.computer} />}
            {/* smaller letters rather than a name cut short */}
            <span
              className="truncate"
              style={{
                fontSize: `clamp(8px, calc((100cqw - ${seat.kind === 'human' ? 0 : 16}px) / ${nameWidth(seat.name, 0.66)}), 14px)`,
              }}
            >
              {seat.name}
            </span>
          </span>
          <span className="mt-0.5 flex items-center gap-1.5">
            <MarkBadge player={i} className="h-6 w-6" />
            <span key={scores[i]} className="animate-floatUp font-hand text-2xl leading-none text-ink tabular-nums">
              {num(scores[i])}
            </span>
            <CookieIcon className="h-4 w-4" />
          </span>
        </li>
      ))}
    </ul>
  );
}
