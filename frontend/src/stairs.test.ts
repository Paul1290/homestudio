import assert from "node:assert/strict";
import { test } from "node:test";
import { hsStairLayout, hsStairVariant, type StairKind } from "./stairs.ts";
test("all stair shapes reach the chosen height and stay in the footprint",()=>{
 for(const kind of ["straight","l","u","spiral"] as StairKind[]){
   const layout=hsStairLayout(kind==="u"?"stairs_u":"stairs",2,3,3.2,hsStairVariant(kind,17,360))!;
   assert.equal(layout.treads.length,17);
   assert.ok(Math.abs(layout.treads.at(-1)!.y-3.2)<1e-8);
   assert.ok(layout.treads.every(t=>t.poly.every(([x,z])=>Math.abs(x)<=1+1e-8&&Math.abs(z)<=1.5+1e-8)));
 }
});
test("new staircase types have layouts and floor openings without an explicit variant",()=>{
 for(const type of ["stairs_l","stairs_spiral","stairs_floating","stairs_steel"]){
   const l=hsStairLayout(type,2.4,3,2.8,null)!;
   assert.ok(l.holes.length>0&&l.treads.length>=6);
   assert.ok(Math.abs(l.treads.at(-1)!.y-2.8)<1e-8);
 }
});
