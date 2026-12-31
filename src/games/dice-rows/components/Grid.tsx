import { PLAYER_COLORS } from '../../shared/playerColors';
import { useGameTexts } from '../../shared/texts';
import { COLUMNS, ROWS, type Game, type Sign } from '../logic/engine';
import { TEXTS } from '../texts';

const PIPS: [number, number][][] = [
  [[0, 0]],
  [[-1, -1], [1, 1]],
  [[-1, -1], [0, 0], [1, 1]],
  [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
];

/** A ring or a square in the player's colour. */
export function SignShape({ sign, player }: { sign: Sign; player: number }) {
  const look = { fill: 'none', stroke: PLAYER_COLORS[player], strokeWidth: 1.3, strokeLinejoin: 'round' as const };
  return sign === 'round' ? <circle r="2.9" {...look} /> : <rect x="-2.8" y="-2.8" width="5.6" height="5.6" rx="0.5" {...look} />;
}

/** The six columns under the six faces of the die. */
export function Grid({ game }: { game: Game }) {
  const { s, fill } = useGameTexts(TEXTS);
  // with rings for everybody, the player's own mark is colour and number
  const own = game.rule === 'three';
  const middle = (square: number) => [(square % COLUMNS) * 10 + 6, Math.floor(square / COLUMNS) * 10 + 17];
  return (
    <svg viewBox="0 0 62 53" className="h-full w-full select-none" role="img" aria-label={fill(s.board, { n: game.marks.filter(Boolean).length, all: COLUMNS * ROWS })}>
      <rect width="62" height="53" rx="4" fill="var(--table)" />
      {PIPS.map((pips, c) => (
        <g key={c} transform={`translate(${c * 10 + 6} 6)`}>
          <rect x="-3.6" y="-3.6" width="7.2" height="7.2" rx="1.6" fill="#fff" stroke={game.column === c ? '#17203a' : 'none'} strokeWidth="0.8" />
          {pips.map(([x, y], i) => (
            <circle key={i} cx={x * 1.9} cy={y * 1.9} r="0.75" fill="#17203a" />
          ))}
        </g>
      ))}
      {game.marks.map((mark, square) => {
        const [x, y] = middle(square);
        return (
          <g key={square} transform={`translate(${x} ${y})`}>
            <rect x="-4.6" y="-4.6" width="9.2" height="9.2" rx="1.4" fill="#fff" opacity={mark ? 1 : 0.45} stroke={game.last?.square === square ? '#17203a' : 'none'} strokeWidth="0.7" />
            {mark && (own ? <Counter player={mark.player} /> : <SignShape sign={mark.sign} player={mark.player} />)}
          </g>
        );
      })}
      {game.lines.map(({ player, squares }, i) => {
        const [[x1, y1], , [x2, y2]] = squares.map(middle);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={PLAYER_COLORS[player]} strokeWidth="1" strokeLinecap="round" opacity="0.75" />;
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
