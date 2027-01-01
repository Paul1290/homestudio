import {test} from "node:test";
import assert from "node:assert/strict";
import {infoPins,pinInView,historyCurve,infoPosition,refreshInfoHistory} from "./dashboard-info.js";
import {infoGrid,moveInfoTile} from "./dashboard-info-layout.js";
import {infoAnchor,roofPickMeshes} from "./dashboard-info-anchor.js";
const pin=infoPins({infoPins:[{id:"pv",scene:"site",title:"PV",floor:"og",rows:[{id:"r",type:"chart",entity:"sensor.power"}]}]})[0];
test("dashboard info data is bounded, optional and restricts icons and entity IDs",()=>{
  assert.deepEqual(infoPins(),[]);
  const [p]=infoPins({infoPins:[{...pin,distance:999,icon:"javascript:test",background:"red",rows:[{id:"r",entity:"invalid",icon:"mdi:flash"}]}]});
  assert.equal(p.distance,200);assert.equal(p.icon,"");assert.equal(p.background,"#172731");
  assert.equal(p.rows[0].entity,"");assert.equal(p.rows[0].icon,"mdi:flash");
});
test("annotation scene, building, grouped levels and focus visibility",()=>{
  const scope={scene:"site",building:"main",floor:"og2",group:new Set(["og","og2"]),heat:false};
  assert.equal(pinInView(pin,scope),false);
  assert.equal(pinInView({...pin,visibility:"floor"},scope),true);
  assert.equal(pinInView({...pin,visibility:"heat"},scope),false);
  assert.equal(pinInView({...pin,visibility:"heat"},{...scope,heat:true}),true);
  assert.equal(pinInView({...pin,visibility:"all",building:"shed"},scope),false);
  assert.equal(pinInView({...pin,visibility:"all"},{...scope,scene:"main"}),false);
  assert.equal(pinInView({...pin,visibility:"all",distance:0},scope),false);
});
test("chart uses actual time spacing; missing, constant and non-numeric history are safe",()=>{
  assert.equal(historyCurve([{s:"unavailable"}]),"");
  assert.equal(historyCurve([{s:"10",lu:1},{s:"15",lu:2},{s:"20",lu:5}]),"0,30 30,17 120,4");
  assert.equal(historyCurve([{state:"2",lu:1},{state:"2",lu:3}]),"0,17 120,17");
});
test("positions retain world coordinates and undo split/explode offsets",()=>{
 const over={widget:{planId:"site"},card:{_config:{},_floorId:"og",hsPlan:"main"},viewer:{floorMap:new Map([["og",{y:2}]]),controls:{view:{target:{x:3,y:8,z:-4}}}}};
 assert.deepEqual(infoPosition(over),{scene:"site",building:"main",floor:"og",attachment:"floor",roofKey:"",x:3,y:6.65,z:-4});
});
test("history requests are batched and throttled",async()=>{
 const calls=[],over={hass:{callWS:async req=>{calls.push(req);return {"sensor.power":[{s:"2"},{s:"3"}]};}},isConnected:true,requestUpdate(){}};
 await refreshInfoHistory(over,[pin,pin]);await refreshInfoHistory(over,[pin]);
 assert.equal(calls.length,1);assert.deepEqual(calls[0].entity_ids,["sensor.power"]);assert.equal(over.infoHistory["sensor.power"].length,2);
});


test("roof cards follow the exact part, including split-level gap and fade",()=>{
 const mesh={isMesh:true,material:{}},part={floorId:"og",faces:["roof:a"],rest:5,group:{visible:true,position:{y:9},children:[mesh]}};
 const v={roof:{group:{visible:true},parts:[part],solid:mesh.material},floorMap:new Map(),roofShown:()=>.5,controls:{view:{target:{x:0,y:0,z:0}}}};
 const over={viewer:v,widget:{planId:"site"},card:{_config:{},hsPlan:"main"}};
 assert.deepEqual(roofPickMeshes(v),[mesh]);
 const position=infoPosition(over,{x:3,y:11,z:-4},{object:mesh});
 assert.deepEqual(position,{scene:"site",building:"main",floor:"og",attachment:"roof",roofKey:"roof:a",x:3,y:7.65,z:-4});
 assert.deepEqual(infoAnchor(v,position),{visible:true,y:11.65,roof:true,fade:.5});
 part.group.position.y=14;
 assert.equal(infoAnchor(v,position).y,16.65);
 v.roof.group.visible=false;
 assert.equal(infoAnchor(v,position).visible,false);
 assert.equal(roofPickMeshes(v).length,0);
 assert.equal(infoAnchor(v,{...position,roofKey:"removed"}).visible,false);
});
test("floor hit while viewing property anchors to that floor and follows its motion",()=>{
 const mesh={},f={floor:{id:"eg"},floorMesh:mesh,y:3,group:{visible:true}};
 const v={floors:[f],floorMap:new Map([["eg",f]])};
 const over={viewer:v,widget:{planId:"site"},card:{_config:{}}};
 const position=infoPosition(over,{x:4,y:7,z:1},{object:mesh});
 assert.equal(position.attachment,"floor");assert.equal(position.floor,"eg");assert.equal(position.y,4.65);
 f.y=0;assert.equal(infoAnchor(v,position).y,4.65);
 f.group.visible=false;assert.equal(infoAnchor(v,position).visible,false);
});
test("grid positions, widths and moving into an occupied cell are deterministic",()=>{
 const p={columns:3,rows:[{id:"a",type:"value"},{id:"b",type:"icon"},{id:"c",type:"chart"}]};
 assert.deepEqual(infoGrid(p).cells.map(c=>[c.row.id,c.slot,c.span]),[["a",0,1],["b",1,1],["c",3,3]]);
 const rows=moveInfoTile(p,"b",0);
 assert.deepEqual(infoGrid({...p,rows}).cells.map(c=>[c.row.id,c.slot]),[["a",1],["b",0],["c",3]]);
 const next=moveInfoTile({...p,rows},"a",8);
 assert.equal(next.find(r=>r.id==="a").slot,8);
 const crowded={columns:3,rows:Array.from({length:12},(_,i)=>({id:String(i),type:"chart",slot:35-i}))};
 assert.equal(infoGrid(crowded).cells.length,12);
});
