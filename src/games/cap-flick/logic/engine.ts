import type { Cap, GameConfig, GameState, Player, Vec } from './types';
import { stepAll } from './physics';
import {
  CAP_R,
  DT,
  DEFAULT_TARGET,
  MAX_DRAG,
  MAX_PLAYERS,
  MAX_TARGET,
  MIN_DRAG,
  MIN_PLAYERS,
  MIN_TARGET,
  POWER,
  START_X,
  START_Y,
  SWING_PERIOD,
  SWING_X,
  TARGET,
  TARGET_R,
} from './constants';

let idCounter = 0;
export function uid(prefix = 'id'): string {
  idCounter += 1;
  return `${prefix}-${idCounter}-${Math.random().toString(36).slice(2, 7)}`;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function defaultConfig(): GameConfig {
  return { rule: 'classic', playerNames: ['', ''], targetScore: DEFAULT_TARGET };
}

export function createPlayers(cfg: GameConfig): Player[] {
  const count = clamp(cfg.playerNames.length, MIN_PLAYERS, MAX_PLAYERS);
  return Array.from({ length: count }, (_, i) => ({
    id: uid('p'),
    name: cfg.playerNames[i]?.trim() ?? '',
    colorIndex: i,
    hits: 0,
    flicks: 0,
  }));
}

/** Player 0 bottom centre, 1 top centre, then further seats left/right of centre on alternating sides. */
export function startPos(playerIndex: number): Vec {
  const bottom = playerIndex % 2 === 0;
  const seat = Math.floor(playerIndex / 2);
  // mirror the top row so each top seat faces its bottom counterpart diagonally
  const x = bottom ? START_X[seat] : 100 - START_X[seat];
  return { x, y: bottom ? START_Y.bottom : START_Y.top };
}

export function restingCap(playerIndex: number): Cap {
  return { pos: startPos(playerIndex), vel: { x: 0, y: 0 }, moving: false };
}

export function newGame(cfg: GameConfig): GameState {
  const players = createPlayers(cfg);
  return {
    status: 'playing',
    players,
    active: 0,
    caps: players.map((_, i) => restingCap(i)),
    lastResult: null,
    rule: cfg.rule,
    onTable: players.map(() => false),
    stillIn: false,
    clock: 0,
    bumps: 0,
    targetScore: clamp(cfg.targetScore, MIN_TARGET, MAX_TARGET),
  };
}

/** Drag is pointer minus cap centre; the cap launches the opposite way. Null if too short (FR-9). */
export function launchVelocity(drag: Vec): Vec | null {
  const len = Math.hypot(drag.x, drag.y);
  if (len < MIN_DRAG) return null;
  const speed = POWER * Math.min(len, MAX_DRAG);
  return { x: (-drag.x / len) * speed, y: (-drag.y / len) * speed };
}

/** Hit only when the whole cap is inside the target, not touching its line. */
export function isHit(pos: Vec, targetX: number = TARGET.x): boolean {
  return Math.hypot(pos.x - targetX, pos.y - TARGET.y) + CAP_R < TARGET_R;
}

/** Where the middle of the circle is now. */
export const targetX = ({ rule, clock }: Pick<GameState, 'rule' | 'clock'>) =>
  rule === 'moving' ? TARGET.x + SWING_X * Math.sin((2 * Math.PI * clock) / SWING_PERIOD) : TARGET.x;

/** Moves everything a number of physics steps, and judges the flick once all caps lie still. */
export function advance(state: GameState, steps: number): GameState {
  if (state.status !== 'playing' || state.lastResult) return state;
  const { active, onTable } = state;
  const inPlay = state.caps.map((_, i) => i === active || onTable[i]);
  const flicked = state.caps.some((c) => c.moving);
  let { caps, clock, bumps } = state;
  for (let i = 0; i < steps && (!flicked || caps.some((c) => c.moving)); i++) {
    const next = stepAll(caps, inPlay, DT);
    caps = next.caps;
    bumps += next.bumps;
    clock += DT;
  }
  const moved = { ...state, caps, clock, bumps };
  if (!flicked || caps.some((c) => c.moving)) return moved;
  const inside = isHit(caps[active].pos, targetX(moved));
  return { ...moved, lastResult: !inside ? 'miss' : state.rule === 'bump' ? 'stays' : 'hit' };
}

/** Score the active player's flick, then end the game or pass the turn with a fresh cap. */
export function applyResult(state: GameState, hit: boolean): GameState {
  const { rule, active, targetScore } = state;
  const bump = rule === 'bump';
  let players = state.players.map((p, i) => (i === active ? { ...p, hits: p.hits + (hit && !bump ? 1 : 0), flicks: p.flicks + 1 } : p));
  if (players[active].hits >= targetScore) {
    return { ...state, players, lastResult: null, status: 'results' };
  }
  const next = (active + 1) % players.length;
  // in the bump game a cap scores only now, if nobody has knocked it out of the circle since
  const stillIn = bump && state.onTable[next] && isHit(state.caps[next].pos);
  if (stillIn) players = players.map((p, i) => (i === next ? { ...p, hits: p.hits + 1 } : p));
  return {
    ...state,
    players,
    active: next,
    caps: state.caps.map((c, i) => (i === next || !bump ? restingCap(i) : c)),
    onTable: state.onTable.map((on, i) => bump && (i === active || (on && i !== next))),
    lastResult: null,
    stillIn,
    status: players[next].hits >= targetScore ? 'results' : 'playing',
  };
}
