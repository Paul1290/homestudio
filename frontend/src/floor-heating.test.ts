import {test} from "node:test";
import assert from "node:assert/strict";
import {heatingLoops,normalizeRoomHeating} from "./floor-heating-geometry.js";
import {heatingPatches} from "./floor-heating.ts";
import {heatingEntities} from "./load-floor-heating.ts";
import {pointInPolygon,type Building,type Vec2} from "./model.ts";
import type {HomeAssistant} from "./types.ts";

const rect:Vec2[]=[[0,0],[5,0],[5,4],[0,4]];
const concave:Vec2[]=[[0,0],[6,0],[6,2],[3,2],[3,5],[0,5]];
test("spirals and meanders keep two independent heating circuits inside rectangular and L-shaped rooms",()=>{
  for(const room of [rect,concave])for(const pattern of ["spiral","meander"] as const){
    const before=JSON.stringify(room),cfg=normalizeRoomHeating({mode:"loops",pattern,circuitCount:2});
    const data=heatingLoops(room,cfg);
    assert.equal(data.circuits.length,2);assert.equal(data.splits.length,1);
    assert.ok(data.circuits.every(c=>c.length>0&&c.shapes.length>0));
    for(const c of data.circuits)for(const shape of c.shapes)
      assert.ok(shape.every(p=>p.every(Number.isFinite)&&pointInPolygon(p,room)),JSON.stringify(shape));
    assert.equal(JSON.stringify(room),before);
    assert.equal(heatingLoops(room,cfg),data,"unchanged room reuses cached routing");
  }
});
test("a separately controlled heating circuit glows only while on, with focus and hidden modes",()=>{
  const heating=normalizeRoomHeating({mode:"loops",circuitCount:2,entity:"switch.heat",circuitEntities:["switch.one","switch.two"]});
  const b={settings:{},floors:[{id:"f",rooms:[{id:"r",points:rect,heating}]}]} as unknown as Building;
  const states={ "switch.one":{state:"on",attributes:{}}, "switch.two":{state:"off",attributes:{}}} as unknown as HomeAssistant["states"];
  const circuits=heatingLoops(rect,heating).circuits;
  assert.deepEqual(heatingEntities(b).sort(),["switch.heat","switch.one","switch.two"]);
  assert.equal(heatingPatches(b,states,"normal",false).length,circuits[0].shapes.length);
  assert.equal(heatingPatches(b,states,"focus",false).length,circuits[0].shapes.length);
  assert.deepEqual(heatingPatches(b,states,"off",false),[]);
});

test("focus and normal show only active circuits, with explicit none distinct from inheritance", () => {
  const heating = normalizeRoomHeating({mode:"loops",circuitCount:3,entity:"switch.room",circuitEntities:[null,"none","climate.zone"]});
  const b = {settings:{},floors:[{id:"f",rooms:[{id:"r",points:rect,heating}]}]} as unknown as Building;
  const circuits = heatingLoops(rect,heating).circuits;
  assert.ok(circuits.every(c=>c.shapes.length));
  const states = {"switch.room":{state:"on"}, "climate.zone":{state:"heat",attributes:{hvac_action:"idle"}}} as unknown as HomeAssistant["states"];
  for(const mode of ["normal","focus"] as const){
    const shapes = () => heatingPatches(b,states,mode,false).map(p=>p.points);
    assert.deepEqual(shapes(),circuits[0].shapes);
    states["climate.zone"].attributes.hvac_action="heating";
    assert.deepEqual(shapes(),[...circuits[0].shapes,...circuits[2].shapes]);
    for(const unavailable of ["unknown","unavailable","off",""]){
      states["switch.room"].state=states["climate.zone"].state=unavailable;
      assert.deepEqual(shapes(),[]);
    }
    assert.deepEqual(heatingPatches(b,{},mode,false),[]);
    states["switch.room"].state="on";
    states["climate.zone"].state="heat";
    states["climate.zone"].attributes.hvac_action="idle";
  }
});

test("numeric valve activity controls area heating in focus too", () => {
  const b = {settings:{homestudio_heating:{entities:{r:"sensor.valve"}}},floors:[{id:"f",rooms:[{id:"r",points:rect}]}]} as unknown as Building;
  for(const [state,expected] of [["0",0],["-1",0],["unavailable",0],["2.5",1]] as const){
    const states = {"sensor.valve":{state}} as unknown as HomeAssistant["states"];
    assert.equal(heatingPatches(b,states,"focus",false).length,expected);
  }
});
