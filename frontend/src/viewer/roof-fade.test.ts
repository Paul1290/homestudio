import {test} from "node:test";
import assert from "node:assert/strict";
import {roofVisibility} from "./roof-fade.ts";
const close=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-8);
test("defaults preserve the old roof fade",()=>{
  for(const ratio of [.3,.62,.7,.8,.92,1,1.3])close(roofVisibility(ratio),Math.min(1,Math.max(0,(ratio-.62)/.3)));
});
test("later start and adjustable range",()=>{
  close(roofVisibility(.5,60,20),1);
  close(roofVisibility(.3,60,20),.5);
  close(roofVisibility(.1,60,20),0);
  close(roofVisibility(.02,90,50),0);
});
