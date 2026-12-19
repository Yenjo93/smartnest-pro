import test from "node:test";
import assert from "node:assert/strict";
import { hasPhoto, photoCalibration, photoScreenRect, roomPhotoCrop, sunCycle, worldToPhotoUV } from "../src/plan/photo-proj.ts";

const sampleFloor = {
  id: "f1",
  name: "Home",
  doors: [],
  rooms: [
    { id: "r1", area: "living", x: 0, y: 0, w: 5, h: 4 },
    { id: "r2", area: "bed", x: 5, y: 0, w: 4, h: 4 },
  ],
  photo: {
    day: "/day.webp",
    night_off: "/off.webp",
    night_on: "/on.webp",
    aspect: 1.6,
    u0: 0.48,
    v0: 0.52,
    scaleV: 0.065,
    enabled: true,
  },
};

test("hasPhoto respects presence of renders and enabled flag", () => {
  assert.equal(hasPhoto(sampleFloor), true);
  assert.equal(hasPhoto({ ...sampleFloor, photo: { ...sampleFloor.photo, enabled: false } }), false);
  assert.equal(hasPhoto({ ...sampleFloor, photo: {} }), false);
  assert.equal(hasPhoto({ ...sampleFloor, photo: undefined }), false);
});

test("photoScreenRect maps floor centre back to exact calibrated UV", () => {
  const cal = photoCalibration(sampleFloor);
  // Fake orthographic projection: 50 px/m around screen centre (640, 400).
  const pxPerM = 50;
  const project = (x, y) => {
    const dx = x - cal.cx;
    const dy = y - cal.cz;
    const az = (38 * Math.PI) / 180;
    const el = (52 * Math.PI) / 180;
    const vx = dx * Math.cos(az) - dy * Math.sin(az);
    const vy = -dx * Math.sin(az) * Math.sin(el) - dy * Math.cos(az) * Math.sin(el);
    return { left: 640 + vx * pxPerM, top: 400 - vy * pxPerM };
  };
  const rect = photoScreenRect(sampleFloor, project, cal);
  assert.ok(Math.abs(rect.height - pxPerM / cal.scaleV) < 1e-4);
  assert.ok(Math.abs(rect.width - rect.height * cal.aspect) < 1e-4);
  const centerScreenX = rect.left + cal.u0 * rect.width;
  const centerScreenY = rect.top + cal.v0 * rect.height;
  assert.ok(Math.abs(centerScreenX - 640) < 1e-4);
  assert.ok(Math.abs(centerScreenY - 400) < 1e-4);
});

test("roomPhotoCrop centres each room cleanly inside photo bounds", () => {
  const crop1 = roomPhotoCrop(sampleFloor, sampleFloor.rooms[0]);
  const crop2 = roomPhotoCrop(sampleFloor, sampleFloor.rooms[1]);
  assert.ok(crop1.cx > 0 && crop1.cx < 1 && crop1.cy > 0 && crop1.cy < 1);
  assert.ok(crop2.cx > crop1.cx);
  assert.ok(crop1.scale >= 1.75 && crop1.scale <= 4.2);
  const uv = worldToPhotoUV(sampleFloor, 2.5, 2.0, 0);
  assert.ok(Math.abs(uv.u - crop1.cx) < 0.08);
});

test("sunCycle smoothly blends day, twilight and night and honours plan_dark overrides", () => {
  const mkHass = (el) => ({ states: { "sun.sun": { entity_id: "sun.sun", state: el < 0 ? "below_horizon" : "above_horizon", attributes: { elevation: el }, last_changed: "", last_updated: "" } } });
  assert.equal(sunCycle(mkHass(30), "night").night, 0);
  assert.equal(sunCycle(mkHass(-12), "night").night, 1);
  const dusk = sunCycle(mkHass(1), "night");
  assert.ok(dusk.night > 0.2 && dusk.night < 0.8);
  assert.ok(dusk.twilight > 0.8);
  assert.equal(sunCycle(mkHass(30), "always").night, 1);
  assert.equal(sunCycle(mkHass(-12), "off").night, 0);
});
