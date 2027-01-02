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

import {positionFloorLabels} from "./dashboard-labels.js";
test("crowded storeys use either side of the building, without overlapping",()=>{
  const labels=[0,1,2].map((index)=>({index,left:190,right:330,y:150+index*4,width:110,height:28}));
  const placed=positionFloorLabels(labels,600,0,400);
  assert.equal(placed.length,3);
  assert.ok(new Set(placed.map(l=>l.side)).size>1);
  for(const a of placed)for(const b of placed)if(a!==b)
    assert.ok(Math.abs(a.x-b.x)>=(a.width+b.width)/2||Math.abs(a.y-b.y)>=Math.max(a.h,b.h));
  assert.ok(placed.every(l=>Math.abs(l.y-l.h/2-labels[l.index].y)<=36));
});

test("a moved toolbar displaces the floor name to the free side of the building",()=>{
  const levels=[{left:230,right:380,y:190,width:100,height:26}];
  const left={left:100,right:230,top:135,bottom:250};
  const right={left:380,right:520,top:135,bottom:250};
  assert.equal(positionFloorLabels(levels,600,5,380)[0].side,"left");
  assert.equal(positionFloorLabels(levels,600,5,380,[left])[0].side,"right");
  assert.deepEqual(positionFloorLabels(levels,600,5,380,[left,right]),[]);
});
