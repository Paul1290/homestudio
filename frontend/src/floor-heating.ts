import type { Building } from "./model.ts";
import type { HomeAssistant } from "./types.ts";
import type { ThermalMode } from "./load-thermal.ts";
import type { PatchPiece } from "./viewer/viewer3d.ts";
import { heatingLoops, normalizeRoomHeating } from "./floor-heating-geometry.js";

export function heatingPatches(b:Building, states:HomeAssistant["states"], mode:ThermalMode, dimmed:boolean):PatchPiece[]{
  if(mode==="off")return [];
  const defaults=b.settings.homestudio_heating;
  const active=(id:string|null|undefined):boolean=>{
    if(!id||id==="none")return false;
    const state=states[id];
    if(!state)return false;
    if(id.startsWith("climate."))return state.attributes.hvac_action==="heating";
    const value=state.state.trim().toLowerCase();
    if(["on","open","opened","heating","heat","true","active","running"].includes(value))return true;
    if(["off","closed","idle","false","inactive","standby","unknown","unavailable",""].includes(value))return false;
    const n=Number(value);return Number.isFinite(n)&&n>0;
  };
  const enabled=(id:string|null|undefined)=>mode==="focus"?!!id&&id!=="none":active(id);
  const out:PatchPiece[]=[];
  for(const floor of b.floors)for(const room of floor.rooms){
    if(room.outdoor||(!room.heating&&!defaults?.entities?.[room.id]))continue;
    const conf=normalizeRoomHeating(room.heating??{mode:defaults?.mode??"surface",entity:defaults?.entities?.[room.id]??null});
    if(conf.mode==="off")continue;
    const entities=Array.from({length:conf.circuitCount??1},(_,i)=>conf.circuitEntities?.[i]??conf.entity);
    if(!entities.some(enabled))continue;
    const shapes=conf.mode==="loops"?heatingLoops(room.points,conf).circuits.flatMap((c,i)=>enabled(entities[i])?c.shapes:[]):[room.points];
    const color=[1,3,5].map(i=>parseInt(conf.color.slice(i,i+2),16)/255) as PatchPiece["color"];
    for(const points of shapes)out.push({floorId:floor.id,points,y:.025,color,opacity:conf.brightness*(dimmed?.3:conf.mode==="loops"?1:.5),glow:true});
  }
  return out;
}
