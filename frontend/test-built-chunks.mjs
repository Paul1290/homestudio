// Run after npm run build. Test the staged lazy chunk contract without replacing
// the installable bundles while source/artifact migrations are in progress.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const dir = new URL("./.build/frontend/", import.meta.url);
const file = name => new URL(name, dir);
const hash = name => createHash("sha256").update(readFileSync(file(name))).digest("hex").slice(0,12);
const viewer = await import(file("homestudio-3d.js").href);
const walk = await import(file("homestudio-walk.js").href);
assert.equal(typeof viewer.FloorMap, "undefined");
assert.equal(typeof viewer.WalkCamera, "undefined");
assert.equal(typeof walk.FloorMap, "function");
assert.equal(typeof walk.WalkCamera, "function");
for (const name of ["homestudio.js","homestudio-editor.js","homestudio-card-editor.js","homestudio-3d.js","homestudio-walk.js","homestudio-dashboard.js"]) {
  const js = readFileSync(file(name),"utf8");
  assert.doesNotMatch(js, /["'`]neonplan3d\//, name + " still uses upstream WebSocket commands");
  assert.doesNotMatch(js, /customElements\.define\(["'](?:neonplan3d-|fp3d-)/, name + " still registers upstream custom elements");
}
for (const name of ["homestudio.js","homestudio-editor.js"]) {
  const js = readFileSync(file(name),"utf8");
  assert.ok(js.includes("homestudio-3d.js?v="+hash("homestudio-3d.js")), name + " must load the hashed HomeStudio viewer");
  if (name === "homestudio.js") assert.ok(js.includes("homestudio-walk.js?v="+hash("homestudio-walk.js")), name + " must load the hashed walk chunk");
}
assert.ok(readFileSync(file("homestudio.js"),"utf8").includes("homestudio-dashboard.js?v="+hash("homestudio-dashboard.js")));
assert.equal(typeof (await import(file("homestudio-dashboard.js").href)).registerDashboard,"function");
console.log("Staged viewer and on-demand walking/dashboard chunk contracts passed.");
