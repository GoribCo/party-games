import { BoardLayout } from '@/games/shared/board/BoardLayout';
import type { PlayProps } from '@/games/shared/flow/GameFlow';
import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { RollButton } from '@/games/shared/dice/RollButton';
import { playSound, vibrate } from '@/games/shared/sound';
import { useGameTexts } from '@/games/shared/texts';
import { useLag } from '@/games/shared/hooks/useLag';
import { byWinners, useKept } from '@/games/shared/flow/useKept';
import type { GameConfig } from '../logic/engine';
import { newStar, openFields, rollStar } from '../logic/star';
import { TEXTS } from '../texts';

const RADIUS = 7.6;
/** The fields of a road go half way round the star; the second road is the first one turned round. */
const at = (player: number, field: number) => {
  const angle = ((112 + field * 27.2 + player * 180) * Math.PI) / 180;
  return { x: 50 + Math.cos(angle) * 40, y: 50 + Math.sin(angle) * 40 };
};

export function StarGame({ names, first, onAgain, onHome, onQuit }: PlayProps<GameConfig>) {
  const { s, fill, num, count, winTitle } = useGameTexts(TEXTS);
  const [game, setGame] = useKept(() => newStar(first), byWinners);
  const { roads, crossed, last, winners } = game;
  const over = winners.length > 0;
  const shown = useLag(game.turn, 800);

  const roll = (value: number) => {
    const next = rollStar(game, value);
    playSound(next.winners.length > 0 ? 'win' : next.last!.field === null ? 'bad' : 'good');
    vibrate(25);
    setGame(next);
  };
  const news = over
    ? s.reached
    : last
      ? fill(last.field === null ? s.numberGone : s.numberOut, { name: names[last.player], n: last.value })
      : s.starts.star;

  return (
    <BoardLayout
      names={names}
      active={over ? (winners.length === 1 ? winners[0] : null) : shown}
      value={(p) => (openFields(game, p) === 0 ? '★' : num(openFields(game, p)))}
      valueLabel={(p) => count(s.fieldsLeft, openFields(game, p))}
      title={over ? winTitle(winners.map((p) => names[p])) : fill(s.turn, { name: names[shown] })}
      news={news}
      over={over}
      action={<RollButton disabled={shown !== game.turn} onRolled={([value]) => roll(value)} />}
      onAgain={onAgain}
      onHome={onHome}
      onQuit={onQuit}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full select-none" aria-hidden="true">
        <rect width="100" height="100" rx="5" fill="var(--table)" />
        {roads.map((road, p) => (
          <g key={p}>
            <polyline
              points={[...road.map((_, i) => at(p, i)), { x: 50, y: 50 }]
                .map(({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`)
                .join(' ')}
              fill="none"
              stroke="#fff"
              strokeWidth="3.2"
              strokeLinejoin="round"
              opacity="0.65"
            />
            {road.map((n, i) => {
              const { x, y } = at(p, i);
              const on = crossed[p][i];
              return (
                <g key={n} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}>
                  <circle
                    r={RADIUS}
                    fill={on ? PLAYER_COLORS[p] : '#fff'}
                    stroke={PLAYER_COLORS[p]}
                    strokeWidth="1.2"
                    className="transition-[fill] duration-300"
                  />
                  <text textAnchor="middle" dy="0.35em" fontSize="9" fontWeight="800" fill={on ? '#fff' : '#17203a'}>
                    {num(n)}
                  </text>
                  {on && <path d="M-5 4.4 5-4.4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />}
                </g>
              );
            })}
          </g>
        ))}
        {/* whose road it is, before its first field */}
        {[0, 1].map((p) => (
          <g key={p} transform={`translate(50 ${p === 0 ? 90 : 10})`}>
            <circle r="5" fill={PLAYER_COLORS[p]} stroke={p === shown && !over ? '#17203a' : '#fff'} strokeWidth="1" />
            <text textAnchor="middle" dy="0.35em" fontSize="6" fontWeight="800" fill="#fff">
              {num(p + 1)}
            </text>
          </g>
        ))}
        <path
          transform="translate(33.2 33.2) scale(1.4)"
          d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7L12 17.7 5.7 21.1 7 14.1 1.8 9.2l7.1-.9z"
          fill="#e9b949"
          stroke="#fff"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
    </BoardLayout>
  );
}
