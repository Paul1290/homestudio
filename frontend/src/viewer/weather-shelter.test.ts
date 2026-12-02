import {test} from "node:test";
import assert from "node:assert/strict";
import {shelterTop,cameraSheltered,type WeatherShelter} from "./weather-shelter.ts";
const s:WeatherShelter={points:[[0,0],[4,0],[4,4],[0,4]],x0:0,x1:4,z0:0,z1:4,bottom:0,top:3};
test("precipitation stops at rooms and not at the garden",()=>{
  assert.equal(shelterTop([s],2,2),3);
  assert.equal(shelterTop([s],8,2),-Infinity);
  assert.equal(shelterTop([s,{...s,bottom:3,top:6}],2,2),6);
});
test("camera inside and outside",()=>{
  assert.equal(cameraSheltered([s],2,1.5,2),true);
  assert.equal(cameraSheltered([s],2,5,2),false);
  assert.equal(cameraSheltered([s],5,1.5,2),false);
});
