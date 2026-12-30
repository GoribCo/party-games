import { memo } from 'react';
import type { Player } from '../logic/types';
import { playerColor } from '../logic/constants';
import { useGameTexts } from '../../shared/texts';
import { TEXTS } from '../texts';
import { currentTotal } from '../logic/engine';

interface TurnIndicatorProps {
  player: Player;
  stackSize: number;
  turnNumber: number;
  rolling: boolean;
}

function TurnIndicatorBase({ player, stackSize, turnNumber, rolling }: TurnIndicatorProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const color = playerColor(player.colorIndex);
  const filled = player.scoops.length;

  return (
    <div
      key={player.id}
      className={`flex items-center gap-3 rounded-2xl bg-linear-to-r ${color.gradient} px-3 py-2 text-white sideways:col-start-2 sideways:py-1.5 animate-bannerIn`}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/25 text-lg font-extrabold no-select">
        {player.name.charAt(0).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-base font-extrabold sm:text-lg">
          {rolling ? s.rolling : fill(s.turn, { name: player.name })}
        </div>
        <div className="text-xs font-bold text-white">
          {fill(s.progress, { n: Math.min(filled + 1, stackSize), total: stackSize, round: turnNumber })}
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end">
        <span className="text-[10px] font-bold text-white">{s.total}</span>
        <span className="font-hand text-3xl leading-none tabular-nums">{num(currentTotal(player))}</span>
      </div>
    </div>
  );
}

export const TurnIndicator = memo(TurnIndicatorBase);
