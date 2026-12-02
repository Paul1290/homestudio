import type {Vec2} from "../model.ts";
export type ThermalMode="normal"|"focus"|"off";
export type ThermalRole="supply"|"return"|"neutral";
export interface ThermalPort {id:string;name:string;height:number;angle:number;diameter:number;role:ThermalRole}
export type ThermalBadgePosition="inside"|"right"|"left"|"off";
export interface ThermalBadgeOptions {position?:ThermalBadgePosition;scale?:number;opacity?:number;offset?:number;levelName?:boolean;decimals?:0|1;top?:boolean;middle?:boolean;bottom?:boolean}
export function badgeOptions(t:ThermalTank){return {position:"inside" as ThermalBadgePosition,scale:1,opacity:.85,offset:.12,levelName:false,decimals:1 as 0|1,top:true,middle:true,bottom:true,...t.badges};}
export const thermalLevels=["bottom","middle","top"] as const;
export function visibleThermalReading(t:ThermalTank,i:number,value:number|null):boolean {const level=thermalLevels[i];const o=badgeOptions(t);return !!level&&o.position!=="off"&&o[level]!==false&&!!t[level]&&value!==null&&Number.isFinite(value);}
export interface ThermalTank {badges?:ThermalBadgeOptions;id:string;name:string;x:number;z:number;y:number;diameter:number;height:number;top:string;middle:string;bottom:string;ports:ThermalPort[]}
export interface ThermalPoint {x:number;y:number;z:number;port?:string}
export interface ThermalPipe {id:string;name:string;role:ThermalRole;diameter:number;entity:string;points:ThermalPoint[]}
export interface ThermalFloor {tanks:ThermalTank[];pipes:ThermalPipe[]}
export const emptyThermal=():ThermalFloor=>({tanks:[],pipes:[]});
export function portPoint(t:ThermalTank,p:ThermalPort):ThermalPoint {
 const a=p.angle*Math.PI/180,r=t.diameter/2+.1;
 return {x:t.x+Math.sin(a)*r,z:t.z+Math.cos(a)*r,y:t.y+t.height*p.height/100,port:t.id+":"+p.id};
}
export function resolvePoint(p:ThermalPoint,tanks:readonly ThermalTank[]):ThermalPoint{
 if(p.port)for(const t of tanks)for(const port of t.ports)if(p.port===t.id+":"+port.id)return portPoint(t,port);
 return p;
}
export function thermalColor(temp:number|null):[number,number,number]{
 if(temp===null||!Number.isFinite(temp))return [.32,.37,.45];
 const stops:[number,[number,number,number]][]=[[10,[.12,.32,1]],[25,[.1,.75,1]],[40,[.15,.85,.55]],[55,[1,.82,.16]],[70,[1,.3,.06]],[90,[.85,.04,.04]]];
 for(let i=1;i<stops.length;i++){const [h,b]=stops[i],[l,a]=stops[i-1];if(temp<=h){const k=Math.max(0,(temp-l)/(h-l));return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];}}
 return stops[stops.length-1][1];
}
export const roleColor=(role:ThermalRole)=>role==="supply"?"#ff633f":role==="return"?"#329bff":"#aab8ca";
export function reading(s:string|undefined):number|null {if(!s||!s.trim())return null;const n=Number(s);return Number.isFinite(n)?n:null;}
export function shiftThermal(t:ThermalFloor|undefined,mv:(p:Vec2)=>Vec2,rot:number,prefix:(s:string)=>string):ThermalFloor|undefined{
 if(!t)return undefined;
 return {tanks:t.tanks.map(v=>{const [x,z]=mv([v.x,v.z]);return {...v,id:prefix(v.id),x,z,ports:v.ports.map(p=>({...p,angle:(p.angle-rot+360)%360}))};}),pipes:t.pipes.map(p=>({...p,id:prefix(p.id),points:p.points.map(q=>{const [x,z]=mv([q.x,q.z]);return {...q,x,z,port:q.port?prefix(q.port):undefined};})}))};
}
