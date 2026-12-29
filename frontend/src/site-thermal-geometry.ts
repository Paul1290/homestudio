// The shared property catalogue is used by both the 3D view and dashboard.
import type { Building } from "./model.ts";
import type { PlanSite } from "./api.ts";
import type { ThermalPoint,ThermalPortRef,ThermalRole,ThermalKind,SiteThermalPipe,ResolvedSiteThermalPipe } from "./thermal-model.ts";
type Plan = {id:string;building?:Building|null;site?:PlanSite|null};
type Port = {ref:ThermalPortRef;key:string;point:ThermalPoint;role:ThermalRole;name:string;tankName:string;floorName:string;height:number;angle:number;localHeight:number};
type Tank = ThermalPoint & {plan:string;floor:string;floorName:string;tank:string;name:string;kind:ThermalKind;diameter:number;elevation:number;ports:Port[]};
type Catalogue = {ports:Port[];tanks:Tank[];rooms:{plan:string;floor:string;name:string;points:{x:number;z:number}[]}[];local:{role:ThermalRole;points:ThermalPoint[]}[]};

export function hsPipeAt(points:readonly ThermalPoint[],fraction:number){
  if(!points.length)return null;
  const lengths=points.slice(1).map((p,i)=>Math.hypot(p.x-points[i].x,p.y-points[i].y,p.z-points[i].z));
  let distance=Math.min(1,Math.max(0,Number.isFinite(fraction)?fraction:0))*lengths.reduce((a,b)=>a+b,0);
  for(let i=0;i<lengths.length;i++){
    const len=lengths[i];
    if(len>1e-9&&distance<=len+1e-9){
      const a=points[i],b=points[i+1],t=Math.min(1,distance/len);
      return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t,dx:(b.x-a.x)/len,dy:(b.y-a.y)/len,dz:(b.z-a.z)/len};
    }
    distance-=len;
  }
  return {...points[points.length-1],dx:0,dy:1,dz:0};
}
export const hsHeatKey=(ref:ThermalPortRef)=>JSON.stringify([ref.plan,ref.floor,ref.tank,ref.port]);
export function hsHeatCatalog(main:Building|null|undefined,others:readonly Plan[]):Catalogue{
  const result:Catalogue={ports:[],tanks:[],rooms:[],local:[]};
  const plans:Plan[]=[{id:"main",building:main,site:{on:true,x:0,y:0,rot:0}},...others.filter(p=>p.site?.on&&p.building)];
  for(const p of plans){
    if(!p.building||!p.site)continue;
    const s=p.site,rad=s.rot*Math.PI/180,cs=Math.cos(rad),sn=Math.sin(rad);
    const move=(x:number,z:number)=>({x:x*cs-z*sn+s.x,z:x*sn+z*cs+s.y});
    for(const fl of p.building.floors){
      for(const room of fl.rooms??[])result.rooms.push({plan:p.id,floor:fl.id,name:room.name,points:room.points.map(([x,z])=>move(x,z))});
      const byPort=new Map<string,ThermalPoint>();
      for(const tank of fl.thermal?.tanks??[]){
        const t:Tank={...move(tank.x,tank.z),plan:p.id,floor:fl.id,floorName:fl.name,tank:tank.id,name:tank.name,kind:tank.kind??"storage",diameter:tank.diameter,elevation:fl.elevation,y:fl.elevation+tank.y,ports:[]};
        for(const port of tank.ports??[]){
          const angle=(port.angle+(tank.rotation??0))*Math.PI/180,r=tank.diameter/2+.1,ref={plan:p.id,floor:fl.id,tank:tank.id,port:port.id};
          const localHeight=tank.y+tank.height*port.height/100+(tank.kind==="solar_thermal"?Math.cos(port.angle*Math.PI/180)*r*Math.tan((tank.pitch??0)*Math.PI/180):0);
          const point={...move(tank.x+Math.sin(angle)*r,tank.z+Math.cos(angle)*r),y:fl.elevation+localHeight};
          const entry:Port={ref,key:hsHeatKey(ref),point,role:port.role,name:port.name,tankName:tank.name,floorName:fl.name,height:port.height,angle:((port.angle+(tank.rotation??0)-s.rot)%360+360)%360,localHeight};
          result.ports.push(entry);t.ports.push(entry);byPort.set(tank.id+":"+port.id,point);
        }
        result.tanks.push(t);
      }
      for(const pipe of fl.thermal?.pipes??[])result.local.push({role:pipe.role,points:pipe.points.map(pt=>(pt.port?byPort.get(pt.port):undefined)??{...move(pt.x,pt.z),y:fl.elevation+pt.y})});
    }
  }
  return result;
}
export function hsHeatResolve(pipes:readonly SiteThermalPipe[]|undefined,catalog:Catalogue):ResolvedSiteThermalPipe[]{
  const byKey=new Map(catalog.ports.map(p=>[p.key,p.point]));
  return (pipes??[]).flatMap(pipe=>{
    const points=pipe.points.map(p=>"plan" in p?byKey.get(hsHeatKey(p)):p);
    if(!points.every((p):p is ThermalPoint=>!!p&&[p.x,p.y,p.z].every(Number.isFinite)))return [];
    return [{...pipe,hsEndpoints:pipe.points.filter((p):p is ThermalPortRef=>"plan" in p),points:points.map(({x,y,z})=>({x,y,z}))}];
  });
}
