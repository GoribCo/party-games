import { test } from 'vitest';
import assert from 'node:assert/strict';
import { advance, applyResult, isHit, launchVelocity, newGame, startPos, targetX } from './engine';
import { simulate } from './physics';
import { BOARD_H, BOARD_W, CAP_R, MIN_DRAG, TARGET, TARGET_R } from './constants';

test('rules', () => {
  // hit test
  assert.ok(isHit(TARGET));
  assert.ok(isHit({ x: TARGET.x + TARGET_R - CAP_R - 0.01, y: TARGET.y }));
  assert.ok(!isHit({ x: TARGET.x + TARGET_R - CAP_R + 0.01, y: TARGET.y })); // touching the line is a miss

  // short drag cancels
  assert.equal(launchVelocity({ x: 0, y: MIN_DRAG - 0.1 }), null);
  assert.ok(launchVelocity({ x: 0, y: MIN_DRAG }));

  // launched caps always stop and never leave the board, from every seat, many angles and powers
  for (let p = 0; p < 6; p++) {
    for (let a = 0; a < 360; a += 15) {
      for (const len of [5, 18, 30, 60]) {
        const vel = launchVelocity({ x: Math.cos((a * Math.PI) / 180) * len, y: Math.sin((a * Math.PI) / 180) * len })!;
        const end = simulate({ pos: startPos(p), vel, moving: true }, (c) => {
          assert.ok(c.pos.x >= CAP_R && c.pos.x <= BOARD_W - CAP_R && c.pos.y >= CAP_R && c.pos.y <= BOARD_H - CAP_R);
        });
        assert.equal(end.moving, false);
      }
    }
  }

  // ~60 % drag straight at the target from the bottom start lands in it (tuning sanity)
  const toTarget = simulate({ pos: startPos(0), vel: launchVelocity({ x: 0, y: 17 })!, moving: true });
  assert.ok(isHit(toTarget.pos), `60% drag ended at ${JSON.stringify(toTarget.pos)}`);

  // turns rotate on hit and miss; reaching targetScore ends the game
  let s = newGame({ rule: 'classic', playerNames: ['A', 'B', 'C'], targetScore: 6 });
  assert.equal(s.active, 0);
  s = applyResult(s, true);
  assert.equal(s.active, 1);
  s = applyResult(s, false);
  assert.equal(s.active, 2);
  s = applyResult(s, false);
  assert.equal(s.active, 0);
  assert.deepEqual(s.caps[0].pos, startPos(0));
  for (let i = 0; i < 5; i++) {
    s = applyResult(s, true);
    if (s.status === 'results') break;
    s = applyResult(applyResult(s, false), false);
  }
  assert.equal(s.status, 'results');
  assert.equal(s.players[0].hits, 6);
  assert.equal(s.players[0].flicks, 6);
  assert.equal(s.players[1].flicks, 5);

  // targetScore and player count are clamped to the allowed ranges
  assert.equal(newGame({ rule: 'classic', playerNames: ['A', 'B'], targetScore: 99 }).targetScore, 12);
  assert.equal(newGame({ rule: 'classic', playerNames: Array(9).fill('x'), targetScore: 6 }).players.length, 6);
});

/** Flicks the active player's cap and waits until everything lies still. */
function flick(s: ReturnType<typeof newGame>, x: number, y: number) {
  const vel = launchVelocity({ x, y })!;
  s = { ...s, caps: s.caps.map((c, i) => (i === s.active ? { ...c, vel, moving: true } : c)) };
  for (let i = 0; i < 1000 && !s.lastResult; i++) s = advance(s, 10);
  return s;
}

test('in the moving game the circle is judged where it is when the cap stops', () => {
  let s = newGame({ rule: 'moving', playerNames: ['A', 'B'], targetScore: 6 });
  s = advance(s, 150); // a quarter of the way round: far to the right
  assert.ok(targetX(s) > 65);
  const after = flick(s, 0, 17);
  assert.ok(after.clock > s.clock);
  assert.equal(after.lastResult, isHit(after.caps[0].pos, targetX(after)) ? 'hit' : 'miss');
  assert.equal(advance(after, 100), after); // stands still while the result shows
});

test('in the bump game a cap scores a turn later, unless it is knocked away', () => {
  const start = newGame({ rule: 'bump', playerNames: ['A', 'B'], targetScore: 6 });
  const inside = flick(start, 0, 17);
  assert.equal(inside.lastResult, 'stays');
  const second = applyResult(inside, false);
  assert.equal(second.players[0].hits, 0);
  assert.deepEqual(second.caps[0].pos, inside.caps[0].pos); // still lying there

  // B hardly moves: A's cap is still in, scores, and comes back to the start
  const quiet = applyResult(flick(second, 6, 0), false);
  assert.equal(quiet.players[0].hits, 1);
  assert.ok(quiet.stillIn);
  assert.deepEqual(quiet.caps[0].pos, startPos(0));

  // B shoots straight at it: knocked out, no point
  const shot = flick(second, 0, -30);
  assert.ok(shot.bumps > 0);
  assert.ok(shot.caps.every((c) => c.pos.x >= CAP_R && c.pos.x <= BOARD_W - CAP_R && c.pos.y >= CAP_R && c.pos.y <= BOARD_H - CAP_R));
  assert.ok(!isHit(shot.caps[0].pos));
  assert.equal(applyResult(shot, false).players[0].hits, 0);
});
