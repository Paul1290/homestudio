// Guard the actual HACS bundles, not just the upstream TypeScript snapshot.
const fs = require("node:fs");
const assert = require("node:assert/strict");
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
assert.ok(main.includes("homestudio-3d.js?v=hs-0.3.20"));
assert.ok(main.includes("homestudio-editor.js?v=hs-0.3.20"));
console.log("HomeStudio branding, diagnostics and floor opening bundle checks passed");

assert.ok(main.includes("studioTransparent"));assert.ok(main.includes("captureCamera(e)"));assert.ok(main.includes("idle_return:e.view?.idle_return??300"));assert.ok(viewer.includes("setStudioTransparent(t)"));
const clip = new Function(viewer.slice(viewer.indexOf("function hsSlabSegments("),viewer.indexOf("function Cb(",viewer.indexOf("function hsSlabSegments(")))+";return hsSlabSegments")();
const hole=[[[2,-1],[4,-1],[4,2],[2,2]]];assert.deepEqual(clip([0,0],[6,0],hole),[[[0,0],[2,0]],[[4,0],[6,0]]]);assert.deepEqual(clip([0,0],[6,0],[]),[[[0,0],[6,0]]]);assert.deepEqual(clip([2,0],[4,0],hole),[]);assert.deepEqual(clip([0,0],[6,0],[[[2,0],[4,0],[4,2],[2,2]]]),[[[0,0],[2,0]],[[4,0],[6,0]]]);
console.log("Dashboard camera options and floor opening slab checks passed");
