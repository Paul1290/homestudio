// Guard the actual HACS bundles, not just the upstream TypeScript snapshot.
const fs = require("node:fs");
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const read = name => fs.readFileSync("custom_components/homestudio/frontend/" + name, "utf8");
const editor = read("homestudio-editor.js"), main = read("homestudio.js"), viewer = read("homestudio-3d.js");
assert.ok(editor.includes('return a!=="diagnostics"&&('));
assert.ok(editor.includes('false?m`<div class="hs3d-diag-invite"'));
assert.ok(main.includes("HomeStudio does not collect upstream telemetry."));
assert.ok(main.includes('return o!=="diagnostics"&&('));
for (const name of ["homestudio.js","homestudio-editor.js","homestudio-card-editor.js"]) assert.ok(!read(name).includes("NeonPlan"), name);
assert.ok(viewer.includes("/* HomeStudio: openings remain cut without an artificial frame. */"));
assert.ok(viewer.includes("x.push(...X)"));
assert.ok(viewer.includes("of Ge(J,X)"));
assert.ok(!viewer.includes("nt([...Lu(at)].reverse())"));
for (const name of ["homestudio-3d.js", "homestudio-editor.js", "homestudio-card-editor.js"]) {
  const hash = createHash("sha256").update(fs.readFileSync("custom_components/homestudio/frontend/" + name)).digest("hex").slice(0, 12);
  assert.ok(main.includes(`${name}?v=${hash}`), `${name} cache key must match the actual content hash`);
  if (name !== "homestudio-editor.js") assert.ok(editor.includes(`${name}?v=${hash}`), `editor cache key for ${name} must match content`);
}
console.log("HomeStudio branding, diagnostics and floor opening bundle checks passed");

assert.ok(main.includes("studioTransparent"));assert.ok(/captureCamera\([\w$]+\)/.test(main));assert.ok(main.includes("idle_return:e.view?.idle_return??300"));assert.ok(viewer.includes("setStudioTransparent(t)"));
const clip = new Function(viewer.slice(viewer.indexOf("function hsSlabSegments("),viewer.indexOf("function Cb(",viewer.indexOf("function hsSlabSegments(")))+";return hsSlabSegments")();
const hole=[[[2,-1],[4,-1],[4,2],[2,2]]];assert.deepEqual(clip([0,0],[6,0],hole),[[[0,0],[2,0]],[[4,0],[6,0]]]);assert.deepEqual(clip([0,0],[6,0],[]),[[[0,0],[6,0]]]);assert.deepEqual(clip([2,0],[4,0],hole),[]);assert.deepEqual(clip([0,0],[6,0],[[[2,0],[4,0],[4,2],[2,2]]]),[[[0,0],[2,0]],[[4,0],[6,0]]]);
console.log("Dashboard camera options and floor opening slab checks passed");
