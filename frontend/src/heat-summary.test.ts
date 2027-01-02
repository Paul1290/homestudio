import assert from "node:assert/strict";
import {test} from "node:test";
import type {HassEntity} from "./types.ts";
import type {ThermalTank,ResolvedSiteThermalPipe} from "./thermal-model.ts";
import {heatMonth,heatNetwork,heatSources,pipeValues,pumpState,type HeatTarget} from "./heat-summary.ts";

function state(state:string,unit?:string):HassEntity {
  return {entity_id:"",state,attributes:{unit_of_measurement:unit}};
}

test("heat groups use live monthly values and exclude the combined meter",()=>{
  const s={
    "sensor.waerme_nord_monat":state("1000","Wh"),
    "sensor.waerme_sued_monat":state(".003","MWh"),
    "sensor.waerme_beide_monat":state("4","kWh"),
    "sensor.waerme_nord_anteil_monat":state("24.9","%"),
    "sensor.waerme_nord_vorlauf":state("55","°C"),
    "sensor.waerme_nord_ruecklauf":state("40","°C"),
    "sensor.strom_monat":state("365","kWh")
  };
  const keys=heatSources(s);
  assert.deepEqual(keys.map(k=>k.name),["Nord","Sued"]);
  const m=heatMonth(keys,s);
  assert.equal(m.total,4);
  assert.deepEqual(m.circuits.map(c=>c.consumption),[1,3]);
  assert.deepEqual(m.circuits.map(c=>c.shareValue),[24.9,75]);
  s["sensor.waerme_nord_monat"]=state("unavailable","Wh");
  assert.equal(heatMonth(keys,s).circuits[1].shareValue,null);
  assert.equal(heatMonth(keys,s).total,null);
});

test("no monthly total is invented from power, failed or zero meters",()=>{
  const s={"sensor.waerme_a_monat":state("0","kWh"),"sensor.waerme_b_monat":state("0","kWh")};
  const keys=heatSources(s);
  assert.deepEqual(heatMonth(keys,s).circuits.map(c=>c.shareValue),[null,null]);
  for (const bad of [state("3","kW"),state("unknown"),state("","kWh"),state("-1","kWh")]){
    s["sensor.waerme_a_monat"]=bad;
    assert.equal(heatMonth(keys,s).total,null);
  }
});

test("pump status distinguishes idle, active and offline. Return temperature uses the same units",()=>{
  assert.deepEqual(["off","on","running","unavailable","unknown","0","3",""].map(v=>pumpState({p:state(v)},"p")),
    [false,true,true,null,null,false,true,null]);
  assert.deepEqual(pipeValues({a:state("50","°C"),b:state("86","°F")},"a","b"),{supply:50,back:30,delta:20});
  assert.equal(pipeValues({a:state("50","°C")},"a","b").delta,null);
});

test("storage, room climate, pump switches and linked sensors remain distinct across buildings",()=>{
  const tank={id:"buffer",top:"sensor.hot",infoCard:{supply:"sensor.supply"}} as ThermalTank;
  const pipe:ResolvedSiteThermalPipe={id:"line",entity:"switch.pump",role:"supply",diameter:.1,name:"Vorlauf",points:[],
    hsEndpoints:[{plan:"west",floor:"eg",tank:"buffer",port:"v"}],attachments:[{id:"t",kind:"sensor",name:"Vorlauf",entity:"sensor.supply",position:.5}]};
  const targets:HeatTarget[]=[
    {kind:"heat",name:"A",planId:"west",floorId:"eg",tank},
    {kind:"heat",name:"B",planId:"east",floorId:"eg",tank:{...tank,infoCard:{}}},
    {kind:"heat",name:"a",pipe},{kind:"heat",name:"b",pipe:{...pipe,role:"return",attachments:[]}},
    {kind:"device",name:"Flur",entity:"climate.zone"},{kind:"heat",name:"Heizung",entity:"climate.zone"},
    {kind:"device",name:"Temperatur",entity:"sensor.temp"}
  ];
  const m=heatNetwork(targets,{"sensor.supply":state("40","°C")});
  assert.equal(m.stores.length,2);
  assert.deepEqual(m.stores.map(t=>t.pumps.length),[1,0]);
  assert.deepEqual(m.stores.map(t=>t.lines.length),[1,0]);
  assert.equal(m.pumps.length,0);
  assert.equal(m.rooms.length,1);
});

test("a pump without a meter does not change shares and an explicit pump mapping wins",()=>{
  const s={
    "sensor.waerme_links_monat":state("2","kWh"),
    "sensor.waerme_rechts_monat":state("3","kWh"),
    "sensor.waerme_zentrale_vorlauf":state("65","°C"),
    "binary_sensor.waerme_zentrale_pumpe_aktiv":state("on"),
    "input_text.waerme_zentrale_pumpe":state("switch.ladepumpe"),
    "switch.vorlauf_links":state("off")
  };
  const m=heatMonth(heatSources(s),s);
  assert.equal(m.total,5);
  assert.deepEqual(m.circuits.map(c=>c.shareValue),[40,60,null]);
  assert.equal(m.circuits[2].actuator,"switch.ladepumpe");
  assert.equal(m.circuits[0].pump,"switch.vorlauf_links");
});
