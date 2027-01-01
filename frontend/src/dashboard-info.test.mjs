import {test} from "node:test";
import assert from "node:assert/strict";
import {infoPins,pinInView,historyCurve,infoPosition,refreshInfoHistory} from "./dashboard-info.js";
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
 assert.deepEqual(infoPosition(over),{scene:"site",building:"main",floor:"og",x:3,y:6.65,z:-4});
});
test("history requests are batched and throttled",async()=>{
 const calls=[],over={hass:{callWS:async req=>{calls.push(req);return {"sensor.power":[{s:"2"},{s:"3"}]};}},isConnected:true,requestUpdate(){}};
 await refreshInfoHistory(over,[pin,pin]);await refreshInfoHistory(over,[pin]);
 assert.equal(calls.length,1);assert.deepEqual(calls[0].entity_ids,["sensor.power"]);assert.equal(over.infoHistory["sensor.power"].length,2);
});
