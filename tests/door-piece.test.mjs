import test from "node:test";
import assert from "node:assert/strict";
import { walls } from "../src/plan/geometry.ts";

const room = { id: "r", x: 0, y: 0, w: 4, h: 3 };
const onTop = (s) => Math.abs(s.y1) < 1e-6 && Math.abs(s.y2) < 1e-6;
const covers = (s, x) => Math.min(s.x1, s.x2) < x && Math.max(s.x1, s.x2) > x;

test("a smart door piece on a wall cuts its own opening", () => {
  const plain = { id: "f", name: "F", rooms: [room], doors: [] };
  assert.ok(walls(plain).some((s) => onTop(s) && covers(s, 2)));
  const withDoor = { ...plain, furniture: [{ id: "d", type: "door_smart", x: 2, y: 0.05, rot: 0 }] };
  assert.ok(!walls(withDoor).some((s) => onTop(s) && covers(s, 2)));
  // Still a wall either side of the door.
  assert.ok(walls(withDoor).some((s) => onTop(s) && covers(s, 0.5)));
});

test("a door piece turned across the wall, or away from it, leaves the wall whole", () => {
  const across = { id: "f", name: "F", rooms: [room], doors: [], furniture: [{ id: "d", type: "door_smart", x: 2, y: 0, rot: 90 }] };
  assert.ok(walls(across).some((s) => onTop(s) && covers(s, 2)));
  const away = { id: "f", name: "F", rooms: [room], doors: [], furniture: [{ id: "d", type: "door_smart", x: 2, y: 1, rot: 0 }] };
  assert.ok(walls(away).some((s) => onTop(s) && covers(s, 2)));
});
