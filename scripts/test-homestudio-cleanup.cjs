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
assert.ok(main.includes("homestudio-3d.js?v=hs-0.3.16"));
assert.ok(main.includes("homestudio-editor.js?v=hs-0.3.16"));
console.log("HomeStudio branding, diagnostics and floor opening bundle checks passed");
