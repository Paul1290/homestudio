import { test } from "node:test";
import assert from "node:assert/strict";
import { animatedPower, flowMinimum, configuredAction, type DeviceActions } from "./studio-controls.ts";
test("energy animation threshold preserves old default and quiets standby without changing power data", () => {
  assert.equal(animatedPower(0.5, undefined), 0);
  assert.equal(animatedPower(5, undefined), 5);
  assert.equal(animatedPower(10, 20), 0);
  assert.equal(animatedPower(25, 20), 25);
  assert.equal(flowMinimum(-1), .5);
  assert.equal(flowMinimum(Infinity), .5);
  assert.equal(flowMinimum(1e6), 100000);
  assert.equal(animatedPower(NaN, 10), 0);
});
test("card actions are per gesture and disabled in view-only and replay", () => {
  const actions: DeviceActions = {"light.a": {tap_action: {action: "none"}, hold_action: {action: "more-info", entity: "sensor.a"}}, "switch.a": {tap_action: {action: "navigate", navigation_path: "/lovelace/energy"}}};
  assert.deepEqual(configuredAction(actions,"light.a",false,false), {action:"none"});
  assert.deepEqual(configuredAction(actions,"light.a",true,false), {action:"more-info",entity:"sensor.a"});
  assert.equal(configuredAction(actions,"light.a",false,true),undefined);
  assert.equal(configuredAction(actions,"light.b",false,false),undefined);
  assert.equal(configuredAction(actions,"switch.a",false,false)?.action,"navigate");
  for (const path of ["https://evil.example","//evil.example","/\\evil.example","/\nevil.example"]) {
    assert.equal(configuredAction({"switch.a": {tap_action: {action:"navigate",navigation_path:path}}},"switch.a",false,false),undefined);
  }
});

import { ventilationFlows } from "./studio-controls.ts";
test("ventilation is bounded by room walls, only while the fan or cooling is actually running", () => {
  const floors = [{id:"eg",height:2.5,rooms:[{id:"room",points:[[0,0],[2,0],[2,2],[0,2]] as [number,number][]}],placements:[{entity_id:"fan.test",x:1,z:1,y:1,rotation:0},{entity_id:"climate.test",x:1,z:1,y:2}]}];
  const states = {"fan.test":{state:"on",attributes:{percentage:60}},"climate.test":{state:"heat",attributes:{hvac_action:"heating"}}};
  const flows = ventilationFlows(floors, states);
  assert.equal(flows.length,3);
  assert.ok(flows.every(f=>f.b[2]<2 && f.b[2]>1 && f.a[1]===1));
  assert.equal(ventilationFlows(floors, states,"other").length,0);
  assert.equal(ventilationFlows(floors,{"fan.test":{state:"off",attributes:{}}}).length,0);
  assert.equal(ventilationFlows(floors,{"climate.test":{state:"cool",attributes:{hvac_action:"cooling"}}}).length,3);
});
