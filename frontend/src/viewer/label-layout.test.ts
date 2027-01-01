import {test} from "node:test";
import assert from "node:assert/strict";
import {selectSceneLabels,sceneLabelBudget,type SceneLabel} from "./label-layout.ts";
test("active alerts, rooms and devices share the same collision grid",()=>{
 const labels:SceneLabel<string>[]=[
   {item:"alert",x:100,y:100,w:40,h:40,kind:"alert",priority:8},
   {item:"room",x:100,y:100,w:80,h:30,kind:"room",priority:3},
   {item:"room2",x:230,y:100,w:80,h:30,kind:"room",priority:3},
   {item:"sensor",x:237,y:104,w:48,h:48,kind:"device",priority:1},
 ];
 assert.deepEqual([...selectSceneLabels(labels,500,300,10)],["alert","room2"]);
});
test("zoomed out views have fewer device pins and room labels",()=>{
 const labels:SceneLabel<number>[]=Array.from({length:30},(_,i)=>({item:i,x:80+i%10*90,y:70+Math.floor(i/10)*75,w:40,h:30,kind:"device",priority:1}));
 assert.equal(selectSceneLabels(labels,1000,500,40).size,sceneLabelBudget(40).device);
 assert.ok(selectSceneLabels(labels,1000,500,10).size>selectSceneLabels(labels,1000,500,40).size);
});

test("a modest zoom out still admits devices and gives thermostats priority over overlapping captions",()=>{
  assert.ok(sceneLabelBudget(15).device>=20);
  assert.ok(sceneLabelBudget(25).device>=8);
  const make=(item:string,kind:"room"|"device",priority:number)=>({item,kind,priority,x:100,y:100,w:40,h:40});
  assert.deepEqual([...selectSceneLabels([make("room","room",3),make("climate","device",4)],500,300,25)],["climate"]);
});

test("room temperatures can use free space at floor zoom but never cover an alert",()=>{
  const pins:SceneLabel<number>[] = Array.from({length:12},(_,i)=>({
    item:i,kind:"device",priority:4,x:50+i%6*100,y:55+Math.floor(i/6)*85,w:60,h:40,
  }));
  assert.equal(selectSceneLabels(pins,600,220,32).size,12);
  assert.equal(selectSceneLabels(pins,600,220,43).size,2);
  const visible=selectSceneLabels([...pins,{...pins[0],kind:"alert",priority:8,item:20}],600,220,22);
  assert.ok(visible.has(20)&&!visible.has(0));
});
