// Regression test against the actual 3D bundle shipped in the HACS zip.
const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const code = fs.readFileSync("custom_components/homestudio/frontend/homestudio-3d.js", "utf8");
const start = code.indexOf("function dormerWallTop(");
const end = code.indexOf("function ss(", start);
assert.ok(start >= 0 && end > start, "Expected roof-jump helpers in viewer bundle");
const helpers = vm.runInNewContext(code.slice(start, end) + "\n({ dormerWallTop, splitRoofJumpPatches, roofJumpSideBands, topJump: Pb })");
const poly = [[0,-0.24],[0.3,-0.24],[0.3,0],[0,0]];
for (const top of [(x,z) => z < -0.12 ? 1 : 2.5, (x,z) => x+z < 0.03 ? 1 : 2.5, (x,z) => x < 0.13 ? 1 : 2.5]) {
  const patches = helpers.splitRoofJumpPatches(poly, top, helpers.topJump);
  assert.equal(patches.length, 2);
  for (const patch of patches) {
    assert.equal(new Set(patch.poly.map(p => top(...p))).size, 1, "A cap must not connect different roof heights");
    const band = patch.poly.map((p,i) => helpers.roofJumpSideBands(patch.seams,p,patch.poly[(i+1)%patch.poly.length],top)).find(Boolean);
    assert.ok(band);
    assert.notEqual(band[0][0], top(...patch.poly[0]), "Seam must sample the opposite height");
  }
}
assert.equal(helpers.splitRoofJumpPatches(poly,(x,z) => 1+2*x+z,helpers.topJump).length,1,"Leave continuous slopes alone");
console.log("4 roof footprint regression cases passed");

const wall = {a:[0,0],b:[3,0],left:0.12,right:0.12};
for (const [raw,x,z,expected] of [
  [(x,z)=>z<0?1+x*0.3:2.5,1,-0.12,2.5],
  [(x,z)=>z<0?1+x*0.3:2.5,1,0.12,2.5],
  [(x,z)=>1+x*0.3+z,1,-0.12,1.18],
  [(x,z)=>x<1?1:2.5,0.9,-0.12,1],
  [(x,z)=>x+z<1?1:2.5,0.95,-0.12,1],
]) {
  const got=helpers.dormerWallTop(wall,x,z,raw(x,z),raw,helpers.topJump);
  assert.ok(Math.abs(got-expected)<1e-7, "Wrong wall top: "+got+" expected "+expected);
}
console.log("5 dormer wall top cases passed");
