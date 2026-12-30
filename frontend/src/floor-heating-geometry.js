// Existing HomeStudio loop routing: polygon clipping, circuit splits, boundary spirals and meanders.
function scanBands(a,e=.18,t=.025,n){if(a.length<3||a.some(c=>!c.every(Number.isFinite)))return[];e=Math.max(.08,Math.min(1,Number.isFinite(e)?e:.18)),t=Math.max(.005,Math.min(e/3,Number.isFinite(t)?t:.025));let i=Math.min(...a.map(c=>c[1])),s=Math.max(...a.map(c=>c[1])),o=[];function r(c){let d=[];for(let p=0;p<a.length;p++){let[u,g]=a[p],[f,b]=a[(p+1)%a.length];(g<=c&&b>c||b<=c&&g>c)&&d.push(u+(c-g)*(f-u)/(b-g))}d.sort((p,u)=>p-u);let h=[];for(let p=0;p+1<d.length;p+=2)h.push([d[p],d[p+1]]);return h}let l=n??Array.from({length:Math.min(4e3,Math.max(0,Math.ceil((s-i)/e)))},(c,d)=>i+e*(d+.5));for(let c of l){if(c-t/2<=i||c+t/2>=s||o.length>=4e3)continue;let d=c-t/2,h=c+t/2;if(a.some(g=>g[1]>=d&&g[1]<=h))continue;let p=r(d),u=r(h);if(p.length===u.length)for(let g=0;g<p.length;g++){let f=Math.max(p[g][0],u[g][0])+t,b=Math.min(p[g][1],u[g][1])-t;b>f&&o.push([[f,d],[b,d],[b,h],[f,h]])}}return o}export const DEFAULT_HEATING={mode:"surface",entity:null,spacing:.18,width:.025,color:"#ff782e",brightness:.9,direction:"horizontal",pattern:"spiral",edgeGap:.08,bendRadius:.08,startSide:"top"};export function normalizeRoomHeating(a){let e={...DEFAULT_HEATING,...a},t=(n,i,s,o)=>Number.isFinite(n)?Math.min(o,Math.max(s,n)):i;return e.pattern=e.pattern==="meander"?"meander":"spiral",e.edgeGap=t(e.edgeGap,.08,.02,.6),e.bendRadius=t(e.bendRadius,.08,.02,.3),e.startSide=["top","right","bottom","left"].includes(e.startSide)?e.startSide:"top",e.circuitDirections=Array.isArray(e.circuitDirections)?e.circuitDirections.slice(0,12).map(v=>v==='horizontal'||v==='vertical'?v:null):[],e.spacing=t(e.spacing,.18,.08,.6),e.width=t(e.width,.025,.005,Math.min(.06,e.spacing/3)),e.brightness=t(e.brightness,.9,.05,1),e.circuitGap=t(e.circuitGap??.3,.3,0,.8),e.circuitCount=Math.round(t(e.circuitCount??1,1,1,12)),validSplits(e.circuitSplits,e.circuitCount)||(e.circuitSplits=null),/^#[0-9a-f]{6}$/i.test(e.color)||(e.color=DEFAULT_HEATING.color),e}function validSplits(a,e){return Array.isArray(a)&&a.length===e-1&&a.every((t,n)=>Number.isFinite(t)&&t>0&&t<1&&(n===0||t>a[n-1]))}

function hsBandInfo(room,lo,hi){
 if(hi-lo<1e-8||room.length<3)return null;
 const ys=[lo,hi,...room.map(p=>p[1]).filter(y=>y>lo&&y<hi)].sort((a,b)=>a-b);
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,area=0;
 for(let k=1;k<ys.length;k++){
  const a=ys[k-1],b=ys[k],mid=(a+b)/2;if(b-a<1e-9)continue;
  const edges=[];
  for(let i=0;i<room.length;i++){
   const p=room[i],q=room[(i+1)%room.length];
   if((p[1]>mid)===(q[1]>mid))continue;
   const at=y=>p[0]+(y-p[1])*(q[0]-p[0])/(q[1]-p[1]);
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
function hsSpiralSplits(room,min,max,base,look,count){
 if(count<2||max-min<1e-6)return base;
 const span=max-min,whole=hsBandInfo(room,min,max);
 if(!whole||whole.rect)return base;
 const band=(a,b)=>{const info=hsBandInfo(room,a,b);if(!info)return null;const margin=look.edgeGap??.08,half=look.width/2,gap=(look.circuitGap??.3)/2;
  const w=info.x1-info.x0-2*(margin+half),h=info.y1-info.y0-(a<=min+1e-7||info.y0>a+1e-7?margin:gap)-half-(b>=max-1e-7||info.y1<b-1e-7?margin:gap)-half;
  return {area:info.area,ok:info.rect&&Math.min(w,h)>=3.05*look.spacing};
 };
 const old=[min,...base.map(v=>min+span*v),max];
 if(old.slice(1).every((v,i)=>band(old[i],v)?.ok))return base;
 const raw=[min,max,...old,...room.map(p=>p[1])].sort((a,b)=>a-b);
 const cuts=raw.filter((v,i)=>i===0||v-raw[i-1]>1e-7);
 if(cuts.length>140)return base;
 const n=cuts.length,target=whole.area/count,dp=Array.from({length:count+1},()=>Array(n).fill(Infinity)),prev=Array.from({length:count+1},()=>Array(n).fill(-1)),cache=new Map();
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
 const result=[];let j=n-1;
 for(let k=count;k>1;k--){j=prev[k][j];result.unshift((cuts[j]-min)/span);}
 return result;
}


function hsContourCircuit(room,lo,hi,look,first,last){
 const s=look.spacing,half=look.width/2,margin=(look.edgeGap??.08)+half,gap=(look.circuitGap??.3)/2+half;
 if(room.length<4||room.length>100||hi<=lo)return null;
 const cluster=vals=>{const out=[];for(const x of [...vals].sort((a,b)=>a-b))if(!out.length||x-out.at(-1)>.025)out.push(x);return out};
 const X=cluster(room.map(p=>p[0])),Y=cluster(room.map(p=>p[1]));
 const near=(v,arr)=>arr.reduce((a,b)=>Math.abs(a-v)<=Math.abs(b-v)?a:b);
 const poly=room.map(p=>[near(p[0],X),near(p[1],Y)]).filter((p,i,a)=>Math.hypot(p[0]-a[(i+a.length-1)%a.length][0],p[1]-a[(i+a.length-1)%a.length][1])>1e-7);
 if(poly.length<4||poly.some((p,i)=>{const q=poly[(i+1)%poly.length];return Math.abs(p[0]-q[0])>1e-7&&Math.abs(p[1]-q[1])>1e-7}))return null;
 const inside=(x,y,p=poly)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
 const edges=poly.map((p,i)=>[p,poly[(i+1)%poly.length]]);
 const uniq=a=>a.sort((x,y)=>x-y).filter((x,i)=>!i||x-a[i-1]>1e-7);
 const dist=(x,y,a,b)=>Math.max(Math.max(Math.min(a[0],b[0])-x,0,x-Math.max(a[0],b[0])),Math.max(Math.min(a[1],b[1])-y,0,y-Math.max(a[1],b[1])));
 const area=p=>p.reduce((sum,a,i)=>{const b=p[(i+1)%p.length];return sum+a[0]*b[1]-a[1]*b[0]},0)/2;
 const ring=k=>{
  const d=margin+.03+k*s,low=first?lo:lo+gap+k*s,high=last?hi:hi-gap-k*s;
  if(high<=low)return [];
  const xs=uniq(X.flatMap(v=>[v-d,v+d])),ys=uniq([...Y.flatMap(v=>[v-d,v+d]),low,high]);
  if(xs.length*ys.length>15000)return [];
  const nx=xs.length,ny=ys.length,cells=new Set;
  for(let i=0;i<nx-1;i++)for(let j=0;j<ny-1;j++){
   const x=(xs[i]+xs[i+1])/2,y=(ys[j]+ys[j+1])/2;
   if(y<low||y>high||!inside(x,y)||edges.some(([a,b])=>dist(x,y,a,b)<d-1e-7))continue;
   cells.add(i*ny+j);
  }
  const lines=new Map,add=(a,b)=>{if(!lines.has(a))lines.set(a,[]);lines.get(a).push(b)};
  for(const id of cells){const i=Math.floor(id/ny),j=id%ny;
   const a=id,b=(i+1)*ny+j,c=b+1,e=id+1;
   if(j===0||!cells.has(id-1))add(a,b);
   if(!cells.has(id+ny))add(b,c);
   if(!cells.has(id+1))add(c,e);
   if(i===0||!cells.has(id-ny))add(e,a);
  }
  if([...lines.values()].some(a=>a.length!==1))return [];
  const result=[];
  while(lines.size){const start=lines.keys().next().value;let a=start,path=[];
   for(let guard=0;guard<20000;guard++){const next=lines.get(a)?.[0];if(next===undefined)return [];lines.delete(a);path.push([xs[Math.floor(a/ny)],ys[a%ny]]);a=next;if(a===start)break;}
   if(a!==start)return [];
   path=path.filter((p,i)=>{const a=path[(i+path.length-1)%path.length],b=path[(i+1)%path.length];return Math.abs((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]))>1e-9;});
   if(path.length>=4&&area(path)>1e-8)result.push(path);
  }
  return result.sort((a,b)=>area(b)-area(a));
 };
 const levels=[];for(let k=0;k<200;k++){const a=ring(k);if(a.length!==1)break;levels.push(a[0]);}
 if(levels.length<2)return null;
 const tr=(p,r)=>r===0?[p[0],p[1]]:r===1?[p[1],-p[0]]:r===2?[-p[0],-p[1]]:[-p[1],p[0]];
 const choices=[];
 const targetSide=look.direction==="vertical"?({top:"left",right:"bottom",bottom:"right",left:"top"}[look.startSide??"top"]):look.startSide??"top";
 for(let rot=0;rot<4;rot++){
  const rings=levels.map(p=>p.map(q=>tr(q,rot))),verticalEdges=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return Math.abs(a[0]-b[0])<1e-7&&a[1]-b[1]>=2*s-.000001?[{i,x:a[0],lo:b[1],hi:a[1]}]:[];});
  let states=verticalEdges(rings[0]).map(e=>({x:e.x,lo:e.lo,hi:e.hi-2*s,ids:[e.i]}));
  for(let k=1;k<rings.length&&states.length;k++){
   const next=[];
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
 const same=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<1e-7;
 const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 const on=(a,b,c)=>Math.abs(orient(a,b,c))<1e-8&&c[0]>=Math.min(a[0],b[0])-1e-7&&c[0]<=Math.max(a[0],b[0])+1e-7&&c[1]>=Math.min(a[1],b[1])-1e-7&&c[1]<=Math.max(a[1],b[1])+1e-7;
 const crosses=(a,b,c,d)=>(orient(a,b,c)*orient(a,b,d)<-1e-12&&orient(c,d,a)*orient(c,d,b)<-1e-12)||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b);
 for(const pick of order){
  const paths=pick.ids.map((idx,k)=>{
   const p=pick.rings[k],x=pick.x+k*s,y=pick.y+k*s;
   const a=[[x,y]];for(let j=1;j<=p.length;j++)a.push(p[(idx+j)%p.length]);a.push([x,y+2*s]);return a.filter((v,i)=>!i||!same(v,a[i-1]));
  });
  const sequence=[];for(let k=0;k<pick.n;k+=2)sequence.push(...paths[k]);for(let k=pick.n-1;k>=1;k-=2)sequence.push(...paths[k].slice().reverse());
  const path=sequence.map(p=>tr(p,(4-pick.rot)%4)).filter((p,i,a)=>!i||!same(p,a[i-1]));
  if(path.length>1400)continue;
  let valid=true;for(let i=1;i<path.length&&valid;i++)for(let j=i+2;j<path.length;j++)if(crosses(path[i-1],path[i],path[j-1],path[j])){valid=false;break;}
  if(!valid)continue;
  const round=[path[0]],radius=Math.min(look.bendRadius??.08,s*.45,margin*.55);
  for(let i=1;i<path.length-1;i++){
   const a=path[i-1],b=path[i],c=path[i+1],d=Math.hypot(a[0]-b[0],a[1]-b[1]),e=Math.hypot(c[0]-b[0],c[1]-b[1]);
   if(d<1e-8||e<1e-8)continue;
   const r=Math.min(radius,d*.35,e*.35),p=[b[0]+(a[0]-b[0])*r/d,b[1]+(a[1]-b[1])*r/d],q=[b[0]+(c[0]-b[0])*r/e,b[1]+(c[1]-b[1])*r/e];
   round.push(p);for(let k=1;k<=6;k++){const t=k/6,u=1-t;round.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]]);}
  }
  round.push(path.at(-1));
  const section=round.map((p,i)=>{const a=round[Math.max(0,i-1)],b=round[Math.min(round.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;return [[p[0]-dy/len*half,p[1]+dx/len*half],[p[0]+dy/len*half,p[1]-dx/len*half]];});
  const shapes=[];let length=0;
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
function hsClipHeatingBand(room,lo,hi){
 let poly=room.map(p=>[...p]);
 for(const [limit,sign] of [[lo,1],[hi,-1]]){
  const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ina=(a[1]-limit)*sign>=-1e-8,inb=(b[1]-limit)*sign>=-1e-8;if(ina)out.push(a);if(ina!==inb){const f=(limit-a[1])/(b[1]-a[1]);out.push([a[0]+(b[0]-a[0])*f,limit]);}}
  poly=out;
 }
 return poly;
}

function hsSpiralBand(room,lo,hi,look,first,last){
 const s=look.spacing,half=look.width/2,edge=look.edgeGap+half;
 if(room.length<3||hi<=lo)return null;
 const info=hsBandInfo(room,lo,hi);if(!info?.rect)return hsContourCircuit(room,lo,hi,look,first,last);
 const {x0,x1,y0,y1}=info;
 const L=x0+edge,R=x1-edge,T=y0+(first||y0>lo+1e-6?edge:(look.circuitGap??.3)/2+half),B=y1-(last||y1<hi-1e-6?edge:(look.circuitGap??.3)/2+half);
 if(Math.min(R-L,B-T)<3.05*s)return null;

 let side=look.startSide??"top";
 if(look.direction==="vertical")side={top:"left",right:"bottom",bottom:"right",left:"top"}[side];
 const turn={top:0,right:1,bottom:2,left:3}[side]??0;
 const w0=turn%2?B-T:R-L,h0=turn%2?R-L:B-T;
 const base=p=>turn===1?[R-p[1],T+p[0]]:turn===2?[R-p[0],B-p[1]]:turn===3?[L+p[1],B-p[0]]:[L+p[0],T+p[1]];
 const baseHorizontal=(turn%2===0)!==(look.direction==='vertical');
 const swap=look.circuitDirection?((look.circuitDirection==='horizontal')!==baseHorizontal):w0<h0,w=swap?h0:w0,h=swap?w0:h0;
 const transform=p=>base(swap?[w0-p[1],p[0]]:p);
 const rings=Math.min(250,Math.max(1,Math.floor((Math.min(w,h)-3.05*s)/(4*s))+1));
 const d=2*s*(rings-1),height=h-2*d;
 const useU=height>=4.8*s;
 const yA=useU?d+2*s:h/2,yB=useU?h-d-2*s:yA;
 const inward=(offset,lastY)=>{
  const out=[[offset,offset]];
  for(let k=0;k<rings;k++){
   const z=offset+2*s*k,l=z,r=w-z,t=z,b=h-z;
   if(k>0)out.push([l,t]);
   out.push([r,t],[r,b],[l,b],[l,k<rings-1?t+2*s:lastY]);
  }
  return out;
 };
 const mx=Math.max(w/2,w-d-2*s);
 const middle=useU?[[mx,yA],[mx,yB]]:[];
 const path=[...inward(0,yA),...middle,...inward(s,yB).reverse()];
 const round=[path[0]],radius=Math.min(look.bendRadius,s*.45);
 for(let i=1;i<path.length-1;i++){
  const a=path[i-1],b=path[i],c=path[i+1],d=Math.hypot(a[0]-b[0],a[1]-b[1]),e=Math.hypot(c[0]-b[0],c[1]-b[1]);
  if(d<1e-8||e<1e-8)continue;
  const r=Math.min(radius,d*.35,e*.35),p=[b[0]+(a[0]-b[0])*r/d,b[1]+(a[1]-b[1])*r/d],q=[b[0]+(c[0]-b[0])*r/e,b[1]+(c[1]-b[1])*r/e];
  round.push(p);
  for(let k=1;k<=6;k++){const t=k/6,u=1-t;round.push([u*u*p[0]+2*u*t*b[0]+t*t*q[0],u*u*p[1]+2*u*t*b[1]+t*t*q[1]]);}
 }
 round.push(path.at(-1));
 const section=round.map((p,i)=>{
  const a=round[Math.max(0,i-1)],b=round[Math.min(round.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy)||1;
  return [[p[0]-dy/len*half,p[1]+dx/len*half],[p[0]+dy/len*half,p[1]-dx/len*half]];
 });
 const shapes=[];let length=0;
 for(let i=1;i<round.length;i++){
  const a=round[i-1],b=round[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<1e-8)continue;
  shapes.push([section[i-1][0],section[i-1][1],section[i][1],section[i][0]].map(transform));length+=d;
 }
 return {shapes,length,pattern:"spiral",path:round.map(transform)};
}


/* HomeStudio: each boundary cuts the remaining area, not the pipe direction. */
function hsBoundaryPlan(room,look,legacy){
 const count=look.circuitCount??1, directions=Array.from({length:Math.max(0,count-1)},(_,i)=>look.circuitDirections[i]??look.direction);
 const clean={...look,circuitDirections:[]};
 if(!directions.length||directions.every(d=>d===directions[0])){
  const direction=directions[0]??look.direction, result=legacy(room,{...clean,direction});
  const axis=direction==="vertical"?0:1, vals=room.map(p=>p[axis]),lo=Math.min(...vals),hi=Math.max(...vals);
  return {...result,boundaries:result.splits.map(f=>hsBoundarySegments(room,axis,lo+(hi-lo)*f))};
 }
 const manual=Array.isArray(look.circuitSplits)&&look.circuitSplits.length===count-1;
 const fractions=manual?look.circuitSplits:Array.from({length:count-1},(_,i)=>(i+1)/count);
 let remaining=room.map(p=>[...p]),circuits=[],boundaries=[];
 const area=(p)=>Math.abs(p.reduce((a,v,i)=>{const q=p[(i+1)%p.length];return a+v[0]*q[1]-v[1]*q[0]},0))/2;
 const clip=(p,axis,lo,hi)=>{const tr=v=>axis===0?[v[1],v[0]]:v;return hsClipHeatingBand(p.map(tr),lo,hi).map(tr)};
 const empty=()=>({shapes:[],length:0,pattern:look.pattern,fallback:true});
 const one=p=>p.length<3||area(p)<1e-7?empty():legacy(p,{...clean,circuitCount:1,circuitSplits:null}).circuits[0]??empty();
 for(let i=0;i<count-1;i++){
  const axis=directions[i]==="vertical"?0:1;
  if(remaining.length<3){circuits.push(empty());boundaries.push([]);continue;}
  const vals=remaining.map(p=>p[axis]),lo=Math.min(...vals),hi=Math.max(...vals);
  const prev=i?fractions[i-1]:0,ratio=Math.min(.999,Math.max(.001,(fractions[i]-prev)/(1-prev)));
  let cut=lo+(hi-lo)*ratio;
  if(!manual){
   const target=area(remaining)*ratio;let a=lo,b=hi;
   for(let j=0;j<28;j++){const m=(a+b)/2;if(area(clip(remaining,axis,lo,m))<target)a=m;else b=m;}
   cut=(a+b)/2;
  }
  boundaries.push(hsBoundarySegments(remaining,axis,cut));
  const gap=(look.circuitGap??.3)/2;
  circuits.push(one(clip(remaining,axis,lo,cut-gap)));
  remaining=clip(remaining,axis,cut+gap,hi);
 }
 circuits.push(one(remaining));
 return {circuits,splits:fractions,boundaries};
}
function hsBoundarySegments(poly,axis,cut){
 const other=1-axis,hits=[];
 for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];if((a[axis]>cut)===(b[axis]>cut))continue;hits.push(a[other]+(b[other]-a[other])*(cut-a[axis])/(b[axis]-a[axis]));}
 hits.sort((a,b)=>a-b);
 const point=v=>axis===0?[cut,v]:[v,cut],out=[];
 for(let i=0;i+1<hits.length;i+=2)if(hits[i+1]-hits[i]>1e-7)out.push([point(hits[i]),point(hits[i+1])]);
 return out;
}
const loopCache=new WeakMap();
export function heatingLoops(a,e={}){
  const normalized=normalizeRoomHeating(e),key=JSON.stringify([a,normalized]),cached=loopCache.get(a);
  if(cached?.key===key)return cached.result;
  const result=hsBoundaryPlan(a,normalized,legacyHeatingLoops);
  loopCache.set(a,{key,result});return result;
}function legacyHeatingLoops(a,e={}){let t=normalizeRoomHeating(e),n=t.circuitCount??1,i=u=>t.direction==="vertical"?[u[1],u[0]]:u,s=a.map(i),o=scanBands(s,t.spacing,t.width);if(!o.length)return{circuits:Array.from({length:n},()=>({shapes:[],length:0})),splits:Array.from({length:n-1},(u,g)=>(g+1)/n)};let r=Math.min(...s.map(u=>u[1])),l=Math.max(...s.map(u=>u[1])),c=l-r,d=[];for(let u of o){let g=(u[0][1]+u[2][1])/2,f=u[1][0]-u[0][0],b=d[d.length-1];b&&Math.abs(b.y-g)<1e-8?b.length+=f:d.push({y:g,length:f})}let h;if(validSplits(t.circuitSplits,n))h=[...t.circuitSplits];else if(d.length>=n){h=[];let u=d.reduce((b,_)=>b+_.length,0),g=0,f=0;for(let b=1;b<n;b++){let _=u*b/n,v=d.length-(n-b);for(f+=d[g].length,g++;g<v&&Math.abs(f+d[g].length-_)<Math.abs(f-_);)f+=d[g].length,g++;h.push(((d[g-1].y+d[g].y)/2-r)/c)}validSplits(h,n)||(h=Array.from({length:n-1},(b,_)=>(_+1)/n))}else h=Array.from({length:n-1},(u,g)=>(g+1)/n);if(t.pattern==="spiral"&&!validSplits(t.circuitSplits,n))h=hsSpiralSplits(s,r,l,h,t,n);return{circuits:Array.from({length:n},(u,g)=>{let f,b=t.spacing;if(t.pattern==="spiral"){const spiral=hsSpiralBand(s,g===0?r:r+h[g-1]*c,g===n-1?l:r+h[g]*c,{...t,circuitDirection:t.circuitDirections[g]},g===0,g===n-1);if(spiral)return {...spiral,shapes:spiral.shapes.map(p=>p.map(i)),path:spiral.path.map(i)}}if(t.circuitDirections[g]&&t.circuitDirections[g]!==t.direction){const low=g===0?r:r+h[g-1]*c+(t.circuitGap??.3)/2,high=g===n-1?l:r+h[g]*c-(t.circuitGap??.3)/2;const p=hsClipHeatingBand(s,low,high).map(v=>[v[1],v[0]]),v=bendBands(p,scanBands(p,t.spacing,t.width),t);return{shapes:v.map(q=>q.map(v=>i([v[1],v[0]]))),length:v.reduce((sum,g)=>sum+(g.length===4?Math.abs(g[1][0]-g[0][0]):Math.PI*t.spacing/2),0),pattern:"meander",fallback:t.pattern==="spiral"}}if(n===1)f=o;else{let y=t.circuitGap??.3,$=g===0?r+t.spacing/2:r+h[g-1]*c+y/2+t.width/2,S=g===n-1?l-t.spacing/2:r+h[g]*c-y/2-t.width/2;if(S<$)return{shapes:[],length:0};let E=Math.min(3999,Math.max(0,Math.floor((S-$)/t.spacing+1e-8)));b=E>0?(S-$)/E:t.spacing;let k=E>0?Array.from({length:E+1},(z,D)=>$+D*b):[($+S)/2];f=scanBands(s,t.spacing,t.width,k)}let _=bendBands(s,f,{...t,spacing:b}),v=_.reduce((y,$)=>y+($.length===4?Math.abs($[1][0]-$[0][0]):Math.PI*b/2),0);return{shapes:_.map(y=>y.map(i)),length:v,pattern:"meander",fallback:t.pattern==="spiral"}}),splits:h}}function bendBands(a,e,t){let n=t.width/2,i=[],s=e.map(c=>c.map(d=>[...d])),o=(c,d)=>{let h=!1;for(let p=0,u=a.length-1;p<a.length;u=p++){let[g,f]=a[p],[b,_]=a[u];f>d!=_>d&&c<(b-g)*(d-f)/(_-f)+g&&(h=!h)}return h},r=(c,d,h,p)=>{if(![[c,h],[d,h],[c,p],[d,p]].every(([u,g])=>o(u,g)))return!1;for(let u=0;u<a.length;u++){let[g,f]=a[u],[b,_]=a[(u+1)%a.length],v=0,y=1;for(let[$,S,E,k]of[[g,b-g,c,d],[f,_-f,h,p]]){if(Math.abs(S)<1e-10){if($<E||$>k){v=2;break}continue}let z=(E-$)/S,D=(k-$)/S;v=Math.max(v,Math.min(z,D)),y=Math.min(y,Math.max(z,D))}if(v<=y)return!1}return!0},l=new Set;for(let c=0;c<e.length;c++){let d=s[c],h=d[0][1]+n,u=Math.round((h-(s[0]?.[0][1]+n))/t.spacing)%2===0;for(let g=c+1;g<e.length;g++){let f=s[g],b=f[0][1]+n;if(b-h>t.spacing+1e-6)break;if(Math.abs(b-h-t.spacing)>1e-6||l.has(g+":"+u))continue;let _=(b-h)/2,v=Math.max(d[0][0],f[0][0]),y=Math.min(d[1][0],f[1][0]),$=u?y-_-n:v+_+n;if(y-v<_+t.width*2||!r(u?$-n:$-_-n,u?$+_+n:$+n,h-n,b+n)||(u?$<=Math.max(e[c][0][0],e[g][0][0])+t.width:$>=Math.min(e[c][1][0],e[g][1][0])-t.width))continue;for(let E of[c,g])for(let k of u?[1,2]:[0,3])e[E][k][0]=$;let S=[];for(let E=0;E<=16;E++){let k=-Math.PI/2+E*Math.PI/16;S.push([$+(u?1:-1)*Math.cos(k)*(_+n),(h+b)/2+Math.sin(k)*(_+n)])}for(let E=16;E>=0;E--){let k=-Math.PI/2+E*Math.PI/16;S.push([$+(u?1:-1)*Math.cos(k)*(_-n),(h+b)/2+Math.sin(k)*(_-n)])}i.push(S),l.add(g+":"+u);break}}return[...e,...i]}
