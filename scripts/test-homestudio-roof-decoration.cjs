// Regression against the actual shipped viewer: roof snow and fairy lights track roof opacity.
const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const code = fs.readFileSync("custom_components/homestudio/frontend/homestudio-3d.js", "utf8");
const start = code.indexOf("roofShown(){return ");
const end = code.indexOf("applyTierFlags()", start);
assert.ok(start >= 0 && end > start);
const opacity = Number(code.match(/\bs1=(\.\d+),/)?.[1]);
assert.equal(opacity, .94);
const methods = vm.runInNewContext("const s1=" + opacity + ";({" + code.slice(start,end).replace("}fadeRoofLights(){","},fadeRoofLights(){") + "})");
const viewer = { ...methods, lightsMat: {}, lightsHalo: {} };
for (const [k, visible] of [[0,false],[.03,false],[.5,true],[1,true]]) {
  viewer.roofO = k * opacity;
  viewer.fadeRoofLights();
  assert.ok(Math.abs(viewer.roofShown() - k) < 1e-10);
  assert.ok(Math.abs(viewer.lightsMat.opacity - k) < 1e-10);
  assert.ok(Math.abs(viewer.lightsHalo.opacity - .4*k) < 1e-10);
  assert.equal(viewer.lightsMat.visible, visible);
  assert.equal(viewer.lightsHalo.visible, visible);
}
assert.doesNotThrow(() => ({...methods,roofO:0}).fadeRoofLights());
assert.ok(code.includes("this.snowMat.opacity=.85*this.roofSnow*this.roofShown()"));
assert.ok(code.includes("this.fadeRoofLights();let S=new On(C,this.lightsMat)"));
assert.ok(code.includes("e.live.opacity=this.roofO,this.snowMat&&(this.snowMat.opacity=.85*this.roofSnow*this.roofShown()),this.fadeRoofLights()"));
console.log("Roof decoration fade regression passed");
