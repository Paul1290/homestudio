import { test } from "node:test";
import assert from "node:assert/strict";
import { thermalDetails, thermalSwitchable } from "./thermal-details.ts";
import type { Building } from "./model.ts";
import type { HomeAssistant } from "./types.ts";

const state=(entity_id:string,state:string,unit?:string)=>({entity_id,state,attributes:{unit_of_measurement:unit}});
const states:HomeAssistant["states"]={
  "sensor.hot":state("sensor.hot","62","°C"),"sensor.cold":state("sensor.cold","48","°C"),
  "switch.pump":state("switch.pump","on"),"switch.other":state("switch.other","off"),
  "switch.bad":state("switch.bad","unavailable")
};
const b={floors:[{id:"f",thermal:{tanks:[{id:"tank",name:"Tank",top:"sensor.hot",infoCard:{supply:"sensor.hot",return:"sensor.cold"}},{id:"garden:tank",name:"Garden"}],pipes:[]}}],
  siteThermalPipes:[{id:"p",name:"Pumpe",entity:"switch.pump",hsEndpoints:[{plan:"main",floor:"f",tank:"tank"}]},
    {id:"p2",name:"Garten",entity:"switch.other",hsEndpoints:[{plan:"garden",floor:"other",tank:"tank"}]}]} as unknown as Building;
test("thermal details deduplicate live values, calculate temperature difference and do not confuse similarly named tanks on the merged level",()=>{
  const result=thermalDetails(b,{kind:"tank",floorId:"f",id:"tank"},states)!;
  assert.equal(result.delta,"14.0 K");assert.deepEqual(result.rows.map(r=>r.id),["sensor.hot","sensor.cold","switch.pump"]);
  assert.equal(thermalDetails(b,{kind:"tank",floorId:"f",id:"garden:tank"},states)?.rows[0].id,"switch.other");
  assert.equal(thermalDetails(b,{kind:"pipe",floorId:"site",id:"p"},states)?.rows[0].value,"An");
  assert.equal(thermalDetails(b,{kind:"pipe",floorId:"f",id:"p"},states),null);
});
test("heat control only accepts known binary switch state and is disabled in read-only mode",()=>{
  assert.equal(thermalSwitchable(states,"switch.pump",false),true);
  assert.equal(thermalSwitchable(states,"switch.pump",true),false);
  for(const id of ["sensor.hot","switch.bad","switch.missing","switch.pump;"])assert.equal(thermalSwitchable(states,id,false),false);
});
