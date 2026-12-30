import { test } from "node:test";
import assert from "node:assert/strict";
import { hsPipeAt } from "./site-thermal-geometry.ts";
test("pipe sensor follows actual 3D segment lengths and handles duplicate waypoints",()=>{
  const points=[{x:0,y:0,z:0},{x:0,y:0,z:0},{x:0,y:3,z:0},{x:4,y:3,z:0}];
  assert.deepEqual(hsPipeAt(points,0),{x:0,y:0,z:0,dx:0,dy:1,dz:0});
  assert.deepEqual(hsPipeAt(points,0.5),{x:.5,y:3,z:0,dx:1,dy:0,dz:0});
  assert.deepEqual(hsPipeAt(points,1),{x:4,y:3,z:0,dx:1,dy:0,dz:0});
  assert.equal(hsPipeAt([],0.5),null);
});
