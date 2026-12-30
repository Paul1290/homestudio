import type {Building} from "./model.ts";
declare const __HS_FLOOR_HEATING_HASH__: string;
type HeatingModule=typeof import("./floor-heating.ts");
let loading:Promise<HeatingModule>|undefined;
export function heatingEntities(b:Building):string[]{
  const ids=new Set<string>();
  const add=(id:string|null|undefined)=>{if(id&&id!=="none")ids.add(id);};
  for(const id of Object.values(b.settings.homestudio_heating?.entities??{}))add(id);
  for(const f of b.floors)for(const r of f.rooms){add(r.heating?.entity);for(const id of r.heating?.circuitEntities??[])add(id);}
  return [...ids];
}
export function loadFloorHeating():Promise<HeatingModule>{
  if(!loading){const url=new URL(`./homestudio-floor-heating.js?v=${__HS_FLOOR_HEATING_HASH__}`,import.meta.url);
    loading=import(url.href).catch(error=>{loading=undefined;throw error;});
  }
  return loading!;
}
