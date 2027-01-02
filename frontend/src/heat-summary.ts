import type { HomeAssistant } from "./types.ts";
import type { ThermalTank, ThermalPipe, ResolvedSiteThermalPipe } from "./thermal-model.ts";
import { readTemperature } from "./thermal-visuals.js";

type States = HomeAssistant["states"];
export interface HeatTarget {
  kind: string; name: string; planName?: string; planId?: string|null; floorId?: string;
  entity?: string; tank?: ThermalTank; pipe?: ThermalPipe | ResolvedSiteThermalPipe;
}
type Source = { metered: boolean; key: string; name: string; energy: string; share: string; pump: string; supply: string; back: string; power: string };

const number = (states: States, id: string) => {
  const raw = String(states[id]?.state ?? "").trim();
  return raw && Number.isFinite(Number(raw)) ? Number(raw) : null;
};
export function pumpState(states: States, id: string) {
  const raw = states[id]?.state;
  if (["on","running","heating"].includes(raw)) return true;
  if (["off","idle","stopped"].includes(raw)) return false;
  const value = number(states,id);
  return value === null || value < 0 ? null : value > 0;
}

// Discover the existing heat distribution package by its entity families.
// No household names or historic readings are embedded in the dashboard.
export function heatSources(states: States): Source[] {
  const keys = new Set<string>();
  for (const id of Object.keys(states)) {
    const key = /^sensor\.waerme_(.+?)_(?:anteil_monat|monat|vorlauf|ruecklauf)$/.exec(id)?.[1];
    if (key && !/^(beide|gesamt|summe|total)$/.test(key)) keys.add(key);
  }
  return [...keys].map(key => {
    const prefix = "sensor.waerme_"+key+"_";
    const pump = "binary_sensor.waerme_"+key+"_pumpe_aktiv";
    const name = key.replaceAll("_"," ").replace(/\b\w/g, s=>s.toUpperCase());
    const energy=prefix+"monat", share=prefix+"anteil_monat";
    return {key,name,energy,share,pump,metered:!!(states[share] || states[energy]),
      supply:prefix+"vorlauf",back:prefix+"ruecklauf",power:prefix+"leistung"};
  }).filter(c => c.metered || states[c.pump]);
}

function kwh(states: States, id: string) {
  const value = number(states,id);
  const unit = states[id]?.attributes?.unit_of_measurement;
  const scale = unit === "MWh" ? 1000 : unit === "Wh" ? .001 : unit === "kWh" ? 1 : null;
  return value === null || value < 0 || scale === null ? null : value*scale;
}
export function heatMonth(sources: Source[], states: States) {
  const values = sources.filter(c=>c.metered).map(c=>kwh(states,c.energy));
  // Never inflate one consumer to 100% when a meter is offline.
  const total = values.length && values.every(v=>v!==null) ? values.reduce((a,v)=>a+v,0) : null;
  const circuits = sources.map(c => {
    const consumption=kwh(states,c.energy);
    const linked=states["input_text.waerme_"+c.key+"_pumpe"]?.state?.trim();
    const actuator=linked && linked!=="unknown" && linked!=="unavailable" ? linked : "switch.vorlauf_"+c.key;
    const pump=states[c.pump] ? c.pump : actuator;
    const reported = number(states,c.share);
    const share = reported !== null && reported >= 0 && reported <= 100
      ? reported : total && values.length > 1 && consumption!==null ? 100*consumption/total : null;
    return {...c,pump,actuator,shareValue:share,consumption};
  });
  return {total,circuits};
}

type Signal = {id:string; label:string};
type Store = {target: HeatTarget; layers: Signal[]; lines: Signal[]; pumps: Signal[]};
export function heatNetwork(targets: HeatTarget[], states: States) {
  const stores: Store[] = [], sources: HeatTarget[] = [], rooms: HeatTarget[] = [];
  const pipes = targets.filter(t=>t.pipe);
  const pumps = new Map<string,Signal>();
  const seen = new Set<string>();
  const pump = (id: string, label: string) => {
    if (id && !pumps.has(id)) pumps.set(id,{id,label});
  };
  for (const t of targets) {
    if (t.entity?.startsWith("climate.") && !seen.has(t.entity)) {
      rooms.push(t); seen.add(t.entity);
    }
    const tank=t.tank;
    if (!tank) continue;
    if (tank.kind && tank.kind!=="storage") {sources.push(t); continue;}
    const store:Store = {target:t,layers:[],lines:[],pumps:[]};
    for (const [id,label] of [[tank.top,"Oben"],[tank.middle,"Mitte"],[tank.bottom,"Unten"]])
      if (id) store.layers.push({id,label});
    const card=tank.infoCard;
    if (card?.supply) store.lines.push({id:card.supply,label:"Vorlauf"});
    if (card?.return) store.lines.push({id:card.return,label:"Rücklauf"});
    if (card?.status) store.pumps.push({id:card.status,label:"Pumpe"});
    stores.push(store);
  }
  for (const t of pipes) {
    const p=t.pipe!;
    const linked = stores.filter(({target:a}) => "hsEndpoints" in p
      ? p.hsEndpoints.some(q=>q.plan===(a.planId??"main") && q.floor===a.floorId && q.tank===a.tank!.id)
      : t.planId===a.planId && t.floorId===a.floorId && p.points.some(q=>q.port?.startsWith(a.tank!.id+":")));
    const attached = p.attachments ?? [];
    const name = p.name || (p.role==="return"?"Rücklauf":p.role==="supply"?"Vorlauf":"Leitung");
    const signals = attached.filter(a=>a.kind==="pump" && a.entity).map(a=>({id:a.entity,label:a.name||name}));
    if (!signals.length && /^(switch|input_boolean|binary_sensor|fan)\./.test(p.entity))
      signals.push({id:p.entity,label: String(states[p.entity]?.attributes?.friendly_name || name)});
    for (const {id,label} of signals) {
      if (linked.length===1 && !linked[0].pumps.some(a=>a.id===id)) linked[0].pumps.push({id,label});
      else pump(id,label);
    }
    const probes = [{entity:p.entity,name},...attached.filter(a=>a.kind==="sensor")];
    for (const a of probes) {
      const attr=states[a.entity]?.attributes;
      if (!a.entity || !(attr?.device_class==="temperature" || ["°C","°F","K","C"].includes(String(attr?.unit_of_measurement)))) continue;
      for (const store of linked) if (!store.lines.some(l=>l.id===a.entity))
        store.lines.push({id:a.entity,label:a.name||name});
    }
  }
  for (const store of stores) for (const p of store.pumps) pumps.delete(p.id);
  return {stores,sources,rooms,pumps:[...pumps.values()]};
}

export function pipeValues(states: States, supply?: string, back?: string) {
  const a=readTemperature(states[supply??""]), b=readTemperature(states[back??""]);
  return {supply:a,back:b,delta:a==null || b==null ? null : a-b};
}
