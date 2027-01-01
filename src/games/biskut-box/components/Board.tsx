import { useRef, useState } from 'react';
import type { Game } from '../logic/types';
import { playerStyle } from '../logic/constants';
import { boxCentre, dots, extent, lineAt, lineEnds, linePlace } from '../logic/board';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { CookieShape } from './Cookie';
import { MarkShape } from './Mark';

interface BoardProps {
  game: Game;
  /** False while a computer plays or a card has to be drawn first. */
  canPlay: boolean;
  onLine: (line: number) => void;
}

const CELL = 20;
const PAD = 7;

/** Slightly bent like a marker line. The bend depends only on the line, so it never moves. */
function linePath(game: Game, line: number) {
  const [[ax, ay], [bx, by]] = lineEnds(game, line);
  const bend = (((line * 37) % 11) / 10 - 0.5) * 0.09;
  const at = (x: number, y: number) => `${+(x * CELL).toFixed(2)} ${+(y * CELL).toFixed(2)}`;
  return `M ${at(ax, ay)} Q ${at((ax + bx) / 2 + (by - ay) * bend, (ay + by) / 2 + (bx - ax) * bend)} ${at(bx, by)}`;
}

export function Board({ game, canPlay, onLine }: BoardProps) {
  const { s, fill, num, count } = useGameTexts(TEXTS);
  const svgRef = useRef<SVGSVGElement>(null);
  const [aim, setAim] = useState<number | null>(null);
  const { lines, boxes, turnLines } = game;
  const triangles = game.shape === 'triangles';
  const [width, height] = extent(game).map((n) => n * CELL + PAD * 2);
  const small = game.shape === 'small';
  // a triangle has less room than a square
  const room = small ? 0.5 : triangles ? 0.66 : 1;
  const colour = playerStyle(game.turn).solid;
  const lastLine = turnLines.length ? turnLines[turnLines.length - 1] : null;

  const aimAt = (e: React.PointerEvent): number | null => {
    const m = svgRef.current?.getScreenCTM()?.inverse();
    if (!canPlay || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    return lineAt(game, lines, p.x / CELL, p.y / CELL);
  };
  const onUp = (e: React.PointerEvent) => {
    const line = aimAt(e);
    setAim(null);
    if (line !== null) onLine(line);
  };

  const describe = (line: number) => {
    const { row, col, across } = linePlace(game, line);
    if (small) return fill(s.smallLine, { i: (line % 3) + 1, col: col + 1, row: row + 1 });
    return fill(across ? s.across : triangles ? s.slant : s.down, { col: col + 1, row: row + 1 });
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`${-PAD} ${-PAD} ${width} ${height}`}
      className="block w-full rounded-2xl shadow-[0_8px_24px_rgb(23_32_58/0.14)] no-select"
      style={{ touchAction: 'none', cursor: canPlay ? 'pointer' : 'default' }}
      role="group"
      aria-label={count(s.boardLeft, boxes.filter((b) => b === null).length)}
      onPointerDown={(e) => setAim(aimAt(e))}
      onPointerMove={(e) => setAim(aimAt(e))}
      onPointerUp={onUp}
      onPointerLeave={() => setAim(null)}
      onPointerCancel={() => setAim(null)}
    >
      <rect x={-PAD} y={-PAD} width={width} height={height} fill="#fdfcf8" />

      {boxes.map((owner, box) => {
        const [x, y] = boxCentre(game, box);
        return (
          <g key={box} transform={`translate(${x * CELL} ${y * CELL}) scale(${room})`} data-box={box}>
            {/* keeps the measured size the same with or without the cookie */}
            <rect x={-8} y={-8} width={16} height={16} fill="transparent" />
            {owner === null ? (
              <g transform="scale(0.82)">
                <CookieShape />
              </g>
            ) : (
              <g className="animate-popIn" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                <MarkShape player={owner} />
              </g>
            )}
          </g>
        );
      })}

      {lines.map((owner, line) => {
        const path = linePath(game, line);
        const open = owner === null;
        return (
          <g
            key={line}
            role="button"
            aria-label={open ? describe(line) : fill(s.drawn, { line: describe(line) })}
            aria-disabled={!open || !canPlay}
            tabIndex={open && canPlay ? 0 : -1}
            className="board-line"
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              if (canPlay && open) onLine(line);
            }}
          >
            {open ? (
              <path
                d={path}
                fill="none"
                stroke={line === aim ? colour : '#94a3b8'}
                strokeWidth={line === aim ? 1.6 : 0.5}
                strokeDasharray={line === aim ? undefined : '1 1.6'}
                strokeLinecap="round"
                opacity={line === aim ? 0.55 : canPlay ? 0.9 : 0}
              />
            ) : (
              <path
                d={path}
                pathLength={1}
                fill="none"
                stroke={playerStyle(owner).solid}
                strokeWidth={turnLines.includes(line) ? 1.9 : 1.3}
                strokeLinecap="round"
                className={line === lastLine ? 'draw-line' : undefined}
              />
            )}
          </g>
        );
      })}

      {dots(game).map(([x, y], i) => (
        <circle key={i} cx={x * CELL} cy={y * CELL} r={1.3} fill="#1f2937" />
      ))}

      {/* counting aloud: 1, 2, 3… */}
      {game.cards &&
        lastLine !== null &&
        (() => {
          const [[ax, ay], [bx, by]] = lineEnds(game, lastLine);
          return (
            <text
              key={`${lastLine}`}
              x={((ax + bx) / 2) * CELL}
              y={((ay + by) / 2) * CELL + 3}
              textAnchor="middle"
              fontSize={11}
              fill={playerStyle(lines[lastLine] ?? 0).solid}
              stroke="#fdfcf8"
              strokeWidth={2}
              paintOrder="stroke"
              className="count-pop font-hand"
              aria-hidden="true"
            >
              {num(turnLines.length)}
            </text>
          );
        })()}
    </svg>
  );
}
