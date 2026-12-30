import type { Building } from "./model.ts";
import type { HomeAssistant } from "./types.ts";
import type { ThermalSelection } from "./viewer/viewer3d.ts";
import type { ThermalPipeBase } from "./thermal-model.ts";
import { readTemperature,temperatureColor,hsHeaterActive } from "./thermal-visuals.js";

export function thermalDetails(b:Building, selected:ThermalSelection, states:HomeAssistant["states"]){
  const thermal=b.floors.find(f=>f.id===selected.floorId)?.thermal;
  const tank=selected.kind==="tank"?thermal?.tanks.find(t=>t.id===selected.id):undefined;
  const pipe=selected.kind==="pipe"?(selected.floorId==="site"?b.siteThermalPipes:thermal?.pipes)?.find(p=>p.id===selected.id):undefined;
  if(!tank&&!pipe)return null;
  const rows:{label:string;id:string;control:boolean}[]=[], ids=new Set<string>();
  const add=(label:string,id:string|undefined,control=false)=>{
    if(!id||ids.has(id))return;
    ids.add(id);rows.push({label,id,control});
  };
  const related=(p:ThermalPipeBase)=>{
    add(p.name||"Leitung",p.entity,true);
    for(const a of p.attachments??[])add(a.name,a.entity,a.kind==="pump");
  };
  if(tank){
    const c=tank.infoCard;
    add("Temperatur oben",tank.top);add("Temperatur Mitte",tank.middle);add("Temperatur unten",tank.bottom);
    add("Vorlauf",c?.supply);add("Rücklauf",c?.return);add("Durchfluss",c?.rate);
    add("Pumpe / Fluss",c?.status,true);add(c?.extraLabel||"Zusatzwert",c?.extra);
    for(const [i,rod] of (tank.heaters??[]).entries())add("Heizstab "+(i+1),rod.entity,true);
    for(const p of thermal?.pipes??[])if(p.points.some(q=>q.port?.startsWith(tank.id+":")))related(p);
    for(const p of b.siteThermalPipes??[])if(p.hsEndpoints.some(q=>
      (q.plan==="main"&&tank.id===q.tank&&selected.floorId===q.floor)||tank.id===q.plan+":"+q.tank
    ))related(p);
  } else if(pipe)related(pipe);
  const value=(id:string)=>{
    const s=states[id];
    if(!s||["","unknown","unavailable"].includes(s.state))return "–";
    return s.state==="on"?"An":s.state==="off"?"Aus":s.state+(s.attributes?.unit_of_measurement?" "+s.attributes.unit_of_measurement:"");
  };
  const temperature=(id:string|undefined)=>readTemperature(id?states[id]:undefined);
  const supply=tank?.infoCard?.supply,ret=tank?.infoCard?.return,flow=temperature(supply),back=temperature(ret);
  const delta=flow!==null&&back!==null?(flow-back).toFixed(1)+" K":null;
  const layers=tank&&(!tank.kind||tank.kind==="storage")?[["Oben",tank.top],["Mitte",tank.middle],["Unten",tank.bottom]].map(([label,id])=>{
    const t=temperature(id),color=temperatureColor(t).map(c=>Math.round(c*255));
    return {label,value:id?value(id):"–",color:"rgb("+color.join(",")+")"};
  }):null;
  const heaters=tank?.heaters?.map((rod,i)=>({label:"Heizstab "+(i+1),height:Math.max(3,Math.min(93,rod.height)),active:hsHeaterActive(states[rod.entity]?.state)}))??[];
  return {name:tank?.name||pipe?.name||"Wärme",tank,rows:rows.map(r=>({...r,value:value(r.id)})),delta,layers,heaters};
}

/** Only binary entities with a known current state can be actuated. */
export function thermalSwitchable(states:HomeAssistant["states"],id:string,readOnly:boolean):boolean{
  return !readOnly&&/^(switch|input_boolean|fan)\.[a-z0-9_]+$/.test(id)&&["on","off"].includes(states[id]?.state);
}
