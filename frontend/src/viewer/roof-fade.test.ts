import {test} from "node:test";
import assert from "node:assert/strict";
import {roofVisibility,roofRadiusRatio,floorCameraPhi,roofDetailsVisible} from "./roof-fade.ts";
const close=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-8);
test("default normalized fade curve",()=>{
  for(const ratio of [.3,.62,.7,.8,.92,1,1.3])close(roofVisibility(ratio),Math.min(1,Math.max(0,(ratio-.62)/.3)));
});
test("later start and adjustable range",()=>{
  close(roofVisibility(.5,60,20),1);
  close(roofVisibility(.3,60,20),.5);
  close(roofVisibility(.1,60,20),0);
  close(roofVisibility(.02,90,50),0);
});
test("late fade remains reachable with a nonzero minimum camera distance",()=>{
  close(roofRadiusRatio(16,16,2),1);
  close(roofRadiusRatio(9,16,2),.5);
  close(roofVisibility(roofRadiusRatio(2,16,2),90,50),0);
});
test("detached roof details never show in floor or room cutaways",()=>{
  assert.equal(roofDetailsVisible(true,false,false,false,1),true);
  assert.equal(roofDetailsVisible(false,false,false,false,1),false);
  assert.equal(roofDetailsVisible(true,true,false,false,1),false);
  assert.equal(roofDetailsVisible(true,false,true,false,1),false);
  assert.equal(roofDetailsVisible(true,false,false,true,1),false);
  assert.equal(roofDetailsVisible(true,false,false,false,0),false);
});
test("floor camera tilts down without accumulating tilt",()=>{
  close(floorCameraPhi(.85),35*Math.PI/180);
  close(floorCameraPhi(.4),.4);
  close(floorCameraPhi(floorCameraPhi(.85)),floorCameraPhi(.85));
});
