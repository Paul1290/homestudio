import { test } from "node:test";
import assert from "node:assert/strict";
import {floorGroups,mappedFloorId} from "./floor-groups.ts";
test("existing split levels combine without mutating floors or merging different storeys",()=>{
  const floors=[{id:"g",name:"Erdgeschoss",elevation:0},{id:"ol",name:"1. Obergeschoss – tiefer",elevation:2.3},{id:"o",name:"1. Obergeschoss",elevation:3.2},{id:"dl",name:"Dachgeschoss - tiefer",elevation:5.1},{id:"d",name:"Dachgeschoss",elevation:6}];
  const before=structuredClone(floors);
  const groups=floorGroups(floors);
  assert.deepEqual(groups.map(g=>[g.name,g.primary.id,g.floors.map(f=>f.id)]),[["Erdgeschoss","g",["g"]],["1. Obergeschoss","o",["ol","o"]],["Dachgeschoss","d",["dl","d"]]]);
  assert.deepEqual(floors,before);
});
test("manual display groups and separate overrides are respected",()=>{
  const floors=[{id:"a",name:"Versatz",elevation:0,display_level:"EG"},{id:"b",name:"Erdgeschoss",elevation:1,display_level:"EG"},{id:"c",name:"Erdgeschoss – tiefer",elevation:2,display_level:"Keller"},{id:"d",name:"Werkstatt – tiefer",elevation:3}];
  assert.deepEqual(floorGroups(floors).map(g=>[g.name,g.floors.length]),[["EG",2],["Keller",1],["Werkstatt – tiefer",1]]);
});
test("composed site maps a merged floor via prefixed room id",()=>{
  assert.equal(mappedFloorId({id:"f",rooms:[{id:"r"}]},"garage",[{id:"main-floor",rooms:[{id:"garage:r"}]}]),"main-floor");
});
