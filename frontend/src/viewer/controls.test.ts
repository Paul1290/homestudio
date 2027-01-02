import assert from "node:assert/strict";
import { test } from "node:test";
import { PerspectiveCamera } from "three";
import { OrbitControls, ownUse, stale } from "./controls.ts";

test("a slider inside a component's shadow root is its own, not a drag of the house (#1405)", () => {
  const el = (tagName: string, extra: Record<string, unknown> = {}) =>
    ({ tagName, scrollHeight: 10, clientHeight: 10, getAttribute: () => null, ...extra }) as unknown as EventTarget;
  const host = el("DIV");
  const slider = el("INPUT");
  const root = {} as EventTarget; // a shadow root: no tag
  const panel = el("FP3D-ROOM-PANEL");
  const never = () => false;
  // the path as composedPath() gives it: the slider deep inside, the component, the stage
  assert.equal(ownUse([slider, root, panel, host], host, never), true);
  // a pin or a label turns the house as before
  assert.equal(ownUse([el("BUTTON"), panel, host], host, never), false);
  // a custom slider and a list that scrolls are their own as well
  assert.equal(ownUse([el("DIV", { getAttribute: (a: string) => (a === "role" ? "slider" : null) }), host], host, never), true);
  assert.equal(ownUse([el("DIV", { scrollHeight: 400, clientHeight: 100 }), host], host, () => true), true);
  // nothing beyond the stage counts
  assert.equal(ownUse([host, slider], host, never), false);
});

test("input that waited out a busy moment is dropped, not replayed (#712)", () => {
  assert.equal(stale({ timeStamp: 1000 }, 1100), false);
  assert.equal(stale({ timeStamp: 1000 }, 1600), false); // a slow tablet's frame
  assert.equal(stale({ timeStamp: 1000 }, 2500), true);
  // a timestamp on another clock (very old browsers: epoch milliseconds) is never taken as stale
  assert.equal(stale({ timeStamp: 1_700_000_000_000 }, 5000), false);
  assert.equal(stale({ timeStamp: 1000 }, 1000 + 120_000), false);
});

test("horizontal scroll pans while vertical scroll and a pinch keep zooming", () => {
  const el = Object.assign(new EventTarget(), { clientWidth: 1000, clientHeight: 600 }) as unknown as HTMLElement;
  const controls = new OrbitControls(el, new PerspectiveCamera(), { change() {} } as never);
  const wheel = (deltaX: number, deltaY: number, ctrlKey = false) =>
    el.dispatchEvent(Object.assign(new Event("wheel", { cancelable: true }), { deltaX, deltaY, deltaMode: 0, ctrlKey }));
  const view = controls.view, t = view.target.clone(), radius = view.radius;
  wheel(65, 2);
  assert.ok(t.distanceTo(view.target) > 0);
  assert.equal(view.radius, radius);
  const shifted = view.target.clone();
  wheel(1, -40);
  assert.ok(view.radius < radius);
  const beforePinch = view.radius;
  wheel(50, 3, true);
  assert.ok(view.radius > beforePinch);
  assert.deepEqual(view.target, shifted);
});
