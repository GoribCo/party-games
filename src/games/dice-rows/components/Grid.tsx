import { PLAYER_COLORS } from '@/games/shared/players/playerColors';
import { useGameTexts } from '@/games/shared/texts';
import { COLUMNS, openSquares, rowsOf, type Game, type Sign } from '../logic/engine';
import { TEXTS } from '../texts';

const PIPS: [number, number][][] = [
  [[0, 0]],
  [
    [-1, -1],
    [1, 1],
  ],
  [
    [-1, -1],
    [0, 0],
    [1, 1],
  ],
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ],
  [
    [-1, -1],
    [1, -1],
    [0, 0],
    [-1, 1],
    [1, 1],
  ],
  [
    [-1, -1],
    [1, -1],
    [-1, 0],
    [1, 0],
    [-1, 1],
    [1, 1],
  ],
];

/** A ring or a square in the player's colour. */
export function SignShape({ sign, player }: { sign: Sign; player: number }) {
  const look = { fill: 'none', stroke: PLAYER_COLORS[player], strokeWidth: 1.3, strokeLinejoin: 'round' as const };
  return sign === 'round' ? (
    <circle r="2.9" {...look} />
  ) : (
    <rect x="-2.8" y="-2.8" width="5.6" height="5.6" rx="0.5" {...look} />
  );
}

/** The six columns under the six faces of the die, as one board or as two of three columns. */
export function Grid({ game, onPick }: { game: Game; onPick: (square: number) => void }) {
  const { s, fill } = useGameTexts(TEXTS);
  const two = game.rule === 'boards';
  const rows = rowsOf(game.rule);
  const open = openSquares(game);
  /** The middle of a column. Between two boards there is a gap. */
  const across = (column: number) => column * 10 + 6 + (two && column > 2 ? 4 : 0);
  const [width, height] = [two ? 66 : 62, rows * 10 + 13];
  // with rings for everybody, the player's own mark is colour and number
  const own = game.rule !== 'pattern';
  const middle = (square: number) => [across(square % COLUMNS), Math.floor(square / COLUMNS) * 10 + 17];
  const choice = (square: number) => ({
    role: 'button',
    tabIndex: 0,
    className: 'cursor-pointer',
    'aria-label': fill(s.squareOf, { n: (square % COLUMNS) + 1, row: Math.floor(square / COLUMNS) + 1 }),
    onClick: () => onPick(square),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      onPick(square);
    },
  });
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-full w-full select-none"
      role="group"
      aria-label={fill(s.board, { n: game.marks.filter(Boolean).length, all: COLUMNS * rows })}
    >
      <rect width={width} height={height} rx="4" fill="var(--table)" />
      {PIPS.map((pips, c) => (
        <g key={c} transform={`translate(${across(c)} 6)`}>
          <rect
            x="-3.6"
            y="-3.6"
            width="7.2"
            height="7.2"
            rx="1.6"
            fill="#fff"
            stroke={game.column === c ? '#17203a' : 'none'}
            strokeWidth="0.8"
          />
          {pips.map(([x, y], i) => (
            <circle key={i} cx={x * 1.9} cy={y * 1.9} r="0.75" fill="#17203a" />
          ))}
        </g>
      ))}
      {game.marks.map((mark, square) => {
        const [x, y] = middle(square);
        return (
          <g key={square} transform={`translate(${x} ${y})`} {...(open.includes(square) ? choice(square) : {})}>
            <rect
              x="-4.6"
              y="-4.6"
              width="9.2"
              height="9.2"
              rx="1.4"
              fill="#fff"
              opacity={mark || open.includes(square) ? 1 : 0.45}
              stroke={open.includes(square) || game.last?.square === square ? '#17203a' : 'none'}
              strokeWidth={open.includes(square) ? 1 : 0.7}
            />
            {mark && (own ? <Counter player={mark.player} /> : <SignShape sign={mark.sign} player={mark.player} />)}
          </g>
        );
      })}
      {game.lines.map(({ player, squares }, i) => {
        const [[x1, y1], , [x2, y2]] = squares.map(middle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={PLAYER_COLORS[player]}
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.75"
          />
        );
      })}
    </svg>
  );
}

function Counter({ player }: { player: number }) {
  const { num } = useGameTexts(TEXTS);
  return (
    <>
      <circle r="3.5" fill={PLAYER_COLORS[player]} />
      <text textAnchor="middle" dy="0.35em" fontSize="4" fontWeight="800" fill="#fff">
        {num(player + 1)}
      </text>
    </>
  );
}
