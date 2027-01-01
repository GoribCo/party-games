import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { LANES, type Game, type Player } from '../logic/engine';
import { TEXTS } from '../texts';

const STAR = 'M0-9.5 2.7-3.4 9.2-2.8 4.3 1.6 5.8 8 0 4.7-5.8 8-4.3 1.6-9.2-2.8-2.7-3.4z';
const WIDE = 24;
const HIGH = 14;
const MIDDLE = 26;

interface LanesProps {
  game: Game;
  names: string[];
  onLane: (lane: number) => void;
}

/** Six lanes: the first player comes from below, the second from above, and a star lies between them. */
export function Lanes({ game, names, onLane }: LanesProps) {
  const { s, num, fill } = useGameTexts(TEXTS);
  const half = game.steps * HIGH;
  const height = half * 2 + MIDDLE + 6;
  return (
    <div className="h-full w-full">
      <svg viewBox={`0 0 ${LANES * WIDE + 6} ${height}`} className="h-full w-full select-none">
        <rect width={LANES * WIDE + 6} height={height} rx="8" fill="var(--table)" />
        {game.stars.map((owner, lane) => {
          const open = game.choice?.includes(lane) ?? false;
          return (
            <g
              key={lane}
              transform={`translate(${lane * WIDE + 3} 3)`}
              role={open ? 'button' : 'img'}
              tabIndex={open ? 0 : undefined}
              aria-label={fill(owner === null ? s.lane : s.laneOf, {
                n: lane + 1,
                a: game.made[0][lane],
                b: game.made[1][lane],
                all: game.steps,
                name: owner === null ? '' : names[owner],
              })}
              onClick={open ? () => onLane(lane) : undefined}
              onKeyDown={open ? (e) => (e.key === 'Enter' || e.key === ' ') && onLane(lane) : undefined}
              className={open ? 'cursor-pointer' : ''}
              opacity={game.choice && !open ? 0.45 : 1}
            >
              <rect
                x="0.7"
                width={WIDE - 1.4}
                height={half * 2 + MIDDLE}
                rx="4"
                fill="#fff"
                fillOpacity={open ? 0.9 : 0.35}
                stroke={open ? PLAYER_COLORS[game.turn] : 'none'}
                strokeWidth="1.6"
              />
              {([1, 0] as Player[]).map((player) =>
                Array.from({ length: game.steps }, (_, step) => {
                  // step 0 lies at the player's own edge
                  const y = player === 1 ? step * HIGH : half * 2 + MIDDLE - (step + 1) * HIGH;
                  const done = step < game.made[player][lane];
                  const latest =
                    game.last?.player === player && game.last.lane === lane && step === game.made[player][lane] - 1;
                  return (
                    <g key={`${player}-${step}`}>
                      <rect
                        x="3"
                        y={y + 1.2}
                        width={WIDE - 6}
                        height={HIGH - 2.4}
                        rx="3"
                        fill={done ? PLAYER_COLORS[player] : '#fff'}
                        stroke={latest ? '#17203a' : 'none'}
                        strokeWidth="1.2"
                        className="transition-[fill] duration-200"
                      />
                      {done && (
                        <text
                          x={WIDE / 2}
                          y={y + HIGH / 2}
                          dy="0.36em"
                          textAnchor="middle"
                          fontSize="7"
                          fontWeight="800"
                          fill="#fff"
                          fillOpacity="0.75"
                        >
                          {num(player + 1)}
                        </text>
                      )}
                    </g>
                  );
                })
              )}
              <g transform={`translate(${WIDE / 2} ${half + MIDDLE / 2})`}>
                <path
                  d={STAR}
                  fill={owner === null ? '#f3c14b' : PLAYER_COLORS[owner]}
                  stroke="#17203a"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                  transform="scale(1.12)"
                  className="transition-[fill] duration-300"
                />
                <text
                  y="0.5"
                  dy="0.36em"
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="800"
                  fill={owner === null ? '#17203a' : '#fff'}
                >
                  {num(lane + 1)}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
