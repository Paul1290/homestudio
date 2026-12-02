import {Group,Mesh,MeshBasicMaterial,CylinderGeometry,TorusGeometry,Vector3,Float32BufferAttribute,CanvasTexture,Sprite,SpriteMaterial} from "three";
import {thermalColor,portPoint,resolvePoint,roleColor,reading,type ThermalFloor,type ThermalTank,type ThermalMode} from "../homestudio-dashboard/thermal.ts";
type State={state:string};
type TankVisual={tank:ThermalTank;body:Mesh<CylinderGeometry,MeshBasicMaterial>;values:(number|null)[];target:(number|null)[];label:Sprite;canvas:HTMLCanvasElement;key:string};
type Flow={mesh:Mesh;path:Vector3[];length:number;offset:number;entity:string};
export class ThermalLayer {
 readonly group=new Group();private tanks:TankVisual[]=[];private flows:Flow[]=[];private states:Record<string,State>={};private mode:ThermalMode="normal";
 constructor(data:ThermalFloor){
  for(const t of data.tanks)this.addTank(t);
  for(const p of data.pipes){const path=p.points.map(q=>resolvePoint(q,data.tanks)).map(q=>new Vector3(q.x,q.y,q.z));const color=roleColor(p.role);let length=0;
   for(let i=1;i<path.length;i++){this.tube(this.group,path[i-1],path[i],p.diameter/2,color);length+=path[i].distanceTo(path[i-1]);}
   if(length>0&&p.entity){for(let i=0;i<Math.min(16,Math.max(2,Math.ceil(length/1.1)));i++){const m=new Mesh(new CylinderGeometry(p.diameter*.65,p.diameter*.65,.12,10),new MeshBasicMaterial({color:0xffffff}));this.group.add(m);this.flows.push({mesh:m,path,length,offset:i*1.1,entity:p.entity});}}
  }
 }
 private tube(group:Group,a:Vector3,b:Vector3,r:number,color:string|number){const d=b.clone().sub(a);if(d.length()<.001)return;const m=new Mesh(new CylinderGeometry(r,r,d.length(),12),new MeshBasicMaterial({color}));m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new Vector3(0,1,0),d.normalize());group.add(m);}
 private addTank(t:ThermalTank){
  const g=new Group();g.position.set(t.x,t.y,t.z);this.group.add(g);const r=t.diameter/2,h=t.height;
  const geo=new CylinderGeometry(r,r,h*.86,40,18);const pos=geo.getAttribute("position");geo.setAttribute("color",new Float32BufferAttribute(new Float32Array(pos.count*3),3));
  const body=new Mesh(geo,new MeshBasicMaterial({vertexColors:true}));body.position.y=h*.5;g.add(body);
  const metal=new MeshBasicMaterial({color:0x9aaab7});
  for(const y of [h*.06,h*.94]){const cap=new Mesh(new CylinderGeometry(r*.99,r*.99,h*.12,40),metal);cap.position.y=y;g.add(cap);}
  for(const y of [h*.08,h*.35,h*.65,h*.92]){const ring=new Mesh(new TorusGeometry(r+.008,.016,8,40),metal);ring.rotation.x=Math.PI/2;ring.position.y=y;g.add(ring);}
  for(const a of [0,2.1,4.2]){const foot=new Mesh(new CylinderGeometry(.035,.045,.12,12),metal);foot.position.set(Math.sin(a)*r*.7,.04,Math.cos(a)*r*.7);g.add(foot);}
  for(const p of t.ports){const pt=portPoint(t,p),a=p.angle*Math.PI/180,y=pt.y-t.y;const from=new Vector3(Math.sin(a)*r,y,Math.cos(a)*r),to=new Vector3(pt.x-t.x,y,pt.z-t.z);this.tube(g,from,to,p.diameter/2,roleColor(p.role));const collar=new Mesh(new CylinderGeometry(p.diameter*.85,p.diameter*.85,.045,12),metal);collar.position.copy(to);collar.quaternion.setFromUnitVectors(new Vector3(0,1,0),new Vector3(Math.sin(a),0,Math.cos(a)));g.add(collar);}
  const canvas=document.createElement("canvas");canvas.width=512;canvas.height=256;const texture=new CanvasTexture(canvas);const label=new Sprite(new SpriteMaterial({map:texture,transparent:true,depthTest:false,depthWrite:false}));label.position.set(r+.6,h*.64,0);label.scale.set(1.7,.85,1);g.add(label);label.renderOrder=20;
  const v:TankVisual={tank:t,body,values:[null,null,null],target:[null,null,null],label,canvas,key:"unpainted"};this.tanks.push(v);this.paint(v);
 }
 private paint(v:TankVisual){
  const attr=v.body.geometry.getAttribute("color");const pos=v.body.geometry.getAttribute("position");
  const colors=v.values.map(thermalColor);
  for(let i=0;i<pos.count;i++){const k=Math.max(0,Math.min(1,pos.getY(i)/(v.tank.height*.86)+.5))*2;const n=Math.min(1,Math.floor(k)),f=k-n;const a=colors[n],b=colors[n+1];attr.setXYZ(i,a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f);}attr.needsUpdate=true;
  const key=v.target.map(n=>n===null?"–":n.toFixed(1)).join("|");if(key===v.key)return;v.key=key;
  const c=v.canvas.getContext("2d");if(!c)return;c.clearRect(0,0,512,256);c.fillStyle="#101c2e";c.fillRect(0,0,512,256);c.fillStyle="#eaf4ff";c.font="bold 34px sans-serif";c.fillText(v.tank.name.slice(0,24),20,43);c.font="30px sans-serif";
  for(let i=0;i<3;i++){const k=2-i,col=thermalColor(v.target[k]);c.fillStyle="rgb("+col.map(x=>Math.round(x*255)).join(",")+")";c.fillRect(20,65+i*58,14,39);c.fillStyle="#edf6ff";c.fillText(["Oben","Mitte","Unten"][i]+"   "+(v.target[k]===null?"–":v.target[k]!.toFixed(1)+" °C"),48,95+i*58);}
  v.label.material.map!.needsUpdate=true;
 }
 update(states:Record<string,State>,mode:ThermalMode){this.states=states;this.mode=mode;this.group.visible=mode!=="off";for(const v of this.tanks){v.target=[v.tank.bottom,v.tank.middle,v.tank.top].map(id=>reading(states[id]?.state));}this.step(0,1);}
 step(now:number,dt:number):boolean{
  if(this.mode==="off")return false;let moving=false;
  for(const v of this.tanks){let changed=false;v.values=v.values.map((n,i)=>{const t=v.target[i];if(t===null||n===null){changed=changed||n!==t;return t;}if(Math.abs(n-t)<.03){changed=changed||n!==t;return t;}changed=true;moving=true;return n+(t-n)*Math.min(1,dt/400);});if(changed||!v.key)this.paint(v);}
  for(const f of this.flows){const st=this.states[f.entity]?.state;const on=st==="on"||st==="heating"||(reading(st)??0)>0;f.mesh.visible=on;if(!on)continue;moving=true;let at=(now*.0008+f.offset)%f.length;for(let i=1;i<f.path.length;i++){const a=f.path[i-1],b=f.path[i],l=a.distanceTo(b);if(l<.001)continue;if(at<=l){f.mesh.position.copy(a).lerp(b,at/l);f.mesh.quaternion.setFromUnitVectors(new Vector3(0,1,0),b.clone().sub(a).normalize());break;}at-=l;}}
  return moving;
 }
 dispose(){const mats=new Set<any>();this.group.traverse(o=>{if(o instanceof Mesh){o.geometry.dispose();mats.add(o.material);}else if(o instanceof Sprite){o.material.map?.dispose();mats.add(o.material);}});for(const m of mats)m.dispose();this.group.removeFromParent();}
}
