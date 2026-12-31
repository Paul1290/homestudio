import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { nothing } from "lit";
import { FloorplanViewer } from "./viewer/viewer3d.ts";
import { setPacks } from "./packs.ts";
import { emptyBuilding } from "./model.ts";

globalThis.__FP3D_VIEWER_HASH__ = "test";
globalThis.__FP3D_EDITOR_HASH__ = "test";
const { Fp3dEditor } = await import("./components/editor.ts");
const proto = Fp3dEditor.prototype;
const ctx = (extra = {}) => ({ t: k => k, isAdmin: true, packs: [], ...extra });
const content = value => value?.strings ? value.strings.join(" ") + value.values.map(content).join(" ") : Array.isArray(value) ? value.map(content).join(" ") : typeof value === "string" ? value : "";

test("0.3.32: clicking a floor fits that floor at the stored angle instead of keeping the house distance", () => {
  const calls = [];
  const viewer = {
    keepView: true, fitted: true, floorId: null, floorGroup:new Set(), roomId: "old",
    applyHouseLines(){}, applyTargets(){}, applyHighlight(){},
    fit(duration, focus){ calls.push([duration, focus, this.keepNext]); },
  };
  FloorplanViewer.prototype.setFloor.call(viewer, "upstairs", true);
  assert.deepEqual(calls.pop(), [700, true, false]);
  FloorplanViewer.prototype.setFloor.call(viewer, null, true);
  assert.deepEqual(calls.pop(), [700, false, true]);
  FloorplanViewer.prototype.setFloor.call(viewer, "upstairs", false);
  assert.deepEqual(calls.pop(), [0, false, true]);
});

test("0.3.40: locked upgrades and purchase hints stay out of HomeStudio's editor", () => {
  setPacks([]);
  assert.equal(proto.renderProCard.call(ctx()), nothing);
  assert.equal(proto.renderCarForm.call(ctx(), {}), nothing);
  assert.equal(proto.renderPictureRules.call(ctx(), {}), nothing);
  assert.equal(proto.renderHouseholdExtras.call(ctx(), {type:"plant"}), nothing);
  const groups = proto.settingsGroups.call(ctx());
  const keys = groups.flatMap(g => g.topics.map(t => t.key));
  for(const key of ["weather","director","modules","fun"]) assert.ok(!keys.includes(key), key);
  for(const key of ["styles","cards","voice","backup"]) assert.ok(keys.includes(key), key);
  const enabled = [{id:"local",name:"Local",items:[],features:["weather","camera_cockpit"]}];
  setPacks(enabled);
  const unlocked = proto.settingsGroups.call(ctx()).flatMap(g => g.topics.map(t => t.key));
  assert.ok(unlocked.includes("weather") && unlocked.includes("director"));
  setPacks([]);
});

test("0.3.40: library and energy checklist only show actual local tools, with no store queries", () => {
  let calls = 0;
  const receiver = ctx({ hass:{ language:"de", callWS: async () => { calls++; return {items:[]}; } }, libPreviewsAsked:false, supporterChecked:false });
  proto.askPreviews.call(receiver);
  proto.checkSupporter.call(receiver);
  assert.equal(calls, 0);
  const library = proto.renderFurnitureLibrary.call(ctx({room:null,askPreviews(){},libraryEntries:()=>[],libBundle:()=>null}));
  assert.match(content(library), /hs3d-library/);
  assert.doesNotMatch(content(library), /ext_teaser|open-extensions/);
  const checklist = proto.renderEnergyChecklist.call(ctx({_doc:emptyBuilding()}));
  assert.match(content(checklist), /chk_solar_add/);
  assert.doesNotMatch(content(checklist), /chk_pro_get/);
});

test("0.3.40: room, furniture and device alias input fields remain removed", () => {
  const editor = readFileSync(new URL("./components/editor.ts", import.meta.url), "utf8");
  assert.equal((editor.match(/this\.t\("aliases_hint"\)/g) ?? []).length, 0);
});
