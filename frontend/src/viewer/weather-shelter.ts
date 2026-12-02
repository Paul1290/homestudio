import {pointInPolygon, type Floor, type Vec2} from "../model.ts";
export interface WeatherShelter { points:Vec2[]; x0:number;x1:number;z0:number;z1:number;bottom:number;top:number; }
export function weatherShelters(floors:readonly Floor[]):WeatherShelter[]{
  return floors.flatMap(f=>f.rooms.filter(r=>!r.outdoor&&r.points.length>=3).map(r=>{
    const xs=r.points.map(p=>p[0]),zs=r.points.map(p=>p[1]);
    return {points:r.points,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs),bottom:f.elevation,top:f.elevation+f.height+0.5};
  }));
}
function covers(s:WeatherShelter,x:number,z:number):boolean {
  return x>=s.x0&&x<=s.x1&&z>=s.z0&&z<=s.z1&&pointInPolygon([x,z],s.points);
}
/** Highest enclosed floor at this ground position. Falling particles stop above it. */
export function shelterTop(shelters:readonly WeatherShelter[],x:number,z:number):number{
  let top=-Infinity;
  for(const s of shelters)if(s.top>top&&covers(s,x,z))top=s.top;
  return top;
}
export function cameraSheltered(shelters:readonly WeatherShelter[],x:number,y:number,z:number):boolean {
  return shelters.some(s=>y>=s.bottom&&y<=s.top&&covers(s,x,z));
}
