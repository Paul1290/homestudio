export type Point = [number, number];
export type HeatingDisplay = "surface" | "loops" | "off";
/** Generate decorative pipe strips inside a simple room polygon, in metres.
 * Disconnected spans are intentional; this is not a hydraulic installation plan.
 */
export function heatingStrips(polygon: readonly Point[], spacing = 0.18, width = 0.025, centers?: readonly number[]): Point[][] {
  if (polygon.length < 3 || polygon.some(p => !p.every(Number.isFinite))) return [];
  spacing = Math.max(0.08, Math.min(1, Number.isFinite(spacing) ? spacing : 0.18));
  width = Math.max(0.005, Math.min(spacing / 3, Number.isFinite(width) ? width : 0.025));
  const min = Math.min(...polygon.map(p => p[1]));
  const max = Math.max(...polygon.map(p => p[1]));
  const out: Point[][] = [];
  function spans(y: number): [number, number][] {
    const xs: number[] = [];
    for (let i=0; i<polygon.length; i++) {
      const [ax,ay]=polygon[i], [bx,by]=polygon[(i+1)%polygon.length];
      if ((ay<=y && by>y)||(by<=y && ay>y)) xs.push(ax+(y-ay)*(bx-ax)/(by-ay));
    }
    xs.sort((a,b)=>a-b);
    const pairs: [number,number][]=[];
    for(let i=0;i+1<xs.length;i+=2) pairs.push([xs[i],xs[i+1]]);
    return pairs;
  }
  const positions = centers ?? Array.from({length:Math.min(4000,Math.max(0,Math.ceil((max-min)/spacing)))},(_,i)=>min+spacing*(i+0.5));
  for(const y of positions) {
    if(y-width/2<=min || y+width/2>=max || out.length>=4000) continue;
    const lo=y-width/2, hi=y+width/2;
    // Avoid strips crossing a polygon vertex where the cross-section changes topology.
    if(polygon.some(p=>p[1]>=lo && p[1]<=hi)) continue;
    const a=spans(lo), b=spans(hi);
    if(a.length!==b.length) continue;
    for(let i=0;i<a.length;i++){
      const left=Math.max(a[i][0],b[i][0])+width;
      const right=Math.min(a[i][1],b[i][1])-width;
      if(right>left) out.push([[left,lo],[right,lo],[right,hi],[left,hi]]);
    }
  }
  return out;
}

export interface HeatingLook {
  mode: HeatingDisplay;
  entity: string | null;
  spacing: number;
  width: number;
  color: string;
  brightness: number;
  direction: "horizontal" | "vertical";
  pattern?: "spiral" | "meander";
  edgeGap?: number;
  bendRadius?: number;
  startSide?: "top" | "right" | "bottom" | "left";
  circuitCount?: number;
  /** Minimum clear distance between circuits in metres. */
  circuitGap?: number;
  /** Manual split positions, normalized along the axis perpendicular to the pipe runs. */
  circuitSplits?: number[] | null;
  /** An optional entity per circuit; null inherits the room entity. */
  circuitEntities?: (string | null)[];
  /** Optional direction per circuit; null keeps the room default. */
  circuitDirections?: (HeatingLook["direction"] | null)[];
}

export const DEFAULT_HEATING: HeatingLook = {
  mode: "surface", entity: null, spacing: 0.18, width: 0.025,
  color: "#ff782e", brightness: 0.9, direction: "horizontal", pattern:"spiral", edgeGap:.08, bendRadius:.08, startSide:"top",
};

export function heatingLook(value?: Partial<HeatingLook> | null): HeatingLook {
  const v = { ...DEFAULT_HEATING, ...value };
  const n = (x: number, fallback: number, lo: number, hi: number) => Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : fallback;
  v.pattern = v.pattern === "meander" ? "meander" : "spiral";
  v.edgeGap=n(v.edgeGap??.08,.08,.02,.6);
  v.bendRadius=n(v.bendRadius??.08,.08,.02,.3);
  if(!v.startSide||!["top","right","bottom","left"].includes(v.startSide))v.startSide="top";
  v.circuitDirections=Array.isArray(v.circuitDirections)?v.circuitDirections.slice(0,12).map(d=>d==="horizontal"||d==="vertical"?d:null):[];
  v.spacing = n(v.spacing, 0.18, 0.08, 0.6);
  v.width = n(v.width, 0.025, 0.005, Math.min(0.06, v.spacing/3));
  v.brightness = n(v.brightness, 0.9, 0.05, 1);
  v.circuitGap = n(v.circuitGap ?? 0.30, 0.30, 0, 0.8);
  v.circuitCount = Math.round(n(v.circuitCount ?? 1, 1, 1, 12));
  if (!validCircuitSplits(v.circuitSplits, v.circuitCount)) v.circuitSplits = null;
  if (!/^#[0-9a-f]{6}$/i.test(v.color)) v.color = DEFAULT_HEATING.color;
  return v;
}

export function heatingRgb(hex: string): [number, number, number] {
  return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255) as [number,number,number];
}

export function validCircuitSplits(splits: number[] | null | undefined, count: number): splits is number[] {
  return Array.isArray(splits) && splits.length === count-1 && splits.every((v,i)=>Number.isFinite(v) && v>0 && v<1 && (i===0 || v>splits[i-1]));
}
export interface HeatingCircuit {
  shapes: Point[][];
  pattern?: "spiral" | "meander";
  fallback?: boolean;
  path?: Point[];
  contour?: boolean;
  /** Visual centreline length, not an engineering calculation. */
  length: number;
}
export interface HeatingCircuitLayout {
  circuits: HeatingCircuit[];
  splits: number[];
}

/** Divide parallel runs into adjacent bands with approximately equal pipe length.
 * Manual splits are relative to the room's extent; bends never connect across bands.
 */
function hsBandInfo(room: readonly Point[],lo: number,hi: number){
 if(hi-lo<1e-8||room.length<3)return null;
 const ys=[lo,hi,...room.map(p=>p[1]).filter(y=>y>lo&&y<hi)].sort((a,b)=>a-b);
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,area=0;
 for(let k=1;k<ys.length;k++){
  const a=ys[k-1],b=ys[k],mid=(a+b)/2;if(b-a<1e-9)continue;
  const edges: [number,number,number][]=[];
  for(let i=0;i<room.length;i++){
   const p=room[i],q=room[(i+1)%room.length];
   if((p[1]>mid)===(q[1]>mid))continue;
   const at=(y: number)=>p[0]+(y-p[1])*(q[0]-p[0])/(q[1]-p[1]);
   edges.push([at(mid),at(a),at(b)]);
  }
  edges.sort((p,q)=>p[0]-q[0]);
  for(let i=0;i+1<edges.length;i+=2){
   const l=edges[i],r=edges[i+1];if(r[0]-l[0]<1e-9)continue;
   x0=Math.min(x0,l[1],l[2]);x1=Math.max(x1,r[1],r[2]);y0=Math.min(y0,a);y1=Math.max(y1,b);area+=(r[0]-l[0])*(b-a);
  }
 }
 if(area<1e-8)return null;
 return {x0,x1,y0,y1,area,rect:Math.abs((x1-x0)*(y1-y0)-area)<1e-6};
}
function hsSpiralSplits(room: readonly Point[],min: number,max: number,base: number[],look: HeatingLook,count: number): number[]{
 if(count<2||max-min<1e-6)return base;
 const span=max-min,whole=hsBandInfo(room,min,max);
 if(!whole||whole.rect)return base;
 const band=(a: number,b: number)=>{const info=hsBandInfo(room,a,b);if(!info)return null;const margin=look.edgeGap??.08,half=look.width/2,gap=(look.circuitGap??.3)/2;
  const w=info.x1-info.x0-2*(margin+half),h=info.y1-info.y0-(a<=min+1e-7||info.y0>a+1e-7?margin:gap)-half-(b>=max-1e-7||info.y1<b-1e-7?margin:gap)-half;
  return {area:info.area,ok:info.rect&&Math.min(w,h)>=3.05*look.spacing};
 };
 const old=[min,...base.map(v=>min+span*v),max];
 if(old.slice(1).every((v,i)=>band(old[i],v)?.ok))return base;
 const raw=[min,max,...old,...room.map(p=>p[1])].sort((a,b)=>a-b);
 const cuts=raw.filter((v,i)=>i===0||v-raw[i-1]>1e-7);
 if(cuts.length>140)return base;
 const n=cuts.length,target=whole.area/count,dp=Array.from({length:count+1},()=>Array(n).fill(Infinity)),prev=Array.from({length:count+1},()=>Array(n).fill(-1)),cache=new Map<number,ReturnType<typeof band>>();
 dp[0][0]=0;
 for(let k=1;k<=count;k++)for(let j=k;j<n;j++){
  if(n-1-j<count-k)continue;
  for(let i=k-1;i<j;i++){
   if(!Number.isFinite(dp[k-1][i]))continue;
   const key=i*n+j;if(!cache.has(key))cache.set(key,band(cuts[i],cuts[j]));
   const b=cache.get(key);if(!b||b.area<target*.12)continue;
   const imbalance=(b.area/target-1)**2;
   const cost=dp[k-1][i]+(b.ok?0:100)+imbalance*3;
   if(cost<dp[k][j]){dp[k][j]=cost;prev[k][j]=i;}
  }
 }
 if(!Number.isFinite(dp[count][n-1]))return base;
 const result: number[]=[];let j=n-1;
 for(let k=count;k>1;k--){j=prev[k][j];result.unshift((cuts[j]-min)/span);}
 return result;
}


type CircuitLook = HeatingLook & {circuitDirection?: HeatingLook['direction'] | null};

function hsContourCircuit(room: readonly Point[],lo: number,hi: number,look: CircuitLook,first: boolean,last: boolean): HeatingCircuit | null{
 const s=look.spacing,half=look.width/2,margin=(look.edgeGap??.08)+half,gap=(look.circuitGap??.3)/2+half;
 if(room.length<4||room.length>100||hi<=lo)return null;
 const cluster=(vals: number[])=>{const out: number[]=[];for(const x of [...vals].sort((a,b)=>a-b))if(!out.length||x-out.at(-1)>.025)out.push(x);return out};
 const X=cluster(room.map(p=>p[0])),Y=cluster(room.map(p=>p[1]));
 const near=(v: number,arr: number[])=>arr.reduce((a,b)=>Math.abs(a-v)<=Math.abs(b-v)?a:b);
 const poly=room.map((p): Point=>[near(p[0],X),near(p[1],Y)]).filter((p,i,a)=>Math.hypot(p[0]-a[(i+a.length-1)%a.length][0],p[1]-a[(i+a.length-1)%a.length][1])>1e-7);
 if(poly.length<4||poly.some((p,i)=>{const q=poly[(i+1)%poly.length];return Math.abs(p[0]-q[0])>1e-7&&Math.abs(p[1]-q[1])>1e-7}))return null;
 const inside=(x: number,y: number,p: readonly Point[]=poly)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
 const edges=poly.map((p,i): [Point,Point]=>[p,poly[(i+1)%poly.length]]);
 const uniq=(a: number[])=>a.sort((x,y)=>x-y).filter((x,i)=>!i||x-a[i-1]>1e-7);
 const dist=(x: number,y: number,a: Point,b: Point)=>Math.max(Math.max(Math.min(a[0],b[0])-x,0,x-Math.max(a[0],b[0])),Math.max(Math.min(a[1],b[1])-y,0,y-Math.max(a[1],b[1])));
 const area=(p: Point[])=>p.reduce((sum,a,i)=>{const b=p[(i+1)%p.length];return sum+a[0]*b[1]-a[1]*b[0]},0)/2;
 const ring=(k: number): Point[][]=>{
  const d=margin+.03+k*s,low=first?lo:lo+gap+k*s,high=last?hi:hi-gap-k*s;
  if(high<=low)return [];
  const xs=uniq(X.flatMap(v=>[v-d,v+d])),ys=uniq([...Y.flatMap(v=>[v-d,v+d]),low,high]);
  if(xs.length*ys.length>15000)return [];
  const nx=xs.length,ny=ys.length,cells=new Set<number>();
  for(let i=0;i<nx-1;i++)for(let j=0;j<ny-1;j++){
   const x=(xs[i]+xs[i+1])/2,y=(ys[j]+ys[j+1])/2;
   if(y<low||y>high||!inside(x,y)||edges.some(([a,b])=>dist(x,y,a,b)<d-1e-7))continue;
   cells.add(i*ny+j);
  }
  const lines=new Map<number,number[]>(),add=(a: number,b: number)=>{if(!lines.has(a))lines.set(a,[]);lines.get(a)!.push(b)};
  for(const id of cells){const i=Math.floor(id/ny),j=id%ny;
   const a=id,b=(i+1)*ny+j,c=b+1,e=id+1;
   if(j===0||!cells.has(id-1))add(a,b);
   if(!cells.has(id+ny))add(b,c);
   if(!cells.has(id+1))add(c,e);
   if(i===0||!cells.has(id-ny))add(e,a);
  }
  if([...lines.values()].some(a=>a.length!==1))return [];
  const result: Point[][]=[];
  while(lines.size){const start=lines.keys().next().value!;let a=start,path: Point[]=[];
   for(let guard=0;guard<20000;guard++){const next=lines.get(a)?.[0];if(next===undefined)return [];lines.delete(a);path.push([xs[Math.floor(a/ny)],ys[a%ny]]);a=next;if(a===start)break;}
   if(a!==start)return [];
   path=path.filter((p,i)=>{const a=path[(i+path.length-1)%path.length],b=path[(i+1)%path.length];return Math.abs((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]))>1e-9;});
   if(path.length>=4&&area(path)>1e-8)result.push(path);
  }
  return result.sort((a,b)=>area(b)-area(a));
 };
 const levels: Point[][]=[];for(let k=0;k<200;k++){const a=ring(k);if(a.length!==1)break;levels.push(a[0]);}
 if(levels.length<2)return null;
 const tr=(p: Point,r: number): Point=>r===0?[p[0],p[1]]:r===1?[p[1],-p[0]]:r===2?[-p[0],-p[1]]:[-p[1],p[0]];
 const choices: {rot:number;rings:Point[][];ids:number[];x:number;y:number;n:number;preferred:boolean;side:boolean}[]=[];
 const targetSide=look.direction==="vertical"?(({top:"left",right:"bottom",bottom:"right",left:"top"} as Record<string,string>)[look.startSide??"top"]):look.startSide??"top";
 for(let rot=0;rot<4;rot++){
  const rings=levels.map(p=>p.map(q=>tr(q,rot))),verticalEdges=(p: Point[])=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return Math.abs(a[0]-b[0])<1e-7&&a[1]-b[1]>=2*s-.000001?[{i,x:a[0],lo:b[1],hi:a[1]}]:[];});
  let states=verticalEdges(rings[0]).map(e=>({x:e.x,lo:e.lo,hi:e.hi-2*s,ids:[e.i]}));
  for(let k=1;k<rings.length&&states.length;k++){
   const next: typeof states=[];
   for(const v of states)for(const e of verticalEdges(rings[k])){
    if(Math.abs(e.x-v.x-k*s)>1e-6)continue;
    const low=Math.max(v.lo,e.lo-k*s),high=Math.min(v.hi,e.hi-(k+2)*s);
    if(high>=low-1e-7)next.push({x:v.x,lo:low,hi:Math.max(low,high),ids:[...v.ids,e.i]});
   }
   states=next.slice(0,300);
   if(k%2===1)for(const v of states){
    const horizontal=(rot%2===0)!==(look.direction==="vertical");
    const preferred=!look.circuitDirection||(look.circuitDirection==="horizontal")===horizontal;
    const side=["left","top","right","bottom"][rot]===targetSide;
    choices.push({rot,rings,ids:v.ids,x:v.x,y:(v.lo+v.hi)/2,n:k+1,preferred,side});
   }
  }
 }
 if(!choices.length)return null;
 choices.sort((a,b)=>b.n-a.n||Number(b.preferred)-Number(a.preferred)||Number(b.side)-Number(a.side));
 const bestN=choices[0].n;
 const preferred=choices.filter(c=>c.preferred&&c.n>=bestN-2);
 const selected=preferred.length?preferred[0]:choices[0];
 const order=[selected,...choices.filter(c=>c!==selected)].slice(0,30);
 const same=(a: Point,b: Point)=>Math.hypot(a[0]-b[0],a[1]-b[1])<1e-7;
 const orient=(a: Point,b: Point,c: Point)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const on=(a: Point,b: Point,c: Point)=>Math.abs(orient(a,b,c))<1e-8&&c[0]>=Math.min(a[0],b[0])-1e-7&&c[0]<=Math.max(a[0],b[0])+1e-7&&c[1]>=Math.min(a[1],b[1])-1e-7&&c[1]<=Math.max(a[1],b[1])+1e-7;
 const crosses=(a: Point,b: Point,c: Point,d: Point)=>(orient(a,b,c)*orient(a,b,d)<-1e-12&&orient(c,d,a)*orient(c,d,b)<-1e-12)||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b);
 for(const pick of order){
  const paths=pick.ids.map((idx,k)=>{
   const p=pick.rings[k],x=pick.x+k*s,y=pick.y+k*s;
   const a: Point[]=[[x,y]];for(let j=1;j<=p.length;j++)a.push(p[(idx+j)%p.length]);a.push([x,y+2*s]);return a.filter((v,i)=>!i||!same(v,a[i-1]));
  });
  const sequence: Point[]=[];for(let k=0;k<pick.n;k+=2)sequence.push(...paths[k]);for(let k=pick.n-1;k>=1;k-=2)sequence.push(...paths[k].slice().reverse());
  const path=sequence.map(p=>tr(p,(4-pick.rot)%4)).filter((p,i,a)=>!i||!same(p,a[i-1]));
  if(path.length>1400)continue;
  let valid=true;for(let i=1;i<path.length&&valid;i++)for(let j=i+2;j<path.length;j++)if(crosses(path[i-1],path[i],path[j-1],path[j])){valid=false;break;}
  if(!valid)continue;
  const round=[path[0]],radius=Math.min(look.bendRadius??.08,s*.45,margin*.55);
  for(let i=1;i<path.length-1;i++){
   const a=path[i-1],b=path[i],c=path[i+1],d=Math.hypot(a[0]-b[0],a[1]-b[1]),e=Math.hypot(c[0]-b[0],c[1]-b[1]);
   if(d<1e-8||e<1e-8)continue;
   const r=Math.min(radius,d*.35,e*.35),p: Point=[b[0]+(a[0]-b[0])*r/d,b[1]+(a[1]-b[1])*r/d],q: Point=[b[0]+(c[0]-b[0])*r/e,b[1]+(c[1]-b[1])*r/e];
   round.push(p);for(let k=1;k<=6;k++){const t=k/6,u=1-t;round.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]]);}
  }
  round.push(path[path.length-1]);
  const section=round.map((p,i)=>{const a=round[Math.max(0,i-1)],b=round[Math.min(round.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;return [[p[0]-dy/len*half,p[1]+dx/len*half],[p[0]+dy/len*half,p[1]-dx/len*half]] as [Point,Point];});
  const shapes: Point[][]=[];let length=0;
  for(let i=1;i<round.length;i++){
   const a=round[i-1],b=round[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<1e-8)continue;
   const quad=[section[i-1][0],section[i-1][1],section[i][1],section[i][0]];
   if(quad.some(([x,y])=>!inside(x,y,room)||y<(first?lo:lo+gap-half)-1e-7||y>(last?hi:hi-gap+half)+1e-7)){valid=false;break;}
   // No tube edge may cross the original wall, including the small wall offsets snapped above.
   for(let j=0;j<quad.length&&valid;j++)for(let k=0;k<room.length;k++)if(crosses(quad[j],quad[(j+1)%quad.length],room[k],room[(k+1)%room.length])){valid=false;break;}
   if(!valid)break;
   shapes.push(quad);length+=d;
  }
  if(valid&&shapes.length)return {shapes,length,pattern:"spiral",path:round,contour:true};
 }
 return null;
}
function hsClipHeatingBand(room: readonly Point[],lo: number,hi: number): Point[]{
 let poly: Point[]=room.map(p=>[p[0],p[1]]);
 for(const [limit,sign] of [[lo,1],[hi,-1]]){
  const out: Point[]=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ina=(a[1]-limit)*sign>=-1e-8,inb=(b[1]-limit)*sign>=-1e-8;if(ina)out.push(a);if(ina!==inb){const f=(limit-a[1])/(b[1]-a[1]);out.push([a[0]+(b[0]-a[0])*f,limit]);}}
  poly=out;
 }
 return poly;
}


function hsSpiralBand(room: readonly Point[],lo: number,hi: number,look: CircuitLook,first: boolean,last: boolean): HeatingCircuit | null{
 const s=look.spacing,half=look.width/2,edge=(look.edgeGap??.08)+half;
 if(room.length<3||hi<=lo)return null;
 const info=hsBandInfo(room,lo,hi);if(!info?.rect)return hsContourCircuit(room,lo,hi,look,first,last);
 const {x0,x1,y0,y1}=info;
 const L=x0+edge,R=x1-edge,T=y0+(first||y0>lo+1e-6?edge:(look.circuitGap??.3)/2+half),B=y1-(last||y1<hi-1e-6?edge:(look.circuitGap??.3)/2+half);
 if(Math.min(R-L,B-T)<3.05*s)return null;
 let side: string=look.startSide??"top";
 if(look.direction==="vertical")side=({top:"left",right:"bottom",bottom:"right",left:"top"} as Record<string,string>)[side]??"top";
 const turn=({top:0,right:1,bottom:2,left:3} as Record<string,number>)[side]??0;
 const w0=turn%2?B-T:R-L,h0=turn%2?R-L:B-T;
 const base=(p: Point): Point=>turn===1?[R-p[1],T+p[0]]:turn===2?[R-p[0],B-p[1]]:turn===3?[L+p[1],B-p[0]]:[L+p[0],T+p[1]];
 const baseHorizontal=(turn%2===0)!==(look.direction==="vertical");
 const swap=look.circuitDirection?((look.circuitDirection==="horizontal")!==baseHorizontal):w0<h0,w=swap?h0:w0,h=swap?w0:h0;
 const transform=(p: Point): Point=>base(swap?[w0-p[1],p[0]]:p);
 const rings=Math.min(250,Math.max(1,Math.floor((Math.min(w,h)-3.05*s)/(4*s))+1));
 const d=2*s*(rings-1),height=h-2*d;
 const useU=height>=4.8*s;
 const yA=useU?d+2*s:h/2,yB=useU?h-d-2*s:yA;
 const inward=(offset: number,lastY: number): Point[]=>{
  const out: Point[]=[[offset,offset]];
  for(let k=0;k<rings;k++){
   const z=offset+2*s*k,l=z,r=w-z,t=z,b=h-z;
   if(k>0)out.push([l,t]);
   out.push([r,t],[r,b],[l,b],[l,k<rings-1?t+2*s:lastY]);
  }
  return out;
 };
 const mx=Math.max(w/2,w-d-2*s);
 const middle: Point[]=useU?[[mx,yA],[mx,yB]]:[];
 const path=[...inward(0,yA),...middle,...inward(s,yB).reverse()];
 const round=[path[0]],radius=Math.min(look.bendRadius??.08,s*.45);
 for(let i=1;i<path.length-1;i++){
  const a=path[i-1],b=path[i],c=path[i+1],d=Math.hypot(a[0]-b[0],a[1]-b[1]),e=Math.hypot(c[0]-b[0],c[1]-b[1]);
  if(d<1e-8||e<1e-8)continue;
  const r=Math.min(radius,d*.35,e*.35),p: Point=[b[0]+(a[0]-b[0])*r/d,b[1]+(a[1]-b[1])*r/d],q: Point=[b[0]+(c[0]-b[0])*r/e,b[1]+(c[1]-b[1])*r/e];
  round.push(p);
  for(let k=1;k<=6;k++){const t=k/6,u=1-t;round.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]]);}
 }
 round.push(path[path.length-1]);
 const section=round.map((p,i)=>{
  const a=round[Math.max(0,i-1)],b=round[Math.min(round.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
  return [[p[0]-dy/len*half,p[1]+dx/len*half],[p[0]+dy/len*half,p[1]-dx/len*half]] as [Point,Point];
 });
 const shapes: Point[][]=[];let length=0;
 for(let i=1;i<round.length;i++){
  const a=round[i-1],b=round[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<1e-8)continue;
  shapes.push([section[i-1][0],section[i-1][1],section[i][1],section[i][0]].map(transform));length+=d;
 }
 return {shapes,length,pattern:"spiral",path:round.map(transform)};
}

export function heatingCircuitLayout(polygon: readonly Point[], options: Partial<HeatingLook> = {}): HeatingCircuitLayout {
  const look = heatingLook(options);
  const count = look.circuitCount ?? 1;
  const rotate = (p: Point): Point => look.direction === "vertical" ? [p[1],p[0]] : p;
  const room = polygon.map(rotate);
  const strips = heatingStrips(room, look.spacing, look.width);
  if (!strips.length) return {circuits: Array.from({length:count},()=>({shapes:[],length:0})),splits:Array.from({length:count-1},(_,i)=>(i+1)/count)};
  const min = Math.min(...room.map(p=>p[1])), max = Math.max(...room.map(p=>p[1]));
  const span = max-min;
  const rows: {y:number; length:number}[] = [];
  for(const s of strips){
    const y=(s[0][1]+s[2][1])/2;
    const length=s[1][0]-s[0][0];
    const last=rows[rows.length-1];
    if(last && Math.abs(last.y-y)<1e-8) last.length+=length;
    else rows.push({y,length});
  }
  let splits: number[];
  if(validCircuitSplits(look.circuitSplits,count)) splits=[...look.circuitSplits];
  else if(rows.length>=count){
    splits=[];
    const total=rows.reduce((sum,row)=>sum+row.length,0);
    let cursor=0, sum=0;
    for(let i=1;i<count;i++){
      const target=total*i/count;
      const limit=rows.length-(count-i);
      // Each remaining circuit must receive at least one row when possible.
      sum+=rows[cursor].length;cursor++;
      while(cursor<limit && Math.abs(sum+rows[cursor].length-target)<Math.abs(sum-target)){sum+=rows[cursor].length;cursor++;}
      splits.push(((rows[cursor-1].y+rows[cursor].y)/2-min)/span);
    }
    if(!validCircuitSplits(splits,count)) splits=Array.from({length:count-1},(_,i)=>(i+1)/count);
  } else splits=Array.from({length:count-1},(_,i)=>(i+1)/count);
  // Lay each circuit out independently, with the first and last runs anchored to its
  // boundaries. Unlike removing rows from a shared grid, clearance changes continuously.
  if(look.pattern==="spiral"&&!validCircuitSplits(look.circuitSplits,count))splits=hsSpiralSplits(room,min,max,splits,look,count);
  const circuits=Array.from({length:count},(_,i): HeatingCircuit=>{
    if(look.pattern==="spiral"){
      const spiral=hsSpiralBand(room,i===0?min:min+splits[i-1]*span,i===count-1?max:min+splits[i]*span,{...look,circuitDirection:look.circuitDirections?.[i]},i===0,i===count-1);
      if(spiral)return {...spiral,shapes:spiral.shapes.map(p=>p.map(rotate)),path:spiral.path?.map(rotate)};
    }
    const circuitDirection=look.circuitDirections?.[i];
    if(circuitDirection&&circuitDirection!==look.direction){
      const low=i===0?min:min+splits[i-1]*span+(look.circuitGap??.3)/2;
      const high=i===count-1?max:min+splits[i]*span-(look.circuitGap??.3)/2;
      const p=hsClipHeatingBand(room,low,high).map((v):Point=>[v[1],v[0]]);
      const shapes=joinHeatingStrips(p,heatingStrips(p,look.spacing,look.width),look);
      return {shapes:shapes.map(q=>q.map(v=>rotate([v[1],v[0]]))),length:shapes.reduce((sum,g)=>sum+(g.length===4?Math.abs(g[1][0]-g[0][0]):Math.PI*look.spacing/2),0),pattern:"meander",fallback:look.pattern==="spiral"};
    }
    let group: Point[][];
    let pitch=look.spacing;
    if(count===1) group=strips;
    else {
      const gap=look.circuitGap??0.30;
      const lo=i===0 ? min+look.spacing/2 : min+splits[i-1]*span+gap/2+look.width/2;
      const hi=i===count-1 ? max-look.spacing/2 : min+splits[i]*span-gap/2-look.width/2;
      if(hi<lo) return {shapes:[],length:0};
      const intervals=Math.min(3999,Math.max(0,Math.floor((hi-lo)/look.spacing+1e-8)));
      pitch=intervals>0?(hi-lo)/intervals:look.spacing;
      const centers=intervals>0?Array.from({length:intervals+1},(_,k)=>lo+k*pitch):[(lo+hi)/2];
      group=heatingStrips(room,look.spacing,look.width,centers);
    }
    const shapes=joinHeatingStrips(room,group,{...look,spacing:pitch});
    const length=shapes.reduce((sum,p)=>sum+(p.length===4?Math.abs(p[1][0]-p[0][0]):Math.PI*pitch/2),0);
    return {shapes:shapes.map(p=>p.map(rotate)),length,pattern:"meander",fallback:look.pattern==="spiral"};
  });
  return {circuits,splits};
}

export function heatingLoops(polygon: readonly Point[], options: Partial<HeatingLook> = {}): Point[][] {
  return heatingCircuitLayout(polygon,options).circuits.flatMap(c=>c.shapes);
}

function joinHeatingStrips(room: Point[], strips: Point[][], look: HeatingLook): Point[][] {
  const half = look.width/2;
  const bends: Point[][] = [];
  const original = strips.map(s=>s.map(p=>[...p] as Point));
  const inside = (x: number,y: number) => {
    let hit=false;
    for(let i=0,j=room.length-1;i<room.length;j=i++){
      const [a,b]=room[i], [c,d]=room[j];
      if((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a) hit=!hit;
    }
    return hit;
  };
  // A bounding rectangle is safe if all corners are inside and no room edge intersects its interior.
  const safe = (l:number,r:number,b:number,t:number) => {
    if(![[l,b],[r,b],[l,t],[r,t]].every(([x,y])=>inside(x,y))) return false;
    for(let i=0;i<room.length;i++){
      const [x,y]=room[i], [u,v]=room[(i+1)%room.length];
      let lo=0, hi=1;
      for(const [a,d,min,max] of [[x,u-x,l,r],[y,v-y,b,t]]){
        if(Math.abs(d)<1e-10){if(a<min||a>max){lo=2;break;}continue;}
        const p=(min-a)/d,q=(max-a)/d;
        lo=Math.max(lo,Math.min(p,q));hi=Math.min(hi,Math.max(p,q));
      }
      if(lo<=hi) return false;
    }
    return true;
  };
  const used = new Set<string>();
  for(let i=0;i<strips.length;i++){
    const a=original[i], y=a[0][1]+half;
    const row=Math.round((y-(original[0]?.[0][1]+half))/look.spacing);
    const right=row%2===0;
    for(let j=i+1;j<strips.length;j++){
      const b=original[j], z=b[0][1]+half;
      if(z-y>look.spacing+1e-6) break;
      if(Math.abs(z-y-look.spacing)>1e-6 || used.has(j+":"+right)) continue;
      const radius=(z-y)/2;
      const l=Math.max(a[0][0],b[0][0]), r=Math.min(a[1][0],b[1][0]);
      const x=right?r-radius-half:l+radius+half;
      if(r-l<radius+look.width*2) continue;
      if(!safe(right?x-half:x-radius-half,right?x+radius+half:x+half,y-half,z+half)) continue;
      // Do not collapse short runs when bends are attached at both ends.
      if(right ? x<=Math.max(strips[i][0][0],strips[j][0][0])+look.width : x>=Math.min(strips[i][1][0],strips[j][1][0])-look.width) continue;
      for(const k of [i,j]) for(const p of right?[1,2]:[0,3]) strips[k][p][0]=x;
      const arc: Point[]=[];
      for(let k=0;k<=16;k++){
        const angle=-Math.PI/2+k*Math.PI/16;
        arc.push([x+(right?1:-1)*Math.cos(angle)*(radius+half),(y+z)/2+Math.sin(angle)*(radius+half)]);
      }
      for(let k=16;k>=0;k--){
        const angle=-Math.PI/2+k*Math.PI/16;
        arc.push([x+(right?1:-1)*Math.cos(angle)*(radius-half),(y+z)/2+Math.sin(angle)*(radius-half)]);
      }
      bends.push(arc);used.add(j+":"+right);break;
    }
  }
  return [...strips,...bends];
}
