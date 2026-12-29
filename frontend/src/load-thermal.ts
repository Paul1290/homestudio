import {load3d} from "./load3d.ts";
import type {Building} from "./model.ts";
import type {FloorplanViewer,ThermalHooks} from "./viewer/viewer3d.ts";
declare const __HS_THERMAL_HASH__: string;
export type ThermalMode = "normal"|"focus"|"off";
export function hasThermal(b:Building):boolean{
  return !!b.siteThermalPipes?.length||b.floors.some(f=>!!(f.thermal?.tanks.length||f.thermal?.pipes.length));
}
export function thermalEntities(b:Building):string[]{
  const result=new Set<string>();
  const add=(id:string|undefined)=>{if(id)result.add(id);};
  const pipe=(p:{entity:string;attachments?:{entity:string}[]})=>{add(p.entity);for(const a of p.attachments??[])add(a.entity);};
  for(const f of b.floors){
    for(const tank of f.thermal?.tanks??[]){
      add(tank.top);add(tank.middle);add(tank.bottom);
      for(const rod of tank.heaters??[])add(rod.entity);
      for(const key of ["supply","return","status","rate","extra"] as const)add(tank.infoCard?.[key]);
    }
    for(const p of f.thermal?.pipes??[])pipe(p);
  }
  for(const p of b.siteThermalPipes??[])pipe(p);
  return [...result];
}
export async function loadThermal(viewer:FloorplanViewer):Promise<ThermalHooks>{
  const url=new URL(`./homestudio-thermal.js?v=${__HS_THERMAL_HASH__}`,import.meta.url);
  const [mod,three]=await Promise.all([import(url.href),load3d()]);
  return mod.createThermalController(viewer,three.thermalLib);
}
