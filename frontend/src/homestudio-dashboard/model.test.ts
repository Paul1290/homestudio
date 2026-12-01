import { test } from "node:test";
import assert from "node:assert/strict";
import { boundsFor, clampBounds, emptyDashboard, type Widget } from "./model.ts";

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
