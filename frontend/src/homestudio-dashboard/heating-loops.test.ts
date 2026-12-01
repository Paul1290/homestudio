import { test } from "node:test";
import assert from "node:assert/strict";
import { heatingStrips } from "./heating-loops.ts";
test("rectangle strips stay inside the room", () => {
  const strips = heatingStrips([[0,0],[4,0],[4,3],[0,3]]);
  assert.ok(strips.length > 10);
  for (const strip of strips) for (const [x,y] of strip) assert.ok(x>0 && x<4 && y>0 && y<3);
});
test("L-shaped room excludes missing corner", () => {
  const strips = heatingStrips([[0,0],[4,0],[4,1],[1,1],[1,4],[0,4]]);
  assert.ok(strips.some(s=>s[0][1]>2));
  for (const strip of strips) for (const [x,y] of strip) assert.ok(x<=1 || y<=1);
});
test("invalid polygons are ignored", () => {
  assert.deepEqual(heatingStrips([]), []);
  assert.deepEqual(heatingStrips([[0,0],[NaN,1],[1,0]]), []);
});
