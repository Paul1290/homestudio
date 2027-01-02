import {cardPreset,designValues,homeBox,placeHome,templates,linksEnergy} from "./dashboard-card-presets.js";
import {test} from "node:test";
import assert from "node:assert/strict";
import {infoPins,rowEffect,pinInView,historyCurve,infoPosition,refreshInfoHistory} from "./dashboard-info.js";
import {tileBox,screenPin,sensorValue,iconChoices} from "./dashboard-info-tools.js";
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
  assert.equal(historyCurve([null,{s:"  "},{s:"unavailable"},{s:"5"}]),"");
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
 assert.equal(calls.length,1);assert.deepEqual(calls[0].entity_ids,["sensor.power"]);assert.equal(over.infoHistory["sensor.power"],"0,30 120,4");
});


test("only the newest chart response is used after changing tabs or reconnecting",async()=>{
  const pending=[];
  const over={isConnected:true,hass:{callWS:()=>new Promise((resolve,reject)=>pending.push({resolve,reject}))},requestUpdate(){}};
  const old=refreshInfoHistory(over,[pin]);
  await refreshInfoHistory(over,[]);
  const current=refreshInfoHistory(over,[pin]);
  pending[1].resolve({"sensor.power":[{s:"8"},{s:"1"}]});
  await current;
  pending[0].resolve({"sensor.power":[{s:"2"},{s:"3"}]});
  await old;
  assert.equal(over.infoHistory["sensor.power"],"0,4 120,30");
  over.hass.connection={};
  const late=refreshInfoHistory(over,[pin]);
  over.hass.connection={};
  const latest=refreshInfoHistory(over,[pin]);
  pending[3].resolve({"sensor.power":[{s:"5"},{s:"5"}]});
  await latest;
  pending[2].reject(Error("old connection"));
  await late;
  assert.equal(over.infoHistory["sensor.power"],"0,17 120,17");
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
 v.thermalMode="focus";
 assert.equal(infoAnchor(v,position).visible,false);
 assert.deepEqual(infoAnchor(v,{...position,solar:true}),{visible:true,y:16.65,roof:true,fade:1});
 assert.equal(infoAnchor(v,{...position,collector:"tank"}).visible,true);
 v.floorId="ground";
 assert.equal(infoAnchor(v,{...position,solar:true}).visible,false);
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

test("card actions, size and free placement are bounded and optional",()=>{
  assert.deepEqual(tileBox({x:-9,y:84,w:130,h:50}),{x:0,y:50,w:100,h:50});
  const [p]=infoPins({infoPins:[{...pin,tap:"toggle",height:1000,layout:"float"}]});
  assert.equal(p.height,600);assert.equal(p.tap,"none");assert.equal(p.layout,"grid");
  assert.equal(pin.height,0);
});
test("pins at a screen edge or overlapping a label stay visible without covering it if space permits",()=>{
  const bounds={width:600,height:500,top:10,bottom:480};
  const place=(x,y,others=[])=>screenPin(x,y,152,60,bounds,others);
  assert.equal(place(-1,100),null);
  assert.deepEqual(place(595,10),{x:520,y:78,w:152,h:60});
  const occupied=place(300,270);
  const p=place(300,270,[occupied]);
  assert.ok(Math.abs(p.y-270)>=65||Math.abs(p.x-300)>=157);
  assert.ok(place(300,270,[{x:300,y:500,w:600,h:500}]));
});
test("icons and readings reflect the selected sensor, locale and unavailable states",()=>{
  assert.equal(iconChoices("PV")[0],"mdi:solar-power");
  assert.equal(iconChoices("Temperatur")[0],"mdi:thermometer");
  assert.equal(iconChoices("PV",{attributes:{icon:"mdi:flash"}})[0],"mdi:flash");
  assert.equal(sensorValue({state:"0.16",attributes:{unit_of_measurement:"kW"}},"de-DE"),"0,16 kW");
  assert.equal(sensorValue({state:"unavailable"}),"—");
});

test("new cards start unbound, and legacy pins keep their actions and tail",()=>{
  for(const key of Object.keys(templates)){
    const preset=cardPreset(key,()=>key);
    assert.ok(preset.rows.every(row=>!row.entity));
  }
  const [pv,solar,legacy]=infoPins({infoPins:[
    {id:"pv",...cardPreset("pv",()=>"power")},
    {id:"solar",...cardPreset("solar",()=>"temp")},
    {id:"old",kind:"pin",tap:"energy",rows:[{id:"p",type:"value",entity:"sensor.pv"}]}
  ]});
  assert.equal(pv.tap,"details");assert.equal(pv.arrow,"energy");assert.ok(linksEnergy(pv));
  assert.equal(solar.arrow,"heat");assert.equal(solar.rows[0].type,"chart");
  assert.equal(legacy.tap,"energy");assert.equal(legacy.arrow,"same");assert.equal(legacy.stem,false);
  assert.equal(designValues("bad").design,"classic");
});
test("moving one Home tile preserves neighbours and displaces overlaps only",()=>{
  assert.deepEqual(homeBox({x:95,y:-4,w:45,h:5000}),{x:55,y:0,w:45,h:600});
  const source=[{id:"a",frame:{x:0,y:0,w:50,h:80}},{id:"b",frame:{x:50,y:0,w:50,h:80}},{id:"c",frame:{x:0,y:88,w:100,h:65}}];
  const moved=placeHome(source,"c",{x:0,y:0,w:50,h:65});
  assert.equal(moved[0].frame.y,69);assert.equal(moved[1].frame.y,0);
  assert.equal(moved[2].frame.y,0);assert.equal(source[2].frame.y,88);
});
test("empty Home toggles can bind only to supported device types",()=>{
  const preset={...cardPreset("light",()=>"r"),id:"light",frame:{x:0,y:0,w:50,h:84}};
  const [home]=infoPins({homeCards:[preset]},true);
  assert.equal(home.rows[0].action,"toggle");assert.equal(home.scene,undefined);
  home.rows[0].entity="sensor.power";
  assert.equal(infoPins({homeCards:[home]},true)[0].rows[0].action,"more-info");
});

test("card effects follow a sensor threshold or a switch and ignore missing readings",()=>{
  const row={entity:"sensor.pv",effect:"pulse",when:"above",threshold:.1};
  const apply=(state,patch={})=>rowEffect({...row,...patch},{"sensor.pv":{state},"light.outside":{state:"on"}});
  assert.equal(apply("0.16"),"pulse");
  for(const bad of ["0.1","0","unavailable","unknown",null,"","Infinity"])assert.equal(apply(bad),"");
  assert.equal(apply("0.09",{when:"below"}),"pulse");
  assert.equal(apply("0",{source:"light.outside",when:"on",effect:"glow"}),"glow");
  assert.equal(apply("0.16",{effect:"none"}),"");
});
test("old building links move into Home and existing solar cards keep their custom sizes",()=>{
  const [solar]=infoPins({infoPins:[{id:"old",arrow:"heat",tap:"building",icon:"mdi:solar-power",height:188}]});
  assert.equal(solar.solar,true);
  assert.equal(solar.tap,"home");
  assert.equal(solar.arrow,"heat");
  assert.equal(solar.height,188);
});
