import type { Building } from "./model.ts";
import type { HomeAssistant } from "./types.ts";
import type { ThermalSelection } from "./viewer/viewer3d.ts";
import type { ThermalPipeBase } from "./thermal-model.ts";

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
  const numeric=(id:string|undefined)=>{
    const s=id?states[id]:undefined;
    return s?.state.trim()&&Number.isFinite(Number(s.state))?Number(s.state):null;
  };
  const supply=tank?.infoCard?.supply,ret=tank?.infoCard?.return,flow=numeric(supply),back=numeric(ret);
  const unit=supply?states[supply]?.attributes?.unit_of_measurement:undefined;
  const delta=flow!==null&&back!==null&&ret&&unit===states[ret]?.attributes?.unit_of_measurement&&["°C","C","K",undefined].includes(unit as string|undefined)?(flow-back).toFixed(1)+" K":null;
  return {name:tank?.name||pipe?.name||"Wärme",tank,rows:rows.map(r=>({...r,value:value(r.id)})),delta};
}

/** Only binary entities with a known current state can be actuated. */
export function thermalSwitchable(states:HomeAssistant["states"],id:string,readOnly:boolean):boolean{
  return !readOnly&&/^(switch|input_boolean|fan)\.[a-z0-9_]+$/.test(id)&&["on","off"].includes(states[id]?.state);
}
