import assert from "node:assert/strict";
import {test} from "node:test";
import {floorDistance,packFloorLabels} from "./dashboard-labels.js";

test("distance is to the rotated envelope, including displaced floors",()=>{
  const a={x:30,z:4,angle:Math.PI/2,halfX:8,halfZ:3,height:3};
  assert.equal(floorDistance(a,{x:30,y:6,z:4},5),0);
  assert.ok(Math.abs(floorDistance(a,{x:35,y:6,z:4},5)-2)<1e-8);
  assert.equal(floorDistance(a,{x:30,y:12,z:4},5),4);
});
test("crowded floor labels remain inside the canvas and in screen order",()=>{
  const labels=[{y:90,h:36,id:2},{y:100,h:36,id:1},{y:101,h:36,id:0}];
  const arranged=packFloorLabels(labels,70,210);
  assert.deepEqual(arranged.map(l=>l.id),[2,1,0]);
  assert.ok(arranged[0].y-arranged[0].h>=70);
  assert.ok(arranged[2].y<=210);
  assert.ok(arranged[1].y-arranged[1].h>=arranged[0].y+5);
  assert.ok(arranged[2].y-arranged[2].h>=arranged[1].y+5);
});

test("short canvas keeps the closest label rather than hiding every floor",()=>{
  const labels=[{y:90,h:36,distance:20,id:2},{y:100,h:36,distance:8,id:1},{y:101,h:36,distance:4,id:0}];
  assert.deepEqual(packFloorLabels(labels,70,147).map(l=>l.id),[1,0]);
});
