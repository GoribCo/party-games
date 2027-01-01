import { useRef, useState, useSyncExternalStore } from 'react';
import type { GameState, Vec } from '../logic/types';
import { BOARD_H, BOARD_W, CAP_R, MAX_DRAG, START_R, START_Y, TARGET, TARGET_R, playerColor } from '../logic/constants';
import { useGameTexts } from '@/games/shared/texts';
import { TEXTS } from '../texts';
import { startPos, targetX } from '../logic/engine';
import { Cap } from './Cap';

interface BoardProps {
  state: GameState;
  onFlick: (drag: Vec) => void;
}

const SLOT_R = 3;
const SLOT_TOP = 36;
const SLOT_BOTTOM = 142;

/** Cut by whole letters, as a Bangla or Hindi letter can be several characters. */
function shortName(name: string) {
  const letters = Array.from(new Intl.Segmenter().segment(name), (part) => part.segment);
  return letters.length > 8 ? `${letters.slice(0, 7).join('')}…` : name;
}

/** Score column x: even players along the left edge, odd along the right, inward per extra seat. */
function columnX(i: number) {
  const k = Math.floor(i / 2);
  return i % 2 === 0 ? 4.5 + k * 7.5 : BOARD_W - 4.5 - k * 7.5;
}

/** Slot j's y; bottom players fill from the bottom, top players from the top. */
function slotY(i: number, j: number, n: number) {
  const y = SLOT_TOP + ((SLOT_BOTTOM - SLOT_TOP) * j) / (n - 1);
  return i % 2 === 0 ? SLOT_BOTTOM + SLOT_TOP - y : y;
}

const SIDEWAYS = '(orientation: landscape) and (max-height: 500px)';
const onTurn = (update: () => void) => {
  const media = window.matchMedia(SIDEWAYS);
  media.addEventListener('change', update);
  return () => media.removeEventListener('change', update);
};
const isSideways = () => window.matchMedia(SIDEWAYS).matches;

export function Board({ state, onFlick }: BoardProps) {
  const { s, fill, num } = useGameTexts(TEXTS);
  const boardRef = useRef<SVGGElement>(null);
  const sideways = useSyncExternalStore(onTurn, isSideways);
  const [drag, setDrag] = useState<Vec | null>(null);
  const { players, active, lastResult, targetScore } = state;
  const cap = state.caps[active];
  const canFlick = lastResult === null && !state.caps.some((c) => c.moving);

  const toBoard = (e: React.PointerEvent): Vec => {
    const m = boardRef.current?.getScreenCTM()?.inverse();
    if (!m) return cap.pos;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m);
    return { x: p.x, y: p.y };
  };
  const dragFrom = (e: React.PointerEvent): Vec => {
    const p = toBoard(e);
    return { x: p.x - cap.pos.x, y: p.y - cap.pos.y };
  };

  const onDown = (e: React.PointerEvent<SVGCircleElement>) => {
    if (!canFlick) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ x: 0, y: 0 });
  };
  const onMove = (e: React.PointerEvent) => {
    if (drag) setDrag(dragFrom(e));
  };
  const onUp = (e: React.PointerEvent) => {
    if (!drag) return;
    setDrag(null);
    onFlick(dragFrom(e));
  };

  // aim line: opposite the drag, length shows power
  const dragLen = drag ? Math.hypot(drag.x, drag.y) : 0;
  const power = Math.min(dragLen / MAX_DRAG, 1);
  const aimLen = power * MAX_DRAG * 1.5;
  const activeColor = playerColor(players[active].colorIndex).solid;
  const circleX = targetX(state);
  const onTop = active % 2 === 1;
  // words for the player whose turn it is; players at the top sit across the phone
  const facing = onTop ? `rotate(180 ${BOARD_W / 2} ${BOARD_H / 2})` : undefined;
  const word = lastResult ? s[lastResult] : state.stillIn && canFlick && !drag ? s.stillIn : null;
  const teach = canFlick && !drag && players[active].flicks === 0;

  return (
    <div
      className="mx-auto"
      style={{
        width: sideways
          ? 'min(100%, calc((var(--screen) - 1rem) * 1.78))'
          : 'min(100%, calc((var(--screen) - 1.5rem) * 0.5618))',
      }}
    >
      <svg
        viewBox={sideways ? `0 0 ${BOARD_H} ${BOARD_W}` : `0 0 ${BOARD_W} ${BOARD_H}`}
        className="block w-full rounded-2xl bg-table text-ink no-select"
        style={{ touchAction: 'none' }}
        role="img"
        aria-label={fill(s.board, {
          list: players.map((p) => fill(s.score, { name: p.name, n: p.hits, total: targetScore })).join(', '),
        })}
      >
        {/* on a phone held sideways the whole board lies on its side */}
        <g ref={boardRef} transform={sideways ? `translate(${BOARD_H} 0) rotate(90)` : undefined}>
          {/* invisible, so that the group always measures as the whole board */}
          <rect width={BOARD_W} height={BOARD_H} fill="transparent" />
          <g fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth=".6">
            <path d={`M26 ${START_Y.top}H74M26 ${START_Y.bottom}H74`} />
            <circle cx={TARGET.x} cy={TARGET.y} r={TARGET_R + 13} strokeDasharray="1.2 2.4" />
          </g>
          <circle
            cx={circleX}
            cy={TARGET.y}
            r={TARGET_R}
            fill="#fff"
            fillOpacity=".28"
            stroke="#fff"
            strokeWidth={1.4}
          />

          {players.map((p, i) => {
            const color = playerColor(p.colorIndex).solid;
            const start = startPos(i);
            const on = i === active;
            const below = i % 2 === 0;
            const nameY = below ? start.y + START_R + 5.5 : start.y - START_R - 5.5;
            return (
              <g key={p.id}>
                <circle
                  cx={start.x}
                  cy={start.y}
                  r={START_R}
                  fill={on ? '#fff' : 'none'}
                  fillOpacity=".45"
                  stroke={color}
                  strokeWidth={on ? 1 : 0.5}
                  opacity={on ? 1 : 0.6}
                />
                {Array.from({ length: targetScore }, (_, j) => {
                  const [x, y] = [columnX(i), slotY(i, j, targetScore)];
                  return j < p.hits ? (
                    <g
                      key={j}
                      className={j === p.hits - 1 ? 'animate-popIn' : undefined}
                      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    >
                      <Cap x={x} y={y} color={color} scale={0.63} />
                    </g>
                  ) : (
                    <circle
                      key={j}
                      cx={x}
                      cy={y}
                      r={SLOT_R}
                      fill="#17203a"
                      fillOpacity=".06"
                      stroke={color}
                      strokeWidth={0.5}
                    />
                  );
                })}
                {/* top-row players sit across the phone: put their name on their side, facing them */}
                <text
                  x={start.x}
                  y={nameY}
                  transform={below ? undefined : `rotate(180 ${start.x} ${nameY})`}
                  textAnchor="middle"
                  fontSize={on ? 5 : 3.8}
                  fontWeight={on ? 700 : 600}
                  fill="currentColor"
                  opacity={on ? 1 : 0.75}
                  className="font-display"
                >
                  {/* shortcut: names cut at 8 chars so side-by-side seats do not overlap */}
                  {shortName(p.name)}
                </text>
              </g>
            );
          })}

          {teach && (
            <g transform={facing}>
              <text
                x={BOARD_W / 2}
                y={125}
                textAnchor="middle"
                fontSize={5}
                fontWeight={700}
                fill="currentColor"
                className="font-display"
              >
                {s.pull}
              </text>
            </g>
          )}

          {drag && dragLen > 0 && (
            <g
              transform={`translate(${cap.pos.x} ${cap.pos.y}) rotate(${(Math.atan2(-drag.y, -drag.x) * 180) / Math.PI})`}
              stroke={activeColor}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              {/* back to the finger, and forward to where it goes: longer and thicker with more power */}
              <path d={`M0 0H${-power * MAX_DRAG}`} strokeWidth=".6" opacity=".5" />
              <path
                d={`M${CAP_R + 1.5} 0H${CAP_R + 1.5 + aimLen}`}
                strokeWidth={0.8 + power * 1.4}
                strokeDasharray="3 2.6"
              />
              <path d={`M${CAP_R + aimLen - 1} -2.6l3.4 2.6-3.4 2.6`} strokeWidth={0.8 + power * 1.4} />
            </g>
          )}

          {players.map((p, i) => {
            const { pos } = state.caps[i];
            return (
              <Cap
                key={p.id}
                x={pos.x}
                y={pos.y}
                color={playerColor(p.colorIndex).solid}
                label={num(i + 1)}
                spin={(i % 2 === 0 ? 0 : 180) + (pos.x - startPos(i).x + pos.y - startPos(i).y) * 9}
                faded={i !== active && !state.onTable[i]}
              />
            );
          })}

          {/* a finger pulling back, for each player's first flick */}
          {teach && (
            <g transform={`translate(${cap.pos.x} ${cap.pos.y})${onTop ? ' rotate(180)' : ''}`} pointerEvents="none">
              <circle r="3.4" className="pull-hint" fill="#fff" fillOpacity=".7" stroke="#17203a" strokeWidth=".6" />
            </g>
          )}

          {/* bigger invisible grab area for fingers */}
          <circle
            cx={cap.pos.x}
            cy={cap.pos.y}
            r={CAP_R * 2.5}
            fill="transparent"
            style={{ cursor: canFlick ? 'grab' : 'default' }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={() => setDrag(null)}
          />

          {word && (
            <g transform={facing} pointerEvents="none">
              <text
                key={`${players[active].flicks}-${word}`}
                x={BOARD_W / 2}
                y={TARGET.y + TARGET_R + 13}
                textAnchor="middle"
                fontSize={word.length > 9 ? 6.5 : 10}
                fontWeight={700}
                fill="currentColor"
                className="animate-popIn font-display"
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                {word}
              </text>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
