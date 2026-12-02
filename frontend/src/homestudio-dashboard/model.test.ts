import { test } from "node:test";
import assert from "node:assert/strict";
import { boundsFor, clampBounds, displayDevice, emptyDashboard, gaugePercent, parseCardConfig, type Widget } from "./model.ts";

test("gauges clamp and reject invalid ranges",()=>{
  assert.equal(gaugePercent(25,0,50),50);
  assert.equal(gaugePercent(-5,0,50),0);
  assert.equal(gaugePercent(99,0,50),100);
  assert.equal(gaugePercent(1,5,5),0);
});
test("custom cards require an object with type and cannot directly embed this dashboard",()=>{
  assert.deepEqual(parseCardConfig('{"type":"entities","entities":["sensor.test"]}'),{type:"entities",entities:["sensor.test"]});
  assert.throws(()=>parseCardConfig('[]'));
  assert.throws(()=>parseCardConfig('{"type":"custom:neonplan3d-dashboard-card"}'));
});
test("empty dashboard has one valid start page",()=>{
  const d=emptyDashboard();
  assert.equal(d.pages.length,1);
  assert.equal(d.startPageId,d.pages[0].id);
});
test("device-specific layout leaves desktop untouched",()=>{
  const w:Widget={id:"test",kind:"sensor",title:"Test",bounds:{x:10,y:20,width:30,height:40},responsive:{phone:{x:0,y:0,width:100,height:20}}};
  assert.deepEqual(boundsFor(w,"tablet"),w.bounds);
  assert.deepEqual(boundsFor(w,"desktop"),w.bounds);
  assert.equal(boundsFor(w,"phone").width,100);
});
test("drag and resize bounds stay within canvas",()=>{
  assert.deepEqual(clampBounds({x:90,y:-2,width:40,height:30}),{x:60,y:0,width:40,height:30});
  assert.deepEqual(clampBounds({x:50,y:50,width:110,height:0}),{x:0,y:50,width:100,height:1});
});

test("sidebar uses tablet layout by default, with explicit auto and URL overrides",()=>{
  assert.equal(displayDevice(undefined,"desktop",null),"tablet");
  assert.equal(displayDevice("tablet","desktop",null),"tablet");
  assert.equal(displayDevice("desktop","tablet",null),"desktop");
  assert.equal(displayDevice("auto","phone",null),"phone");
  assert.equal(displayDevice("desktop","desktop","tablet"),"tablet");
  assert.equal(displayDevice("phone","desktop","invalid"),"phone");
});
