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
assert.equal(typeof viewer.furniturePreview,"function");
assert.equal(typeof viewer.furnitureFront,"function");
// The actual bundled viewer must fade the roof accessories with the roof.
const roof=Object.create(viewer.FloorplanViewer.prototype);
for(const [k,visible] of [[0,false],[.03,false],[.5,true],[1,true]]){
  roof.roofO=k*.94;roof.lightsMat={};roof.lightsHalo={};roof.fadeRoofLights();
  assert.ok(Math.abs(roof.roofShown()-k)<1e-10);
  assert.ok(Math.abs(roof.lightsMat.opacity-k)<1e-10);
  assert.ok(Math.abs(roof.lightsHalo.opacity-.4*k)<1e-10);
  assert.equal(roof.lightsMat.visible,visible);assert.equal(roof.lightsHalo.visible,visible);
}
assert.equal(typeof walk.FloorMap, "function");
assert.equal(typeof walk.WalkCamera, "function");
for (const name of ["homestudio.js","homestudio-editor.js","homestudio-card-editor.js","homestudio-3d.js","homestudio-walk.js","homestudio-dashboard.js","homestudio-thermal.js","homestudio-heat-editor.js","homestudio-floor-heating.js"]) {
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
assert.ok(readFileSync(file("homestudio.js"),"utf8").includes("homestudio-thermal.js?v="+hash("homestudio-thermal.js")));
assert.equal(typeof (await import(file("homestudio-thermal.js").href)).createThermalController,"function");
console.log("Staged viewer and on-demand walking/dashboard chunk contracts passed.");

assert.ok(readFileSync(file("homestudio.js"),"utf8").includes("homestudio-heat-editor.js?v="+hash("homestudio-heat-editor.js")));
const heatEditor=await import(file("homestudio-heat-editor.js").href);
assert.equal(typeof heatEditor.registerHeatEditor,"function");
// The property editor must not overwrite an independently changed network or locked plan.
let revision=3,building={settings:{homestudio_site_thermal:[],name:"Keep me"},floors:[]},writes=0,refreshed=0;
const read=async()=>({building,revision}),write=async(next,base)=>{
  assert.equal(base,revision);writes++;
  if(writes===1){revision++;throw {code:"stale_plan"};}
  building=next;return ++revision;
},refresh=async()=>{refreshed++;};
const next=[{id:"test"}];
await heatEditor.hsHeatWrite({read,write,refresh,old:[],next});
assert.equal(writes,2);assert.equal(refreshed,1);assert.equal(building.settings.name,"Keep me");
assert.deepEqual(building.settings.homestudio_site_thermal,next);
await assert.rejects(heatEditor.hsHeatWrite({read,write,refresh,old:[],next:[]}),/inzwischen geändert/);
assert.equal(writes,2);assert.equal(refreshed,2);
building.settings.lock_plan=true;
await assert.rejects(heatEditor.hsHeatWrite({read,write,refresh,old:next,next:[]}),/gesperrt/);
assert.equal(writes,2);
console.log("Staged heat editor chunk, revision retry, conflict and lock checks passed.");

assert.ok(readFileSync(file("homestudio.js"),"utf8").includes("homestudio-floor-heating.js?v="+hash("homestudio-floor-heating.js")));
assert.equal(typeof (await import(file("homestudio-floor-heating.js").href)).heatingPatches,"function");

// Both lazy editors use the main translation API and supported architecture
// styles. Every public chunk cache key is derived from actual bytes.
const main=readFileSync(file("homestudio.js"),"utf8"),editor=readFileSync(file("homestudio-editor.js"),"utf8"),cardEditor=readFileSync(file("homestudio-card-editor.js"),"utf8");
for(const [name,js] of [["main",main],["editor",editor],["card editor",cardEditor],["viewer",readFileSync(file("homestudio-3d.js"),"utf8")]]){
  assert.ok(js.includes("studio_arch")&&js.includes("studio_dusk"),name);
  if(name!=="viewer")assert.doesNotMatch(js,/NeonPlan/,name+" contains old branding");
}
assert.match(editor,/<details class="hs3d-edge-box">\s*<summary>[^<]*wall_settings/,"wall controls are collapsible in the shipped editor");
for(const js of [editor,cardEditor])assert.ok(js.includes("globalThis.__homeStudioI18n"));
for(const name of ["homestudio-editor.js","homestudio-card-editor.js","homestudio-timetravel.js","homestudio-fun.js","homestudio-voice.js","homestudio-locate.js"])assert.ok(main.includes(name+"?v="+hash(name)),name);
for(const name of ["homestudio-card-editor.js","homestudio-locate.js","homestudio-osm.js"])assert.ok(editor.includes(name+"?v="+hash(name)),name);
console.log("Bundled roof fades, shared translations, architecture styles and cache keys passed.");
