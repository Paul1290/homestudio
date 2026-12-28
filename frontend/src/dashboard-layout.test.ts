import { test } from "node:test";
import assert from "node:assert/strict";
import { effectiveBounds, moveBounds, normaliseBounds, resizeBounds, withProfileBounds, isDashboardAction } from "./dashboard-layout.ts";

const bounds = { x: 20, y: 30, width: 35, height: 40 };

test("editor and runtime share the exact responsive bounds; updating a phone never changes desktop", () => {
  const widget = { bounds, responsive: { tablet: { x: 10, y: 20, width: 40, height: 40 } } };
  const phone = withProfileBounds(widget, "phone", { x: 0, y: 5, width: 95, height: 70 });
  assert.deepEqual(effectiveBounds(phone, "desktop"), bounds);
  assert.deepEqual(effectiveBounds(phone, "tablet"), widget.responsive.tablet);
  assert.deepEqual(effectiveBounds(phone, "phone"), { x: 0, y: 5, width: 95, height: 70 });
  assert.deepEqual(effectiveBounds(widget, "phone"), bounds);
});

test("free movement is exact, grid snap is optional and dragging never changes size or leaves the canvas", () => {
  assert.deepEqual(moveBounds(bounds, 1.25, -3.75), { ...bounds, x: 21.25, y: 26.25 });
  assert.deepEqual(moveBounds(bounds, 3, 6, 5), { ...bounds, x: 25, y: 35 });
  assert.deepEqual(moveBounds(bounds, 500, -500), { ...bounds, x: 65, y: 0 });
  assert.deepEqual(normaliseBounds({x:NaN,y:Infinity,width:-2,height:900}), {x:0,y:0,width:1,height:100});
});

test("resizing keeps the anchor stable and constrains to the canvas", () => {
  assert.deepEqual(resizeBounds(bounds, 100, -100), { ...bounds, width: 80, height: 1 });
  assert.deepEqual(resizeBounds(bounds, 3, 8, 5), { ...bounds, width: 40, height: 50 });
});

test("button actions have validated local targets and never accept external or executable URLs", () => {
  const pages = new Set(["home", "heat"]);
  assert.ok(isDashboardAction({kind:"page",pageId:"heat"},pages));
  assert.ok(isDashboardAction({kind:"more-info",entityId:"sensor.temp"},pages));
  assert.ok(isDashboardAction({kind:"navigate",path:"/lovelace/energy"},pages));
  for (const action of [
    {kind:"page",pageId:"missing"}, {kind:"more-info",entityId:"garbage"}, {kind:"service",domain:"lock"},
    ...["//evil.test","https://evil.test","javascript:alert(1)","/\\evil","/\nfoo"].map(path=>({kind:"navigate",path})),
  ]) assert.equal(isDashboardAction(action,pages),false);
});
