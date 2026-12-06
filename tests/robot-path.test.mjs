import { test } from 'node:test';
import assert from 'node:assert/strict';
import { robotPath, lanes, gaps, along } from '../src/plan/robot-path.ts';
import { inside, roomPts } from '../src/plan/geometry.ts';

// An L-shaped hall, a kitchen opened up to it (no wall), an office behind a door, and a store room with no way in.
const floor = {
  id: 'f', name: 'Ground',
  rooms: [
    { id: 'hall', x: 0, y: 0, w: 8, h: 6, pts: [{ x: 0, y: 0 }, { x: 8, y: 0 }, { x: 8, y: 2 }, { x: 3, y: 2 }, { x: 3, y: 6 }, { x: 0, y: 6 }] },
    { id: 'kitchen', x: 3, y: 2, w: 5, h: 4 },
    { id: 'office', x: 8, y: 0, w: 4, h: 2 },
    { id: 'store', x: 0, y: 6, w: 3, h: 2 },
  ],
  doors: [
    { id: 'open', x: 5.5, y: 2, angle: 0, width: 2.4, open: true },
    { id: 'door', x: 8, y: 1, angle: 90, width: 0.9 },
  ],
};

/** Every point on the drive is inside a room being passed, or right at a doorway. */
function assertNoWalls(path) {
  const gapMids = gaps(floor).map((g) => g.mid);
  for (let i = 1; i < path.length; i++) {
    const [p, q] = [path[i - 1], path[i]];
    const n = Math.max(1, Math.ceil(Math.hypot(q.x - p.x, q.y - p.y) / 0.05));
    for (let k = 0; k <= n; k++) {
      const s = { x: p.x + ((q.x - p.x) * k) / n, y: p.y + ((q.y - p.y) * k) / n };
      const inRoom = floor.rooms.some((r) => inside(roomPts(r), s.x, s.y));
      const atGap = gapMids.some((m) => Math.hypot(m.x - s.x, m.y - s.y) < 0.4);
      assert.ok(inRoom || atGap, `point (${s.x.toFixed(2)}, ${s.y.toFixed(2)}) between ${JSON.stringify(p)} and ${JSON.stringify(q)} is in a wall`);
    }
  }
}

test('doorways and opened walls connect the right rooms', () => {
  const pairs = gaps(floor).map((g) => `${g.a}>${g.b}`).sort();
  assert.deepEqual(pairs, ['hall>kitchen', 'hall>office', 'kitchen>hall', 'office>hall']);
});

test('lanes in an L-shaped room stay inside it', () => {
  const room = floor.rooms[0];
  const ls = lanes(room);
  assert.ok(ls.length >= 8);
  for (const [a, b] of ls) for (const p of [a, b]) assert.ok(inside(roomPts(room), p.x, p.y));
});

test('the drive goes dock → rooms → dock without crossing a wall', () => {
  const dock = { x: 1, y: 5.5 };
  const path = robotPath(floor, dock, ['kitchen', 'office']);
  assert.ok(path.length > 10);
  assert.deepEqual(path[0], dock);
  assert.deepEqual(path[path.length - 1], dock);
  assertNoWalls(path);
  // It really visits both rooms.
  for (const id of ['kitchen', 'office']) {
    const room = floor.rooms.find((r) => r.id === id);
    assert.ok(path.some((p) => inside(roomPts(room), p.x, p.y)), `never reached ${id}`);
  }
});

test('a room with no way in is skipped, not driven into through a wall', () => {
  const path = robotPath(floor, { x: 1, y: 5.5 }, ['store']);
  const store = floor.rooms.find((r) => r.id === 'store');
  assert.ok(!path.some((p) => inside(roomPts(store), p.x, p.y)));
  assertNoWalls(path);
});

test('a dock outside every room gives no drive at all', () => {
  assert.deepEqual(robotPath(floor, { x: -5, y: -5 }, ['hall']), []);
});

test('along() walks the path and loops', () => {
  const path = [{ x: 0, y: 0 }, { x: 2, y: 0 }, { x: 2, y: 2 }];
  assert.deepEqual(along(path, 1), { x: 1, y: 0, heading: 0 });
  const p = along(path, 3);
  assert.equal(p.x, 2); assert.equal(p.y, 1);
  assert.deepEqual(along(path, 5), { x: 1, y: 0, heading: 0 });
});
