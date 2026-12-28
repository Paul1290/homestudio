const DEFAULT_FLOW_MIN_WATTS=.5;function flowMinimum(value){return typeof value==="number"&&Number.isFinite(value)?Math.min(1e5,Math.max(DEFAULT_FLOW_MIN_WATTS,value)):DEFAULT_FLOW_MIN_WATTS}function animatedPower(power,minimum){return Number.isFinite(power)&&power>flowMinimum(minimum)?power:0}function configuredAction(actions,id,hold,readOnly){if(readOnly||!actions||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(id)||!Object.hasOwn(actions,id))return;const a=actions[id]?.[hold?"hold_action":"tap_action"];if(!a||typeof a!=="object")return;if(a.action==="none")return a;if(a.action==="more-info"&&(a.entity===void 0||typeof a.entity==="string"&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(a.entity)))return a;if(a.action==="navigate"&&typeof a.navigation_path==="string"&&/^\/(?!\/)[^\\\x00-\x20]*$/.test(a.navigation_path))return a}function insideAirRoom(x,z,points){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const[ax,az]=points[i],[bx,bz]=points[j];if(az>z!==bz>z&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside}return inside}function ventilationFlows(floors,states,roomId){const result=[];for(const floor of floors)for(const p of floor.placements){if(result.length>=384)return result;const st=states[p.entity_id];if(!st||["off","unavailable","unknown"].includes(st.state))continue;const fan=p.entity_id.startsWith("fan.")&&st.state==="on";const cooling=p.entity_id.startsWith("climate.")&&["cooling","fan"].includes(String(st.attributes.hvac_action));if(!fan&&!cooling)continue;const room=floor.rooms.find(r=>!r.outdoor&&insideAirRoom(p.x,p.z,r.points));if(!room||roomId&&room.id!==roomId)continue;const pct=st.attributes.percentage;const strength=fan&&typeof pct==="number"&&Number.isFinite(pct)?Math.min(100,Math.max(0,pct)):65;if(!strength)continue;const y=Math.max(.1,Math.min(floor.height-.12,p.y??(cooling?floor.height-.35:1.4)));for(const spread of[-16,0,16]){const angle=((p.rotation??0)+spread)*Math.PI/180,dx=-Math.sin(angle),dz=Math.cos(angle);let end=1.8;for(let j=0;j<room.points.length;j++){const[ax,az]=room.points[j],[bx,bz]=room.points[(j+1)%room.points.length];const sx=bx-ax,sz=bz-az,det=dx*sz-dz*sx;if(Math.abs(det)<1e-9)continue;const x=ax-p.x,z=az-p.z,t=(x*sz-z*sx)/det,u=(x*dz-z*dx)/det;if(t>0&&u>=0&&u<=1)end=Math.min(end,t-.08)}if(end<.25)continue;result.push({floorId:floor.id,a:[p.x+dx*.12,y,p.z+dz*.12],b:[p.x+dx*end,y,p.z+dz*end],dist:0,power:25+strength*4,color:[.2,.75,.95],width:.8})}}return result}
Array.prototype.at||Object.defineProperty(Array.prototype,"at",{configurable:!0,writable:!0,value:function(e){let t=Math.trunc(e)||0;return this[t<0?this.length+t:t]}});typeof globalThis.structuredClone!="function"&&(globalThis.structuredClone=o=>o===void 0?o:JSON.parse(JSON.stringify(o)));var pl=new URL(import.meta.url),cl=pl.searchParams.get("v"),hl=o=>new URL(`./fonts/${o}${cl?`?v=${cl}`:""}`,pl).href,ul="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";function ml(){if(typeof document>"u"||document.getElementById("hs3d-fonts"))return;let o=document.createElement("style");o.id="hs3d-fonts",o.textContent=`
@font-face{font-family:"Figtree";font-style:normal;font-display:swap;font-weight:300 900;src:url(${hl("figtree.woff2")}) format("woff2");unicode-range:${ul}}
@font-face{font-family:"Bricolage Grotesque";font-style:normal;font-display:swap;font-weight:200 800;src:url(${hl("bricolage-grotesque.woff2")}) format("woff2");unicode-range:${ul}}`,document.head.append(o)}function fl(o,e=.18,t=.025,n){if(o.length<3||o.some(d=>!d.every(Number.isFinite)))return[];e=Math.max(.08,Math.min(1,Number.isFinite(e)?e:.18)),t=Math.max(.005,Math.min(e/3,Number.isFinite(t)?t:.025));let i=Math.min(...o.map(d=>d[1])),r=Math.max(...o.map(d=>d[1])),s=[];function a(d){let c=[];for(let p=0;p<o.length;p++){let[u,b]=o[p],[_,m]=o[(p+1)%o.length];(b<=d&&m>d||m<=d&&b>d)&&c.push(u+(d-b)*(_-u)/(m-b))}c.sort((p,u)=>p-u);let h=[];for(let p=0;p+1<c.length;p+=2)h.push([c[p],c[p+1]]);return h}let l=n??Array.from({length:Math.min(4e3,Math.max(0,Math.ceil((r-i)/e)))},(d,c)=>i+e*(c+.5));for(let d of l){if(d-t/2<=i||d+t/2>=r||s.length>=4e3)continue;let c=d-t/2,h=d+t/2;if(o.some(b=>b[1]>=c&&b[1]<=h))continue;let p=a(c),u=a(h);if(p.length===u.length)for(let b=0;b<p.length;b++){let _=Math.max(p[b][0],u[b][0])+t,m=Math.min(p[b][1],u[b][1])-t;m>_&&s.push([[_,c],[m,c],[m,h],[_,h]])}}return s}var gl={mode:"surface",entity:null,spacing:.18,width:.025,color:"#ff782e",brightness:.9,direction:"horizontal",pattern:"spiral",edgeGap:.08,bendRadius:.08,startSide:"top"};function Bn(o){let e={...gl,...o},t=(n,i,r,s)=>Number.isFinite(n)?Math.min(s,Math.max(r,n)):i;return e.pattern=e.pattern==="meander"?"meander":"spiral",e.edgeGap=t(e.edgeGap,.08,.02,.6),e.bendRadius=t(e.bendRadius,.08,.02,.3),e.startSide=["top","right","bottom","left"].includes(e.startSide)?e.startSide:"top",e.circuitDirections=Array.isArray(e.circuitDirections)?e.circuitDirections.slice(0,12).map(v=>v==='horizontal'||v==='vertical'?v:null):[],e.spacing=t(e.spacing,.18,.08,.6),e.width=t(e.width,.025,.005,Math.min(.06,e.spacing/3)),e.brightness=t(e.brightness,.9,.05,1),e.circuitGap=t(e.circuitGap??.3,.3,0,.8),e.circuitCount=Math.round(t(e.circuitCount??1,1,1,12)),yr(e.circuitSplits,e.circuitCount)||(e.circuitSplits=null),/^#[0-9a-f]{6}$/i.test(e.color)||(e.color=gl.color),e}function bl(o){return[1,3,5].map(e=>parseInt(o.slice(e,e+2),16)/255)}function yr(o,e){return Array.isArray(o)&&o.length===e-1&&o.every((t,n)=>Number.isFinite(t)&&t>0&&t<1&&(n===0||t>o[n-1]))}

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
function Oo(o,e={}){return hsBoundaryPlan(o,Bn(e),OoLegacy)}function OoLegacy(o,e={}){let t=Bn(e),n=t.circuitCount??1,i=u=>t.direction==="vertical"?[u[1],u[0]]:u,r=o.map(i),s=fl(r,t.spacing,t.width);if(!s.length)return{circuits:Array.from({length:n},()=>({shapes:[],length:0})),splits:Array.from({length:n-1},(u,b)=>(b+1)/n)};let a=Math.min(...r.map(u=>u[1])),l=Math.max(...r.map(u=>u[1])),d=l-a,c=[];for(let u of s){let b=(u[0][1]+u[2][1])/2,_=u[1][0]-u[0][0],m=c[c.length-1];m&&Math.abs(m.y-b)<1e-8?m.length+=_:c.push({y:b,length:_})}let h;if(yr(t.circuitSplits,n))h=[...t.circuitSplits];else if(c.length>=n){h=[];let u=c.reduce((m,v)=>m+v.length,0),b=0,_=0;for(let m=1;m<n;m++){let v=u*m/n,k=c.length-(n-m);for(_+=c[b].length,b++;b<k&&Math.abs(_+c[b].length-v)<Math.abs(_-v);)_+=c[b].length,b++;h.push(((c[b-1].y+c[b].y)/2-a)/d)}yr(h,n)||(h=Array.from({length:n-1},(m,v)=>(v+1)/n))}else h=Array.from({length:n-1},(u,b)=>(b+1)/n);if(t.pattern==="spiral"&&!yr(t.circuitSplits,n))h=hsSpiralSplits(r,a,l,h,t,n);return{circuits:Array.from({length:n},(u,b)=>{let _,m=t.spacing;if(t.pattern==="spiral"){const spiral=hsSpiralBand(r,b===0?a:a+h[b-1]*d,b===n-1?l:a+h[b]*d,{...t,circuitDirection:t.circuitDirections[b]},b===0,b===n-1);if(spiral)return {...spiral,shapes:spiral.shapes.map(p=>p.map(i)),path:spiral.path.map(i)}}if(t.circuitDirections[b]&&t.circuitDirections[b]!==t.direction){const low=b===0?a:a+h[b-1]*d+(t.circuitGap??.3)/2,high=b===n-1?l:a+h[b]*d-(t.circuitGap??.3)/2;const p=hsClipHeatingBand(r,low,high).map(v=>[v[1],v[0]]),v=vm(p,fl(p,t.spacing,t.width),t);return{shapes:v.map(q=>q.map(v=>i([v[1],v[0]]))),length:v.reduce((sum,g)=>sum+(g.length===4?Math.abs(g[1][0]-g[0][0]):Math.PI*t.spacing/2),0),pattern:"meander",fallback:t.pattern==="spiral"}}if(n===1)_=s;else{let w=t.circuitGap??.3,g=b===0?a+t.spacing/2:a+h[b-1]*d+w/2+t.width/2,$=b===n-1?l-t.spacing/2:a+h[b]*d-w/2-t.width/2;if($<g)return{shapes:[],length:0};let x=Math.min(3999,Math.max(0,Math.floor(($-g)/t.spacing+1e-8)));m=x>0?($-g)/x:t.spacing;let I=x>0?Array.from({length:x+1},(E,H)=>g+H*m):[(g+$)/2];_=fl(r,t.spacing,t.width,I)}let v=vm(r,_,{...t,spacing:m}),k=v.reduce((w,g)=>w+(g.length===4?Math.abs(g[1][0]-g[0][0]):Math.PI*m/2),0);return{shapes:v.map(w=>w.map(i)),length:k,pattern:"meander",fallback:t.pattern==="spiral"}}),splits:h}}function vm(o,e,t){let n=t.width/2,i=[],r=e.map(d=>d.map(c=>[...c])),s=(d,c)=>{let h=!1;for(let p=0,u=o.length-1;p<o.length;u=p++){let[b,_]=o[p],[m,v]=o[u];_>c!=v>c&&d<(m-b)*(c-_)/(v-_)+b&&(h=!h)}return h},a=(d,c,h,p)=>{if(![[d,h],[c,h],[d,p],[c,p]].every(([u,b])=>s(u,b)))return!1;for(let u=0;u<o.length;u++){let[b,_]=o[u],[m,v]=o[(u+1)%o.length],k=0,w=1;for(let[g,$,x,I]of[[b,m-b,d,c],[_,v-_,h,p]]){if(Math.abs($)<1e-10){if(g<x||g>I){k=2;break}continue}let E=(x-g)/$,H=(I-g)/$;k=Math.max(k,Math.min(E,H)),w=Math.min(w,Math.max(E,H))}if(k<=w)return!1}return!0},l=new Set;for(let d=0;d<e.length;d++){let c=r[d],h=c[0][1]+n,u=Math.round((h-(r[0]?.[0][1]+n))/t.spacing)%2===0;for(let b=d+1;b<e.length;b++){let _=r[b],m=_[0][1]+n;if(m-h>t.spacing+1e-6)break;if(Math.abs(m-h-t.spacing)>1e-6||l.has(b+":"+u))continue;let v=(m-h)/2,k=Math.max(c[0][0],_[0][0]),w=Math.min(c[1][0],_[1][0]),g=u?w-v-n:k+v+n;if(w-k<v+t.width*2||!a(u?g-n:g-v-n,u?g+v+n:g+n,h-n,m+n)||(u?g<=Math.max(e[d][0][0],e[b][0][0])+t.width:g>=Math.min(e[d][1][0],e[b][1][0])-t.width))continue;for(let x of[d,b])for(let I of u?[1,2]:[0,3])e[x][I][0]=g;let $=[];for(let x=0;x<=16;x++){let I=-Math.PI/2+x*Math.PI/16;$.push([g+(u?1:-1)*Math.cos(I)*(v+n),(h+m)/2+Math.sin(I)*(v+n)])}for(let x=16;x>=0;x--){let I=-Math.PI/2+x*Math.PI/16;$.push([g+(u?1:-1)*Math.cos(I)*(v-n),(h+m)/2+Math.sin(I)*(v-n)])}i.push($),l.add(b+":"+u);break}}return[...e,...i]}function _l(o,e){return e==="metric"||e==="imperial"?e:o?.config?.unit_system?.length==="mi"?"imperial":"metric"}function wm(o,e){return String(Number(o.toFixed(e)))}function vl(o,e=2){let t=o<0?"-":"",n=Math.round(Math.abs(o)/.0254*(e>=2?10:1))/(e>=2?10:1),i=Math.floor(n/12+1e-9),r=n-i*12,s=wm(r,e>=2?1:0);return i?r<.05?`${t}${i}'`:`${t}${i}' ${s}"`:`${t}${s}"`}function wl(o,e){let t=o.trim().toLowerCase().replace(/,/g,".").replace(/[′’]/g,"'").replace(/[″”“]/g,'"').replace(/''/g,'"');if(!t)return null;let n=/(-?\d+(?:\.\d+)?|-?\.\d+)\s*(feet|foot|ft|'|inches|inch|in|"|mm|cm|m)?/g,i=0,r=!1,s=!1,a=t;for(let l of t.matchAll(n)){let d=Number(l[1]);if(!Number.isFinite(d))return null;let c=l[2];r=!0,a=a.replace(l[0],""),c==="feet"||c==="foot"||c==="ft"||c==="'"?(i+=d*.3048,s=!0):c==="inches"||c==="inch"||c==="in"||c==='"'?i+=d*.0254:c==="mm"?i+=d/1e3:c==="cm"?i+=d/100:c==="m"?i+=d:i+=e==="imperial"?d*(s?.0254:.3048):d}return!r||/[^\s+]/.test(a)?null:i}function Vn(o){let e=o?.locale?.time_format;if(e==="12")return{hourCycle:"h12"};if(e==="24")return{hourCycle:"h23"};if(e==="system")try{let t=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return t?{hourCycle:t==="h11"||t==="h12"?"h12":"h23"}:{}}catch{return{}}return{}}var Wo=globalThis,No=Wo.ShadowRoot&&(Wo.ShadyCSS===void 0||Wo.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,xr=Symbol(),yl=new WeakMap,Kn=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==xr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(No&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=yl.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&yl.set(t,e))}return e}toString(){return this.cssText}},xl=o=>new Kn(typeof o=="string"?o:o+"",void 0,xr),se=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((n,i,r)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[r+1],o[0]);return new Kn(t,o,xr)},kl=(o,e)=>{if(No)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let n=document.createElement("style"),i=Wo.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=t.cssText,o.appendChild(n)}},kr=No?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let n of e.cssRules)t+=n.cssText;return xl(t)})(o):o;var{is:ym,defineProperty:xm,getOwnPropertyDescriptor:km,getOwnPropertyNames:$m,getOwnPropertySymbols:Sm,getPrototypeOf:Mm}=Object,Bo=globalThis,$l=Bo.trustedTypes,Im=$l?$l.emptyScript:"",Em=Bo.reactiveElementPolyfillSupport,Un=(o,e)=>o,$r={toAttribute(o,e){switch(e){case Boolean:o=o?Im:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Ml=(o,e)=>!ym(o,e),Sl={attribute:!0,type:String,converter:$r,reflect:!1,useDefault:!1,hasChanged:Ml};Symbol.metadata??=Symbol("metadata"),Bo.litPropertyMetadata??=new WeakMap;var ot=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Sl){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(e,n,t);i!==void 0&&xm(this.prototype,e,i)}}static getPropertyDescriptor(e,t,n){let{get:i,set:r}=km(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:i,set(s){let a=i?.call(this);r?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Sl}static _$Ei(){if(this.hasOwnProperty(Un("elementProperties")))return;let e=Mm(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Un("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Un("properties"))){let t=this.properties,n=[...$m(t),...Sm(t)];for(let i of n)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[n,i]of t)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[t,n]of this.elementProperties){let i=this._$Eu(t,n);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let i of n)t.unshift(kr(i))}else e!==void 0&&t.push(kr(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return kl(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:$r).toAttribute(t,n.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,t){let n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:$r;this._$Em=i;let a=s.fromAttribute(t,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,t,n,i=!1,r){if(e!==void 0){let s=this.constructor;if(i===!1&&(r=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??Ml)(r,t)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:i,wrapped:r},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,r]of n){let{wrapped:s}=r,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};ot.elementStyles=[],ot.shadowRootOptions={mode:"open"},ot[Un("elementProperties")]=new Map,ot[Un("finalized")]=new Map,Em?.({ReactiveElement:ot}),(Bo.reactiveElementVersions??=[]).push("2.1.2");var Mr=globalThis,Il=o=>o,Vo=Mr.trustedTypes,El=Vo?Vo.createPolicy("lit-html",{createHTML:o=>o}):void 0,Ir="$lit$",it=`lit$${Math.random().toFixed(9).slice(2)}$`,Er="?"+it,Pm=`<${Er}>`,Bt=document,jn=()=>Bt.createComment(""),qn=o=>o===null||typeof o!="object"&&typeof o!="function",Pr=Array.isArray,Fl=o=>Pr(o)||typeof o?.[Symbol.iterator]=="function",Sr=`[ 	
\f\r]`,Gn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Pl=/-->/g,Tl=/>/g,Wt=RegExp(`>|${Sr}(?:([^\\s"'>=/]+)(${Sr}*=${Sr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),zl=/'/g,Al=/"/g,Hl=/^(?:script|style|textarea|title)$/i,Tr=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),f=Tr(1),st=Tr(2),X_=Tr(3),rt=Symbol.for("lit-noChange"),y=Symbol.for("lit-nothing"),Rl=new WeakMap,Nt=Bt.createTreeWalker(Bt,129);function Cl(o,e){if(!Pr(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return El!==void 0?El.createHTML(e):e}var Ll=(o,e)=>{let t=o.length-1,n=[],i,r=e===2?"<svg>":e===3?"<math>":"",s=Gn;for(let a=0;a<t;a++){let l=o[a],d,c,h=-1,p=0;for(;p<l.length&&(s.lastIndex=p,c=s.exec(l),c!==null);)p=s.lastIndex,s===Gn?c[1]==="!--"?s=Pl:c[1]!==void 0?s=Tl:c[2]!==void 0?(Hl.test(c[2])&&(i=RegExp("</"+c[2],"g")),s=Wt):c[3]!==void 0&&(s=Wt):s===Wt?c[0]===">"?(s=i??Gn,h=-1):c[1]===void 0?h=-2:(h=s.lastIndex-c[2].length,d=c[1],s=c[3]===void 0?Wt:c[3]==='"'?Al:zl):s===Al||s===zl?s=Wt:s===Pl||s===Tl?s=Gn:(s=Wt,i=void 0);let u=s===Wt&&o[a+1].startsWith("/>")?" ":"";r+=s===Gn?l+Pm:h>=0?(n.push(d),l.slice(0,h)+Ir+l.slice(h)+it+u):l+it+(h===-2?a:u)}return[Cl(o,r+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},Zn=class o{constructor({strings:e,_$litType$:t},n){let i;this.parts=[];let r=0,s=0,a=e.length-1,l=this.parts,[d,c]=Ll(e,t);if(this.el=o.createElement(d,n),Nt.currentNode=this.el.content,t===2||t===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=Nt.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ir)){let p=c[s++],u=i.getAttribute(h).split(it),b=/([.?@])?(.*)/.exec(p);l.push({type:1,index:r,name:b[2],strings:u,ctor:b[1]==="."?Uo:b[1]==="?"?Go:b[1]==="@"?jo:Kt}),i.removeAttribute(h)}else h.startsWith(it)&&(l.push({type:6,index:r}),i.removeAttribute(h));if(Hl.test(i.tagName)){let h=i.textContent.split(it),p=h.length-1;if(p>0){i.textContent=Vo?Vo.emptyScript:"";for(let u=0;u<p;u++)i.append(h[u],jn()),Nt.nextNode(),l.push({type:2,index:++r});i.append(h[p],jn())}}}else if(i.nodeType===8)if(i.data===Er)l.push({type:2,index:r});else{let h=-1;for(;(h=i.data.indexOf(it,h+1))!==-1;)l.push({type:7,index:r}),h+=it.length-1}r++}}static createElement(e,t){let n=Bt.createElement("template");return n.innerHTML=e,n}};function Vt(o,e,t=o,n){if(e===rt)return e;let i=n!==void 0?t._$Co?.[n]:t._$Cl,r=qn(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(o),i._$AT(o,t,n)),n!==void 0?(t._$Co??=[])[n]=i:t._$Cl=i),i!==void 0&&(e=Vt(o,i._$AS(o,e.values),i,n)),e}var Ko=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,i=(e?.creationScope??Bt).importNode(t,!0);Nt.currentNode=i;let r=Nt.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let d;l.type===2?d=new cn(r,r.nextSibling,this,e):l.type===1?d=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(d=new qo(r,this,e)),this._$AV.push(d),l=n[++a]}s!==l?.index&&(r=Nt.nextNode(),s++)}return Nt.currentNode=Bt,i}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},cn=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,i){this.type=2,this._$AH=y,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Vt(this,e,t),qn(e)?e===y||e==null||e===""?(this._$AH!==y&&this._$AR(),this._$AH=y):e!==this._$AH&&e!==rt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Fl(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==y&&qn(this._$AH)?this._$AA.nextSibling.data=e:this.T(Bt.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=Zn.createElement(Cl(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new Ko(i,this),s=r.u(this.options);r.p(t),this.T(s),this._$AH=r}}_$AC(e){let t=Rl.get(e.strings);return t===void 0&&Rl.set(e.strings,t=new Zn(e)),t}k(e){Pr(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,n,i=0;for(let r of e)i===t.length?t.push(n=new o(this.O(jn()),this.O(jn()),this,this.options)):n=t[i],n._$AI(r),i++;i<t.length&&(this._$AR(n&&n._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let n=Il(e).nextSibling;Il(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Kt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,i,r){this.type=1,this._$AH=y,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=y}_$AI(e,t=this,n,i){let r=this.strings,s=!1;if(r===void 0)e=Vt(this,e,t,0),s=!qn(e)||e!==this._$AH&&e!==rt,s&&(this._$AH=e);else{let a=e,l,d;for(e=r[0],l=0;l<r.length-1;l++)d=Vt(this,a[n+l],t,l),d===rt&&(d=this._$AH[l]),s||=!qn(d)||d!==this._$AH[l],d===y?e=y:e!==y&&(e+=(d??"")+r[l+1]),this._$AH[l]=d}s&&!i&&this.j(e)}j(e){e===y?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Uo=class extends Kt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===y?void 0:e}},Go=class extends Kt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==y)}},jo=class extends Kt{constructor(e,t,n,i,r){super(e,t,n,i,r),this.type=5}_$AI(e,t=this){if((e=Vt(this,e,t,0)??y)===rt)return;let n=this._$AH,i=e===y&&n!==y||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==y&&(n===y||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},qo=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Vt(this,e)}},Dl={M:Ir,P:it,A:Er,C:1,L:Ll,R:Ko,D:Fl,V:Vt,I:cn,H:Kt,N:Go,U:jo,B:Uo,F:qo},Tm=Mr.litHtmlPolyfillSupport;Tm?.(Zn,cn),(Mr.litHtmlVersions??=[]).push("3.3.3");var Ol=(o,e,t)=>{let n=t?.renderBefore??e,i=n._$litPart$;if(i===void 0){let r=t?.renderBefore??null;n._$litPart$=i=new cn(e.insertBefore(jn(),r),r,void 0,t??{})}return i._$AI(o),i};var zr=globalThis,ne=class extends ot{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ol(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return rt}};ne._$litElement$=!0,ne.finalized=!0,zr.litElementHydrateSupport?.({LitElement:ne});var zm=zr.litElementPolyfillSupport;zm?.({LitElement:ne});(zr.litElementVersions??=[]).push("4.2.2");var fe="main",Ar=o=>o&&o!==fe?{plan:o}:{};async function hn(o,e){return o.callWS({type:"homestudio/building/get",...Ar(e)})}
/* HS36 large transfer */
async function hs36Parts(hass,type,text,extra={}) {
 const size=600000,total=Math.ceil(text.length/size);
 if(total>256)throw Error("Plan exceeds the upload limit");
 const upload="s"+Date.now().toString(36)+Math.floor(Math.random()*1e9).toString(36);
 let result;
 for(let index=0;index<total;index++)result=await hass.callWS({type,upload,index,total,chunk:text.slice(index*size,(index+1)*size),...extra});
 return result;
}
async function hs36Save(hass,building,plan,base) {
 const extra={...(plan&&plan!=="main"?{plan}:{}),...(base!==undefined&&base>=0?{base_revision:base}:{})};
 const text=JSON.stringify(building);
 if(text.length>1500000)try{return (await hs36Parts(hass,"homestudio/building/save_part",text,extra)).revision}catch(error){if(error?.code!=="unknown_command")throw error}
 try{return (await hass.callWS({type:"homestudio/building/save",building,...extra})).revision}catch(error){
  if(base===undefined||!/extra keys not allowed.*base_revision/i.test(String(error?.message??error)))throw error;
  delete extra.base_revision;return (await hass.callWS({type:"homestudio/building/save",building,...extra})).revision;
 }
}
async function Yn(o,e,t,n){return hs36Save(o,e,t,n)}function Wl(o){return!!o&&typeof o=="object"&&o.code==="stale_plan"}function Nl(o,e,t){return o.connection.subscribeMessage(n=>e(n.revision),{type:"homestudio/building/subscribe",...Ar(t)})}function Bl(o,e){return o.connection.subscribeMessage(t=>e(t.plan??fe,t.revision),{type:"homestudio/building/subscribe",plan:"*"})}async function Zo(o){try{return await o.callWS({type:"homestudio/plans/list"})}catch{return{plans:[],trash:[],locate_plan:fe}}}function Vl(o,e){return o.connection.subscribeMessage(e,{type:"homestudio/plans/subscribe"})}function Rr(o,e,t,n,i,r){return o.connection.subscribeMessage(s=>{"announce"in s?t?.(s.announce):"reload"in s?n?.(s.reload):"style"in s?i?.(s.style):typeof s.text=="string"&&e(s)},{type:"homestudio/voice/subscribe",...t?{announce:!0}:{},...n?{reload:!0}:{},...i?{style:!0}:{},...r?{view:r}:{}})}async function Kl(o,e,t,n){return(await o.callWS({type:"homestudio/voice/answer",ask_id:e,text:t,answered:n})).taken}async function Ul(o,e){return(await o.callWS({type:"homestudio/image/get",image_id:e})).data}async function Gl(o){return(await o.callWS({type:"homestudio/packs/list"})).packs}var Am="homestudio.seenOffers";function jl(o){let e=[];try{e=JSON.parse(localStorage.getItem(Am)??"[]")}catch{}return o.filter(t=>!e.includes(t.id))}var Rm="homestudio.seenUpdates";function ql(o){let e=[];try{e=JSON.parse(localStorage.getItem(Rm)??"[]")}catch{}return o.filter(t=>!e.includes(`${t.id}@${t.release}`))}function Zl(o){return o.callWS({type:"homestudio/license/get"})}var Fm="0.3.39",Hm="homestudio-diagnostics";var Cm="alarm_control_panel|automation|binary_sensor|button|calendar|camera|climate|counter|cover|date|datetime|device_tracker|event|fan|group|humidifier|image|input_boolean|input_button|input_datetime|input_number|input_select|input_text|lawn_mower|light|lock|media_player|notify|number|person|remote|scene|script|select|sensor|siren|sun|switch|text|time|timer|todo|update|vacuum|valve|water_heater|weather|zone",Lm=[[/\b(?:https?|wss?|file|blob|data|ftp):[^\s'"<>)\]]*/gi,"<url>"],[/\beyJ[\w-]+\.[\w-]+\.[\w-]+/g,"<token>"],[/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,"<email>"],[/\b\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?\b/g,"<ip>"],[/\b[0-9a-f]{1,4}(?::[0-9a-f]{0,4}){2,7}\b/gi,"<ip>"],[new RegExp(`\\b(?:${Cm})\\.[a-z0-9_]+\\b`,"g"),"<entity>"],[/\b[a-z][a-z0-9_]*\.[a-z0-9]*_[a-z0-9_]*\b/g,"<entity>"],[/\b[0-9a-f]{16,}\b/gi,"<id>"]];function Dm(o){let e=String(o??"");for(let[t,n]of Lm)e=e.replace(t,n);return e.replace(/\s+/g," ").trim().slice(0,200)}var Om=/(homestudio[\w-]*\.js)(?:\?[^:\s)]*)?:(\d+):(\d+)/;function ed(o,e,t,n){let i=Om.exec(o??"");if(i)return`${i[1]}:${i[2]}:${i[3]}`;let r=/(homestudio[\w-]*\.js)(?:\?|$)/.exec(e??"");return r?`${r[1]}:${t??0}:${n??0}`:null}function Cr(o,e,t){return/iPad|Tablet|Silk|\bKF[A-Z]{2,4}\b/.test(o)||/Macintosh/.test(o)&&t>1?"tablet":/iPhone|iPod|Windows Phone/.test(o)?"phone":/Android/.test(o)?/Mobile/.test(o)&&e<600?"phone":"tablet":t>0&&e>0&&e<500?"phone":"desktop"}function Wm(o){let e=[[/Edg(?:e|A|iOS)?\/(\d+)/,"Edge"],[/OPR\/(\d+)/,"Opera"],[/SamsungBrowser\/(\d+)/,"Samsung"],[/Silk\/(\d+)/,"Silk"],[/(?:Firefox|FxiOS)\/(\d+)/,"Firefox"],[/CriOS\/(\d+)/,"Chrome"],[/; wv\).*Chrome\/(\d+)/,"WebView"],[/Chrome\/(\d+)/,"Chrome"],[/Version\/(\d+)[\d.]* (?:Mobile\/\w+ )?Safari/,"Safari"]];for(let[t,n]of e){let i=t.exec(o);if(i)return`${n} ${i[1]}`}return/AppleWebKit/.test(o)&&/iPhone|iPad|Macintosh/.test(o)?"WebKit":"other"}function Nm(o,e=0){let t;return(t=/Android (\d+)/.exec(o))?`Android ${t[1]}`:(t=/iPad.*? OS (\d+)/.exec(o))?`iPadOS ${t[1]}`:(t=/(?:iPhone|iPod).*? OS (\d+)/.exec(o))?`iOS ${t[1]}`:/Macintosh/.test(o)?e>1?"iPadOS":"macOS":(t=/Windows NT (\d+)/.exec(o))?`Windows ${t[1]}`:/CrOS/.test(o)?"ChromeOS":/Linux/.test(o)?"Linux":"other"}function Bm(o){let e=o??"";return e.trim()?/SwiftShader|llvmpipe|Software|Mali-[4T]|Mali-G(?:31|51|52|57)\b|Adreno[^\d]*[2-5]\d\d\b|PowerVR|Vivante|VideoCore|\bGC\d{3,4}\b|Intel.*\bHD Graphics(?:[2-5]\d{3})?\b/i.test(e)?"low":/RTX|GTX|GeForce|Quadro|Radeon (?:RX|Pro)|Apple (?:M\d|GPU)|Adreno[^\d]*[67]\d\d\b|Mali-G7\d|Iris Xe|Intel.*Arc/i.test(e)?"high":"mid":null}var td,Yl=!1,yt=!1,Fr,wt={},Yo=0,un=0,nd=null,od=null,id=null,at=[],Hr=new Set;function Lr(){return yt}function rd(o){return Hr.add(o),()=>Hr.delete(o)}function sd(o){/* HomeStudio does not collect upstream telemetry. */}function Ut(o){yt&&(wt[o]=(wt[o]??0)+1)}function ad(o){if(!yt)return;o.fps>0&&(Yo+=o.fps,un++),nd=o.low;let e=window.devicePixelRatio||1;od=Math.round(o.pixelRatio/e*100)/100,o.gpu!==void 0&&(id=Bm(o.gpu))}function ld(o,e){if(!e)return;let t=Dm(o);if(!t)return;let n=at.find(i=>i.msg===t&&i.where===e);n?n.count++:at.length<20&&at.push({msg:t,where:e,count:1,version:Fm})}function Ql(o){let e=o.error,t=e?`${e.name}: ${e.message}`:o.message;ld(t,ed(e?.stack,o.filename,o.lineno,o.colno))}function Xl(o){let e=o.reason;e instanceof Error&&ld(`${e.name}: ${e.message}`,ed(e.stack))}function Jl(){Dr()}function dd(o){if(o!==yt){yt=o,o?(window.addEventListener("error",Ql),window.addEventListener("unhandledrejection",Xl),window.addEventListener("pagehide",Jl),Fr=setInterval(()=>{Dr()},6e5)):(window.removeEventListener("error",Ql),window.removeEventListener("unhandledrejection",Xl),window.removeEventListener("pagehide",Jl),clearInterval(Fr),Fr=void 0,wt={},Yo=un=0,at=[]);for(let e of Hr)e(o)}}function Vm(){let o=navigator.userAgent,e=navigator.maxTouchPoints||0,t=Math.min(screen.width||0,screen.height||0);return{device:Cr(o,t,e),browser:Wm(o),os:Nm(o,e),low_end:nd,render_scale:od,fps:un?Math.round(Yo/un*10)/10:null,fps_n:un,gpu_tier:id,views:{...wt}}}async function Dr(){let o=td;if(!o)return;let e={type:"homestudio/diagnostics/client"};yt&&(e.client=Vm(),e.errors=at);let t=wt,n=at;yt&&(wt={},Yo=un=0,at=[]);try{let i=await o.callWS(e);dd(!!i?.enabled)}catch{if(yt){for(let[i,r]of Object.entries(t))wt[i]=(wt[i]??0)+r;at=[...n,...at].slice(0,20)}}}function Km(o){return o.shape==="cyl"&&(o.axis??"y")==="y"&&o.y>.9&&o.h<.02}function Nr(o){let e=we(o);return!!e&&/(hob|cooker|stove|herd)/.test(o)&&e.parts.filter(Km).length>=2}function Br(o){let e=o?.parts.find(t=>t.spin==="y"||t.spin==="z");return e?e.spin:null}function cd(o=new Date){let e=o.getFullYear(),t=o.getMonth();if(t===0&&o.getDate()<=6)return 4;if(t<10)return 0;let n=new Date(e,t,o.getDate()).getTime(),i=new Date(e,11,24),r=new Date(e,11,24-i.getDay()).getTime(),s=168*3600*1e3,a=0;for(let l=1;l<=4;l++)n>=r-(4-l)*s-3600*1e3&&(a=l);return a}var hd=[],Wr=new Map,ud=0;function pd(o){hd=o,Wr=new Map(o.flatMap(e=>e.items.map(t=>[Um(e.id,t.id),t]))),ud++}function xt(){return hd}function pn(){return ud}function Um(o,e){return`pack:${o}:${e}`}function kt(o){return o.startsWith("pack:")}function Qo(o){return kt(o)?o.endsWith(":curtain_motor")?"curtain":o.endsWith(":screen_roll")?"screen":null:null}function Gt(o){return o==="robot_vacuum"||kt(o)&&o.endsWith(":robot_vacuum")}function Gm(o){return o.z>.05}function md(o){let e=(o?.parts??[]).filter(t=>t.shape==="cyl"&&Gm(t));return e.length?e.reduce((t,n)=>n.w*n.d>t.w*t.d?n:t).z:.227}function fd(o){return kt(o)&&/:(heat_pump_indoor|gas_boiler|buffer_tank|water_heater)$/.test(o)}var jm={"mastershort.living_basics":"mastershort.living","mastershort.kitchen_basics":"mastershort.kitchen","mastershort.bedroom_basics":"mastershort.bedroom","mastershort.bath_basics":"mastershort.bath"};function gd(o){return we(o)?.parts.find(e=>e.screen)}function we(o){if(!kt(o))return;let e=Wr.get(o);if(e)return e;let[,t,...n]=o.split(":"),i=jm[t];return i?Wr.get(`pack:${i}:${n.join(":")}`):void 0}function bd(o,e){let t=e.split("-")[0];return o.name[t]??o.name.en??Object.values(o.name)[0]??o.id}var qm={architecture:"Architecture & Fit-out",balcony:"Balcony & Small Spaces",bath:"Bathroom",cabinet_kit:"Cabinets & Shelves \u2013 Kit",deco:"Decor & Plants",dining_hall:"Dining Room & Hallway",fun_halloween:"Fun Pack: Halloween",fun_winter:"Fun Pack: Winter & Christmas",fun_pets:"Fun Pack: Pets",bedroom:"Bedroom",cinema:"Home Cinema & Hi-Fi",exclusive:"Exclusive: Smart Fridge",fitness:"Fitness",garage:"Garage & Workshop",garden:"Garden & Terrace",kids:"Kids' Room",kitchen:"Kitchen",living:"Living Room",office:"Office & Gaming",pets:"Pets",smarthome:"Smart Home & Tech",stairs:"Stairs & Railings",utility:"Utility & Building Services",vehicles:"Vehicles",starter:"Starter Pack",pro_auto:"Pro: Car Pro",pro_timetravel:"Pro: Time travel",pro_pool:"Pro: Pool Pro",pro_camera:"Pro: Camera Cockpit",pro_energy:"Pro: Energy Pro",pro_screens:"Pro: Live Screens",pro_sound:"Pro: Sound & Cinema",pro_weather:"Pro: Weather Outside",pro_heat:"Pro: Heat Pro",pro_household:"Pro: Household Pro",frames:"Digital Picture Frames",homelab:"Homelab & Workshop",announce:"Module: Announcements",voice_answers:"Module: The house answers",window_watch:"Module: Window watch",leave_check:"Module: Leave check"};function _d(o,e){if(e.split("-")[0]==="de")return o.name;let t=o.id.replace(/^mastershort\./,""),n=t.endsWith("_sample"),i=qm[n?t.slice(0,-7):t];return i?n?`${i} \u2013 Sampler`:i:o.name.replace(/^Modul:/,"Module:").replace(/^Fun-Pack:/,"Fun Pack:")}var Zm=.005;function ge(o,e){let t=we(e.type);if(e.mount_y!=null)return e.mount_y;let n=yd(e,o.height);if(n!==null)return n;if(e.type==="lamp_wall")return vd;if(Xo.has(e.type))return Math.max(0,o.height-Jo(e.type,e.h));if(e.type==="led_strip"){let i=o.rooms.find(s=>s.points.length>=3&&K([e.x,e.z],s.points)),r=typeof i?.ceiling_height=="number"&&i.ceiling_height>0?i.ceiling_height:o.height;return Math.max(0,r-.04-Math.max(.02,e.h))}switch(t?.mount){case"surface":return Or(o,e)+ei(o,e.x,e.z,e.h);case"wall":return t.wall_y??1;case"ceiling":return Math.max(0,o.height-e.h-Zm);default:return t?Or(o,e):wd(e)||Or(o,e)}}function Or(o,e){let t=o.rooms.filter(n=>n.points.length>=3);return!t.length||t.some(n=>K([e.x,e.z],n.points))?0:lt(o,e.x,e.z)}var Qe={field:null,size:1,right:0,up:0};var $d=["rain","snow","clouds","lightning","sky"];var Ur={lawn:.012,terrace:.12,path:.02,driveway:.02,pool:-.25,bed:.15,wild:.03,hedge:1.2,fence:1,pergola:2.2,balcony:.02};function Gr(o){return o==="hedge"||o==="fence"||o==="pergola"}function jr(o){return(o.outdoor??[]).filter(e=>e.area_id&&e.points.length>=3&&!Gr(e.type)).map(e=>({id:e.id,name:(e.name??"").trim(),area_id:e.area_id??null,points:e.points,floor_material:"wood",outdoor:!0,panel:e.panel,hidden:e.hidden,no_state:e.no_state}))}function ae(o){return[...o.rooms,...jr(o)]}function ti(o,e){let t=Math.abs(Qn(e.points)),n=ae(o).filter(i=>i.id!==e.id&&i.points.length>=3&&(e.outdoor&&!i.outdoor?!0:Math.abs(Qn(i.points))<t-.01));return(i,r)=>K([i,r],e.points)&&!n.some(s=>K([i,r],s.points))}function Qm(o,e,t){let n=o.slope??0;if(!n||o.type==="pool")return 0;let i=o.slope_dir??"x",r=(d,c)=>i==="x"?d:i==="-x"?-d:i==="z"?c:-c,s=1/0,a=-1/0;for(let[d,c]of o.points){let h=r(d,c);s=Math.min(s,h),a=Math.max(a,h)}if(a-s<1e-6)return 0;let l=Math.min(1,Math.max(0,(r(e,t)-s)/(a-s)));return n*l}function Xm(o,e,t,n){return ni(o,e)+Ur[e.type]-Jm(o,e,t,n)}var qr=-.2,Kr={set:!1,level:qr};function Sd(o){let e=o?.settings.terrain??null;Kr={set:e?.level!=null,level:e?.level??qr}}function Md(o){return o.elevation>.3?0:Kr.set?Kr.level-o.elevation:qr}function ni(o,e){return Md(o)+(e.offset??0)}function Jm(o,e,t,n){return e.type==="pool"?0:Qm(e,t,n)}function lt(o,e,t){let n=(o.outdoor??[]).filter(r=>!Gr(r.type)&&r.type!=="pool"&&K([e,t],r.points)),i=[...n].reverse().find(r=>r.cut)??n[0];return i?Xm(o,i,e,t):Md(o)}function Id(o,e){return ni(o,e)+(e.above?Ed(e):Math.min(2,Math.max(-.3,e.rim??.06)))}function ef(o){return o.depth&&o.depth>=.3?Math.min(5,o.depth):o.above?Ed(o):1.5}function tf(o,e){return e.above?!1:(o.outdoor??[]).some(t=>t!==e&&t.type!=="pool"&&!Gr(t.type)&&!t.cut&&t.points.length>=3&&e.points.every(n=>K(n,t.points)))}function Xn(o,e){return!e.above&&!tf(o,e)?mn(o,e)-.05:Id(o,e)-ef(e)}function mn(o,e){return Id(o,e)-.15}function Ed(o){return o.height&&o.height>.3?o.height:1.2}var nf={meter:null,grid:null,grid_invert:!1,solar:null,battery:null,battery_invert:!1,battery_soc:null,consumption:null,tariff:null};var Pd={type:"none",pitch:35,overhang:.4},of={wall_exterior:.24,wall_interior:.12,grid:.05,north:0,roof:{...Pd}};var Td=["pool_pump","pool_filter","pool_heat_pump","pool_dosing","pool_valve"],zd=.3;var Ad=new Set(["lamp_ceiling","lamp_fan","lamp_downlight","lamp_spot","lamp_panel","lamp_pendant","lamp_floor","lamp_uplight","lamp_table","lamp_wall","led_strip","lamp_bollard","lamp_garden"]),vd=1.75;function Rd(o){if(["lamp_pendant","lamp_fan","stairwell","parking"].includes(o.type)||Zr.has(o.type))return!1;let e=we(o.type);return!(e?.mount==="ceiling"&&e.light&&e.light!=="panel")}var Xo=new Set(["lamp_downlight","lamp_spot","lamp_ceiling","lamp_panel"]);function Jo(o,e){return o==="lamp_spot"?Math.max(.06,e)+.008:o==="lamp_ceiling"||o==="lamp_panel"?Math.max(.02,e)+.005:.02}var Zr=new Set(["stairs","stairs_u"]);function Jn(o){return Ad.has(o)||!!we(o)?.light}var rf=new Set(["table","table_round","coffee_table","desk","nightstand","sideboard","dresser","kitchen","island","worktop","tv_board","dishwasher","washer","dryer"]);function wd(o){switch(o.type){case"home_battery":return o.variant==="wall"?.5:0;case"kitchen_wall":return 1.45;case"tv_wall":return Math.max(0,1.3-o.h/2);case"neon_sign":return Math.max(0,1.6-o.h/2);case"radiator":return .12;case"ac_unit":return 2.05;case"awning":return 2.3;case"mailbox":return o.variant==="bank"?.75:o.variant==="pole"||o.variant==="pillar"||o.variant==="parcel"?0:1;case"wall_switch":return 1.05;case"wall_socket":return o.variant==="outdoor"?.5:.3;case"inverter":return 1.1;case"wallbox":return 1;case"meter":return .4;default:return 0}}var kd=.04,sf=1.2;function ei(o,e,t,n=0){let i=0;for(let r of o.furniture)!(rf.has(r.type)||we(r.type)?.surface)||!K([e,t],jt(r))||r.type==="worktop"&&n>0&&r.h-kd>=sf&&n<=r.h-kd-.02||(i=Math.max(i,r.h));return i}var Fd=new Set(["wall_switch","wall_socket"]),af=4;function eo(o){let e=(o.gangs??[]).slice(0,af);return e.length?e:[{entity:null}]}function oi(o){return[...new Set(eo(o).map(e=>e.entity).filter(e=>!!e&&e!=="none"))]}var Hd=new Set(["wifi_ap","water_heater"]);function yd(o,e){return o.type==="wifi_ap"?o.variant==="wall"?2.1:Math.max(0,e-o.h):o.type==="water_heater"?o.variant==="wall"?1.1:0:null}var Ym=new Set([...Ad,"radiator","ac_unit","awning","robot_vacuum","inverter","home_battery","wallbox","meter","pool_pump","pool_heat_pump","pool_dosing","tv_board","tv_wall","neon_sign","desk","fridge","fridge_smart","stove","kitchen_tall","dishwasher","washer","dryer","kitchen","island","sink"]),xd={sofa:[2.2,.9,.82],sofa_l:[2.6,1.8,.82],sofa_u:[3,2.2,.82],armchair:[.85,.85,.8],table:[1.6,.9,.75],chair:[.46,.5,.9],bed:[1.6,2.05,.9],nightstand:[.45,.4,.5],wardrobe:[1.8,.6,2.1],shelf:[.9,.35,1.9],kitchen:[2.4,.62,.92],worktop:[1.2,.62,.91],inverter:[.5,.2,.65],home_battery:[.6,.25,1.1],wallbox:[.3,.15,.42],pool_pump:[.7,.32,.4],pool_filter:[.6,.6,1],pool_heat_pump:[1,.45,.75],pool_dosing:[.4,.2,.5],pool_valve:[.16,.1,.14],meter:[.55,.21,1.1],grid_point:[.4,.22,.6],fridge:[.6,.65,1.8],fridge_smart:[.91,.73,1.78],stairwell:[1,2.6,.02],stove:[.6,.62,.92],sink:[.9,.62,.92],bathtub:[1.7,.75,.58],shower:[.9,.9,2],wc:[.38,.6,.8],washbasin:[.6,.46,.85],desk:[1.4,.7,.75],tv_board:[1.8,.42,.5],plant:[.45,.45,1.1],rug:[2,1.4,.01],stairs:[1,3.2,2.75],stairs_u:[2.1,2.7,2.75],stool:[.55,.55,.42],lamp_ceiling:[.4,.4,.08],lamp_downlight:[.1,.1,.02],lamp_spot:[.1,.1,.14],lamp_panel:[.6,.6,.03],lamp_uplight:[.35,.35,1.8],lamp_bollard:[.16,.16,.8],lamp_garden:[.12,.12,.3],radiator:[1,.1,.6],ac_unit:[.85,.22,.3],awning:[3,2.5,.22],waste_bin:[.58,.73,1.07],mailbox:[.38,.14,.34],neon_sign:[.9,.03,.32],wall_switch:[.085,.012,.085],wall_socket:[.085,.014,.085],wifi_ap:[.2,.2,.04],water_heater:[.56,.56,1.5],robot_vacuum:[.36,.5,.1],parking:[2.6,5.2,.02],lamp_pendant:[.4,.4,.8],lamp_fan:[1.3,1.3,.45],lamp_floor:[.4,.4,1.7],lamp_table:[.28,.28,.45],lamp_wall:[.22,.12,.2],led_strip:[2,.04,.03],coffee_table:[1.1,.6,.42],tv_wall:[1.3,.08,.75],sideboard:[1.6,.45,.8],table_round:[1.1,1.1,.75],bench:[1.4,.45,.85],corner_bench:[2,1.6,.9],bar_stool:[.42,.42,.75],kitchen_wall:[.8,.35,.7],kitchen_tall:[.6,.62,2.1],island:[1.8,.9,.92],dishwasher:[.6,.62,.92],bunk_bed:[1,2.05,1.65],dresser:[1,.5,.9],washer:[.6,.6,.85],dryer:[.6,.6,.85],office_chair:[.65,.65,1.1],tall_cabinet:[.6,.6,2.1],coat_rack:[1,.35,1.9]};var lf=["interior","front","front_glass","sidelight","sidelights","glass","sliding","passage"],df=["standard","bars","glass_wall","slide","triangle"];function cf(o,e){return o.type==="door"?o.style&&lf.includes(o.style)?o.style:e?"front":"interior":o.style&&df.includes(o.style)?o.style:"standard"}function hf(o,e,t,n){if(e!=="sidelight"&&e!=="sidelights")return null;let i=e==="sidelights",r=o-.04,s=Math.min(1.05,Math.max(.6,r-(i?.6:.3))),a=(r-s)/(i?2:1),l=n.sidelight_width??a,d=i?n.sidelight_width2??n.sidelight_width??a:0;l=Math.max(.1,l),d=i?Math.max(.1,d):0;let c=r-.5;if(l+d>c){let p=Math.max(0,c)/(l+d);l*=p,d*=p}return i?{panels:[[.02,.02+l],[o-.02-d,o-.02]],x0:.02+l,x1:o-.02-d}:(t?!!n.sidelight_hinge:!n.sidelight_hinge)?{panels:[[.02,.02+l]],x0:.02+l,x1:o-.02}:{panels:[[o-.02-l,o-.02]],x0:.02,x1:o-.02-l}}function Cd(o,e){let t=o.width,n=hf(t,cf(o,!1),e,o),i=n?.x0??0,r=n?.x1??t;return o.leaves!==2?(i+r)/2:e?i+(r-i)/4:r-(r-i)/4}function to(o){o.energy={...nf,...o.energy??{}},o.presence=o.presence??[],o.settings={...of,...o.settings,roof:{...Pd,...o.settings?.roof??{}}};for(let e of o.floors){e.outdoor=e.outdoor??[],e.walls=e.walls??[],e.rooms=e.rooms.map(n=>({...n,panel:n.panel??[]})),e.ha_floor=e.ha_floor??null,e.placements=e.placements.map(n=>({...n,mount:n.mount??null,rotation:n.rotation??0})),e.furniture=e.furniture.map(n=>({...n,entity:n.entity??null,power:n.power??null,...n.show_if&&!n.show_if.entity?{show_if:null}:{}}));let t=e.placements.filter(n=>n.entity_id.startsWith("light.")&&!n.pin);if(t.length){let n={ceiling:"lamp_ceiling",floor:"lamp_floor",table:"lamp_table",wall:"lamp_wall"};for(let i of t){let r=n[i.mount??"ceiling"],[s,a,l]=xd[r];e.furniture.push({id:`lamp_${i.entity_id.slice(6).replace(/[^A-Za-z0-9_\-.]/g,"_")}`.slice(0,64),type:r,x:i.x,z:i.z,rotation:0,w:s,d:a,h:l,variant:null,entity:i.entity_id,power:null})}e.placements=e.placements.filter(i=>!i.entity_id.startsWith("light.")||i.pin)}e.openings=e.openings.map(n=>({...n,hinge:n.hinge??"left",leaves:n.leaves??1,swing:n.swing??"in",style:n.style??null,cover:n.cover??null,contact:n.contact??null,contact2:n.contact2??null,tilt:n.tilt??null}))}return o}function Ld(o){return`${o}_${Math.random().toString(36).slice(2,10)}`}function Oe(o){let e=0;for(let t=0;t<o.length;t++){let[n,i]=o[t],[r,s]=o[(t+1)%o.length];e+=n*s-r*i}return e/2}function Qn(o){return Math.abs(Oe(o))}function Vr(o,e){let t=1/0;for(let n=0;n<e.length;n++){let i=e[n],r=e[(n+1)%e.length],s=r[0]-i[0],a=r[1]-i[1],l=s*s+a*a,d=l>0?Math.max(0,Math.min(1,((o[0]-i[0])*s+(o[1]-i[1])*a)/l)):0;t=Math.min(t,Math.hypot(o[0]-i[0]-d*s,o[1]-i[1]-d*a))}return t}function Yr(o){let e=Ae(o);if(o.length<3||K(e,o)&&Vr(e,o)>=.6)return e;let t=o.map(h=>h[0]),n=o.map(h=>h[1]),[i,r,s,a]=[Math.min(...t),Math.max(...t),Math.min(...n),Math.max(...n)],l=24,d=e,c=K(e,o)?Vr(e,o):-1;for(let h=0;h<=l;h++)for(let p=0;p<=l;p++){let u=[i+(r-i)*h/l,s+(a-s)*p/l];if(!K(u,o))continue;let b=Vr(u,o);b>c+1e-9&&([d,c]=[u,b])}return d}function Ae(o){let e=Oe(o);if(Math.abs(e)<1e-9){let i=o.length||1;return[o.reduce((r,s)=>r+s[0],0)/i,o.reduce((r,s)=>r+s[1],0)/i]}let t=0,n=0;for(let i=0;i<o.length;i++){let[r,s]=o[i],[a,l]=o[(i+1)%o.length],d=r*l-a*s;t+=(r+a)*d,n+=(s+l)*d}return[t/(6*e),n/(6*e)]}function jt(o){let e=o.rotation*Math.PI/180,t=Math.cos(e),n=Math.sin(e),i=o.w/2,r=o.d/2;return[[-i,-r],[i,-r],[i,r],[-i,r]].map(([s,a])=>[o.x+s*t-a*n,o.z+s*n+a*t])}function K(o,e){let t=!1;for(let n=0,i=e.length-1;n<e.length;i=n++){let[r,s]=e[n],[a,l]=e[i];s>o[1]!=l>o[1]&&o[0]<(a-r)*(o[1]-s)/(l-s)+r&&(t=!t)}return t}var Dd={lamp_ceiling:"ceiling",lamp_downlight:"downlight",lamp_spot:"spot",lamp_panel:"panel",lamp_uplight:"uplight",lamp_bollard:"bollard",lamp_garden:"garden",lamp_pendant:"pendant",lamp_fan:"fan",lamp_floor:"floor",lamp_table:"table",lamp_wall:"wall",led_strip:"strip"};const hs36Kept=new Map,hs36KeptChoice=new Map,hs36CardViews=new Map;let hs36KeptPacks=null;var uf=700,Od="homestudio.unsaved",$t="0.3.39",Bd="floorplan-3d.unsaved",Qr=o=>o===fe?Od:`${Od}.${o}`;function pf(o){try{let e=localStorage.getItem(Qr(o))??(o===fe?localStorage.getItem(Bd):null);return e?JSON.parse(e):null}catch{return null}}function no(o,e){try{e?localStorage.setItem(Qr(o),JSON.stringify(e)):(localStorage.removeItem(Qr(o)),o===fe&&localStorage.removeItem(Bd))}catch{}}function Wd(o,e){return o&&e.some(t=>t.id===o)?o:fe}var fn=class{building=null;error=null;saveState="idle";saveError=null;backendVersion=null;draft=null;packs=[];packsLoaded=!1;planId=fe;plans=[];trash=[];locatePlan=fe;plansLoaded=!1;wanted=null;unsubscribePlans=null;host;hass=null;revision=-1;ownRevisions=new Set;unsubscribe=null;saveTimer;pending=null;saving=null;connected=!1;onVisible=()=>{document.visibilityState!=="visible"||!this.hass||this.pending||this.saving||this.reload()};constructor(e){this.host=e,e.addController(this)}setHass(e){let t=this.hass===null;this.hass=e,t&&this.connected&&this.start()}hostConnected(){this.connected=!0,typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisible),this.hass&&this.start()}hostDisconnected(){this.connected=!1,typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisible),this.flush(),this.unsubscribe?.(),this.unsubscribe=null,this.unsubscribePlans?.(),this.unsubscribePlans=null}async switchPlan(e){if(!this.plansLoaded||!this.hass){this.wanted=e??null;return}let t=Wd(e,this.plans);this.wanted=t,!(t===this.planId&&this.building)&&(await this.flush(),this.unsubscribe?.(),this.unsubscribe=null,this.planId=t,this.building=null,this.revision=-1,this.ownRevisions=new Set,this.draft=null,this.saveState="idle",this.host.requestUpdate(),await this.reload(),await this.follow())}planName(e,t){return this.plans.find(i=>i.id===e)?.name||(e===fe?t:"?")}edit(e){this.building=e,this.pending=e,clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>{this.flush()},uf),this.host.requestUpdate()}get frontendVersion(){return $t}get versionGap(){return!this.backendVersion||$t==="dev"||this.backendVersion===$t?null:mf(this.backendVersion,$t)>0?"frontend":"backend"}get needsRestart(){return this.saveError&&/extra keys not allowed/i.test(this.saveError)?!0:!!this.backendVersion&&$t!=="dev"&&this.backendVersion!==$t}restoreDraft(){let e=this.draft;this.draft=null,e?.conflict&&no(this.planId,null),e&&this.edit(to(e.building))}discardDraft(){this.draft=null,no(this.planId,null),this.host.requestUpdate()}async flush(){clearTimeout(this.saveTimer),this.saving&&await this.saving;let e=this.pending;if(!e||!this.hass)return;this.pending=null;let t=this.planId;for(let n of e.floors)for(let i of n.furniture)i.mount_y!=null&&i.mount_y>10&&(i.mount_y=10);this.saveState="saving",this.host.requestUpdate(),this.saving=(async()=>{try{let n=await Yn(this.hass,e,t,t===this.planId?this.revision:void 0);t===this.planId&&(this.ownRevisions.add(n),this.revision=n),this.saveState=this.pending?"saving":"saved",this.saveError=null,no(t,null)}catch(n){if(Wl(n)&&t===this.planId){let i={building:e,savedAt:Date.now(),conflict:!0};no(t,i),this.pending=null,this.saveState="idle",this.saveError=null,await this.reload(),this.draft=i,this.host.requestUpdate();return}this.saveState="error",this.saveError=Nd(n),no(t,{building:e,savedAt:Date.now()})}this.host.requestUpdate()})(),await this.saving,this.saving=null}hs36TakeKept(){if(this.building)return;const asked=this.wanted??this.planId,plan=hs36KeptChoice.get(asked)??asked,had=hs36Kept.get(plan);if(!had)return;if(hs36KeptPacks&&!this.packsLoaded){this.packs=hs36KeptPacks;pd(this.packs);this.packsLoaded=true}this.planId=plan;this.building=structuredClone(had.building);this.revision=had.revision;this.backendVersion=had.version;this.host.requestUpdate()}async start(){if(this.hass&&(this.hs36TakeKept(),sd(this.hass),await Promise.all([this.reloadPacks(),this.reloadPlans()]),this.planId=Wd(this.wanted??this.planId,this.plans),hs36KeptChoice.set(this.wanted??this.planId,this.planId),await this.reload(),await this.follow(),!this.unsubscribePlans&&this.connected))try{this.unsubscribePlans=await Vl(this.hass,e=>{this.takePlans(e),this.plans.some(t=>t.id===this.planId)||this.switchPlan(fe)})}catch{}}async follow(){if(this.unsubscribe||!this.connected||!this.hass)return;let e=this.planId;try{let t=await Nl(this.hass,n=>{e===this.planId&&(this.ownRevisions.has(n)||n===this.revision||this.pending||this.saving||this.reload())},e);e!==this.planId||this.unsubscribe?t():this.unsubscribe=t}catch{}}async reloadPlans(){this.hass&&this.takePlans(await Zo(this.hass))}takePlans(e){this.plans=e.plans,this.trash=e.trash,this.locatePlan=e.locate_plan,this.plansLoaded=!0,this.host.requestUpdate()}packTries=0;packTimer;async reloadPacks(){if(this.hass){try{this.packs=await Gl(this.hass),this.packTries=0,hs36KeptPacks=this.packs}catch(e){if(e?.code==="unknown_command")this.packs=[];else if(this.packTries<4){let t=[1500,4e3,1e4,3e4][this.packTries++];clearTimeout(this.packTimer),this.packTimer=setTimeout(()=>{this.reloadPacks()},t)}}pd(this.packs),this.packsLoaded=!0,this.host.requestUpdate()}}async reload(){if(!this.hass)return;let e=this.planId;try{let t=await hn(this.hass,e);if(e!==this.planId)return;(!this.building||t.revision!==this.revision)&&(this.building=to(t.building)),this.backendVersion=t.version??null,hs36Kept.set(e,{building:this.building,revision:t.revision,version:this.backendVersion}),this.draft===null&&!this.pending&&(this.draft=pf(e)),this.revision=t.revision,this.error=null}catch(t){this.error=Nd(t)}this.host.requestUpdate()}};function Nd(o){return o&&typeof o=="object"&&"message"in o?String(o.message):String(o)}function mf(o,e){let t=o.split(/[.-]/).map(i=>Number.parseInt(i,10)||0),n=e.split(/[.-]/).map(i=>Number.parseInt(i,10)||0);for(let i=0;i<Math.max(t.length,n.length);i++){let r=(t[i]??0)-(n[i]??0);if(r)return r}return 0}var ff={view:"3D",editor:"Editor",all_floors:"Alle Etagen",no_building:"Noch kein Grundriss vorhanden.",no_building_admin:"Noch kein Grundriss vorhanden. Im Editor zeichnest du deine erste Etage.",open_editor:"Editor \xF6ffnen",phone_hint:"Zeichnen geht am besten am PC oder Tablet \u2013 auf dem Handy kannst du ansehen und bedienen.",loading:"L\xE4dt \u2026",load_error:"Laden fehlgeschlagen",saving:"Speichert \u2026",saved:"Gespeichert",save_error:"Speichern fehlgeschlagen",save_failed_detail:"Speichern fehlgeschlagen: {error}. Deine \xC4nderungen bleiben in diesem Browser erhalten.",needs_restart:"Eine neue Version von HomeStudio ({frontend}) ist installiert, aber Home Assistant l\xE4uft noch mit {version}. Bitte Home Assistant neu starten \u2013 bis dahin kann das Speichern fehlschlagen.",needs_reload:"Diese Seite zeigt noch HomeStudio {frontend}, Home Assistant hat schon {backend}. Bitte die Seite neu laden; in der Companion-App: Einstellungen \u2192 Companion-App \u2192 Frontend-Cache zur\xFCcksetzen.",reload_page:"Neu laden",needs_restart_old:"Eine neue Version von HomeStudio ist installiert, aber Home Assistant l\xE4uft noch mit einer \xE4lteren. Bitte Home Assistant neu starten \u2013 bis dahin schl\xE4gt das Speichern fehl.",draft_found:"Nicht gespeicherte \xC4nderungen vom {time} gefunden.",zoom_style:"Beim Hineinzoomen",zoom_late_early:"fr\xFCh",zoom_scope_all:"Alle R\xE4ume",zoom_scope_room:"Nur der Raum",zoom_scope_hint:"Was beim Hineinzoomen in den Stil \xFCbergeht: alle R\xE4ume oder nur der Raum, in den du zoomst oder den du antippst \u2013 der Rest des Hauses bleibt im eingestellten Look",zoom_late_late:"sp\xE4t",zoom_late_hint:"Wann der Stil beim Hineinzoomen einsetzt: fr\xFCh (schon bei einer ge\xF6ffneten Etage) bis sp\xE4t (erst nah im Raum)",zoom_style_off:"Beim Hineinzoomen: bleibt",zoom_style_hint:"Von weitem bleibt das Haus im eingestellten Look, beim Hineinzoomen in eine Etage oder einen Raum geht es flie\xDFend in diesen Stil \xFCber \u2013 ohne Neuladen. Wirkt, wenn oben Neon, Blueprint oder Tag gew\xE4hlt ist.",holo_more:"mehr",holo_less:"weniger",draft_conflict:"Der Plan wurde inzwischen auf einem anderen Ger\xE4t gespeichert \u2013 hier steht jetzt dieser neuere Stand. Deine \xC4nderung von {time} beruhte auf dem \xE4lteren und ist nicht gespeichert.",draft_restore:"\xDCbernehmen und speichern",draft_discard:"Verwerfen",walls_auto:"W\xE4nde hoch",walls_cut:"Schnitt",plain_off:"Mit M\xF6beln",plain_on:"Nur Grundriss",plain_hint:"Nur Grundriss: W\xE4nde, T\xFCren, Fenster und Treppen ohne M\xF6bel \u2013 die Ger\xE4te bleiben.",reset_view:"\xDCbersicht",back:"Zur\xFCck",floor:"Etage",floors:"Etagen",floor_from_ha:"Etagen aus Home Assistant:",level:"Ebene {n}",elevation:"H\xF6he \xFCber Boden (m)",height:"Raumh\xF6he (m)",cut_height:"Schnitth\xF6he (m)",show_menu:"Anzeige",tool_menu:"Werkzeug",view_menu:"Ansicht",fit:"Grundriss komplett",room:"Raum",rooms:"R\xE4ume",room_id:"ID (Karten-Option room:)",area:"Bereich",x:"X (m)",z:"Y (m)",width:"Breite (m)",depth:"Tiefe (m)",points:"Eckpunkte",feed_drain:"Bodenablauf",hp_side_right:"rechts",hp_side_left:"links",hp_side_back:"hinten",wv_cat_base:"Unterschr\xE4nke & Boards",wv_cat_hang:"H\xE4ngend",wv_cat_tall:"Hochschr\xE4nke",wv_cat_living:"Sitzen & Liegen",wv_cat_light:"Leuchten",wv_cat_pack:"Aus deinen Packs",wv_cat_energy:"Energie",delete:"L\xF6schen",settings:"Einstellungen",furn_extra:"Zusatzwert am Symbol (Sensor, z. B. Wassertemperatur)",roof_basics:"Dachform",pendant_shade:"Schirm",pendant_globe:"Kugel",pendant_cone:"Kegel",pendant_drum:"Trommel",pkg_kitchen_row:"K\xFCchenzeile",pkg_kitchen_row_desc:"Zeile an der R\xFCckwand mit K\xFChlschrank, Backofen, Sp\xFCle, Sp\xFClmaschine und Herd, Oberschrank, Esstisch mit Pendelleuchte",pkg_kitchen_l:"K\xFCche in L-Form",pkg_kitchen_l_desc:"Zeile hinten und links, Kochinsel mit Barhockern",pkg_bath:"Bad",pkg_bath_desc:"Waschtisch, WC, Badewanne, Waschmaschine, Einbauspot",pkg_bedroom:"Schlafzimmer",pkg_bedroom_desc:"Doppelbett mit zwei Nachttischen, Schrank, Kommode, Deckenleuchte",pkg_living:"Wohnzimmer",pkg_living_desc:"TV-Board, Sofa, Couchtisch, Teppich, Sessel, Regal, Stehlampe, Pflanze",pkg_dining:"Esszimmer",pkg_dining_desc:"Esstisch mit vier St\xFChlen, Sideboard, Pendelleuchte",pkg_office:"B\xFCro",pkg_office_desc:"Schreibtisch mit B\xFCrostuhl, zwei Regale, Deckenleuchte",pkg_kids:"Kinderzimmer",pkg_kids_desc:"Einzelbett, Schreibtisch, Regal, Teppich",pkg_hall:"Flur",pkg_hall_desc:"Garderobe, zwei Einbauspots",cancel:"Abbrechen",confirm_switch:"{name} wirklich schalten?",grid:"Raster (m)",background_edit_hint:"Solange der Modus an ist: Bild ziehen verschiebt es, der Griff unten rechts zieht es gr\xF6\xDFer oder kleiner. Erst das Bild an den Ma\xDFstab anpassen, dann drehen.",hint_select:"Raum antippen zum Ausw\xE4hlen \xB7 Ecken ziehen \xB7 \u201E+\u201C auf einer Kante f\xFCgt einen Punkt ein \xB7 Pfeiltasten verschieben \xB7 Entf l\xF6scht \xB7 Strg+Z",hint_rect:"Ziehen, um ein Rechteck zu zeichnen",hint_polygon:"Punkte setzen \xB7 auf den ersten Punkt tippen oder Enter schlie\xDFt \xB7 Esc bricht ab",area_m2:"{a} m\xB2",mat_wood:"Holz",mat_oak:"Eiche",mat_tiles:"Fliesen",mat_carpet:"Teppich",mat_stone:"Stein",mat_concrete:"Beton",card_name:"HomeStudio",card_description:"Deine Wohnung in 3D (Neon).",stats:"{calls} Draw-Calls \xB7 {tris} Dreiecke",stats_fps:"{fps} B/s (langsamstes Bild {ms} ms)",stats_idle:"Ruhe (0 B/s)",stats_busy_camera:"Kamera",stats_busy_floors:"Etagen",stats_busy_openings:"T\xFCren/Fenster",stats_busy_flash:"Blitz",stats_busy_roof:"Dach",stats_busy_flow:"Stromfluss",stats_busy_effect:"Farbeffekt",stats_busy_robot:"Roboter",stats_busy_orbit:"Kamerafahrt",stats_busy_tint:"Raumfarbe",stats_busy_solar:"Solarmodule",stats_busy_sound:"Musik",stats_low:"Stufe Tablet, Pixeldichte {r}",stats_full:"volle Stufe, Pixeldichte {r}",floors_apart:"Auseinander",floors_stacked:"Gestapelt",roof_keep:"Dach bleibt",roof_keep_hint:"Das Dach bleibt beim Heranzoomen auf dem Haus, statt sich zu heben und auszublenden",floor_rooms_one:"1 Raum",floor_rooms:"{n} R\xE4ume",plan_main:"Zuhause",plan_pick:"Grundriss w\xE4hlen",plan_all:"Alle Grundrisse",plan_new:"Neuer Grundriss",plan_manage:"Grundrisse verwalten",plan_alerts_elsewhere:"{n} Warnung(en) in einem anderen Grundriss",card_plan:"Grundriss",plan_lights_on:"Lichter an",plan_open_now:"Fenster und T\xFCren offen",plan_open_n:"{n} offen",plan_site:"Grundst\xFCck",plan_alert:"{plan}: {text}",plan_alert_go:"Ansehen",card_rooms:"Nur diese R\xE4ume",card_rooms_hint:"Tippe R\xE4ume auf dem Plan an: Die Karte zeigt dann nur sie, mit ihren M\xF6beln und Ger\xE4ten \u2013 etwa f\xFCrs Kinderzimmer-Tablet oder eine Ferienwohnung. Ein einzelner Raum \xF6ffnet sich mit seinen Ger\xE4ten daneben. Leer: das ganze Haus.",card_rooms_leave:"Andere R\xE4ume d\xFCrfen ge\xF6ffnet werden",card_rooms_leave_hint:"Ohne Haken bleibt das Tablet in diesen R\xE4umen.",quality:"Qualit\xE4t",quality_auto:"Auto",quality_low:"Tablet",quality_high:"Hoch",state_on:"An",state_off:"Aus",state_open:"Offen",state_closed:"Zu",state_opening:"\xD6ffnet",state_closing:"Schlie\xDFt",state_playing:"Spielt",state_paused:"Pause",state_idle:"Bereit",state_locked:"Verriegelt",state_unlocked:"Entriegelt",state_detected:"Erkannt",state_clear:"Frei",state_unavailable:"Nicht verf\xFCgbar",state_heat:"Heizen",state_cool:"K\xFChlen",state_auto:"Automatik",state_heat_cool:"Heizen/K\xFChlen",state_dry:"Entfeuchten",state_fan_only:"L\xFCften",devices:"Ger\xE4te",panel_lights:"Licht",panel_covers:"Rolll\xE4den",panel_climate:"Heizung",panel_media:"Medien",panel_switches:"Schalter",panel_sensors:"Sensoren",panel_scenes:"Szenen & Skripte",panel_cameras:"Kameras",camera_live:"Livebild \xF6ffnen",through_camera:"Durch die Kamera schauen",through_blend:"\xDCberblendung",through_back:"Zur\xFCck zur Ansicht",through_full:"Vollbild",through_full_hint:"Das Kamerabild auf dem ganzen Bildschirm (Esc oder Zur\xFCck beendet es). Wo der Browser das nicht kann, \xF6ffnet sich die Kameraansicht von Home Assistant \u2013 dort auch mit Ton.",camera_mount:"Montage",camera_mount_wall:"Wand (Blickrichtung = Drehung)",camera_mount_ceiling:"Decke (Dome, rundum)",camera_fov_short:"Winkel \xB0",camera_reach_short:"Reichweite m",camera_tilt_short:"Neigung \xB0",camera_popup_open:"Durch die Kamera schauen",state_recording:"Nimmt auf",state_streaming:"Streamt",room_cleaning:"Reinigung (Saugroboter)",panel_clean:"Saugen",panel_everything_off:"Alles aus ({n})",panel_fold_open:"Ger\xE4te zeigen",panel_fold_close:"Einklappen",panel_fold_lights:"\u{1F4A1} {n} an",voice_clean_started:"Der Saugroboter f\xE4hrt los: {room}.",voice_clean_none:"F\xFCr {room} ist keine Reinigung eingestellt (Editor \u2192 Raum \u2192 Reinigung).",voice_off_done:"{room}: {n} Ger\xE4te aus.",voice_off_nothing:"{room}: Es ist schon alles aus.",voice_noroom:"Welcher Raum? Sag zum Beispiel \u201ESaug die K\xFCche\u201C, oder stell beim Tablet ein, wo es h\xE4ngt.",voice_noroom_open:"Tippe zuerst einen Raum an, dann gilt \u201Eda\u201C f\xFCr ihn.",panel_all_off:"Alle aus",panel_all_on:"Alle an",view_options:"Ansicht: Qualit\xE4t, Look, Symbole, FPS",panel_all_open:"Alle auf",panel_all_close:"Alle zu",central:"Zentral: alle Lichter, Rolll\xE4den und Favoriten",central_house:"Ganzes Haus",central_lights:"Lichter",central_covers:"Rolll\xE4den",central_on:"An",central_off:"Aus",central_open:"Auf",central_close:"Zu",central_sure:"Sicher?",central_favorites:"Favoriten",central_no_favorites:"Noch keine Favoriten. Im Editor unter \u201EFavoriten\u201C legst du Szenen, Skripte und Schalter fest.",view_settings:"Einstellungen",view_settings_admin:"Nur Administratoren k\xF6nnen diese Einstellungen \xE4ndern \u2013 sie gelten f\xFCr das ganze Haus.",view_settings_look:"Darstellung",glass_size:"Gr\xF6\xDFe der Glas-Kacheln",glass_size_hint:"Energie, W\xE4rmepumpe, Auto, Ger\xE4te und die anderen Glas-Kacheln in der 3D-Ansicht",view_settings_alerts:"Warnungen",view_settings_control:"Bedienung",view_settings_more:"Alle weiteren Einstellungen findest du im Editor unter \u2699 Einstellungen.",lines_add:"Hinzuf\xFCgen",lines_new:"Neuer Eintrag \u2026",sheet_mic:"Sprechen",sheet_listening:"Ich h\xF6re zu \u2026",sheet_mic_failed:"Nichts verstanden \u2013 das Mikrofon braucht HTTPS und eine Sprach-Pipeline mit Spracherkennung.",card_central:"Stern mit Zentral-Men\xFC",card_central_hint:"Alle Lichter und Rolll\xE4den der Etage oder des Hauses und die Favoriten aus dem Editor.",bg_map_1:"Tippe im Bild auf eine Au\xDFenecke des Hauses.",bg_map_2:"Jetzt im Bild auf die n\xE4chste Ecke derselben Au\xDFenwand.",bg_map_3:"Jetzt dieselbe erste Ecke am gelben Umriss der Karte antippen.",bg_map_4:"Und die zweite Ecke am Umriss \u2013 das Bild wird passend gedreht, skaliert und verschoben.",thumbs_fold:"Etagenbilder zu Kn\xF6pfen einklappen",thumbs_show:"Etagenbilder wieder zeigen",media_play_head:"Abspielen",own_action_navigate:"Seite \xF6ffnen",own_action_more_info:"Details einer Entit\xE4t",own_action_service:"Dienst aufrufen",own_action_fire_dom_event:"fire-dom-event (browser_mod)",own_target_navigate:"Pfad",own_target_more_info:"Entit\xE4t",own_target_service:"Dienst (domain.service)",panel_no_area:"Dieser Raum ist mit keinem Bereich verkn\xFCpft. Im Editor kannst du ihn verkn\xFCpfen.",panel_empty:"F\xFCr diesen Raum sind keine Ger\xE4te im Grundriss. Im Editor lassen sich Ger\xE4te platzieren oder mit \u2606 f\xFCrs Raumfenster ausw\xE4hlen.",close:"Schlie\xDFen",walk_start:"Rundgang durchs Haus",walk_title:"Rundgang",walk_end:"Beenden",walk_hint:"Ziehen: umsehen \xB7 Tippen auf den Boden: hinlaufen \xB7 W A S D / Pfeiltasten oder der Kn\xFCppel: laufen \xB7 Esc: beenden",card_next:"n\xE4chster Schritt \u2026",card_step_hole:"Durch ein Loch",card_step_fit:"Einbauen",card_step_end:"Oder ans Ziel",card_lay:"Verlegen",card_hole_out:"nach au\xDFen",card_hole_in:"nach innen",card_to:"Verbinden mit",card_through:"\xDCber (in Reihenfolge, wenn n\xF6tig)",card_group_pool:"Am Pool",card_group_tech:"Technik",card_group_joints:"T- und Y-St\xFCcke",card_group_holes:"L\xF6cher",card_open:"Anschl\xFCsse",card_open_other:"Karte dieses Teils \xF6ffnen",card_port:"Anschluss",card_via:"\xFCber",card_reroute:"Neu verlegen",card_disconnect:"Trennen",card_with:"verbinden mit \u2026",card_connect:"Verbinden",card_connect_with:"Verbinden mit \u2026",card_status:"{a} von {b} verbunden",card_show_plan:"Im Grundriss zeigen",card_show_wall:"In der Wandansicht zeigen",port_suction:"Saugseite",port_pressure:"Druckseite",port_pump:"Von der Pumpe",port_return:"R\xFCcklauf",port_waste:"Abwasser",port_in:"Eingang",port_out:"Ausgang",port_out1:"Ausgang 1",port_out2:"Ausgang 2",port_used:"belegt",joint_tee:"T-St\xFCck {n}",joint_y:"Y-St\xFCck {n}",joint_wall:"Loch {n} (Wand)",joint_floor:"Loch {n} (Boden)",wall_kit_hole_wall:"Loch in der Wand",wall_kit_hole_floor:"Loch im Boden",wall_kit_tee:"T-St\xFCck",wall_kit_y:"Y-St\xFCck",valve_top6:"6-Wege-Ventil oben",valve_side6:"6-Wege-Ventil seitlich",valve_four:"4-Wege-Ventil",conn_add:"Rohr hinzuf\xFCgen",conn_from:"Von",conn_via:"\xDCber (in Reihenfolge)",conn_add_via:"+ Loch, Kugelhahn, Sichtglas \u2026",conn_to:"Nach",conn_and:"Und nach (zweites Ziel, mit T-St\xFCck davor)",conn_choose:"w\xE4hlen \u2026",conn_create:"Anlegen",conn_hint:"Der Weg wird automatisch gelegt \u2013 drinnen an den Anschl\xFCssen entlang, drau\xDFen rechtwinklig unter der Erde. Feinverlegen in der Wandansicht und im Grundriss.",brightness:"Helligkeit",color_temp:"Farbtemperatur",color:"Farbe",position:"Position",cover_open:"Auf",cover_stop:"Stopp",cover_tilt:"Lamellen",cover_tilt_open:"Lamellen auf",cover_tilt_close:"Lamellen zu",cover_close:"Zu",target_temp:"Soll",current_temp:"Ist",temp_down:"K\xE4lter",temp_up:"W\xE4rmer",volume:"Lautst\xE4rke",play_pause:"Wiedergabe/Pause",previous:"Zur\xFCck",next:"Weiter",run:"Ausf\xFChren",details:"Details",hold_hint:"Antippen schaltet \xB7 lange dr\xFCcken \xF6ffnet Details",qm_off:"Aus",find:"Suchen",find_placeholder:"Wo ist \u2026? Ger\xE4t oder Raum",find_none:"Nichts gefunden",swipe_off:"Aus",card_section_view:"Ansicht",card_size:"Gr\xF6\xDFe",card_size_fixed:"Feste H\xF6he",card_size_fill:"Bildschirm f\xFCllen",card_fill_hint:"Am besten in einer Dashboard-Ansicht vom Typ \u201EPanel (1 Karte)\u201C \u2013 dann nimmt die Karte den ganzen Platz ein.",card_controls:"Schalter in der Karte",card_floor_thumbs:"Etagen als Mini-Ansichten",card_floor_thumbs_hint:"Kleine Bilder der Etagen am Rand \u2013 antippen wechselt die Etage",card_floor_thumbs_hint_start:"Die gew\xE4hlte Etage ist dann die Start-Etage \u2013 mit den Bildern am Rand wechselt man zu den anderen",card_room_names:"Raumnamen anzeigen",card_surroundings:"Umgebung aus der Karte zeigen",card_surroundings_hint:"Aus: Diese Karte zeigt das Haus ohne Nachbarh\xE4user, Stra\xDFen und B\xE4ume \u2013 ruhiger auf einem kleinen Bildschirm und leichter f\xFCr schwache Ger\xE4te.",card_section_kiosk:"Wandtablet (Kiosk)",card_section_features:"Funktionen",card_weather_plan:"wie im Plan eingestellt",card_pro_hint:"Bewegungsspur und Wetter sind Pro-Erweiterungen: ohne die passende Erweiterung bleiben die Schalter wirkungslos.",card_idle_return:"Zur\xFCck zur Startansicht nach",card_idle_off:"Nie",card_idle_min:"{n} min ohne Bedienung",card_idle_hint:"Nach der Wartezeit schlie\xDFt die Karte den Raum und zeigt wieder die Startansicht.",card_night:"Nachtdimmung",card_night_off:"Aus",card_night_sun:"Nach Sonnenstand",card_night_time:"Zeitraum",card_night_range:"Zeitraum (z. B. 22:00-06:00)",card_idle_orbit:"Kamerafahrt als Bildschirmschoner",card_idle_orbit_hint:"Nach der R\xFCckkehr dreht sich die Ansicht langsam, bis jemand das Tablet ber\xFChrt",card_dashboard:"Knopf zu einem Dashboard (Pfad)",card_dashboard_label:"Beschriftung des Knopfs",card_dashboard_hint:"Ein Knopf oben rechts in der Karte \xF6ffnet das Dashboard oder die Ansicht mit diesem Pfad, z. B. /lovelace/home oder /dashboard-haus/0. Ohne Beschriftung zeigt er \u2302.",card_alerts:"Warnungen anzeigen",card_alerts_hint:"Rauch, Gas, CO, Wasser, Alarmanlage und offene Fenster bei Regen: der Raum pulsiert, oben erscheint ein Hinweis",card_alert_jump:"Bei neuer Warnung zum Raum springen",card_alert_jump_hint:"Die Ansicht wechselt selbst zur Etage und zum Raum der Warnung",director:"Live-Regie",director_motion_off:"Aus",director_motion_person:"Nur Personen",director_motion_all:"Jede Bewegung",voice:"Sprachsteuerung",aliases:"Weitere Namen f\xFCr die Sprache",voice_showing:"Ich zeige {name}.",screen_name:"Bildschirmname (f\xFCr Assist)",screen_name_placeholder:"z. B. K\xFCche",screen_name_hint:"Fragst du Assist (\u201EZeig das Wohnzimmer\u201C) oder ruft eine Automation den Dienst homestudio.ask, reagiert jede offene HomeStudio-Ansicht. Nennt der Dienst einen Bildschirm, reagiert nur die Ansicht mit diesem Namen.",card_voice_area:"Raum f\xFCr \u201Ehier\u201C",card_voice_area_none:"Keiner (Einstellung des Ger\xE4ts)",card_voice_area_hint:"H\xE4ngt das Tablet mit diesem Dashboard in einem Raum, gelten S\xE4tze ohne Raumnamen (\u201ELicht an\u201C, \u201EMach hier das Licht aus\u201C) f\xFCr diesen Bereich. Ohne Auswahl gilt der Raum, der auf dem Ger\xE4t selbst eingestellt ist.",voice_button:"Sprechen",voice_listen:"Ich h\xF6re zu \u2026",voice_none:"Nichts verstanden",voice_silent:"Das Mikrofon liefert nur Stille. Meist h\xE4lt eine andere App es fest \u2013 in Fully Kiosk die Bewegungserkennung per Ger\xE4usch ausschalten (Motion Detection \u2192 Acoustic Detection) und neu laden.",voice_no_pipeline:"Keine Spracherkennung in Assist eingerichtet (Einstellungen \u2192 Sprachassistenten).",voice_denied:"Mikrofon nicht freigegeben \u2013 nur \xFCber https und mit Freigabe im Browser bzw. in Fully Kiosk.",voice_error:"Sprachsteuerung: {msg}",error_webgl:"Der Browser stellt gerade keine 3D-Grafik (WebGL) bereit \u2013 am Grundriss liegt es nicht. Browser oder App ganz schlie\xDFen und neu starten; hilft das nicht, in den Browser-Einstellungen die Hardware-Beschleunigung einschalten oder den Rechner neu starten.",card_voice:"Sprachsteuerung (Mikrofon-Knopf)",card_voice_hint:"\u201EZeig das Wohnzimmer\u201C zeigt den Raum, andere S\xE4tze gehen an Assist. Braucht https und ein freigegebenes Mikrofon",voice_sentences_distinct:"Nur eindeutige (\u201EZeig \u2026\u201C, \u201EFrag das Haus \u2026\u201C, \u201EHomeStudio, \u2026\u201C)",voice_sentences_all:"Alle Fragen (f\xE4ngt auch S\xE4tze ab, die Home Assistant selbst beantwortet)",voice_sentences_off:"Keine (Standard \u2013 keine Satzdatei)",backdrop:"Hintergrund",backdrop_look:"Himmel des Looks (Standard)",backdrop_gradient:"Farbverlauf",backdrop_image:"Bild",card_director:"Live-Regie (Kamera-Cockpit)",card_director_hint:"Die Karte zeigt von selbst, was passiert. Welche Ereignisse, legst du im Editor unter \u201ELive-Regie\u201C fest.",card_scenes:"Szenen-Kn\xF6pfe im Raum",card_scenes_hint:"Szenen und Skripte des Bereichs als Kn\xF6pfe unter der 3D-Ansicht, wenn ein Raum gew\xE4hlt ist",card_motion_trail:"Bewegungsspur",card_camera_wall:"Knopf \u201EKameras\u201C (Kamera-Wand)",card_camera_wall_hint:"Ein Knopf unten in der Karte \xF6ffnet die Kamera-Wand mit allen Livebildern (Pro: Kamera-Cockpit).",card_motion_trail_hint:"Wo in den letzten 30 Minuten Bewegung gemeldet wurde, mit Uhrzeit (Bewegungs-, Pr\xE4senz- und Kamerasensoren)",trail_short:"Spur",cameras_short:"Kameras",camera_wall_title:"Kamera-Wand",camera_wall_hint:"Kamera-Wand: alle Livebilder auf einmal; Antippen zeigt ein Bild gro\xDF, ein roter Rahmen zeigt Bewegung",camera_wall_all:"Alle Kameras",camera_still:"Standbild, alle {s} s neu",camera_wall_big:"Bild gro\xDF zeigen",detect_person:"Person",detect_car:"Fahrzeug",detect_pet:"Tier",detect_motion:"Bewegung",weather_short:"Wetter",weather_entity:"Wetter-Entit\xE4t",weather_effect_rain:"Regen",weather_effect_snow:"Schnee",weather_effect_fog:"Nebel (graut die Szene ein)",weather_effect_clouds:"Wolken dunkeln Himmel und Sonne ab",weather_effect_lightning:"Blitze bei Gewitter",weather_effect_sky:"Sonne und Mond am Himmel",rain_warning:"Warnung: Fenster offen bei Regen",sun_patches:"Sonnenlicht durch die Fenster",sun_shadow:"Sonnenbahn und Hausschatten",tap_in_room:"Ger\xE4te nur im ge\xF6ffneten Raum schalten",tap_in_room_hint:"In der Haus- und Etagenansicht \xF6ffnet ein Tipp auf ein Ger\xE4t seinen Raum, statt es zu schalten \u2013 so l\xF6st ein Tipp auf die Etage nicht aus Versehen einen Rollladen aus. Im ge\xF6ffneten Raum bleibt alles wie gewohnt; langes Dr\xFCcken \xF6ffnet \xFCberall das Men\xFC.",right_click_back:"Rechtsklick geht eine Ebene zur\xFCck",right_click_back_hint:"Ein kurzer Rechtsklick in der 3D-Ansicht schlie\xDFt den Raum bzw. geht vom Stockwerk zum Haus zur\xFCck. Aus: Ein Rechtsklick wirkt wie ein Klick.",sun_shadow_hint:"\xDCber dem Haus zeigt ein Bogen den Weg der Sonne heute mit Auf- und Untergang, auf dem Boden liegt der Schatten des Hauses und wandert mit der Sonne. Braucht die Nordrichtung; auf der Stufe \u201ETablet\u201C nur der Bogen.",sky:"Echter Himmel",sky_hint:"Hinter dem Haus ein Himmel nach dem echten Sonnenstand: Abendrot, Sterne, die mit der Nacht wandern, und der Mond in seiner echten Phase. Mit \u201EWetter drau\xDFen\u201C ziehen Wolken mit dem Wind. Aus bei eigenem Hintergrund und im Bauplan-Look; auf der Stufe \u201ETablet\u201C ein ruhiges Standbild.",flyin:"Anflug aus dem All",flyin_hint:"Beim \xD6ffnen dreht sich ein Neon-Globus zu deinem Zuhause und taucht hinein, die Kamera fliegt von hoch oben aufs Haus. Einmal pro Laden der Seite; ein Tipp \xFCberspringt es. Nicht im Editor und nicht auf der Stufe \u201ETablet\u201C.",sun_arc:"Sonnenbogen um",sun_arc_house:"das Haus",sun_arc_plot:"das ganze Grundst\xFCck",sun_arc_hint:"Wo Sonnenbogen und Kompassring stehen: um das Haus (Standard) oder um alles Gezeichnete \u2013 R\xE4ume, Au\xDFenfl\xE4chen, Z\xE4une und freie W\xE4nde.",window_glow:"Fenster leuchten nachts nach drau\xDFen",window_glow_hint:"Ist es drau\xDFen dunkel, f\xE4llt das Licht beleuchteter R\xE4ume durch die Fenster als warmer Schein auf Rasen und Terrasse davor \u2013 in der Lichtfarbe des Raums, schw\xE4cher hinter heruntergelassenen Rolll\xE4den.",gpu_safe_note:"In diesem Browser sind Sonnenbahn, Hausschatten und der Fensterschein bei Nacht aus: Gleich nach dem Start ging die Grafik verloren. Die n\xE4chste HomeStudio-Version versucht es wieder.",weather_hint:"Wetter drau\xDFen: Regen, Schnee, Nebel und Wolken aus der Wetter-Entit\xE4t, Sonne und Mond nach sun.sun",card_weather:"Wetter drau\xDFen",card_weather_hint:"Regen, Schnee, Nebel und Wolken aus der ersten Wetter-Entit\xE4t (weather_entity w\xE4hlt eine andere); auf Stufe Tablet nur die Bew\xF6lkung",trail_hint:"Bewegungsspur: wo in den letzten 30 Minuten Bewegung gemeldet wurde, mit Uhrzeit",alerts:"Warnungen",alert_smoke:"Rauch: {name}",alert_gas:"Gas: {name}",alert_co:"Kohlenmonoxid: {name}",alert_water:"Wasser: {name}",alert_alarm:"Alarm ausgel\xF6st",alert_alarm_pending:"Alarm wird ausgel\xF6st",alert_window_rain:"Fenster offen bei Regen: {name}",alert_power_outage:"Stromausfall: {name}",alert_contact_unavailable:"Kontakt nicht verf\xFCgbar: {name}",alert_short_contact_unavailable:"Kontakt nicht verf\xFCgbar",alert_unavailable:"Warnen, wenn ein Fenster- oder T\xFCrkontakt nicht verf\xFCgbar ist",alert_unavailable_hint:"Ist ein Kontakt 10 Minuten lang \u201Enicht verf\xFCgbar\u201C (leere Batterie, au\xDFer Funkreichweite), sieht das Fenster in 3D zu aus, obwohl es niemand wei\xDF. Dann kommt eine Warnung.",alert_names:"Ger\xE4tenamen in Warnungen zeigen",alert_names_hint:"An: \u201EK\xFCche \xB7 Rauch: Rauchmelder K\xFCche\u201C. Aus: nur \u201EK\xFCche \xB7 Rauch\u201C \u2013 k\xFCrzer auf dem Wandtablet. Ohne Raum bleibt der Ger\xE4tename stehen.",alert_short_smoke:"Rauch",alert_short_gas:"Gas",alert_short_co:"Kohlenmonoxid",alert_short_water:"Wasser",alert_short_alarm:"Alarm ausgel\xF6st",alert_short_alarm_pending:"Alarm wird ausgel\xF6st",alert_short_window_rain:"Fenster offen bei Regen",alert_short_power_outage:"Stromausfall",power_outage:"Stromausfall",room_names_short:"Raumnamen",floor_stack_short_dim:"Abgedunkelt",floor_stack_short_stacked:"Gestapelt",floor_stack_short_single:"Einzeln",size_short_w:"B",size_short_d:"T",size_short_h:"H",card_floor_stack:"Etagen darunter",floor_stack_dim:"Abgedunkelt",floor_stack_stacked:"Gestapelt (ganzes Haus bis hier)",floor_stack_single:"Ausgeblendet (nur diese Etage)",card_control_walls:"W\xE4nde hoch/Schnitt",card_control_floors:"Etagen auseinander",card_control_temperature:"Temperatur",card_control_humidity:"Feuchte",card_control_co2:"CO\u2082",card_controls_hint:"W\xE4nde hoch/Schnitt, Etagen auseinander und Temperatur, Feuchte, CO\u2082 zum Umschalten",controls_hide:"Bedienelemente ausblenden \u2013 nur die 3D-Ansicht bleibt",nav_wrap:"Leiste umbrechen: alle Etagen und R\xE4ume auf mehreren Zeilen",nav_row:"Leiste in einer Zeile (seitlich scrollen)",controls_show:"Bedienelemente wieder einblenden",card_controls_hidden:"Mit ausgeblendeten Bedienelementen starten",card_pets:"Haustiere zeigen",card_ghost:"Halloween-Geist zeigen",card_ghost_hint:"Fun-Pack Halloween: der Geist schwebt auch durch das Haus dieser Karte (z. B. am Wandtablet ausschalten)",card_pets_hint:"Fun-Pack Haustiere: die angelegten Tiere in dieser Karte zeigen (z. B. am Wandtablet ausschalten)",news_later:"Sp\xE4ter",news_never:"Nicht mehr anzeigen",gift_title:"\u{1F381} Zwei Geschenke f\xFCr dich: Winter und Haustiere",gift_text:"Die Fun-Packs Winter & Weihnachten (Lichterketten am Dach, Schnee, Weihnachtsbaum, Adventskranz und ein Silvester-Feuerwerk) und Haustiere (Katze, Hund und Kaninchen, die durch dein Haus laufen) liegen gratis in deinem Kundenkonto. Unter Erweiterungen installierst du sie mit einem Klick.",gift_install:"Zu den Erweiterungen",gift_title_free:"\u{1F381} Gratis: Winter und Haustiere",gift_text_free:"Lichterketten am Dach, Schnee, Weihnachtsbaum, Adventskranz und ein Silvester-Feuerwerk \u2013 dazu Katze, Hund und Kaninchen, die in deinem 3D-Haus leben. Beide Fun-Packs gibt es kostenlos mit einem Kundenkonto: Konto anlegen, E-Mail best\xE4tigen, den Schl\xFCssel aus der Mail unter Erweiterungen \u2192 Shop-Verbindung einf\xFCgen. Danach siehst du neue Packs direkt hier.",gift_register:"Kostenloses Konto anlegen",card_controls_hidden_hint:"Nur die 3D-Ansicht; ein Auge unten links holt Leisten, Werte und Schalter zur\xFCck",card_controls_hide_after:"Bedienelemente ausblenden nach",card_hide_after_s:"{n} s ohne Ber\xFChrung",card_fullscreen_button:"Vollbild-Taste",card_fullscreen_button_hint:"Blendet das Dashboard drumherum aus (z. B. am Wandtablet)",fullscreen:"Vollbild",fullscreen_exit:"Vollbild beenden",card_section_show:"Anzeigen",card_floor:"Etage",card_floor_house:"Ganzes Haus (Etage antippen zum \xD6ffnen)",card_height:"H\xF6he (Pixel)",card_walls:"W\xE4nde",card_quality_hint:"\u201ETablet\u201C ist die sparsamste Stufe \u2013 ideal f\xFCr Fire-Tablets und andere Wandtablets.",card_flows_switch:"Schalter in der Karte",card_flows_on:"Immer an",card_flows_off:"Immer aus",holos:"Hologramme",holos_hint:"Hologramme der Anlage und der Ger\xE4te ein- oder ausblenden",card_energy:"Energiewerte oben anzeigen (Energie Pro)",card_room_panel:"Raum-Details beim Antippen",card_room_panel_hint:"Lichter, Rolll\xE4den und Kameras des Raums in einem Seitenfenster",card_explode:"Etagen in der Hausansicht auseinanderziehen",card_roof:"Dach zeigen",card_roof_hint:"Aus: Das Haus erscheint ohne Dach, als h\xE4tte es keins \u2013 die R\xE4ume liegen offen (Solarfelder auf dem Dach entfallen mit)",card_roof_fade:"Dach beim Heranzoomen ausblenden",card_roof_fade_hint:"Aus: Das Dach bleibt auf dem Haus, auch wenn die Kamera nah herankommt.",card_templates:"Karten-Vorlagen",card_templates_intro:"Stell eine Dashboard-Karte einmal hier ein, zum Beispiel \u201EK\xFCche Fire-Tablet\u201C. Auf dem Tablet w\xE4hlst du im Kartenformular nur noch die Vorlage. \xC4nderst du sie hier, \xFCbernimmt jedes Tablet mit dieser Vorlage sie von selbst.",card_templates_empty:"Noch keine Vorlage. Leg mit \u201E+ Neue Vorlage\u201C die erste an.",card_templates_no_editor:"Das Kartenformular lie\xDF sich nicht laden. Lade die Seite neu (Strg+F5).",card_template_new:"Neue Vorlage",card_template_new_name:"Neue Vorlage",card_template_copy_name:"{name} (Kopie)",card_template_delete_ask:"Vorlage \u201E{name}\u201C l\xF6schen? Karten, die sie nutzen, laufen dann mit ihren eigenen Einstellungen weiter.",card_template_reloaded:"Neu laden geschickt: die offenen Bildschirme laden in den n\xE4chsten Sekunden neu.",card_template_reload_failed:"Neu laden ging nicht. L\xE4uft HomeStudio in Home Assistant schon in dieser Version (nach einem Update neu starten)?",card_template_reload_all:"Alle Bildschirme neu laden",card_template_reload_hint:"L\xE4dt jede offene HomeStudio-Ansicht neu, etwa nach einem Update. In Automationen: Aktion \u201Ehomestudio.reload_screens\u201C.",card_template_name:"Name",card_template_duplicate:"Duplizieren",card_template_preview:"Vorschau",card_template_preview_off:"Vorschau aus",card_template_preview_on:"Vorschau zeigen",card_template_where:"Wo h\xE4ngt das Tablet?",card_template_where_hint:"Der Raum f\xFCr \u201Ehier\u201C: \u201EMach hier das Licht an\u201C gilt dann f\xFCr diesen Bereich, auch wenn die Karte immer das Erdgeschoss zeigt.",card_template_reloading:"Wird neu geladen \u2026 (ein paar Sekunden)",screen_reloading:"L\xE4dt neu \u2026",card_template_open:"Im HomeStudio-Editor bearbeiten",card_template_make:"Vorlage im HomeStudio-Editor anlegen",card_template_screen:"Bildschirm",card_template_screen_tablet:"Tablet 10\u2033 quer (Fire HD 10)",card_template_screen_small:"Tablet 7\u2033 quer (Fire 7)",card_template_screen_upright:"Tablet hochkant",card_template_screen_phone:"Handy",card_tab_for:"Allgemein",card_templates_screens:"Bildschirme",card_templates_phones:"Handys",card_templates_none:"Noch keine",card_template_use_title:"So nutzt du die Vorlage im Dashboard",nav_lights:"Licht",nav_climate:"Heizung",nav_page:"Seite",nav_all_on:"Alle an",nav_all_off:"Alle aus",nav_dev_on:"An",nav_dev_off:"Aus",card_phone_place:"Eigener Platz {n}",card_phone_place_none:"Keiner",card_phone_place_lights:"Licht \u2013 alle Lampen nach Etage",card_phone_place_climate:"Heizung \u2013 alle Thermostate nach Etage",card_phone_place_action:"Szene oder Skript ausf\xFChren",card_phone_place_link:"Seite eines Dashboards \xF6ffnen",card_phone_place_name:"Name in der Leiste (leer: automatisch)",card_phone_place_icon:"Symbol (ein Emoji, leer: automatisch)",card_phone_place_entity:"Szene oder Skript",card_phone_place_path:"Pfad in Home Assistant",card_phone_place_hint:"Bis zu zwei eigene Pl\xE4tze stehen in der Leiste vor \u201EMehr\u201C. Ein Platz ohne passende Ger\xE4te im Haus bleibt weg.",card_for:"Wof\xFCr ist die Karte?",card_for_large:"Tablet oder gro\xDFer Bildschirm",card_for_phone:"Handy",card_for_large_hint:"Das Haus gro\xDF im Bild, mit Schaltern, Raumleiste und Etagenbildern nach Wahl \u2013 f\xFCr Wandtablet, PC und Fernseher.",card_for_phone_hint:"Die Karte f\xFCllt den Bildschirm und bekommt unten eine Leiste f\xFCr den Daumen: Jetzt, R\xE4ume, Rolll\xE4den, Mehr. Die eigenen Schalter, die Raumleiste und die Etagenbilder der Karte entfallen. Am besten auf einer eigenen Ansicht des Dashboards.",card_section_phone:"Die Leiste am Handy",card_phone_rooms:"R\xE4ume",card_phone_rooms_hint:"Die R\xE4ume nach Etage als Kacheln mit Lichtern, offenen Fenstern und Musik; ein Tipp springt in den Raum.",card_phone_covers:"Rolll\xE4den",card_phone_covers_hint:"Alle Rolll\xE4den des Hauses auf einer Seite, mit \u201EAlle auf\u201C und \u201EAlle zu\u201C.",card_phone_favorites:"Favoriten oben in der Liste",card_phone_favorites_hint:"Die Favoriten des Hauses als Kn\xF6pfe \xFCber \u201EWas ist los?\u201C.",card_phone_solo_hint:"Ein Raum, in den du springst, steht allein im Bild. Jedes Ger\xE4t kann das unter \u201EMehr\u201C f\xFCr sich umstellen.",card_phone_start_now:"Mit der Liste starten",card_phone_start_now_hint:"Die Karte \xF6ffnet mit \u201EWas ist los?\u201C statt mit dem Haus.",card_template_new_large:"F\xFCr Tablet / gro\xDFen Bildschirm",card_template_new_phone:"F\xFCrs Handy",card_template_new_name_phone:"Handy",card_template_preview_look:"Drehen, zoomen und R\xE4ume \xF6ffnen geht wie auf der Karte. Geschaltet wird in der Vorschau nichts.",card_template_where_other:"Weitere Bereiche",card_template_voice_off:"Der Mikrofon-Knopf ist in dieser Vorlage aus. Ohne ihn h\xF6rt das Tablet nicht zu.",card_template_voice_on:"Mikrofon-Knopf einschalten",card_template_own:"Diese Karte hat noch alte Einstellungen, die mit der Vorlage nicht mehr gelten: {list}.",card_template_own_clear:"Aufr\xE4umen (nur die Vorlage behalten)",card_template_mode:"\xC4nderungen:",card_template_live:"Sofort auf die Tablets",card_template_manual:"Erst mit Knopf \xFCbertragen",card_template_pending:"Noch nicht \xFCbertragen: Die Tablets zeigen den alten Stand, die Vorschau schon den neuen.",card_template_publish:"Auf Tablets \xFCbertragen",card_template_discard:"Verwerfen",card_template_published:"\xDCbertragen: Die Tablets zeigen jetzt den neuen Stand.",card_template_preview_big:"Gro\xDF",card_template_preview_small:"Klein",card_template_use:"So nutzt du sie: Auf dem Tablet die HomeStudio-Karte hinzuf\xFCgen und oben die Vorlage w\xE4hlen, oder im YAML:",card_template_copy:"Kopieren",card_template_copied:"Kopiert.",card_template_reload:"Bildschirme mit dieser Vorlage neu laden",card_template:"Vorlage",card_template_none:"Keine \u2013 hier einstellen",card_template_hint:"Karten-Vorlagen baust du im HomeStudio-Editor unter \u2699 Einstellungen \u2192 Karten-Vorlagen. Dann w\xE4hlst du hier nur noch eine aus.",card_template_on:"Diese Karte wird von der Vorlage gesteuert. \xC4ndere sie im HomeStudio-Editor unter \u2699 Einstellungen \u2192 Karten-Vorlagen, jedes Tablet \xFCbernimmt das von selbst.",card_template_missing:"Die Karten-Vorlage \u201E{name}\u201C gibt es im Plan nicht mehr. Die Karte nutzt ihre eigenen Einstellungen.",card_plain:"Nur Grundriss (ohne M\xF6bel)",room_bar:"Raum-Leiste",room_bar_hint:"Unten eine Karte pro Raum: Temperatur, offene Fenster, was l\xE4uft und ein Licht-Schalter. Tippen fliegt in den Raum. Oben stehen dann nur noch die Etagen; das Auge l\xE4sst die Leiste stehen.",room_bar_none:"Ohne Raum-Leiste",room_bar_rooms:"Raum-Leiste",room_bar_all:"+ Favoriten",room_bar_hide:"Raum-Leiste einklappen",room_bar_on:"An",room_bar_off:"Aus",room_bar_light:"Licht",room_bar_activate:"Aktivieren",room_bar_lights:"{n} an",room_bar_lights_off:"Lichter im Raum ausschalten",room_bar_open:"offen",room_bar_playing:"l\xE4uft",card_room_bar:"Raum-Leiste unten",card_room_bar_favorites:"Favoriten in der Raum-Leiste",card_room_bar_favorites_hint:"Szenen, Skripte und Schalter aus den Favoriten (Einstellungen \u2192 Favoriten) vorne in der Leiste.",show_if:"Nur zeigen, wenn \u2026",card_stats:"Leistungsanzeige (Bilder pro Sekunde)",card_stats_hint:"Zum Pr\xFCfen, wie fl\xFCssig die Karte auf dem Ger\xE4t l\xE4uft",packs:"M\xF6bel-Packs",lib_badge_light:"Leuchte: l\xE4sst sich mit einem Licht verkn\xFCpfen und in 3D schalten",lib_badge_electric:"Elektrisch: l\xE4sst sich mit Entit\xE4t und Leistungssensor verkn\xFCpfen (schalten, Bild, Verbrauch)",lib_badge_hint:"M\xF6bel mit Symbol lassen sich mit Entit\xE4ten verkn\xFCpfen: Leuchten schalten, Bildschirme zeigen Bilder, Ger\xE4te ihren Verbrauch.",pack_error_wrong_instance:"Dieses Pack ist f\xFCr eine andere Home-Assistant-Installation signiert. Im Shop-Konto l\xE4sst es sich f\xFCr diese Installation neu laden.",license_error_invalid_key:"Diesen Schl\xFCssel kennt der Shop nicht. Er sieht so aus: NP-XXXX-XXXX-XXXX-XXXX.",license_error_activation_limit:"Dieser Schl\xFCssel ist schon mit der erlaubten Zahl von Installationen verbunden.",license_error_shop_unreachable:"Der Shop ist gerade nicht erreichbar. Installierte Packs funktionieren weiter.",license_error_not_owned:"Dieses Pack geh\xF6rt nicht zu diesem Konto.",license_error_no_key:"Zuerst den Lizenzschl\xFCssel eintragen.",license_error_wrong_instance:"Der Shop hat das Pack f\xFCr eine andere Installation signiert.",license_error_rate_limit:"Der Shop ist gerade ausgelastet. Bitte in einer Minute noch einmal versuchen.",pro_title:"HomeStudio Pro",pro_feature_camera_cockpit:"Kamera-Cockpit: durch die Kamera schauen, Bewegungsspur, Kamera-Wand und Erkennungs-Pins (Person, Fahrzeug, Tier)",pro_name_camera_cockpit:"Kamera-Cockpit",pro_name_weather:"Wetter drau\xDFen",pro_name_screens:"Bildschirme live",ext_tab:"Erweiterungen",offers_kind_pack:"M\xF6bel-Pack",offers_kind_pro:"Pro-Erweiterung",offers_kind_bundle:"Bundle",offers_kind_fun:"Fun-Pack \xB7 kostenlos f\xFCr Kunden",offers_dot:"Neues im Shop",ext_badge_new:"{n} neu",ext_badge_ready:"{n} bereit",ext_badge_ready_hint:"Packs zum Installieren oder Aktualisieren \u2013 ein Klick unter Erweiterungen",fun_intro:"Kostenlose Extras zum Spa\xDF \u2013 f\xFCr jeden mit Kundenkonto. Mit verbundenem Schl\xFCssel liegen sie oben bei deinen Packs zum Installieren; hier schaltest du sie ein und aus.",pet_kind_cat:"\u{1F431} Katze",pet_kind_dog:"\u{1F436} Hund",pet_kind_rabbit:"\u{1F430} Kaninchen",pet_fur_orange:"Rot",pet_fur_tabby:"Getigert",pet_fur_black:"Schwarz",pet_fur_white:"Wei\xDF",pet_fur_grey:"Grau",pet_fur_brown:"Braun",pet_fur_calico:"Gl\xFCckskatze",pet_fur_golden:"Golden",pet_fur_cream:"Creme",pet_breed_dachshund:"Dackel",pet_breed_pug:"Mops",pet_breed_terrier:"Terrier",pet_breed_labrador:"Labrador",pet_breed_shepherd:"Sch\xE4ferhund",pet_floor_auto:"Erdgeschoss",print_dot:"Neu",print_dot_hint:"Neu f\xFCr Supporter: HomeStudio Print",beta_bar:"Beta \u2013 du testest als Supporter zuerst. Feedback gern auf Discord (#beta-feedback).",manual:"Anleitung",manual_more:"Mehr erfahren",pro_feature_weather:"Wetter drau\xDFen: Regen, Schnee, Wolken, Sonne und Mond",pro_feature_screens:"Bildschirme live: App-Farbe und Cover des Media Players, Bildregeln, Kamera-Livebild auf Bildschirmen",pro_feature_energy_pro:"Energie Pro: Stromfluss-Leitungen durchs Haus, lebende Solarmodule, Glas-Hologramme f\xFCr Anlage und Ger\xE4te, Gas- und Wasserverbrauch von heute \u2013 W\xE4rme folgt als Update",pro_name_sound:"Klang & Kino",pro_feature_sound:"Klang & Kino: Lautsprecher zeigen Cover, Titel und Lautst\xE4rke als Glaskarte, Schallringe um spielende Lautsprecher, Multiroom-Gruppen als Linien, Schnellmen\xFC mit Play, Pause, Titelwechsel und Lautst\xE4rke",pro_feature_auto_pro:"Auto Pro: Das Auto auf dem Stellplatz zeigt Ladestand, Reichweite, Laden, Verriegelung und Klima aus seiner Integration \u2013 Lichtband in der Ladestandsfarbe, Pin mit Prozent und Kilometern, Schnellmen\xFC mit Verriegeln, Klima und Laden, \u201Eunterwegs\u201C mit Standort",pro_name_time_travel:"Zeitreise",pro_name_pool:"Pool Pro",pro_feature_pool:"Pool Pro (Modul): Das Wasser leuchtet in der Farbe der Poolbeleuchtung und bewegt sich, wenn die Filterpumpe l\xE4uft; die Glaskarte zeigt Wassertemperatur, W\xE4rmepumpe mit Solltemperatur, pH, Chlor/Redox und Salz mit Ampel; die Abdeckung f\xE4hrt \xFCber das Wasser; Warnungen bei pH, Chlor, Salz und Frost; die Pooltechnik baut sich auf Knopfdruck auf, das Wasser flie\xDFt sichtbar durch die Rohre",pool_pump:"Filterpumpe",pool_ph:"pH-Wert",pool_shape:"Form",pool_shape_rect:"Eckig",pool_shape_round:"Rund",pool_shape_oval:"Oval",pool_shape_free:"Frei",hint_pool:"Form w\xE4hlen und den Pool aufziehen \xB7 Pool antippen zum Ausw\xE4hlen",pool_port_skimmer:"Skimmer",pool_port_drain:"Bodenablauf",pool_port_inlet:"Einlass",pool_port_waste:"Abwasser",furn_pool_pump:"Filterpumpe",furn_pool_filter:"Sandfilter",furn_pool_heat_pump:"W\xE4rmepumpe",furn_pool_dosing:"Dosieranlage",furn_pool_valve:"Kugelhahn",valve_filter:"Filtern",valve_backwash:"R\xFCcksp\xFClen",valve_rinse:"Nachsp\xFClen",valve_waste:"Entleeren",valve_recirculate:"Zirkulieren",valve_closed:"Geschlossen",pro_feature_time_travel:"Zeitreise: Ein Zeitregler spielt bis zu 7 Tage im Haus ab \u2013 Lichter, T\xFCren, Fenster, Rolll\xE4den, Bewegung, Heizung, Wetter und Sonne, mit Ereignis-Markern. Nur ansehen, nichts wird geschaltet",tt_chip:"Zeitreise",tt_hint:"Bis zu 7 Tage im Haus abspielen (nur ansehen, nichts wird geschaltet)",tt_badge:"ZEITREISE",tt_live:"Live",tt_live_hint:"Zur\xFCck zur Gegenwart",tt_play:"Abspielen",tt_pause:"Anhalten",tt_prev:"Voriges Ereignis",tt_next:"N\xE4chstes Ereignis",tt_speed:"Tempo: 1 Stunde in {s}",tt_now:"jetzt",tt_ago:"vor {d}",tt_since:"seit {time}",tt_loading:"Lade Verlauf \u2026",tt_error:"Verlauf nicht geladen: {error}",tt_retry:"Erneut",tt_no_recorder:"Ohne den Recorder von Home Assistant gibt es keinen Verlauf.",tt_restart:"Bitte Home Assistant neu starten \u2013 erst dann kennt es die Zeitreise.",tt_locked:"Die Zeitreise ist eine Pro-Erweiterung.",tt_readonly:"Zeitreise: nur ansehen \u2013 nichts wird geschaltet",tt_ev_door:"{name} ge\xF6ffnet",tt_ev_garage:"{name} ge\xF6ffnet",tt_ev_lock:"{name} entriegelt",tt_ev_alarm:"Alarm: {name}",tt_ev_smoke:"Rauch: {name}",tt_ev_outage:"Stromausfall",tt_ev_camera:"Kamera erkennt Bewegung: {name}",tt_ev_gas:"Gas: {name}",tt_ev_co:"Kohlenmonoxid: {name}",tt_ev_water:"Wasser: {name}",tt_ev_rain:"Fenster offen bei Regen: {name}",tt_ev_motion:"Bewegung in der Nacht: {name}",tt_ev_washer:"{name} fertig",tt_ev_robot_start:"{name} startet",tt_ev_robot_done:"{name} fertig",card_time_travel:"Knopf \u201EZeitreise\u201C",card_time_travel_hint:"Ein Knopf unten in der Karte spielt die letzten Stunden und Tage ab (Pro: Zeitreise).",card_room:"Start-Raum",card_room_none:"Keiner (Etage oder Haus)",card_walk:"Rundgang erlaubt",card_walk_hint:"Der Knopf f\xFCr den Rundgang auf Augenh\xF6he durchs Haus",card_tt_range:"Zeitreise beginnt",card_tt_range_24h:"vor 24 Stunden",card_tt_range_7d:"vor einer Woche",card_tt_speed:"Abspieltempo",card_tt_speed_day:"1 Tag in 6 s",car_charging:"Laden (Leistung, Zustand oder Schalter)",car_climate:"Klima / Vorheizen",car_away:"unterwegs",car_charging_short:"l\xE4dt",car_lock_btn:"Verriegeln",car_unlock_btn:"Entriegeln",car_unlock_confirm:"Fahrzeug wirklich entriegeln?",car_climate_on:"Klima an",car_climate_off:"Klima aus",car_charge_start:"Laden starten",car_charge_stop:"Laden stoppen",car_no_controls:"Keine schaltbaren Entit\xE4ten am Fahrzeug gefunden (Schloss, Klima, Lade-Schalter).",holo_media_playing:"l\xE4uft",holo_media_paused:"Pause",pro_locked:"Diese Funktion ist eine Pro-Erweiterung. Nach dem Kauf erscheint sie unter Erweiterungen \u203A Shop-Verbindung und l\xE4sst sich dort installieren.",pro_shop:"Zum Shop",pack_missing_item:"M\xF6bel aus entferntem Pack",pack_error_bad_signature:"Das Pack wurde ver\xE4ndert oder seine Unterschrift ist ung\xFCltig.",pack_error_unknown_publisher:"Dieses Pack stammt nicht von einem bekannten Herausgeber.",pack_error_unsigned:"Das Pack ist nicht unterschrieben.",pack_error_not_a_pack:"Das ist keine M\xF6bel-Pack-Datei.",pack_error_invalid_content:"Das Pack enth\xE4lt ung\xFCltige M\xF6bel: {detail}",pack_error_too_large:"Die Datei ist zu gro\xDF.",pack_error_needs_update:"Diese Erweiterung braucht eine neuere Version von HomeStudio. Bitte zuerst aktualisieren (Einstellungen \u203A System \u203A Updates), Home Assistant neu starten und dann noch einmal installieren.",license_error_needs_update:"Diese Erweiterung braucht eine neuere Version von HomeStudio. Bitte zuerst aktualisieren (Einstellungen \u203A System \u203A Updates), Home Assistant neu starten und dann noch einmal installieren.",hint_furniture:"Raum antippen, dann rechts ein M\xF6belst\xFCck w\xE4hlen \xB7 M\xF6bel ziehen, an den Ecken die Gr\xF6\xDFe \xE4ndern",flows:"Stromfluss",flows_hint:"Leuchtende Leitungen vom Z\xE4hler zu den Verbrauchern ein- oder ausblenden",holo_title:"Solar & Energie",holo_live:"live",holo_pv_now:"PV jetzt",holo_today:"Heute",holo_peak:"Spitze",holo_battery:"Akku",holo_grid:"Netz",holo_house:"Haus",holo_wallbox:"Wallbox",holo_autarky:"Autarkie jetzt",holo_house_now:"Haus jetzt",furn_name:"Name (optional)",furn_mirror:"Spiegeln",furn_mirror_hint:"Links und rechts vertauschen \u2013 das L-Sofa andersherum, der Schrank mit der T\xFCr auf der anderen Seite, die K\xFCchenzeile gespiegelt.",furn_plant_card:"Anlagenkarte (Hologramm) zeigen",furn_plant_card_hint:"Energie Pro: Jede Anlage (Wechselrichter mit eigenen Feldern) bekommt eine Glaskarte \xFCber ihrem Feld \u2013 Leistung, Tageskurve, Akku. Hier schaltest du sie f\xFCr diese Anlage ab.",furn_cable_to_grid:"Kabel endet am Netzanschluss",furn_cable_to_grid_hint:"Energie Pro: Das Kabel dieses Wechselrichters l\xE4uft zum Netzanschluss statt zum Z\xE4hler \u2013 etwa wenn Wechselrichter und Netzanschluss weit vom Hausverteiler entfernt sind.",flow_on:"an",flow_off:"aus",hint_opening:"Auf eine Wand tippen, um eine T\xFCr oder ein Fenster einzusetzen \u2013 die Art w\xE4hlst du danach rechts",preset_door:"T\xFCr",preset_door_double:"Doppelt\xFCr",preset_window:"Fenster",preset_window_double:"Fenster 2-fl\xFCgelig",preset_terrace:"Terrassent\xFCr",preset_terrace_double:"Terrassent\xFCr 2-fl\xFCgelig",preset_garage:"Garagentor",preset_front:"Haust\xFCr",opening_style:"Stil",sidelight_hinge:"Seitenteil an der Anschlagseite",sidelight_width:"Breite Seitenteil (m)",style_auto:"Automatisch ({style})",style_interior:"Zimmert\xFCr",style_front:"Haust\xFCr",style_front_glass:"Haust\xFCr mit Glasausschnitt",style_sidelight:"Haust\xFCr mit Seitenteil",style_sidelights:"Haust\xFCr mit 2 Seitenteilen",style_glass:"Glast\xFCr",style_sliding:"Schiebet\xFCr",style_passage:"Durchbruch (ohne T\xFCr)",style_standard:"Standard",style_bars:"Mit Sprossen",style_glass_wall:"Glaswand (feststehend)",preset_glass_wall:"Glaswand",style_slide:"Schiebe (eine Scheibe f\xE4hrt vor die feste)",preset_terrace_slide:"Hebe-Schiebet\xFCr",preset_window_slide:"Schiebefenster",hint_measure:"Startpunkt antippen, dann rechts die Wandl\xE4ngen mit Richtung eingeben",dir_up:"Nach oben",dir_down:"Nach unten",dir_left:"Nach links",dir_right:"Nach rechts",hint_outdoor:"Ziehen, um eine Au\xDFenfl\xE4che (Rasen, Terrasse, Pool \u2026) aufzuziehen",outdoor_draw_type:"Zeichnen:",outdoor_draw_type_hint:"Was du als N\xE4chstes aufziehst: Rasen, Terrasse, Weg, Pool \u2026 Die Art l\xE4sst sich danach im Formular noch \xE4ndern.",outdoor:"Au\xDFenfl\xE4che",out_lawn:"Rasen",out_terrace:"Terrasse",out_path:"Weg",out_driveway:"Einfahrt",out_bed:"Beet",out_hedge:"Hecke",out_fence:"Zaun",out_wild:"Wildfl\xE4che",out_pergola:"Pergola / Rahmen",out_balcony:"Balkon",gate_kind_swing:"Pforte (ein Fl\xFCgel)",gate_kind_double:"Fl\xFCgeltor (zwei Fl\xFCgel)",gate_kind_slide:"Schiebetor",slope_x:"rechts (+X)",slope_nx:"links (\u2212X)",slope_z:"unten (+Z)",slope_nz:"oben (\u2212Z)",roof:"Dach",roof_none:"Kein Dach",roof_flat:"Flachdach",roof_gable:"Satteldach",roof_custom:"Dachfl\xE4chen (frei)",roof_sections:"Dachfl\xE4chen",roof_sections_hint:"Jede Dachfl\xE4che deckt ein Rechteck des Hauses ab, etwa das Wohnhaus, die Scheune oder einen Anbau \u2013 jede mit eigener Form, Firstrichtung, Traufh\xF6he und Neigung. Eine neue Fl\xE4che ziehst du im Plan auf; antippen w\xE4hlt sie aus, ziehen verschiebt sie, die Ecken \xE4ndern die Gr\xF6\xDFe.",roof_sections_start:"Dachfl\xE4chen aus den R\xE4umen erzeugen",roof_sections_regen:"Neu aus den R\xE4umen erzeugen",roof_sections_off:"Zur\xFCck zu einem Dach",roof_regen_confirm:"Alle Dachfl\xE4chen durch einen neuen Vorschlag aus den R\xE4umen ersetzen?",roof_section:"Dachfl\xE4che",roof_section_hint:"H\xF6hen z\xE4hlen vom Boden. Eine Seite mit tieferer Traufe zieht weiter herunter (Abschleppdach); Pultd\xE4cher steigen von der ersten Seite an.",roof_shape_gable:"Sattel",roof_shape_hip:"Walm",roof_shape_pent:"Pult",roof_shape_flat:"Flach",roof_shape_halfhip:"Kr\xFCppelwalm",roof_shape_pyramid:"Zelt",roof_shape_mansard:"Mansard",roof_shape_parapet:"Attika",roof_shape:"Form",roof_axis_x:"First \u2194",roof_axis_z:"First \u2195",roof_eave:"Traufe (m)",roof_pitch_short:"Neigung (\xB0)",roof_pitch_upper:"Neigung Oberdach (\xB0)",roof_height:"H\xF6he (m)",roof_base:"Wandoberkante (m)",roof_on_floor:"Sitzt auf Etage",roof_on_floor_hint:"Setzt den Abschnitt auf die Wandoberkante dieser Etage; Grundh\xF6he und Traufen wandern mit. In der 3D-Ansicht geh\xF6rt das Dach zu dieser Etage.",roof_base_hint:"Liegt sie unter der Deckenh\xF6he des Geschosses darunter, enden dessen W\xE4nde an der Dachunterseite: Kniestock an der Traufe, Giebel bis zum First, Innenw\xE4nde an der Schr\xE4ge. Im Grundriss zeigen gestrichelte Linien, wo 1,5 m und 2 m Kopfh\xF6he bleiben.",roof_ridge_height:"Firsth\xF6he",roof_side_top:"oben",roof_side_bottom:"unten",roof_side_left:"links",roof_side_right:"rechts",roof_end:"Ende",roof_end_auto:"wie die Form",roof_end_gable:"Giebel",roof_end_hint:"Wie der First an diesem Ende endet: Giebel (senkrechte Wand), Walm oder Kr\xFCppelwalm \u2013 so geht zum Beispiel ein Walm nur an einer Seite.",roof_swap:"Seiten tauschen",roof_turn:"Drehung",roof_turn_hint:"Dreht diesen Dachteil im Plan (im Uhrzeigersinn), z. B. f\xFCr einen Anbau im Winkel. Gauben und Zwerchgiebel darauf drehen mit. 0\xB0 = wie bisher.",roof_open:"\xDCberdachung (Pfosten statt W\xE4nde, durchsichtig)",roof_open_short:"\xDCberdachung",roof_dormer:"Gaube",roof_dormer_hint:"Eine Gaube auf dieser Dachseite: 2 m breit, Front an der Traufwand, Traufe 1,4 m \xFCber der Dachtraufe, Satteldach. Danach verschieben, Breite und H\xF6hen \xE4ndern wie bei jeder Dachfl\xE4che; die Hauptfl\xE4che \xF6ffnet sich darunter, die Wand des Dachgeschosses steigt bis zur Gaube \u2013 dort passt ein Fenster.",roof_outline:"Umriss des Geschosses \xFCbernehmen",roof_outline_hint:"Ein Flachdach als freie Form: \xFCbernimmt den Umriss der R\xE4ume des angezeigten Geschosses (auch L- oder Z-f\xF6rmig) als eine Fl\xE4che ohne Kanten. Die Ecken lassen sich danach ziehen.",roof_points_hint:"Freie Form: Ziehe die Ecken im Plan. Zur\xFCck zum Rechteck l\xF6scht die Form.",roof_rect:"Zur\xFCck zum Rechteck",roof_open_hint:"F\xFCr Terrassendach oder Carport: Statt W\xE4nden tragen Pfosten und Balken das Dach, die Fl\xE4che ist durchsichtig. Wo die \xDCberdachung an die Hauswand st\xF6\xDFt, liegt sie auf der Wand auf.",roof_swap_hint:"Dreht das Dach um: Die beiden Seiten tauschen Traufe und Neigung, ein Pultdach steigt in die andere Richtung.",roof_pitch:"Dachneigung (\xB0)",roof_overhang:"Dach\xFCberstand (m)",roof_overhang_sides:"\xDCberstand je Seite",roof_overhang_sides_hint:"Den Dach\xFCberstand f\xFCr jede Seite selbst festlegen. Aus: automatisch \u2013 kein \xDCberstand, wo die Dachfl\xE4che an einen h\xF6heren Teil des Hauses st\xF6\xDFt.",roof_ridge:"First",roof_ridge_long:"Entlang der langen Seite",roof_ridge_short:"Entlang der kurzen Seite (z. B. Reihenhaus)",device:"Ger\xE4t",lamp_mount:"Lampe",lamp_ceiling:"Deckenleuchte",lamp_floor:"Stehlampe",lamp_table:"Tischlampe",lamp_wall:"Wandleuchte",marker_height:"H\xF6he des Symbols (m)",height_auto:"H\xF6he automatisch",panel_more:"Weitere Ger\xE4te des Bereichs ({n})",panel_less:"Weniger anzeigen",fps:"FPS",controls_side:"Wo Etagenbilder, Stern, Suche und Auge sitzen",controls_left:"Bedienleiste links",controls_right:"Bedienleiste rechts",keep_view:"Ansicht halten",angle_lock:"3D-Sperre",angle_lock_hint:"Der Blickwinkel bleibt fest: Ziehen verschiebt die Ansicht, Zoomen geht weiter \u2013 niemand dreht das Haus aus Versehen.",keep_view_hint:"Beim Wechsel zwischen Haus und Etagen bleibt die Kamera, wo sie ist \u2013 nur die H\xF6he wandert mit.",fps_title:"Leistungsanzeige (Bilder pro Sekunde)",hint_garage:"Auf eine Wand tippen, um ein Garagentor einzusetzen",opening_garage:"Garagentor",hint_door:"Auf eine Wand tippen, um eine T\xFCr einzusetzen",hint_window:"Auf eine Wand tippen, um ein Fenster einzusetzen",opening_door:"T\xFCr",opening_window:"Fenster",opening_type:"Art",opening_position:"Mitte ab Ecke (m)",sill:"Br\xFCstung (m)",surround_err_busy:"Die Kartenserver sind gerade ausgelastet. Bitte in ein paar Minuten noch einmal versuchen.",surround_err_empty:"F\xFCr diesen Ort enth\xE4lt die Karte noch keine H\xE4user und Stra\xDFen.",sill_board_auto:"automatisch",sill_board_none:"keine",sill_board_inside:"nur innen",sill_board_outside:"nur au\xDFen",opening_height:"H\xF6he (m)",blind_side:"Rollladen sitzt",sensor_kind_contact:"Fensterkontakt (offen/zu)",sensor_kind_handle:"Griff-Sensor (offen/gekippt/zu)",sensor_kind_contact_tilt:"Kontakt + Kipp-Sensor",handle_main:"Griff-Sensor Hauptfl\xFCgel",entity_auto:"Automatisch ({name})",opening_hint:"Sensor-Art: Fensterkontakt (meldet offen/zu), Griff-Sensor (meldet offen, gekippt und zu \u2013 z. B. Homematic-Fenstergriff) oder Kontakt + Kipp-Sensor (ein zweiter Sensor, der nur \u201Egekippt\u201C meldet). Automatisch nimmt Rolll\xE4den und Kontakte aus dem Bereich des Raums. Positions-Sensor: eine Entit\xE4t, die die Rollladen-Position auch w\xE4hrend der Fahrt meldet (z. B. Homematic \u201ELevel\u201C, 0\u2013100 % oder 0\u20131, offen = hoch) \u2013 dann f\xE4hrt der Rollladen in 3D live.",furniture:"M\xF6bel",lib_room_living:"Wohnen",lib_room_dining:"Essen",lib_room_kitchen:"K\xFCche",lib_room_bedroom:"Schlafen",lib_room_kids:"Kinder",lib_room_bath:"Bad",lib_room_office:"B\xFCro",lib_room_hall:"Flur",lib_room_utility:"Hauswirtschaft",lib_room_garage:"Garage",lib_room_garden:"Garten",lib_room_hobby:"Hobby & Fitness",lib_kind_sofa:"Sofas",lib_kind_seating:"Sitzm\xF6bel",lib_kind_table:"Tische",lib_kind_storage:"Schr\xE4nke & Regale",lib_kind_bed:"Betten",lib_kind_kitchen:"K\xFCche",lib_kind_appliance:"Ger\xE4te",lib_kind_bath:"Bad",lib_kind_lamp:"Leuchten",lib_kind_media:"TV & Audio",lib_kind_office:"B\xFCro",lib_kind_tech:"Technik & Smart Home",lib_kind_heating:"Heizen & Klima",lib_kind_energy:"Energie",lib_kind_household:"Haushalt",lib_kind_deco:"Deko",lib_kind_plant:"Pflanzen",lib_kind_outdoor:"Garten & Au\xDFen",lib_kind_kids:"Kinder",lib_kind_sport:"Fitness",lib_kind_pets:"Haustiere",lib_kind_vehicle:"Fahrzeuge",lib_kind_stairs:"Treppen & Gel\xE4nder",lib_kind_architecture:"Architektur",rotation:"Drehung (\xB0)",furn_sofa:"Sofa",furn_sofa_l:"Ecksofa (L-Form)",furn_sofa_u:"Wohnlandschaft (U-Form)",furn_armchair:"Sessel",furn_table:"Tisch",furn_chair:"Stuhl",furn_bed:"Bett",furn_nightstand:"Nachttisch",furn_wardrobe:"Schrank",furn_shelf:"Regal",furn_kitchen:"K\xFCchenzeile",furn_worktop:"Arbeitsplatte",furn_fridge:"K\xFChlschrank",furn_fridge_smart:"Smart-K\xFChlschrank (Side-by-Side)",furn_door_left:"T\xFCrsensor links (Gefrierseite)",furn_door_right:"T\xFCrsensor rechts (K\xFChlseite)",furn_stove:"Herd",furn_sink:"Sp\xFCle",furn_bathtub:"Badewanne",furn_shower:"Dusche",furn_wc:"WC",furn_washbasin:"Waschtisch",furn_desk:"Schreibtisch",furn_tv_board:"TV-Board",furn_plant:"Pflanze",furn_rug:"Teppich",furn_stairs:"Treppe",furn_stairs_u:"U-Treppe mit Podest",furn_stairwell:"Boden\xF6ffnung",hint_wall:"Ziehen, um eine einzelne Wand zu zeichnen (Raumteiler, halbe Wand) \xB7 Umschalt h\xE4lt sie gerade \xB7 Alt ohne Fangen",wall_heights:"Wandh\xF6hen",style_group_custom:"Eigene Stile",style_new:"Als eigenen Stil anlegen",style_own_suffix:"(eigener)",style_delete:"Stil l\xF6schen",style_name:"Name",style_builtin_hint:"Ein fertiger Stil. Zum Anpassen \u201EAls eigenen Stil anlegen\u201C \u2013 dann sind alle Regler da, und dein Stil steht in jeder Stil-Liste.",style_show_beside:"In \u201E3D daneben\u201C zeigen",style_natural:"Echte Materialien (Holz, Fliesen, Wandfarben)",style_dark:"Dunkler Stil \u2013 Linien leuchten",style_line:"Linien",style_surface_dark:"Fl\xE4chen dunkel",style_surface_light:"Fl\xE4chen hell",style_hue:"Farbanteil",style_lift:"Grundhelligkeit",style_contrast:"Kontrast",style_signal:"Aktive Ger\xE4te farbig",style_sun:"Licht nach Richtung",style_ao:"Raumecken",style_shadows:"Kontaktschatten unter M\xF6beln",style_floors:"Bodenstruktur",style_cut:"Schnittkanten dunkel",style_dim:"Abendstimmung",style_bg_top:"Hintergrund oben",style_bg_bottom:"Hintergrund unten",style_times:"Tageszeiten (Hausplan)",wall_exterior_short:"Au\xDFenwand",hint_hole:"Ziehen, um eine Boden\xF6ffnung aufzuziehen (Treppenaufgang, Galerie)",hint_roof:"Dachfl\xE4che aufziehen \xB7 antippen w\xE4hlt aus \xB7 ziehen verschiebt \xB7 Ecken \xE4ndern die Gr\xF6\xDFe",hint_energy:"Solarfeld antippen w\xE4hlt aus \xB7 ziehen verschiebt, auch auf eine andere Dachfl\xE4che \xB7 neue Felder rechts mit + Solarfeld",furn_parking:"Stellplatz",furn_group_vehicles:"Stellpl\xE4tze",furn_lamp_ceiling:"Deckenleuchte",furn_lamp_downlight:"Einbauspot",furn_lamp_spot:"Aufbau-Spot",furn_lamp_panel:"LED-Panel",furn_lamp_uplight:"Deckenfluter",furn_lamp_bollard:"Wegleuchte",furn_lamp_garden:"Garten-Spot",furn_radiator:"Heizk\xF6rper",furn_robot_vacuum:"Saugroboter",furn_entity_vacuum:"Saugroboter",furn_robot_room:"Aktueller Raum (Sensor)",furn_lamp_pendant:"Pendelleuchte",furn_lamp_floor:"Stehlampe",furn_lamp_table:"Tischlampe",furn_lamp_wall:"Wandleuchte",furn_led_strip:"LED-Streifen",furn_group_lights:"Leuchten",furn_entity_light:"Licht oder Schalter",furn_color_entity:"Farbe und Helligkeit von (optional)",furn_color_entity_hint:"F\xFCr Lampen, die ein Relais (Shelly, Schaltaktor) ein- und ausschaltet, w\xE4hrend die Leuchte selbst Farbe und Helligkeit kennt: An/Aus kommt vom Schalter oben, Farbe und Helligkeit von dieser Entit\xE4t.",furn_entity_climate:"Heizung (Thermostat)",lamp_hint:"Antippen in 3D schaltet die Leuchte, lange dr\xFCcken \xF6ffnet das Schnellmen\xFC. Auch Schalter (z. B. ein Relais f\xFCrs Deckenlicht) sind m\xF6glich \u2013 die Leuchte strahlt dann, solange er an ist. Tischlampen stehen automatisch auf dem M\xF6bel darunter.",lamp_hint_pendant:"H\xF6he = Abh\xE4ngung unter der Decke. Antippen in 3D schaltet, lange dr\xFCcken \xF6ffnet die Details.",theme:"Look",version_hint:"Installierte Version von HomeStudio \u2013 Oberfl\xE4che; die Integration in Home Assistant meldet {backend}",accent:"Akzentfarbe",accent_hint:"Eigene Akzentfarbe: Linien und Leuchtkanten im Neon-Look, Kn\xF6pfe und Pins \u2013 \u21BA setzt das Neon-Cyan zur\xFCck",accent_reset:"Zur\xFCck zu Cyan",theme_neon:"Neon",theme_blueprint:"Blueprint",theme_day:"Tag",theme_auto:"Auto (Tag/Neon nach Sonne)",style:"Stil",style_neon:"Neon",style_blueprint:"Blueprint",style_day:"Tag",style_focus:"Nacht / Fokus",style_synth:"Synthwave",style_cozy:"Wohnlich",style_evening:"Wohnlich Abend",style_winter:"Winterabend",style_model:"Architekturmodell",style_pastel:"Pastell",style_warm:"Warm / Holz & Papier",style_house:"Hausplan (Tag / Abend / Nacht)",style_group_neon:"Neon & Klassik",style_group_homely:"Wohnlich \u2013 echte Materialien",style_group_designed:"Gestaltet",style_group_auto:"Automatisch",style_set:"Stil \u201E{name}\u201C ist an.",style_reset:"Stil wieder wie eingestellt.",style_none:"\u2013 keiner \u2013",style_day_label:"Tags\xFCber",style_evening_label:"Abends",style_night_label:"Nachts",style_switch:"Umschalten",style_switch_sun:"nach Sonne",style_switch_time:"nach Uhrzeit",style_morning_at:"Tag ab",style_evening_at:"Abend ab",style_night_at:"Nacht ab",style_switch_hint:"Nach Sonne: Tag, solange die Sonne scheint, dann Abend bis \u201ENacht ab\u201C. Nach Uhrzeit: die drei Zeiten.",style_entity:"Stil aus Helfer-Entit\xE4t",style_entity_hint:"Ein input_select oder input_text, dessen Zustand einen Stil nennt (z. B. \u201EWohnlich\u201C). Solange er einen Stil nennt, gilt dieser \u2013 Automationen k\xF6nnen so umschalten.",theme_evening:"Stil abends",theme_night:"Stil nachts",theme_schedule_hint:"Leer = den ganzen Tag derselbe Stil. Umgeschaltet wird wie im Hausplan eingestellt (nach Sonne oder Uhrzeit).",persons:"Personen",locate:"Ortung",persons_figure:"Figur",persons_pin:"Pin",persons_off:"aus",furnish:"Einrichten",mount_height:"H\xF6he \xFCber Boden (m)",size_w:"Breite (m)",size_d:"Tiefe (m)",size_h:"H\xF6he (m)",furnish_hint:"M\xF6bel, Leuchten und Ger\xE4te mit dem Finger ziehen \xB7 M\xF6bel rasten an W\xE4nden ein \xB7 antippen zum Drehen, f\xFCr H\xF6he und Montage",done:"Fertig",heatmap:"Heatmap",heat_off:"Normal",heat_short_temperature:"Temp.",heat_short_humidity:"Feuchte",heat_short_co2:"CO\u2082",heat_short_values:"Werte",heat_temperature:"Temperatur",heat_humidity:"Luftfeuchtigkeit",heat_co2:"CO\u2082",heat_values:"Werte am Raumnamen",heat_none_found:"Keine passenden Sensoren in den Bereichen der R\xE4ume.",markers:"Symbole",markers_none:"Keine",markers_important:"Wichtige",markers_all:"Alle",markers_room:"Im Raum",pin_size:"Symbolgr\xF6\xDFe",pin_size_small:"Klein",pin_size_normal:"Normal",pin_size_large:"Gro\xDF",furn_stool:"Hocker",furn_coffee_table:"Couchtisch",furn_tv_wall:"Fernseher (Wand)",furn_ac_unit:"Klimager\xE4t (Wand)",furn_awning:"Markise",furn_group_outdoor:"Terrasse & Balkon",bin_out:"Rausgestellt (Helfer)",bin_out_done:"rausgestellt \u2713",bin_out_mark:"Als rausgestellt markieren",bin_next_only:"Nur die n\xE4chste Abholung beschriften",bin_days:"Schilder erst \u2026 Tage vorher zeigen",hh_service2:"{name}: {what} f\xE4llig",bin_none:"Keine Abholung in Sicht",hh_title:"Heute im Haushalt",heat_sensor:"Heizt (Sensor)",heat_sensor_hint:"Sagt der Thermostat nicht, ob er heizt (Tuya-Ventile melden einen \u201EWork state\u201C), nimm hier den Sensor: ein/opened/heating oder eine \xD6ffnung \xFCber 0 % l\xE4sst den Heizk\xF6rper gl\xFChen.",door_lock_btn:"Abschlie\xDFen",door_unlock_btn:"Aufschlie\xDFen",door_lock_confirm:"{name} wirklich abschlie\xDFen?",door_unlock_confirm:"{name} wirklich aufschlie\xDFen?",clock:"Uhr",clock_off:"Aus",clock_tl:"\u2196 Uhr",clock_tr:"\u2197 Uhr",clock_bl:"\u2199 Uhr",clock_br:"\u2198 Uhr",hh_left:"noch {t}",hh_done:"Fertig!",hh_finished:"{name} ist fertig",hh_thirsty:"Durst",hh_plant:"{name} braucht Wasser",hh_service:"{name}: Wartung f\xE4llig",hh_fridge_open:"{name} steht offen",alert_fridge_door:"K\xFChlschrank offen: {name}",alert_short_fridge_door:"K\xFChlschrank offen",card_household:"Heute im Haushalt",card_household_hint:"Haushalt Pro: Glaskarte mit Tonnen, Post, fertigen Ger\xE4ten, durstigen Pflanzen und f\xE4lliger Wartung",furn_waste_bin:"M\xFClltonne",furn_mailbox:"Briefkasten",furn_neon_sign:"Neon-Schild",sign_color:"Farbe der R\xF6hren",furn_wifi_ap:"WLAN-Access-Point",furn_water_heater:"Warmwasserspeicher",wifi_ap_std:"An der Decke",wifi_ap_wall:"An der Wand",water_heater_std:"Standspeicher",water_heater_wall:"Flachspeicher an der Wand",ap_clients:"{n} Ger\xE4te",ap_offline:"Offline",pin_standby:"Standby",furn_lamp_fan:"Deckenventilator mit Licht",furn_wall_switch:"Lichtschalter",furn_wall_socket:"Steckdose",furn_group_switches:"Haustechnik",wv_cat_switches:"Schalter",furn_group_household:"Haushalt",bin_shape_bin120:"Rolltonne 120 l",bin_shape_bin240:"Rolltonne 240 l",bin_shape_bin1100:"Container 1100 l",bin_shape_multi:"Mehrkammer-Tonne",bin_shape_bag:"Sack",bin_shape_caddy:"Eimer / Caddy",bin_shape_underground:"Unterflur-Container",bin_kind:"Abfallart",bin_kind_rest:"Restm\xFCll",bin_kind_bio:"Bio",bin_kind_paper:"Papier",bin_kind_plastic:"Verpackung (Gelbe Tonne / Sack)",bin_kind_glass:"Glas",bin_kind_garden:"Garten / Gr\xFCnschnitt",bin_kind_recycling:"Recycling / Wertstoffe",bin_kind_other:"Sonstiges",bin_color:"Farbe",bin_lid:"Deckel",bin_source:"Abfallkalender oder Sensor",bin_match:"Stichwort im Kalender (leer: nach Abfallart)",bin_today:"Heute",bin_tomorrow:"Morgen",bin_in_days:"in {n} Tagen",mailbox_shape_wall:"Wandbriefkasten",mailbox_shape_pole:"Briefkasten auf Pfosten (mit F\xE4hnchen)",mailbox_shape_pillar:"Standbriefkasten mit Zeitungsfach",mailbox_shape_parcel:"Paketbox",mailbox_shape_bank:"Briefkastenanlage",mailbox_door:"Sensor der Entnahmet\xFCr (optional)",mailbox_post:"Post da",pro_feature_household:"Haushalt Pro: M\xFClltonnen leuchten am Vorabend der Abholung (Abfallkalender oder Sensor), der Briefkasten bei Post, Pflanzen bei Durst; Waschmaschine, Trockner und Sp\xFCler zeigen Restzeit und \u201EFertig!\u201C; f\xE4llige Filter und Verbrauchsteile leuchten gelb; offene K\xFChlschrankt\xFCren warnen; Glaskarte \u201EHeute im Haushalt\u201C; dazu der Smart-K\xFChlschrank (Side-by-Side, T\xFCren mit Sensoren)",pro_name_frames:"Digitale Bilderrahmen",pro_feature_frames:"Digitale Bilderrahmen: Bilderrahmen an der Wand zeigen eine Diashow, den Kalender, eine Pinnwand, Listen oder ein Kamerabild \u2013 antippen \xF6ffnet es gro\xDF",curtain_side_both:"beiden Seiten",curtain_side_left:"links (von vorn gesehen)",curtain_side_right:"rechts (von vorn gesehen)",awning_pitch:"Neigung (\xB0)",awning_valance:"Volant (Stoffkante vorne)",awning_kind_arm:"Gelenkarm-Markise (Terrasse)",awning_kind_drop:"Fallarm-Markise (Balkon, Fenster)",awning_kind_vertical:"Senkrechtmarkise / ZIP (Fenster, Balkon)",awning_kind_pergola:"Pergola- / Wintergartenmarkise",awning_kind_side:"Seitenmarkise (Sichtschutz)",awning_kind_arm_hint:"Die Klassiker \xFCber der Terrasse: Gelenkarme schieben das Tuch mit leichtem Gef\xE4lle hinaus. Tiefe = Ausfall.",awning_kind_drop_hint:"Die Arme schwenken von der Wand nach vorn und unten, das Tuch spannt sich schr\xE4g davor. Tiefe = Arml\xE4nge, Neigung = wie weit die Arme unter die Waagerechte gehen.",awning_kind_vertical_hint:"Das Tuch f\xE4hrt senkrecht in Seitenschienen bis zum Boden herunter \u2013 vor ein Fenster, eine Balkonbr\xFCstung oder die Front einer Pergola. H\xF6he \xFCber Boden = Unterkante des Kastens.",awning_kind_pergola_hint:"Ein fester Rahmen mit Pfosten vorne; das Tuch f\xE4hrt oben auf den Schienen aus. Tiefe = bis zu den Pfosten, Neigung = Gef\xE4lle des Dachs.",awning_kind_side_hint:"Ein Pfosten mit dem aufgerollten Tuch links, das Tuch zieht sich waagerecht nach rechts bis zum Gegenpfosten. Breite = Auszug, H\xF6he \xFCber Boden = H\xF6he des Tuchs.",furn_glow_color:"Feste Farbe in 3D",furn_glow_color_hint:"Die Lampe leuchtet im Plan immer in dieser Farbe, egal welche Farbe das Licht meldet \u2013 an/aus und Helligkeit kommen weiter vom Licht.",furn_only_color:"Nur leuchten, wenn das Licht diese Farbe zeigt",furn_only_color_pick:"Farbe",furn_only_color_hint:"Die Lampe leuchtet nur, solange das Licht ungef\xE4hr diese Farbe zeigt \u2013 z. B. gelb f\xFCr \u201EWasser\u201C am Waschbecken. Andere Farben desselben Lichts bleiben hier dunkel.",furn_run_w:"L\xE4uft ab (Watt)",furn_run_w_hint:"Ab wie viel Watt am Leistungssensor das Ger\xE4t als laufend gilt und leuchtet (leer: 10 W). F\xFCr Ger\xE4te hinter einer Steckdose, die im Standby ein paar Watt ziehen, z. B. 100.",furn_sideboard:"Sideboard",furn_table_round:"Runder Tisch",furn_bench:"Sitzbank",furn_corner_bench:"Eckbank",furn_bar_stool:"Barhocker",furn_kitchen_wall:"Oberschrank",furn_kitchen_tall:"Hochschrank mit Backofen",furn_island:"Kochinsel",furn_dishwasher:"Sp\xFClmaschine",furn_bunk_bed:"Etagenbett",furn_dresser:"Kommode",furn_washer:"Waschmaschine",furn_dryer:"Trockner",furn_office_chair:"B\xFCrostuhl",furn_tall_cabinet:"Hochschrank",furn_coat_rack:"Garderobe",furn_group_living:"Wohnen",furn_group_dining:"Essen",furn_group_kitchen:"K\xFCche",furn_group_sleeping:"Schlafen",furn_group_bath:"Bad & Hauswirtschaft",furn_group_work:"Arbeiten & Sonstiges",furn_group_energy:"Energie & Solar",solar_pro_soon:"bald verf\xFCgbar",wallbox_charging:"l\xE4dt",wallbox_plugged:"angesteckt",furn_soc:"Ladestand (%)",furn_export:"Einspeiseleistung (W, separater Sensor, optional)",furn_export_hint:"Meldet dein Z\xE4hler Bezug und Einspeisung in zwei Sensoren (z. B. Growatt, Tibber Pulse), nimm oben den Bezugs-Sensor als Leistung und hier den Einspeise-Sensor. Ein Sensor mit Vorzeichen braucht das nicht.",furn_charge:"Ladeleistung (W, separater Sensor, optional)",furn_charge_hint:"Meldet dein Speicher Laden und Entladen in zwei Sensoren (z. B. Anker Solix), nimm oben den Entlade-Sensor als Leistung und hier den Lade-Sensor. Ein Sensor mit Vorzeichen braucht das nicht.",furn_wallbox_status:"Status (l\xE4dt, angesteckt)",roof_only_note:"\u{1F3E0} Dach: Hier lassen sich nur Dachfl\xE4chen und Dachfenster verschieben, R\xE4ume und M\xF6bel sind gesperrt.",roof_windows:"Dachfenster",roof_window:"Dachfenster",roof_windows_hint:"Dachfenster liegen in der Dachfl\xE4che, mit Rollladen und Kontakt wie normale Fenster. Im Grundriss lassen sie sich verschieben, auch auf eine andere Dachfl\xE4che.",roof_window_tilt:"Kippkontakt",roof_window_name:"Name (optional)",roof_window_motor:"Fenstermotor (Cover, optional)",roof_window_float:"Ohne Dach \xFCber dem Raum zeigen",roof_window_float_hint:"Blendet das Dach beim Heranzoomen an eine Etage oder einen Raum aus, bleibt das Fenster an seiner Stelle \xFCber dem Raum stehen \u2013 offen, gekippt, mit dem Rollladen. Das geht \xFCber R\xE4umen der Etage, auf der das Dach sitzt; reicht die Schr\xE4ge \xFCber eine tiefere Etage, bleiben die Fenster dort im Dach. Aus: Es ist nur im Dach zu sehen.",roof_window_motor_hint:"Ein Fenstermotor (Velux, Roto, Fakro) meldet seine Position als Cover: Der Fl\xFCgel \xF6ffnet in 3D so weit, wie der Motor steht. Ein Kontakt oder Kippkontakt geht weiterhin ohne Motor.",roof_window_hint:"Offen klappt der Fl\xFCgel oben angeschlagen nach au\xDFen, gekippt ein St\xFCck, und der Rahmen leuchtet warm; der Rollladen f\xE4hrt von oben \xFCber die Scheibe. In einer Dachfl\xE4che schneidet das Fenster ein Loch in die Schr\xE4ge, so sieht das Dachgeschoss hinaus.",solar_align_left:"Links",solar_align_center:"Mitte",solar_align_right:"Rechts",compass_n:"Nord",compass_ne:"Nordost",compass_e:"Ost",compass_se:"S\xFCdost",compass_s:"S\xFCd",compass_sw:"S\xFCdwest",compass_w:"West",compass_nw:"Nordwest",furn_meter:"Stromz\xE4hler",furn_grid_point:"Netzanschluss",furn_model:"Modell",inverter_std:"Standard (Wandger\xE4t mit Display)",inverter_slim:"Schmal und hoch (Lichtleiste)",inverter_hybrid:"Hybrid (Rund-Display, L\xFCfter)",battery_std:"Turm (gestapelte Module)",battery_wall:"Wandspeicher (flach, h\xE4ngend)",battery_cube:"Kompakt (Balkonspeicher)",furn_inverter:"Wechselrichter",furn_home_battery:"Stromspeicher",furn_wallbox:"Wallbox",furn_entity:"Ger\xE4t (Schalter, Steckdose \u2026)",furn_state_entity:"Zustand von (optional)",furn_state_entity2:"Zweiter Zustand (andere H\xE4lfte)",furn_state_split:"H\xE4lften",furn_state_left_right:"Links / rechts",furn_state_top_bottom:"Unten / oben (Hochbett)",furn_state_hint:"Das M\xF6bel leuchtet, solange die Entit\xE4t an, belegt oder zu Hause meldet \u2013 ein Bett mit Belegungsmatte, ein Sessel, die Sauna. Zwei Entit\xE4ten beleuchten die H\xE4lften: links und rechts, beim Hochbett unten und oben.",furn_entity_tv:"Fernseher (Media-Player oder Steckdose)",fix:"Fixieren",lock_plan:"\u{1F512} Grundriss",start_view:"Startansicht",start_view_hint:"Mit dieser Ansicht \xF6ffnen 3D-Ansicht, Karte und Kiosk das Haus, zum Beispiel von der Gartenseite. Drehe, zoome und verschiebe das Haus in der 3D-Ansicht rechts, bis es passt, und merke sie dir dann.",start_view_card:"Soll eine Karte eine andere Ansicht haben: diese Zeile in ihre YAML-Konfiguration \xFCbernehmen.",start_view_set:"Aktuelle 3D-Ansicht als Start merken",start_view_reset:"Standard",start_view_saved:"Eine eigene Startansicht ist gespeichert.",climate:"Raumklima",opening_mark:"Markieren in 3D",opening_mark_open:"Wenn offen",opening_mark_closed:"Wenn geschlossen (z. B. WC)",opening_mark_hint:"Ein markiertes Fenster oder eine markierte T\xFCr leuchtet warm. \u201EWenn geschlossen\u201C braucht einen Kontakt; ohne Sensor wird nichts markiert.",marker_show_always:"Immer zeigen",marker_show_active:"Nur wenn aktiv",marker_show_no_power:"Ohne Watt",marker_show_never:"Ausblenden",card_marker_names:"Eigene Namen an den Symbolen",card_marker_names_hint:"Jedes Ger\xE4t mit eigenem Namen zeigt ihn klein unter seinem Symbol \u2013 drei Thermometer im Garten bleiben unterscheidbar.",card_view_only:"Nur ansehen",card_view_only_hint:"Die Karte zeigt alles, schaltet aber nichts: Ein Tippen am Wandtablet kann nichts versehentlich ein- oder ausschalten.",furn_power:"Leistungssensor (W)",furn_meter_reading:"Z\xE4hlerstand (m\xB3 oder Liter)",furn_holo:"Hologramm \xFCber dem Ger\xE4t (Energie Pro)",furn_holo_hint:"Eine Glaskarte \xFCber dem Ger\xE4t mit Leistung jetzt, Verbrauch heute und Tageskurve \u2013 in der Haus- und in der Etagenansicht. Braucht einen Leistungssensor.",holo_dev_now:"jetzt",furn_links_hint:"Mit Leistungssensor zeigt das M\xF6bel seine Watt und bekommt eine Energie-Leitung.",furn_links_hint_tv:"Der Bildschirm leuchtet, solange der Fernseher an ist, in der Farbe der App (Netflix, YouTube \u2026); das Schild zeigt App oder Titel.",floor_lights:"{n} Licht an",now_title:"Was ist los?",now_open_one:"1 Fenster oder T\xFCr offen",now_open:"{n} Fenster und T\xFCren offen",now_tilted:"gekippt",now_unlocked_one:"1 T\xFCr nicht abgeschlossen",now_unlocked:"{n} T\xFCren nicht abgeschlossen",now_home:"Zu Hause",now_away:"Unterwegs",now_nobody:"Niemand zu Hause",now_lights_one:"1 Licht an",now_lights:"{n} Lichter an",now_battery:"Akku",now_car_away:"unterwegs",now_calm:"Alles in Ordnung",now_calm_away:"Du bist unterwegs \u2013 zu Hause ist alles in Ordnung",now_calm_detail:"Keine Warnung, nichts offen, nichts zu tun.",now_try:"Neu f\xFCrs Handy: \u201EWas ist los?\u201C \u2013 dein Zuhause auf einen Blick.",now_try_yes:"Ausprobieren",now_try_no:"Nein danke",now_lights_off:"Alle aus",now_lock:"Abschlie\xDFen",now_check:"Haus-Check",now_check_hint:"Vor dem Gehen oder Schlafen: alles Offene und Eingeschaltete nacheinander ansehen und ausschalten.",now_next:"Weiter",now_done:"Fertig",now_check_done:"Haus-Check fertig",now_check_nothing:"Alles zu, alles aus.",now_window_hint:"von Hand schlie\xDFen",now_all_lights_off:"Alle {n} Lichter aus",nav_now:"Jetzt",nav_rooms:"R\xE4ume",nav_covers:"Rolll\xE4den",nav_more:"Mehr",nav_whole_floor:"Ganze Etage",nav_all_up:"Alle auf",nav_all_down:"Alle zu",nav_house:"Ganzes Haus",nav_solo:"Raum einzeln",nav_solo_hint:"Ein Raum, in den du springst, steht allein im Bild, ohne den Rest des Hauses.",nav_off:"Handy-Ansicht aus",now_setting:"Handy-Ansicht",now_setting_hint:"Das Haus ohne Kopfzeile, unten eine Leiste: Jetzt (was los ist, mit \u201EAlle aus\u201C und dem Haus-Check), die R\xE4ume je Etage, die Rolll\xE4den und Mehr.",floor_open:"{n} offen",floor_persons:"{n} Pers.",energy_consumption:"Verbrauch",energy_grid_import:"Netzbezug",energy_grid_export:"Einspeisung",energy_solar:"Solar",energy_battery:"Akku",energy_tariff:"Tarif",energy:"Energie",holo_gas:"Gas",holo_water:"Wasser",holo_today_short:"heute",tool_meter:"Z\xE4hler",hint_meter:"Auf die Stelle des Z\xE4hlers tippen",presence:"Anwesenheit"},gf={view:"3D",editor:"Editor",all_floors:"All floors",no_building:"No floor plan yet.",no_building_admin:"No floor plan yet. Draw your first floor in the editor.",open_editor:"Open editor",phone_hint:"Drawing works best on a PC or tablet \u2013 on a phone you can look around and control your home.",loading:"Loading \u2026",load_error:"Loading failed",saving:"Saving \u2026",saved:"Saved",save_error:"Saving failed",save_failed_detail:"Saving failed: {error}. Your changes are kept in this browser.",needs_restart:"A new version of HomeStudio ({frontend}) is installed, but Home Assistant still runs {version}. Please restart Home Assistant \u2013 until then saving may fail.",needs_reload:"This page still shows HomeStudio {frontend}, Home Assistant already has {backend}. Please reload the page; in the companion app: Settings \u2192 Companion app \u2192 Reset frontend cache.",reload_page:"Reload",needs_restart_old:"A new version of HomeStudio is installed, but Home Assistant still runs an older one. Please restart Home Assistant \u2013 until then saving fails.",draft_found:"Unsaved changes from {time} found.",zoom_style:"When zooming in",zoom_late_early:"early",zoom_scope_all:"All rooms",zoom_scope_room:"Only the room",zoom_scope_hint:"What turns into the style while zooming in: every room, or only the room you zoom into or tap \u2013 the rest of the house keeps the look set",zoom_late_late:"late",zoom_late_hint:"When the style sets in while zooming in: early (already on an opened floor) to late (only close up in a room)",zoom_style_off:"When zooming in: stays",zoom_style_hint:"From afar the house keeps the look set, zooming into a floor or a room blends it into this style \u2013 without reloading. Works when Neon, Blueprint or Day is chosen above.",holo_more:"more",holo_less:"less",draft_conflict:"The plan was saved on another device meanwhile \u2013 this newer plan is shown now. Your change from {time} was made on the older one and is not saved.",draft_restore:"Restore and save",draft_discard:"Discard",walls_auto:"Tall walls",walls_cut:"Cut",plain_off:"With furniture",plain_on:"Floor plan only",plain_hint:"Floor plan only: walls, doors, windows and stairs without furniture \u2013 the devices stay.",reset_view:"Overview",back:"Back",floor:"Floor",floors:"Floors",floor_from_ha:"Floors from Home Assistant:",level:"Level {n}",elevation:"Elevation (m)",height:"Ceiling height (m)",cut_height:"Cut height (m)",show_menu:"Show",tool_menu:"Tool",view_menu:"View",fit:"Whole plan",room:"Room",rooms:"Rooms",room_id:"ID (card option room:)",area:"Area",x:"X (m)",z:"Y (m)",width:"Width (m)",depth:"Depth (m)",points:"Corners",feed_drain:"Bottom drain",hp_side_right:"right",hp_side_left:"left",hp_side_back:"back",wv_cat_base:"Base cabinets & boards",wv_cat_hang:"Hanging",wv_cat_tall:"Tall cabinets",wv_cat_living:"Seating & beds",wv_cat_light:"Lights",wv_cat_pack:"From your packs",wv_cat_energy:"Energy",delete:"Delete",settings:"Settings",furn_extra:"Extra value at the symbol (sensor, e.g. water temperature)",roof_basics:"Roof shape",pendant_shade:"Shade",pendant_globe:"Globe",pendant_cone:"Cone",pendant_drum:"Drum",pkg_kitchen_row:"Kitchen row",pkg_kitchen_row_desc:"Row on the back wall with fridge, oven, sink, dishwasher and stove, wall cabinet, dining table with pendant",pkg_kitchen_l:"L-shaped kitchen",pkg_kitchen_l_desc:"Rows at the back and left, kitchen island with bar stools",pkg_bath:"Bathroom",pkg_bath_desc:"Washbasin, WC, bathtub, washing machine, downlight",pkg_bedroom:"Bedroom",pkg_bedroom_desc:"Double bed with two nightstands, wardrobe, chest of drawers, ceiling light",pkg_living:"Living room",pkg_living_desc:"TV board, sofa, coffee table, rug, armchair, shelf, floor lamp, plant",pkg_dining:"Dining room",pkg_dining_desc:"Table with four chairs, sideboard, pendant",pkg_office:"Office",pkg_office_desc:"Desk with office chair, two shelves, ceiling light",pkg_kids:"Kids' room",pkg_kids_desc:"Single bed, desk, shelf, rug",pkg_hall:"Hall",pkg_hall_desc:"Coat rack, two downlights",cancel:"Cancel",confirm_switch:"Really switch {name}?",grid:"Grid (m)",background_edit_hint:"While the mode is on: dragging the picture moves it, the handle at the bottom right scales it. Fit the picture to the scale first, then turn it.",hint_select:"Tap a room to select \xB7 drag corners \xB7 \u201C+\u201D on an edge inserts a corner \xB7 arrow keys nudge \xB7 Del deletes \xB7 Ctrl+Z",hint_rect:"Drag to draw a rectangle",hint_polygon:"Place corners \xB7 tap the first corner or press Enter to close \xB7 Esc cancels",area_m2:"{a} m\xB2",mat_wood:"Wood",mat_oak:"Oak",mat_tiles:"Tiles",mat_carpet:"Carpet",mat_stone:"Stone",mat_concrete:"Concrete",card_name:"HomeStudio",card_description:"Your home in 3D (neon).",stats:"{calls} draw calls \xB7 {tris} triangles",stats_fps:"{fps} fps (slowest frame {ms} ms)",stats_idle:"At rest (0 fps)",stats_busy_camera:"camera",stats_busy_floors:"floors",stats_busy_openings:"doors/windows",stats_busy_flash:"flash",stats_busy_roof:"roof",stats_busy_flow:"power flow",stats_busy_effect:"colour effect",stats_busy_robot:"robot",stats_busy_orbit:"camera turn",stats_busy_tint:"room tint",stats_busy_solar:"solar modules",stats_busy_sound:"music",stats_low:"tablet level, pixel ratio {r}",stats_full:"full level, pixel ratio {r}",floors_apart:"Apart",floors_stacked:"Stacked",roof_keep:"Roof stays",roof_keep_hint:"The roof stays on the house while zooming in instead of lifting and fading out",floor_rooms_one:"1 room",floor_rooms:"{n} rooms",plan_main:"Home",plan_pick:"Choose floor plan",plan_all:"All floor plans",plan_new:"New floor plan",plan_manage:"Manage floor plans",plan_alerts_elsewhere:"{n} warning(s) in another floor plan",card_plan:"Floor plan",plan_lights_on:"Lights on",plan_open_now:"Windows and doors open",plan_open_n:"{n} open",plan_site:"Property",plan_alert:"{plan}: {text}",plan_alert_go:"Show",card_rooms:"Only these rooms",card_rooms_hint:"Tap rooms on the plan: the card then shows only them, with their furniture and devices \u2013 for the kids' tablet or a holiday flat, say. A single room opens with its devices beside it. Empty: the whole house.",card_rooms_leave:"Other rooms may be opened",card_rooms_leave_hint:"Unticked, the tablet stays in these rooms.",quality:"Quality",quality_auto:"Auto",quality_low:"Tablet",quality_high:"High",state_on:"On",state_off:"Off",state_open:"Open",state_closed:"Closed",state_opening:"Opening",state_closing:"Closing",state_playing:"Playing",state_paused:"Paused",state_idle:"Idle",state_locked:"Locked",state_unlocked:"Unlocked",state_detected:"Detected",state_clear:"Clear",state_unavailable:"Unavailable",state_heat:"Heat",state_cool:"Cool",state_auto:"Auto",state_heat_cool:"Heat/cool",state_dry:"Dry",state_fan_only:"Fan",devices:"Devices",panel_lights:"Lights",panel_covers:"Covers",panel_climate:"Heating",panel_media:"Media",panel_switches:"Switches",panel_sensors:"Sensors",panel_scenes:"Scenes & scripts",panel_cameras:"Cameras",camera_live:"Open live view",through_camera:"Look through the camera",through_blend:"Blend",through_back:"Back to the view",through_full:"Full screen",through_full_hint:"The camera picture on the whole screen (Esc or Back ends it). Where the browser cannot do this, Home Assistant's camera view opens \u2013 with sound there too.",camera_mount:"Mount",camera_mount_wall:"Wall (looks along its rotation)",camera_mount_ceiling:"Ceiling (dome, all round)",camera_fov_short:"Angle \xB0",camera_reach_short:"Reach m",camera_tilt_short:"Tilt \xB0",camera_popup_open:"Look through the camera",state_recording:"Recording",state_streaming:"Streaming",room_cleaning:"Cleaning (robot vacuum)",panel_clean:"Vacuum",panel_everything_off:"Everything off ({n})",panel_fold_open:"Show devices",panel_fold_close:"Fold",panel_fold_lights:"\u{1F4A1} {n} on",voice_clean_started:"The robot vacuum is on its way: {room}.",voice_clean_none:"{room} has no cleaning set (editor \u2192 room \u2192 Cleaning).",voice_off_done:"{room}: {n} devices off.",voice_off_nothing:"{room}: everything is off already.",voice_noroom:"Which room? Say e.g. \u201Cvacuum the kitchen\u201D, or set where the tablet hangs.",voice_noroom_open:"Tap into a room first, then \u201Cthere\u201D means it.",panel_all_off:"All off",panel_all_on:"All on",view_options:"View: quality, look, markers, FPS",panel_all_open:"All up",panel_all_close:"All down",central:"Central: all lights, blinds and favourites",central_house:"Whole house",central_lights:"Lights",central_covers:"Blinds",central_on:"On",central_off:"Off",central_open:"Up",central_close:"Down",central_sure:"Sure?",central_favorites:"Favourites",central_no_favorites:'No favourites yet. Set scenes, scripts and switches in the editor under "Favourites".',view_settings:"Settings",view_settings_admin:"Only administrators can change these settings \u2013 they apply to the whole house.",view_settings_look:"Look",glass_size:"Size of the glass cards",glass_size_hint:"Energy, heat pump, car, devices and the other glass cards in the 3D view",view_settings_alerts:"Warnings",view_settings_control:"Controls",view_settings_more:"Every other setting is in the editor under \u2699 Settings.",lines_add:"Add",lines_new:"New entry \u2026",sheet_mic:"Speak",sheet_listening:"Listening \u2026",sheet_mic_failed:"Nothing understood \u2013 the microphone needs HTTPS and a voice pipeline with speech-to-text.",card_central:"Star with the central menu",card_central_hint:"All lights and blinds of the floor or the house and the favourites from the editor.",bg_map_1:"Tap an outer corner of the house in the picture.",bg_map_2:"Now tap the next corner of the same outer wall in the picture.",bg_map_3:"Now tap the same first corner on the map's yellow outline.",bg_map_4:"And the second corner on the outline \u2013 the picture is turned, scaled and moved to fit.",thumbs_fold:"Fold the floor pictures into buttons",thumbs_show:"Show the floor pictures again",media_play_head:"Play",own_action_navigate:"Open a path",own_action_more_info:"Entity details",own_action_service:"Call a service",own_action_fire_dom_event:"fire-dom-event (browser_mod)",own_target_navigate:"Path",own_target_more_info:"Entity",own_target_service:"Service (domain.service)",panel_no_area:"This room is not linked to an area. You can link it in the editor.",panel_empty:"No devices of this room are in the plan. In the editor, place devices or pick them for the room panel with \u2606.",close:"Close",walk_start:"Walk through the house",walk_title:"Walk",walk_end:"End",walk_hint:"Drag: look around \xB7 tap the floor: walk there \xB7 W A S D / arrow keys or the stick: walk \xB7 Esc: end",card_next:"next step \u2026",card_step_hole:"Through a hole",card_step_fit:"Put in",card_step_end:"Or to its end",card_lay:"Lay it",card_hole_out:"outwards",card_hole_in:"inwards",card_to:"Connect to",card_through:"Through (in order, if needed)",card_group_pool:"At the pool",card_group_tech:"Equipment",card_group_joints:"T- and Y-pieces",card_group_holes:"Holes",card_open:"Connections",card_open_other:"Open this part's card",card_port:"Connection",card_via:"through",card_reroute:"Lay anew",card_disconnect:"Disconnect",card_with:"connect to \u2026",card_connect:"Connect",card_connect_with:"Connect to \u2026",card_status:"{a} of {b} connected",card_show_plan:"Show in the plan",card_show_wall:"Show in the wall view",port_suction:"suction side",port_pressure:"pressure side",port_pump:"from the pump",port_return:"return",port_waste:"waste",port_in:"in",port_out:"out",port_out1:"out 1",port_out2:"out 2",port_used:"in use",joint_tee:"T-piece {n}",joint_y:"Y-piece {n}",joint_wall:"Hole {n} (wall)",joint_floor:"Hole {n} (floor)",wall_kit_hole_wall:"Hole in the wall",wall_kit_hole_floor:"Hole in the floor",wall_kit_tee:"T-piece",wall_kit_y:"Y-piece",valve_top6:"Six-way valve on top",valve_side6:"Six-way valve at the side",valve_four:"Four-way valve",conn_add:"Add a pipe",conn_from:"From",conn_via:"Through (in order)",conn_add_via:"+ hole, ball valve, sight glass \u2026",conn_to:"To",conn_and:"And to (a second end, with a T-piece before)",conn_choose:"choose \u2026",conn_create:"Lay it",conn_hint:"The way is laid by itself \u2013 inside from connection to connection, outside at right angles under the ground. Fine-tune it in the wall view and the plan.",brightness:"Brightness",color_temp:"Colour temperature",color:"Colour",position:"Position",cover_open:"Open",cover_stop:"Stop",cover_tilt:"Slats",cover_tilt_open:"Slats open",cover_tilt_close:"Slats closed",cover_close:"Close",target_temp:"Target",current_temp:"Current",temp_down:"Cooler",temp_up:"Warmer",volume:"Volume",play_pause:"Play/pause",previous:"Previous",next:"Next",run:"Run",details:"Details",hold_hint:"Tap toggles \xB7 long press opens details",qm_off:"Off",find:"Search",find_placeholder:"Where is \u2026? Device or room",find_none:"Nothing found",swipe_off:"Off",card_section_view:"View",card_size:"Size",card_size_fixed:"Fixed height",card_size_fill:"Fill the screen",card_fill_hint:"Works best in a dashboard view of the type \u201CPanel (single card)\u201D \u2013 the card then takes all the space.",card_controls:"Switches in the card",card_floor_thumbs:"Floors as miniatures",card_floor_thumbs_hint:"Small pictures of the floors at the side \u2013 tap one to switch",card_floor_thumbs_hint_start:"The chosen floor is then where the card starts \u2013 the pictures at the side switch to the others",card_room_names:"Show room names",card_surroundings:"Show the surroundings from the map",card_surroundings_hint:"Off: this card shows the house without the neighbours' houses, streets and trees \u2013 calmer on a small screen and lighter for weak devices.",card_section_kiosk:"Wall tablet (kiosk)",card_section_features:"Features",card_weather_plan:"as set in the plan",card_pro_hint:"Motion trail and weather are Pro add-ons: without the matching add-on these switches have no effect.",card_idle_return:"Back to the start view after",card_idle_off:"Never",card_idle_min:"{n} min without a touch",card_idle_hint:"After the wait the card closes the room and shows the start view again.",card_night:"Night dimming",card_night_off:"Off",card_night_sun:"By the sun",card_night_time:"Time range",card_night_range:"Time range (e.g. 22:00-06:00)",card_idle_orbit:"Camera turn as screensaver",card_idle_orbit_hint:"After the return the view turns slowly until someone touches the tablet",card_dashboard:"Button to a dashboard (path)",card_dashboard_label:"Label of the button",card_dashboard_hint:"A button at the top right of the card opens the dashboard or view with this path, e.g. /lovelace/home or /dashboard-house/0. Without a label it shows \u2302.",card_alerts:"Show warnings",card_alerts_hint:"Smoke, gas, CO, water, alarm panel and windows open in the rain: the room pulses, a note appears at the top",card_alert_jump:"Jump to the room of a new warning",card_alert_jump_hint:"The view switches to the floor and room of the warning by itself",director:"Live director",director_motion_off:"Off",director_motion_person:"People only",director_motion_all:"Any motion",voice:"Voice control",aliases:"Further names for the voice",voice_showing:"Showing {name}.",screen_name:"Screen name (for Assist)",screen_name_placeholder:"e.g. Kitchen",screen_name_hint:'Asking Assist ("Show the living room") or an automation calling the service homestudio.ask reaches every open HomeStudio view. When the service names a screen, only the view with that name reacts.',card_voice_area:'Room for "here"',card_voice_area_none:"None (the device's setting)",card_voice_area_hint:'When the tablet with this dashboard hangs in a room, sentences without a room name ("Lights on", "Turn off the lights here") apply to this area. Without a choice, the room set on the device itself counts.',voice_button:"Speak",voice_listen:"Listening \u2026",voice_none:"Nothing understood",voice_silent:"The microphone gives only silence. Usually another app holds it \u2013 in Fully Kiosk switch off the acoustic motion detection (Motion Detection \u2192 Acoustic Detection) and reload.",voice_no_pipeline:"No speech to text set up in Assist (Settings \u2192 Voice assistants).",voice_denied:"Microphone not allowed \u2013 only over https and with the permission in the browser or in Fully Kiosk.",voice_error:"Voice control: {msg}",error_webgl:"The browser is not providing 3D graphics (WebGL) right now \u2013 your plan is fine. Close the browser or app completely and start it again; if that does not help, turn on hardware acceleration in the browser settings or restart the computer.",card_voice:"Voice control (microphone button)",card_voice_hint:"\u201CShow the living room\u201D shows the room, other sentences go to Assist. Needs https and an allowed microphone",voice_sentences_distinct:'Only distinct ones ("Show \u2026", "Ask the house \u2026", "HomeStudio, \u2026")',voice_sentences_all:"All questions (also takes sentences Home Assistant answers itself)",voice_sentences_off:"None (default \u2013 no sentence file)",backdrop:"Background",backdrop_look:"The look's sky (default)",backdrop_gradient:"Gradient",backdrop_image:"Picture",card_director:"Live director (Camera Cockpit)",card_director_hint:"The card shows by itself what happens. Which events, you choose in the editor under \u201CLive director\u201D.",card_scenes:"Scene buttons in the room",card_scenes_hint:"Scenes and scripts of the area as buttons under the 3D view while a room is selected",card_motion_trail:"Motion trail",card_camera_wall:'"Cameras" button (camera wall)',card_camera_wall_hint:"A button at the bottom of the card opens the camera wall with every live picture (Pro: camera cockpit).",card_motion_trail_hint:"Where motion was reported in the last 30 minutes, with times (motion, presence and camera sensors)",trail_short:"Trail",cameras_short:"Cameras",camera_wall_title:"Camera wall",camera_wall_hint:"Camera wall: every live picture at once; a tap shows one picture big, a red frame shows motion",camera_wall_all:"All cameras",camera_still:"still, refreshed every {s} s",camera_wall_big:"Show the picture big",detect_person:"Person",detect_car:"Vehicle",detect_pet:"Animal",detect_motion:"Motion",weather_short:"Weather",weather_entity:"Weather entity",rain_warning:"Warning: window open while it rains",sun_patches:"Sunlight through the windows",sun_shadow:"Sun arc and house shadow",tap_in_room:"Switch devices only in the opened room",tap_in_room_hint:"In the house and floor views a tap on a device opens its room instead of switching it \u2013 so a tap meant for the floor does not move a blind by accident. In the opened room nothing changes; a long press opens the menu everywhere.",right_click_back:"Right click goes one step back",right_click_back_hint:"A short right click in the 3D view closes the room or goes from the floor back to the house. Off: a right click works like a click.",sun_shadow_hint:`An arc over the house shows the sun's way today with sunrise and sunset, and the house's shadow lies on the ground and moves with the sun. Needs the north direction; on the "Tablet" level only the arc.`,sky:"Real sky",sky_hint:"A sky behind the house that follows the real sun: sunset colours, stars that move through the night and the moon in its real phase. With \u201CWeather outside\u201D clouds drift with the wind. Off with an own background and in the blueprint look; a still picture on the \u201CTablet\u201D level.",flyin:"Fly in from space",flyin_hint:"When the view opens, a neon globe turns to your home and dives in while the camera comes down onto the house. Once per page load; a tap skips it. Not in the editor and not on the \u201CTablet\u201D level.",sun_arc:"Sun arc around",sun_arc_house:"the house",sun_arc_plot:"the whole plot",sun_arc_hint:"Where the sun arc and the compass ring stand: around the house (default) or around everything drawn \u2013 rooms, outdoor areas, fences and free walls.",window_glow:"Windows glow outside at night",window_glow_hint:"When it is dark outside, the light of lit rooms falls out of the windows as a warm glow onto the lawn and terrace in front \u2013 in the room's light colour, fainter behind lowered blinds.",gpu_safe_note:"In this browser the sun arc, the house shadow and the window glow at night are off: the graphics were lost right after the start. The next HomeStudio version tries again.",weather_effect_rain:"Rain",weather_effect_snow:"Snow",weather_effect_fog:"Fog (greys the scene)",weather_effect_clouds:"Clouds dim the sky and the sun",weather_effect_lightning:"Lightning in storms",weather_effect_sky:"Sun and moon in the sky",weather_hint:"Weather outside: rain, snow, fog and clouds from the weather entity, sun and moon from sun.sun",card_weather:"Weather outside",card_weather_hint:"Rain, snow, fog and clouds from the first weather entity (weather_entity picks another); only the clouds on the tablet level",trail_hint:"Motion trail: where motion was reported in the last 30 minutes, with times",alerts:"Warnings",alert_smoke:"Smoke: {name}",alert_gas:"Gas: {name}",alert_co:"Carbon monoxide: {name}",alert_water:"Water: {name}",alert_alarm:"Alarm triggered",alert_alarm_pending:"Alarm pending",alert_window_rain:"Window open in the rain: {name}",alert_power_outage:"Power outage: {name}",alert_contact_unavailable:"Contact unavailable: {name}",alert_short_contact_unavailable:"Contact unavailable",alert_unavailable:"Warn when a window or door contact is unavailable",alert_unavailable_hint:'When a contact has been "unavailable" for 10 minutes (empty battery, out of radio reach), the window looks shut in 3D although nobody knows. Then a warning shows.',alert_names:"Show device names in warnings",alert_names_hint:'On: "Kitchen \xB7 Smoke: Kitchen smoke detector". Off: just "Kitchen \xB7 Smoke" \u2013 shorter on a wall tablet. Without a room the device name stays.',alert_short_smoke:"Smoke",alert_short_gas:"Gas",alert_short_co:"Carbon monoxide",alert_short_water:"Water",alert_short_alarm:"Alarm triggered",alert_short_alarm_pending:"Alarm about to trigger",alert_short_window_rain:"Window open in the rain",alert_short_power_outage:"Power outage",power_outage:"Power outage",room_names_short:"Room names",floor_stack_short_dim:"Dimmed",floor_stack_short_stacked:"Stacked",floor_stack_short_single:"Alone",size_short_w:"W",size_short_d:"D",size_short_h:"H",card_floor_stack:"Floors below",floor_stack_dim:"Dimmed",floor_stack_stacked:"Stacked (the house up to here)",floor_stack_single:"Hidden (only this floor)",card_control_walls:"Tall walls/cut",card_control_floors:"Floors apart",card_control_temperature:"Temperature",card_control_humidity:"Humidity",card_control_co2:"CO\u2082",card_controls_hint:"Tall walls/cut, floors apart and temperature, humidity, CO\u2082 to switch",controls_hide:"Hide the controls \u2013 only the 3D view remains",nav_wrap:"Wrap the bar: every floor and room on several lines",nav_row:"Bar in one line (scrolls sideways)",controls_show:"Show the controls again",card_controls_hidden:"Start with the controls hidden",card_pets:"Show the pets",card_ghost:"Show the Halloween ghost",card_ghost_hint:"Fun pack Halloween: the ghost floats through this card's house too (e.g. switch it off on the wall tablet)",card_pets_hint:"Fun pack Pets: show the animals set up in this card (e.g. switch them off on the wall tablet)",news_later:"Later",news_never:"Don't show again",gift_title:"\u{1F381} Two presents for you: winter and pets",gift_text:"The fun packs Winter & Christmas (fairy lights along the roof, snow, a Christmas tree, an Advent wreath and a New Year's Eve firework) and Pets (a cat, a dog and a rabbit walking through your house) are free in your customer account. Install them with one click under Extensions.",gift_install:"To the extensions",gift_title_free:"\u{1F381} Free: winter and pets",gift_text_free:"Fairy lights along the roof, snow, a Christmas tree, an Advent wreath and a New Year's Eve firework \u2013 plus a cat, a dog and a rabbit living in your 3D house. Both fun packs are free with a customer account: create the account, confirm your e-mail, paste the key from the mail under Extensions \u2192 Shop connection. New packs then show up right here.",gift_register:"Create a free account",card_controls_hidden_hint:"Only the 3D view; an eye at the bottom left brings bars, values and switches back",card_controls_hide_after:"Hide the controls after",card_hide_after_s:"{n} s without a touch",card_fullscreen_button:"Full screen button",card_fullscreen_button_hint:"Hides the dashboard around the card (e.g. on a wall tablet)",fullscreen:"Full screen",fullscreen_exit:"Exit full screen",card_section_show:"Show",card_floor:"Floor",card_floor_house:"Whole house (tap a floor to open it)",card_height:"Height (pixels)",card_walls:"Walls",card_quality_hint:"\u201CTablet\u201D is the lightest setting \u2013 ideal for Fire tablets and other wall tablets.",card_flows_switch:"Switch in the card",card_flows_on:"Always on",card_flows_off:"Always off",holos:"Holograms",holos_hint:"Show or hide the holograms of the plant and the devices",card_energy:"Show energy values at the top (Energy Pro)",card_room_panel:"Room details on tap",card_room_panel_hint:"The room's lights, blinds and cameras in a side panel",card_explode:"Pull floors apart in the house view",card_roof:"Show the roof",card_roof_hint:"Off: the house shows without its roof, as if it had none \u2013 the rooms lie open (solar fields on the roof go with it)",card_roof_fade:"Fade the roof out while zooming in",card_roof_fade_hint:"Off: the roof stays on the house even when the camera comes close.",card_templates:"Card templates",card_templates_intro:"Set up a dashboard card here once, e.g. \u201CKitchen Fire tablet\u201D. On the tablet you only pick the template in the card dialog. When you change it here, every tablet with this template follows by itself.",card_templates_empty:"No template yet. Create the first one with \u201C+ New template\u201D.",card_templates_no_editor:"The card editor could not be loaded. Reload the page (Ctrl+F5).",card_template_new:"New template",card_template_new_name:"New template",card_template_copy_name:"{name} (copy)",card_template_delete_ask:"Delete the template \u201C{name}\u201D? Cards using it then carry on with their own settings.",card_template_reloaded:"Reload sent: the open screens reload within the next seconds.",card_template_reload_failed:"Reload failed. Does HomeStudio in Home Assistant run this version yet (restart after an update)?",card_template_reload_all:"Reload all screens",card_template_reload_hint:"Reloads every open HomeStudio view, e.g. after an update. In automations: the action \u201Chomestudio.reload_screens\u201D.",card_template_name:"Name",card_template_duplicate:"Duplicate",card_template_preview:"Preview",card_template_preview_off:"Preview off",card_template_preview_on:"Show preview",card_template_where:"Where does the tablet hang?",card_template_where_hint:"The room for \u201Chere\u201D: \u201CTurn on the lights here\u201D then applies to this area, even when the card always shows the ground floor.",card_template_reloading:"Reloading \u2026 (a few seconds)",screen_reloading:"Reloading \u2026",card_template_open:"Edit in the HomeStudio editor",card_template_make:"Create a template in the HomeStudio editor",card_template_screen:"Screen",card_template_screen_tablet:"Tablet 10\u2033 landscape (Fire HD 10)",card_template_screen_small:"Tablet 7\u2033 landscape (Fire 7)",card_template_screen_upright:"Tablet upright",card_template_screen_phone:"Phone",card_tab_for:"General",card_templates_screens:"Screens",card_templates_phones:"Phones",card_templates_none:"None yet",card_template_use_title:"How to use the template on a dashboard",nav_lights:"Lights",nav_climate:"Heating",nav_page:"Page",nav_all_on:"All on",nav_all_off:"All off",nav_dev_on:"On",nav_dev_off:"Off",card_phone_place:"Own place {n}",card_phone_place_none:"None",card_phone_place_lights:"Lights \u2013 all lamps by floor",card_phone_place_climate:"Heating \u2013 all thermostats by floor",card_phone_place_action:"Run a scene or script",card_phone_place_link:"Open a dashboard page",card_phone_place_name:"Name in the bar (empty: automatic)",card_phone_place_icon:"Symbol (an emoji, empty: automatic)",card_phone_place_entity:"Scene or script",card_phone_place_path:"Path inside Home Assistant",card_phone_place_hint:'Up to two places of your own stand in the bar before "More". A place with no matching devices in the house stays away.',card_for:"What is the card for?",card_for_large:"Tablet or large screen",card_for_phone:"Phone",card_for_large_hint:"The house large in the picture, with the switches, room bar and floor pictures you choose \u2013 for a wall tablet, a PC or a TV.",card_for_phone_hint:"The card fills the screen and gets a bar at the bottom for the thumb: Now, Rooms, Blinds, More. The card's own switches, room bar and floor pictures make way. Best on a dashboard view of its own.",card_section_phone:"The bar on the phone",card_phone_rooms:"Rooms",card_phone_rooms_hint:"The rooms by floor as tiles with lights, open windows and music; a tap jumps into the room.",card_phone_covers:"Blinds",card_phone_covers_hint:'All blinds of the house on one page, with "All up" and "All down".',card_phone_favorites:"Favourites on top of the list",card_phone_favorites_hint:`The house's favourites as buttons above "What's going on?".`,card_phone_solo_hint:'A room you jump into stands alone in the picture. Each device can change this for itself under "More".',card_phone_start_now:"Start with the list",card_phone_start_now_hint:`The card opens with "What's going on?" instead of the house.`,card_template_new_large:"For a tablet / large screen",card_template_new_phone:"For a phone",card_template_new_name_phone:"Phone",card_template_preview_look:"Turn, zoom and open rooms as on the card. The preview switches nothing.",card_template_where_other:"Other areas",card_template_voice_off:"The microphone button is off in this template. Without it the tablet does not listen.",card_template_voice_on:"Turn on the microphone button",card_template_own:"This card still has old settings that no longer apply with the template: {list}.",card_template_own_clear:"Tidy up (keep only the template)",card_template_mode:"Changes:",card_template_live:"Straight to the tablets",card_template_manual:"Send with a button",card_template_pending:"Not sent yet: the tablets show the old state, the preview the new one.",card_template_publish:"Send to the tablets",card_template_discard:"Discard",card_template_published:"Sent: the tablets show the new state now.",card_template_preview_big:"Large",card_template_preview_small:"Small",card_template_use:"How to use it: add the HomeStudio card on the tablet and pick the template at the top, or in YAML:",card_template_copy:"Copy",card_template_copied:"Copied.",card_template_reload:"Reload screens with this template",card_template:"Template",card_template_none:"None \u2013 set it up here",card_template_hint:"Card templates are made in the HomeStudio editor under \u2699 Settings \u2192 Card templates. Then you only pick one here.",card_template_on:"This card follows its template. Change it in the HomeStudio editor under \u2699 Settings \u2192 Card templates; every tablet takes it over by itself.",card_template_missing:"The card template \u201C{name}\u201D is no longer in the plan. The card uses its own settings.",card_plain:"Floor plan only (no furniture)",room_bar:"Room bar",room_bar_hint:"A card per room at the bottom: temperature, open windows, what plays and a light switch. A tap flies into the room. The top then keeps only the floors; the eye leaves the bar in place.",room_bar_none:"No room bar",room_bar_rooms:"Room bar",room_bar_all:"+ favourites",room_bar_hide:"Fold the room bar away",room_bar_on:"On",room_bar_off:"Off",room_bar_light:"Light",room_bar_activate:"Activate",room_bar_lights:"{n} on",room_bar_lights_off:"Switch the room's lights off",room_bar_open:"open",room_bar_playing:"playing",card_room_bar:"Room bar at the bottom",card_room_bar_favorites:"Favourites in the room bar",card_room_bar_favorites_hint:"Scenes, scripts and switches from the favourites (Settings \u2192 Favourites) at the front of the bar.",show_if:"Only show while \u2026",card_stats:"Performance display (frames per second)",card_stats_hint:"To check how smoothly the card runs on the device",packs:"Furniture packs",lib_badge_light:"Lamp: links to a light and switches in 3D",lib_badge_electric:"Electric: links to an entity and a power sensor (switching, pictures, consumption)",lib_badge_hint:"Items with a symbol link to entities: lamps switch, screens show pictures, appliances show their consumption.",pack_error_wrong_instance:"This pack is signed for another Home Assistant installation. The shop account can deliver it for this one.",license_error_invalid_key:"The shop does not know this key. It looks like NP-XXXX-XXXX-XXXX-XXXX.",license_error_activation_limit:"This key is already bound to the allowed number of installations.",license_error_shop_unreachable:"The shop cannot be reached right now. Installed packs keep working.",license_error_not_owned:"This pack is not in this account.",license_error_no_key:"Enter the licence key first.",license_error_wrong_instance:"The shop signed the pack for another installation.",license_error_rate_limit:"The shop is busy right now. Please try again in a minute.",pro_title:"HomeStudio Pro",pro_feature_camera_cockpit:"Camera cockpit: look through the camera, motion trail, camera wall and detection pins (person, vehicle, animal)",pro_name_camera_cockpit:"Camera cockpit",pro_name_weather:"Weather outside",pro_name_screens:"Live screens",ext_tab:"Extensions",offers_kind_pack:"Furniture pack",offers_kind_pro:"Pro add-on",offers_kind_bundle:"Bundle",offers_kind_fun:"Fun pack \xB7 free for customers",offers_dot:"New in the shop",ext_badge_new:"{n} new",ext_badge_ready:"{n} ready",ext_badge_ready_hint:"Packs to install or update \u2013 one click under Extensions",fun_intro:"Free extras just for fun \u2013 for everyone with a customer account. With a connected key they wait among your packs above to install; switch them on and off here.",pet_kind_cat:"\u{1F431} Cat",pet_kind_dog:"\u{1F436} Dog",pet_kind_rabbit:"\u{1F430} Rabbit",pet_fur_orange:"Ginger",pet_fur_tabby:"Tabby",pet_fur_black:"Black",pet_fur_white:"White",pet_fur_grey:"Grey",pet_fur_brown:"Brown",pet_fur_calico:"Calico",pet_fur_golden:"Golden",pet_fur_cream:"Cream",pet_breed_dachshund:"Dachshund",pet_breed_pug:"Pug",pet_breed_terrier:"Terrier",pet_breed_labrador:"Labrador",pet_breed_shepherd:"Shepherd",pet_floor_auto:"Ground floor",print_dot:"New",print_dot_hint:"New for supporters: HomeStudio Print",beta_bar:"Beta \u2013 as a supporter you test this first. Feedback welcome on Discord (#beta-feedback).",manual:"Manual",manual_more:"Learn more",pro_feature_weather:"Weather outside: rain, snow, clouds, sun and moon",pro_feature_screens:"Live screens: the media player's app colour and artwork, picture rules, camera live pictures on screens",pro_feature_energy_pro:"Energy Pro: power-flow lines through the house, living solar modules, glass holograms for the plant and for devices, today's gas and water use \u2013 heat follows as an update",pro_name_sound:"Sound & Cinema",pro_feature_sound:"Sound & Cinema: speakers show cover, title and volume as a glass card, sound rings around playing speakers, multiroom groups as lines, a quick menu with play, pause, track change and volume",pro_feature_auto_pro:'Car Pro: the car in its parking spot shows charge, range, charging, lock and climate from its integration \u2013 a light band in the charge colour, a pin with percent and kilometres, a quick menu with lock, climate and charging, "away" with its location',pro_name_time_travel:"Time travel",pro_name_pool:"Pool Pro",pro_feature_pool:"Pool Pro (module): the water glows in the colour of the pool light and moves while the filter pump runs; the glass card shows water temperature, heat pump with target, pH, chlorine/redox and salt with a traffic light; the cover slides over the water; warnings for pH, chlorine, salt and frost; the pool plant sets itself up at a tap and the water flows visibly through the pipes",pool_pump:"Filter pump",pool_ph:"pH value",pool_shape:"Shape",pool_shape_rect:"Rectangular",pool_shape_round:"Round",pool_shape_oval:"Oval",pool_shape_free:"Free",hint_pool:"Choose a shape and draw the pool \xB7 tap a pool to select it",pool_port_skimmer:"Skimmer",pool_port_drain:"Bottom drain",pool_port_inlet:"Inlet",pool_port_waste:"Waste drain",furn_pool_pump:"Filter pump",furn_pool_filter:"Sand filter",furn_pool_heat_pump:"Heat pump",furn_pool_dosing:"Dosing unit",furn_pool_valve:"Ball valve",valve_filter:"Filter",valve_backwash:"Backwash",valve_rinse:"Rinse",valve_waste:"Waste",valve_recirculate:"Recirculate",valve_closed:"Closed",pro_feature_time_travel:"Time travel: a time slider replays up to 7 days in the house \u2013 lights, doors, windows, blinds, motion, heating, weather and the sun, with event markers. View only, nothing is switched",tt_chip:"Time travel",tt_hint:"Replay up to 7 days in the house (view only, nothing is switched)",tt_badge:"TIME TRAVEL",tt_live:"Live",tt_live_hint:"Back to the present",tt_play:"Play",tt_pause:"Pause",tt_prev:"Previous event",tt_next:"Next event",tt_speed:"Speed: 1 hour in {s}",tt_now:"now",tt_ago:"{d} ago",tt_since:"since {time}",tt_loading:"Loading history \u2026",tt_error:"History not loaded: {error}",tt_retry:"Retry",tt_no_recorder:"Without Home Assistant's recorder there is no history.",tt_restart:"Please restart Home Assistant \u2013 only then does it know time travel.",tt_locked:"Time travel is a Pro add-on.",tt_readonly:"Time travel: view only \u2013 nothing is switched",tt_ev_door:"{name} opened",tt_ev_garage:"{name} opened",tt_ev_lock:"{name} unlocked",tt_ev_alarm:"Alarm: {name}",tt_ev_smoke:"Smoke: {name}",tt_ev_outage:"Power outage",tt_ev_camera:"Camera detects motion: {name}",tt_ev_gas:"Gas: {name}",tt_ev_co:"Carbon monoxide: {name}",tt_ev_water:"Water: {name}",tt_ev_rain:"Window open in the rain: {name}",tt_ev_motion:"Motion at night: {name}",tt_ev_washer:"{name} done",tt_ev_robot_start:"{name} starts",tt_ev_robot_done:"{name} done",card_time_travel:'"Time travel" button',card_time_travel_hint:"A button at the bottom of the card replays the last hours and days (Pro: time travel).",card_room:"Start room",card_room_none:"None (floor or house)",card_walk:"Allow the walk",card_walk_hint:"The button for the walk through the house at eye height",card_tt_range:"Time travel starts",card_tt_range_24h:"24 hours ago",card_tt_range_7d:"a week ago",card_tt_speed:"Replay speed",card_tt_speed_day:"1 day in 6 s",car_charging:"Charging (power, state or switch)",car_climate:"Climate / preheating",car_away:"away",car_charging_short:"charging",car_lock_btn:"Lock",car_unlock_btn:"Unlock",car_unlock_confirm:"Really unlock the car?",car_climate_on:"Climate on",car_climate_off:"Climate off",car_charge_start:"Start charging",car_charge_stop:"Stop charging",car_no_controls:"No switchable entities found on the car (lock, climate, charge switch).",holo_media_playing:"playing",holo_media_paused:"paused",pro_locked:"This feature is a Pro add-on. After the purchase it appears under Extensions \u203A Shop connection and installs from there.",pro_shop:"To the shop",pack_missing_item:"Furniture of a removed pack",pack_error_bad_signature:"The pack was changed or its signature is invalid.",pack_error_unknown_publisher:"This pack is not from a known publisher.",pack_error_unsigned:"The pack is not signed.",pack_error_not_a_pack:"This is not a furniture pack file.",pack_error_invalid_content:"The pack contains invalid furniture: {detail}",pack_error_too_large:"The file is too large.",pack_error_needs_update:"This add-on needs a newer version of HomeStudio. Please update first (Settings \u203A System \u203A Updates), restart Home Assistant, then install again.",license_error_needs_update:"This add-on needs a newer version of HomeStudio. Please update first (Settings \u203A System \u203A Updates), restart Home Assistant, then install again.",hint_furniture:"Tap a room, then pick an item on the right \xB7 drag items, resize them by their corners",flows:"Power flow",flows_hint:"Show or hide glowing lines from the meter to the consumers",holo_title:"Solar & Energy",holo_live:"live",holo_pv_now:"PV now",holo_today:"Today",holo_peak:"Peak",holo_battery:"Battery",holo_grid:"Grid",holo_house:"House",holo_wallbox:"Wallbox",holo_autarky:"Self-sufficiency now",holo_house_now:"House now",furn_name:"Name (optional)",furn_mirror:"Mirror",furn_mirror_hint:"Swap left and right \u2013 the L-sofa the other way round, the cabinet with its door on the other side, the kitchen run mirrored.",furn_plant_card:"Show the plant card (hologram)",furn_plant_card_hint:"Energy Pro: every plant (an inverter with fields of its own) gets a glass card over its field \u2013 power, day curve, battery. Switch it off for this plant here.",furn_cable_to_grid:"Cable ends at the grid point",furn_cable_to_grid_hint:"Energy Pro: this inverter's cable runs to the grid point instead of the meter \u2013 for instance when the inverter and the grid connection are far from the house board.",flow_on:"on",flow_off:"off",hint_opening:"Tap a wall to add a door or window \u2013 choose its kind on the right afterwards",preset_door:"Door",preset_door_double:"Double door",preset_window:"Window",preset_window_double:"Double window",preset_terrace:"Terrace door",preset_terrace_double:"French doors",preset_garage:"Garage door",preset_front:"Front door",opening_style:"Style",sidelight_hinge:"Sidelight on the hinge side",sidelight_width:"Sidelight width (m)",style_auto:"Automatic ({style})",style_interior:"Room door",style_front:"Front door",style_front_glass:"Front door with glass",style_sidelight:"Front door with sidelight",style_sidelights:"Front door with two sidelights",style_glass:"Glass door",style_sliding:"Sliding door",style_passage:"Opening (no door)",style_standard:"Standard",style_bars:"With glazing bars",style_glass_wall:"Glass wall (fixed)",preset_glass_wall:"Glass wall",style_slide:"Sliding (one pane slides in front of the fixed one)",preset_terrace_slide:"Lift-and-slide door",preset_window_slide:"Sliding window",hint_measure:"Tap the starting point, then type the wall lengths with their direction on the right",dir_up:"Up",dir_down:"Down",dir_left:"Left",dir_right:"Right",hint_outdoor:"Drag to draw an outdoor area (lawn, terrace, pool \u2026)",outdoor_draw_type:"Draw:",outdoor_draw_type_hint:"What you draw next: lawn, terrace, path, pool \u2026 The type can still be changed in the form afterwards.",outdoor:"Outdoor area",out_lawn:"Lawn",out_terrace:"Terrace",out_path:"Path",out_driveway:"Driveway",out_bed:"Flower bed",out_hedge:"Hedge",out_fence:"Fence",out_wild:"Wild patch",out_pergola:"Pergola / frame",out_balcony:"Balcony",gate_kind_swing:"Garden gate (one leaf)",gate_kind_double:"Double gate (two leaves)",gate_kind_slide:"Sliding gate",slope_x:"right (+X)",slope_nx:"left (\u2212X)",slope_z:"down (+Z)",slope_nz:"up (\u2212Z)",roof:"Roof",roof_none:"No roof",roof_flat:"Flat roof",roof_gable:"Gable roof",roof_custom:"Roof sections (custom)",roof_sections:"Roof sections",roof_sections_hint:"Each roof section covers a rectangle of the house, e.g. the house, the barn or an extension \u2013 each with its own shape, ridge direction, eave height and pitch. Drag in the plan to draw a new one; tap selects it, dragging moves it, the corners resize it.",roof_sections_start:"Create roof sections from the rooms",roof_sections_regen:"Create again from the rooms",roof_sections_off:"Back to one roof",roof_regen_confirm:"Replace all roof sections with a new proposal from the rooms?",roof_section:"Roof section",roof_section_hint:"Heights count from the ground. A side with a lower eave reaches further down (catslide); pent roofs rise from the first side.",roof_shape_gable:"Gable",roof_shape_hip:"Hip",roof_shape_pent:"Pent",roof_shape_flat:"Flat",roof_shape_halfhip:"Half-hip",roof_shape_pyramid:"Pyramid",roof_shape_mansard:"Mansard",roof_shape_parapet:"Parapet",roof_shape:"Shape",roof_axis_x:"Ridge \u2194",roof_axis_z:"Ridge \u2195",roof_eave:"Eave (m)",roof_pitch_short:"Pitch (\xB0)",roof_pitch_upper:"Upper roof pitch (\xB0)",roof_height:"Height (m)",roof_base:"Top of walls (m)",roof_on_floor:"Sits on floor",roof_on_floor_hint:"Puts the section on this floor's wall tops; base and eaves move along. In the 3D view the roof belongs to this floor.",roof_base_hint:"Below the ceiling height of the floor underneath, that floor's walls end under the roof: knee walls at the eaves, gables up to the ridge, inner walls cut by the slope. Dashed lines in the plan show where 1.5 m and 2 m of headroom remain.",roof_ridge_height:"Ridge height",roof_side_top:"top",roof_side_bottom:"bottom",roof_side_left:"left",roof_side_right:"right",roof_end:"End",roof_end_auto:"as the shape",roof_end_gable:"Gable",roof_end_hint:"How the ridge ends at this end: a gable (an upright wall), a hip or a half-hip \u2013 a hip at one end only, for example.",roof_swap:"Swap sides",roof_turn:"Turn",roof_turn_hint:"Turns this roof part in the plan (clockwise), e.g. for a wing at an angle. Dormers and cross gables on it turn along. 0\xB0 = as before.",roof_open:"Canopy (posts instead of walls, see-through)",roof_open_short:"Canopy",roof_dormer:"Dormer",roof_dormer_hint:"A dormer on this side of the roof: 2 m wide, its front at the eave wall, eaves 1.4 m above the roof's eave, gable roof. Then move it and change its width and heights like any section; the main slope opens under it and the attic wall rises up to the dormer \u2013 a window fits there.",roof_outline:"Take the floor's outline",roof_outline_hint:"A flat roof as a free shape: takes the outline of the shown floor's rooms (L- or Z-shaped too) as one surface without seams. The corners can be dragged afterwards.",roof_points_hint:"Free shape: drag the corners in the plan. Back to the rectangle drops the shape.",roof_rect:"Back to the rectangle",roof_open_hint:"For a terrace roof or a carport: posts and beams carry the roof instead of walls, and it is see-through. Where the canopy meets the house wall, it rests on the wall.",roof_swap_hint:"Turns the roof round: the two sides swap eave and pitch, a pent roof rises the other way.",roof_pitch:"Roof pitch (\xB0)",roof_overhang:"Roof overhang (m)",roof_overhang_sides:"Overhang per side",roof_overhang_sides_hint:"Set the roof overhang for each side yourself. Off: automatic \u2013 no overhang where the section meets a taller part of the house.",roof_ridge:"Ridge",roof_ridge_long:"Along the long side",roof_ridge_short:"Along the short side (e.g. terraced house)",device:"Device",lamp_mount:"Lamp",lamp_ceiling:"Ceiling light",lamp_floor:"Floor lamp",lamp_table:"Table lamp",lamp_wall:"Wall light",marker_height:"Marker height (m)",height_auto:"Automatic height",panel_more:"More devices of the area ({n})",panel_less:"Show less",fps:"FPS",controls_side:"Where the floor pictures, star, search and eye sit",controls_left:"Controls on the left",controls_right:"Controls on the right",keep_view:"Keep view",angle_lock:"3D lock",angle_lock_hint:"The angle stays fixed: a drag moves the view, zooming still works \u2013 nobody turns the house by accident.",keep_view_hint:"Switching between the house and the floors keeps the camera where it is \u2013 only its height follows.",fps_title:"Performance display (frames per second)",hint_garage:"Tap a wall to add a garage door",opening_garage:"Garage door",hint_door:"Tap a wall to add a door",hint_window:"Tap a wall to add a window",opening_door:"Door",opening_window:"Window",opening_type:"Type",opening_position:"Centre from corner (m)",sill:"Sill height (m)",surround_err_busy:"The map servers are busy right now. Please try again in a few minutes.",surround_err_empty:"The map has no houses or streets for this place yet.",sill_board_auto:"automatic",sill_board_none:"none",sill_board_inside:"inside only",sill_board_outside:"outside only",opening_height:"Height (m)",blind_side:"Blind sits",sensor_kind_contact:"Window contact (open/closed)",sensor_kind_handle:"Handle sensor (open/tilted/closed)",sensor_kind_contact_tilt:"Contact + tilt sensor",handle_main:"Handle sensor main leaf",entity_auto:"Automatic ({name})",opening_hint:`Sensor type: window contact (reports open/closed), handle sensor (reports open, tilted and closed \u2013 e.g. a Homematic window handle) or contact + tilt sensor (a second sensor that only reports tilted). Automatic uses the blinds and contacts of the room's area. Position sensor: an entity reporting the blind's position while it moves (e.g. a Homematic "level", 0\u2013100 % or 0\u20131, open = high) \u2013 the blind then moves live in 3D.`,furniture:"Furniture",lib_room_living:"Living",lib_room_dining:"Dining",lib_room_kitchen:"Kitchen",lib_room_bedroom:"Bedroom",lib_room_kids:"Kids",lib_room_bath:"Bathroom",lib_room_office:"Office",lib_room_hall:"Hall",lib_room_utility:"Utility",lib_room_garage:"Garage",lib_room_garden:"Garden",lib_room_hobby:"Hobby & fitness",lib_kind_sofa:"Sofas",lib_kind_seating:"Seating",lib_kind_table:"Tables",lib_kind_storage:"Cabinets & shelves",lib_kind_bed:"Beds",lib_kind_kitchen:"Kitchen",lib_kind_appliance:"Appliances",lib_kind_bath:"Bathroom",lib_kind_lamp:"Lights",lib_kind_media:"TV & audio",lib_kind_office:"Office",lib_kind_tech:"Tech & smart home",lib_kind_heating:"Heating & climate",lib_kind_energy:"Energy",lib_kind_household:"Household",lib_kind_deco:"Decoration",lib_kind_plant:"Plants",lib_kind_outdoor:"Garden & outdoors",lib_kind_kids:"Kids",lib_kind_sport:"Fitness",lib_kind_pets:"Pets",lib_kind_vehicle:"Vehicles",lib_kind_stairs:"Stairs & railings",lib_kind_architecture:"Architecture",rotation:"Rotation (\xB0)",furn_sofa:"Sofa",furn_sofa_l:"Corner sofa (L-shaped)",furn_sofa_u:"U-shaped sofa",furn_armchair:"Armchair",furn_table:"Table",furn_chair:"Chair",furn_bed:"Bed",furn_nightstand:"Nightstand",furn_wardrobe:"Wardrobe",furn_shelf:"Shelf",furn_kitchen:"Kitchen unit",furn_worktop:"Worktop",furn_fridge:"Fridge",furn_fridge_smart:"Smart fridge (side by side)",furn_door_left:"Door sensor left (freezer side)",furn_door_right:"Door sensor right (fridge side)",furn_stove:"Stove",furn_sink:"Sink",furn_bathtub:"Bathtub",furn_shower:"Shower",furn_wc:"WC",furn_washbasin:"Washbasin",furn_desk:"Desk",furn_tv_board:"TV board",furn_plant:"Plant",furn_rug:"Rug",furn_stairs:"Stairs",furn_stairs_u:"U-stair with landing",furn_stairwell:"Floor opening",hint_wall:"Drag to draw a single wall (partition, half wall) \xB7 Shift keeps it straight \xB7 Alt without snapping",wall_heights:"Wall heights",style_group_custom:"Own styles",style_new:"Make an own style from it",style_own_suffix:"(own)",style_delete:"Delete style",style_name:"Name",style_builtin_hint:"A ready style. To adjust it, \u201CMake an own style from it\u201D \u2013 then every setting is there, and your style is in every style list.",style_show_beside:"Show in \u201C3D beside\u201D",style_natural:"Real materials (wood, tiles, wall colours)",style_dark:"Dark style \u2013 lines glow",style_line:"Lines",style_surface_dark:"Surfaces dark",style_surface_light:"Surfaces light",style_hue:"Share of colour",style_lift:"Base brightness",style_contrast:"Contrast",style_signal:"Active devices in colour",style_sun:"Light by direction",style_ao:"Room corners",style_shadows:"Contact shadows under furniture",style_floors:"Floor structure",style_cut:"Dark cut edges",style_dim:"Evening mood",style_bg_top:"Background top",style_bg_bottom:"Background bottom",style_times:"Times of day (house plan)",wall_exterior_short:"exterior wall",hint_hole:"Drag to draw a floor opening (stairwell, gallery)",hint_roof:"Drag to draw a roof section \xB7 tap selects \xB7 drag moves \xB7 corners resize",hint_energy:"Tap a solar field to select it \xB7 drag to move it, also onto another roof face \xB7 new fields with + Solar field on the right",furn_parking:"Parking spot",furn_group_vehicles:"Parking",furn_lamp_ceiling:"Ceiling light",furn_lamp_downlight:"Downlight",furn_lamp_spot:"Surface spot",furn_lamp_panel:"LED panel",furn_lamp_uplight:"Floor uplight",furn_lamp_bollard:"Path light",furn_lamp_garden:"Garden spot",furn_radiator:"Radiator",furn_robot_vacuum:"Robot vacuum",furn_entity_vacuum:"Robot vacuum",furn_robot_room:"Current room (sensor)",furn_lamp_pendant:"Pendant light",furn_lamp_floor:"Floor lamp",furn_lamp_table:"Table lamp",furn_lamp_wall:"Wall light",furn_led_strip:"LED strip",furn_group_lights:"Lights",furn_entity_light:"Light or switch",furn_color_entity:"Colour and brightness from (optional)",furn_color_entity_hint:"For lights that a relay (Shelly, switch actuator) turns on and off while the bulb itself knows its colour and brightness: on/off comes from the switch above, colour and brightness from this entity.",furn_entity_climate:"Heating (thermostat)",lamp_hint:"Tap the lamp in 3D to switch it, long press for the quick menu. Switches work too (e.g. a relay for the ceiling light) \u2013 the lamp shines while it is on. Table lamps stand on the furniture below them.",lamp_hint_pendant:"Height = drop below the ceiling. Tap in 3D to switch, long press for details.",theme:"Look",version_hint:"Installed version of HomeStudio \u2013 the frontend; the integration in Home Assistant reports {backend}",accent:"Accent colour",accent_hint:"An accent colour of your own: lines and glowing edges in the neon look, buttons and pins \u2013 \u21BA brings the neon cyan back",accent_reset:"Back to cyan",theme_neon:"Neon",theme_blueprint:"Blueprint",theme_day:"Day",theme_auto:"Auto (Day/Neon by the sun)",style:"Style",style_neon:"Neon",style_blueprint:"Blueprint",style_day:"Day",style_focus:"Night / Focus",style_synth:"Synthwave",style_cozy:"Homely",style_evening:"Homely evening",style_winter:"Winter evening",style_model:"Architect's model",style_pastel:"Pastel",style_warm:"Warm / Wood & paper",style_house:"House plan (day / evening / night)",style_group_neon:"Neon & classic",style_group_homely:"Homely \u2013 real materials",style_group_designed:"Designed",style_group_auto:"Automatic",style_set:"Style \u201C{name}\u201D is on.",style_reset:"Style back to the setting.",style_none:"\u2013 none \u2013",style_day_label:"By day",style_evening_label:"In the evening",style_night_label:"At night",style_switch:"Switch",style_switch_sun:"by the sun",style_switch_time:"by the clock",style_morning_at:"Day from",style_evening_at:"Evening from",style_night_at:"Night from",style_switch_hint:"By the sun: day while the sun is up, then evening until \u201CNight from\u201D. By the clock: the three times.",style_entity:"Style from a helper entity",style_entity_hint:"An input_select or input_text whose state names a style (e.g. \u201CHomely\u201D). While it names one, that style applies \u2013 automations can switch it.",theme_evening:"Style in the evening",theme_night:"Style at night",theme_schedule_hint:"Empty = the same style all day. It switches as set in the house plan (by the sun or the clock).",persons:"People",locate:"Locating",persons_figure:"Figure",persons_pin:"Pin",persons_off:"off",furnish:"Furnish",mount_height:"Height above the floor (m)",size_w:"Width (m)",size_d:"Depth (m)",size_h:"Height (m)",furnish_hint:"Drag furniture, lamps and devices \xB7 furniture snaps to walls \xB7 tap one to turn it, set its height and mount",done:"Done",heatmap:"Heatmap",heat_off:"Normal",heat_short_temperature:"Temp.",heat_short_humidity:"Humidity",heat_short_co2:"CO\u2082",heat_short_values:"Values",heat_temperature:"Temperature",heat_humidity:"Humidity",heat_co2:"CO\u2082",heat_values:"Values at the room names",heat_none_found:"No matching sensors in the rooms' areas.",markers:"Markers",markers_none:"None",markers_important:"Important",markers_all:"All",markers_room:"In the room",pin_size:"Symbol size",pin_size_small:"Small",pin_size_normal:"Normal",pin_size_large:"Large",furn_stool:"Stool",furn_coffee_table:"Coffee table",furn_tv_wall:"TV (wall)",furn_ac_unit:"Air conditioner (wall)",furn_awning:"Awning",furn_group_outdoor:"Terrace & balcony",bin_out:"Put out (helper)",bin_out_done:"put out \u2713",bin_out_mark:"Mark as put out",bin_next_only:"Label only the next pickup",bin_days:"Show tags only \u2026 days before",hh_service2:"{name}: {what} due",bin_none:"No pickup in sight",hh_title:"Today in the household",heat_sensor:"Heating (sensor)",heat_sensor_hint:'When the thermostat does not say whether it heats (Tuya valves report a "work state"), pick that sensor here: on/opened/heating or an opening above 0 % makes the radiator glow.',door_lock_btn:"Lock",door_unlock_btn:"Unlock",door_lock_confirm:"Really lock {name}?",door_unlock_confirm:"Really unlock {name}?",clock:"Clock",clock_off:"Off",clock_tl:"\u2196 clock",clock_tr:"\u2197 clock",clock_bl:"\u2199 clock",clock_br:"\u2198 clock",hh_left:"{t} left",hh_done:"Done!",hh_finished:"{name} is done",hh_thirsty:"Thirsty",hh_plant:"{name} needs water",hh_service:"{name}: service due",hh_fridge_open:"{name} is open",alert_fridge_door:"Fridge open: {name}",alert_short_fridge_door:"Fridge open",card_household:"Today in the household",card_household_hint:"Household Pro: glass card with bins, post, finished appliances, thirsty plants and service due",furn_waste_bin:"Waste bin",furn_mailbox:"Mailbox",furn_neon_sign:"Neon sign",sign_color:"Colour of the tubes",furn_wifi_ap:"Wi-Fi access point",furn_water_heater:"Water heater",wifi_ap_std:"On the ceiling",wifi_ap_wall:"On the wall",water_heater_std:"Standing tank",water_heater_wall:"Slim tank on the wall",ap_clients:"{n} clients",ap_offline:"Offline",pin_standby:"Standby",furn_lamp_fan:"Ceiling fan with light",furn_wall_switch:"Light switch",furn_wall_socket:"Socket",furn_group_switches:"Home technology",wv_cat_switches:"Switches",furn_group_household:"Household",bin_shape_bin120:"Wheelie bin 120 l",bin_shape_bin240:"Wheelie bin 240 l",bin_shape_bin1100:"Container 1100 l",bin_shape_multi:"Multi-compartment bin",bin_shape_bag:"Bag",bin_shape_caddy:"Caddy / pail",bin_shape_underground:"Underground container",bin_kind:"Waste",bin_kind_rest:"General waste",bin_kind_bio:"Food / organic",bin_kind_paper:"Paper",bin_kind_plastic:"Packaging / plastic",bin_kind_glass:"Glass",bin_kind_garden:"Garden waste",bin_kind_recycling:"Recycling",bin_kind_other:"Other",bin_color:"Colour",bin_lid:"Lid",bin_source:"Waste calendar or sensor",bin_match:"Word in the calendar (empty: by its waste)",bin_today:"Today",bin_tomorrow:"Tomorrow",bin_in_days:"in {n} days",mailbox_shape_wall:"Wall mailbox",mailbox_shape_pole:"Mailbox on a post (with flag)",mailbox_shape_pillar:"Post box with newspaper holder",mailbox_shape_parcel:"Parcel box",mailbox_shape_bank:"Mailbox bank",mailbox_door:"Sensor of the emptying door (optional)",mailbox_post:"Post",pro_feature_household:'Household Pro: bins glow the evening before their pickup (waste calendar or sensor), the mailbox while post is in it, plants when thirsty; washer, dryer and dishwasher show their time left and "Done!"; filters and consumables due glow yellow; open fridge doors warn; glass card "Today in the household"; plus the smart fridge (side-by-side, doors with sensors)',pro_name_frames:"Digital Picture Frames",pro_feature_frames:"Digital Picture Frames: frames on the wall show a slideshow, the calendar, a pin board, lists or a camera picture \u2013 a tap opens it large",curtain_side_both:"both sides",curtain_side_left:"left (seen from the front)",curtain_side_right:"right (seen from the front)",awning_pitch:"Fall (\xB0)",awning_valance:"Valance (fabric edge at the front)",awning_kind_arm:"Folding-arm awning (terrace)",awning_kind_drop:"Drop-arm awning (balcony, window)",awning_kind_vertical:"Vertical screen / ZIP (window, balcony)",awning_kind_pergola:"Pergola / conservatory awning",awning_kind_side:"Side awning (privacy screen)",awning_kind_arm_hint:"The classic over a terrace: folding arms push the fabric out with a slight fall. Depth = projection.",awning_kind_drop_hint:"The arms swing out and down from the wall, the fabric stretches at a slant in front. Depth = arm length, fall = how far the arms go below the horizontal.",awning_kind_vertical_hint:"The fabric runs straight down in side rails to the floor \u2013 in front of a window, a balcony railing or the front of a pergola. Height above the floor = the box's underside.",awning_kind_pergola_hint:"A fixed frame with posts at the front; the fabric runs out on top of its rails. Depth = to the posts, fall = the roof's slope.",awning_kind_side_hint:"A post with the rolled fabric on the left, the fabric pulls out sideways to the right up to the other post. Width = how far it pulls out, height above the floor = the fabric's height.",furn_glow_color:"Fixed colour in 3D",furn_glow_color_hint:"The lamp always glows in this colour in the plan, whatever colour the light reports \u2013 on/off and brightness still come from the light.",furn_only_color:"Glow only while the light shows this colour",furn_only_color_pick:"Colour",furn_only_color_hint:`The lamp only glows while the light shows about this colour \u2013 e.g. yellow for "water" at the washbasin. The same light's other colours stay dark here.`,furn_run_w:"Running from (watts)",furn_run_w_hint:"From how many watts at the power sensor the appliance counts as running and glows (empty: 10 W). For appliances behind a smart plug that draw a few watts on standby, e.g. 100.",furn_sideboard:"Sideboard",furn_table_round:"Round table",furn_bench:"Bench",furn_corner_bench:"Corner bench",furn_bar_stool:"Bar stool",furn_kitchen_wall:"Wall cabinet",furn_kitchen_tall:"Tall unit with oven",furn_island:"Kitchen island",furn_dishwasher:"Dishwasher",furn_bunk_bed:"Bunk bed",furn_dresser:"Chest of drawers",furn_washer:"Washing machine",furn_dryer:"Dryer",furn_office_chair:"Office chair",furn_tall_cabinet:"Tall cabinet",furn_coat_rack:"Coat rack",furn_group_living:"Living",furn_group_dining:"Dining",furn_group_energy:"Energy & solar",solar_pro_soon:"coming soon",wallbox_charging:"charging",wallbox_plugged:"plugged in",furn_soc:"State of charge (%)",furn_export:"Export power (W, separate sensor, optional)",furn_export_hint:"If your meter reports import and export in two sensors (e.g. Growatt, Tibber Pulse), take the import sensor as power above and the export sensor here. A signed sensor does not need this.",furn_charge:"Charging power (W, separate sensor, optional)",furn_charge_hint:"If your battery reports charging and discharging in two sensors (e.g. Anker Solix), take the discharging sensor as power above and the charging sensor here. A signed sensor does not need this.",furn_wallbox_status:"Status (charging, plugged in)",roof_only_note:"\u{1F3E0} Roof: only roof sections and roof windows can be moved here; rooms and furniture are locked.",roof_windows:"Roof windows",roof_window:"Roof window",roof_windows_hint:"Roof windows lie in the roof face, with a blind and contacts like windows. Drag them in the plan, also onto another roof face.",roof_window_tilt:"Tilt contact",roof_window_name:"Name (optional)",roof_window_motor:"Window motor (cover, optional)",roof_window_float:"Show over the room without the roof",roof_window_float_hint:"When the roof fades out as you zoom in on a floor or a room, the window stays where it is over the room \u2013 open, tilted, with its blind. This works over rooms of the floor the roof sits on; where the slope reaches down over a lower floor, the windows stay in the roof. Off: it shows in the roof only.",roof_window_motor_hint:"A window motor (Velux, Roto, Fakro) reports its position as a cover: the sash opens in 3D as far as the motor stands. A contact or tilt contact still works without a motor.",roof_window_hint:"Open, the sash swings out, hinged at the top; tilted, a little; and the frame glows warm; the blind comes down over the glass from the top. In a roof section the window cuts a hole into the slope, so the attic looks out through it.",solar_align_left:"Left",solar_align_center:"Centre",solar_align_right:"Right",compass_n:"north",compass_ne:"north-east",compass_e:"east",compass_se:"south-east",compass_s:"south",compass_sw:"south-west",compass_w:"west",compass_nw:"north-west",furn_meter:"Electricity meter",furn_grid_point:"Grid connection",furn_model:"Model",inverter_std:"Standard (wall unit with display)",inverter_slim:"Slim and tall (light strip)",inverter_hybrid:"Hybrid (round dial, fans)",battery_std:"Tower (stacked modules)",battery_wall:"Wall battery (flat, hanging)",battery_cube:"Compact (balcony battery)",furn_inverter:"Solar inverter",furn_home_battery:"Home battery",furn_wallbox:"Wallbox",furn_group_kitchen:"Kitchen",furn_group_sleeping:"Sleeping",furn_group_bath:"Bath & laundry",furn_group_work:"Work & other",furn_entity:"Device (switch, plug \u2026)",furn_state_entity:"State from (optional)",furn_state_entity2:"Second state (the other half)",furn_state_split:"Halves",furn_state_left_right:"Left / right",furn_state_top_bottom:"Bottom / top (bunk bed)",furn_state_hint:"The item glows while the entity reports on, occupied or home \u2013 a bed with an occupancy mat, an armchair, the sauna. Two entities light the halves: left and right, bottom and top for a bunk bed.",furn_entity_tv:"TV (media player or smart plug)",fix:"Fix",lock_plan:"\u{1F512} Floor plan",start_view:"Start view",start_view_hint:"The 3D view, the card and the kiosk open the house with this view, e.g. from the garden side. Turn, zoom and move the house in the 3D pane on the right until it fits, then remember it.",start_view_card:"If a card should open with a different view, put this line into its YAML configuration.",start_view_set:"Remember the current 3D view as the start",start_view_reset:"Default",start_view_saved:"An own start view is saved.",climate:"Room climate",opening_mark:"Highlight in 3D",opening_mark_open:"When open",opening_mark_closed:"When closed (e.g. WC)",opening_mark_hint:"A highlighted window or door glows warm. \u201CWhen closed\u201D needs a contact; without a sensor nothing is highlighted.",marker_show_always:"Always show",marker_show_active:"Only while active",marker_show_no_power:"Without watts",marker_show_never:"Hide",card_marker_names:"Own names at the markers",card_marker_names_hint:"Every device with an own name shows it small under its marker \u2013 three thermometers in the garden stay apart.",card_view_only:"View only",card_view_only_hint:"The card shows everything but switches nothing: a touch on a wall tablet cannot turn anything on or off by accident.",furn_power:"Power sensor (W)",furn_meter_reading:"Meter reading (m\xB3 or litres)",furn_holo:"Hologram over the device (Energy Pro)",furn_holo_hint:"A glass card over the device with its power now, today's consumption and the day curve \u2013 in the house and the floor view. Needs a power sensor.",holo_dev_now:"now",furn_links_hint:"With a power sensor the item shows its watts and gets an energy cable.",furn_links_hint_tv:"The screen glows while the TV is on, in the colour of the app (Netflix, YouTube \u2026); the label shows the app or title.",floor_lights:"{n} lights on",now_title:"What's going on?",now_open_one:"1 window or door open",now_open:"{n} windows and doors open",now_tilted:"tilted",now_unlocked_one:"1 door not locked",now_unlocked:"{n} doors not locked",now_home:"At home",now_away:"Away",now_nobody:"Nobody at home",now_lights_one:"1 light on",now_lights:"{n} lights on",now_battery:"Battery",now_car_away:"away",now_calm:"All is well",now_calm_away:"You are away \u2013 all is well at home",now_calm_detail:"No warning, nothing open, nothing to do.",now_try:"New for phones: \u201CWhat's going on?\u201D \u2013 your home at a glance.",now_try_yes:"Try it",now_try_no:"No thanks",now_lights_off:"All off",now_lock:"Lock",now_check:"House check",now_check_hint:"Before leaving or going to bed: look at everything open or switched on, one after another, and switch it off.",now_next:"Next",now_done:"Done",now_check_done:"House check done",now_check_nothing:"All shut, all off.",now_window_hint:"shut it by hand",now_all_lights_off:"All {n} lights off",nav_now:"Now",nav_rooms:"Rooms",nav_covers:"Blinds",nav_more:"More",nav_whole_floor:"Whole floor",nav_all_up:"All up",nav_all_down:"All down",nav_house:"Whole house",nav_solo:"Room on its own",nav_solo_hint:"A room you jump into stands alone in the picture, without the rest of the house.",nav_off:"Phone view off",now_setting:"Phone view",now_setting_hint:"The house without its header, and a bar at the bottom: Now (what is going on, with \u201CAll off\u201D and the house check), the rooms by floor, the blinds and More.",floor_open:"{n} open",floor_persons:"{n} people",energy_consumption:"Consumption",energy_grid_import:"Grid import",energy_grid_export:"Export",energy_solar:"Solar",energy_battery:"Battery",energy_tariff:"Tariff",energy:"Energy",holo_gas:"Gas",holo_water:"Water",holo_today_short:"today",tool_meter:"Meter",hint_meter:"Tap the spot of the meter",presence:"Presence"},bf=["fr","es","nl","it","hu","da","sv","nb","nn","fi","cs","pl","ro","sl","sk","zh","pt","tr"],oo=new Map,Xr=new Map;function Jr(o){let e=(o??navigator.language).toLowerCase(),t=e.startsWith("no")?"nb":e.slice(0,2);return bf.includes(t)?t:null}function gn(o){let e=Jr(o);return!e||oo.has(e)}function ri(o){let e=Jr(o);if(!e||oo.has(e))return Promise.resolve();let t=Xr.get(e);if(!t){let n=new URL(`./lang/${e}.json?v=6db3657b7cda`,import.meta.url).href;t=fetch(n).then(i=>i.ok?i.json():{}).then(i=>{oo.set(e,i&&typeof i=="object"?i:{})}).catch(()=>{oo.set(e,{})}).finally(()=>Xr.delete(e)),Xr.set(e,t)}return t}var ii={de:{},en:{}};function P(o,e,t={}){let n=o?.language??navigator.language,i=n.startsWith("de")?null:Jr(n),r=ff,s=gf,a=i?oo.get(i):void 0,d=(n.startsWith("de")?r[e]??ii.de[e]:a?a[e]:s[e]??ii.en[e])??s[e]??ii.en[e]??r[e]??ii.de[e]??e;for(let[c,h]of Object.entries(t))d=d.replace(`{${c}}`,String(h));return d}function re(o,e,t=2){return e.toLocaleString(o?.language??void 0,{maximumFractionDigits:t})}globalThis.__homeStudioI18n={EXTRA_LANGUAGES:bf,languageCode:Jr,languageReady:gn,loadLanguage:ri,addTexts:(de,en)=>{Object.assign(ii.de,de);Object.assign(ii.en,en)},translate:P,formatNumber:re};var _f={light:"light",switch:"switch",input_boolean:"switch",fan:"fan",cover:"cover",climate:"climate",media_player:"media",lock:"lock",sensor:"sensor",binary_sensor:"binary",camera:"camera",scene:"scene",script:"script"},vf=new Set(["temperature","humidity","power","carbon_dioxide","energy","gas","water","volume","volume_storage","volume_flow_rate","illuminance","pressure","atmospheric_pressure","pm1","pm25","pm10","volatile_organic_compounds","volatile_organic_compounds_parts","carbon_monoxide","nitrogen_dioxide","moisture","sound_pressure","ph","conductivity"]),wf=new Set(["m\xB3","m3","L","l","kWh","Wh","MWh","lx","mV","mg/L","mg/l","ppm","\xB5S/cm","\u03BCS/cm","mS/cm"]),yf=new Set(["door","window","opening","garage_door","motion","occupancy","presence","smoke","moisture","gas","carbon_monoxide"]),si=["light","cover","climate","media","switch","fan","lock","binary","sensor","camera","scene","script"],Qd=new Set(["light","switch","fan"]);function Xd(o){return o.slice(0,o.indexOf("."))}function B(o){return _f[Xd(o)]??null}function Vd(o){return o!==null&&o!=="scene"&&o!=="script"}var xf=new Set(["shutter","garage","gate","door","curtain","awning","window","shade"]);function ai(o){return!o||!(((o.attributes.supported_features??0)|0)&48)?!1:typeof o.attributes.current_tilt_position=="number"||!xf.has(String(o.attributes.device_class??""))}function ts(o,e){let t=(o?.attributes.supported_features??0)|0;return t!==0&&!(t&3)&&(t&176)!==0?e==="stop"?{service:"stop_cover_tilt",data:{}}:t&(e==="open"?16:32)?{service:e==="open"?"open_cover_tilt":"close_cover_tilt",data:{}}:{service:"set_cover_tilt_position",data:{tilt_position:e==="open"?100:0}}:{service:e==="open"?"open_cover":e==="close"?"close_cover":"stop_cover",data:{}}}function li(o,e,t){let n=new Map;for(let i of e){let r=ts(o.states[i],t),s=`${r.service}|${JSON.stringify(r.data)}`,a=n.get(s)??{...r,ids:[]};a.ids.push(i),n.set(s,a)}return[...n.values()].map(i=>({service:i.service,data:{...i.data,entity_id:i.ids}}))}function kf(o,e){let t=new Set,n=e;for(;n&&!t.has(n);){t.add(n);let i=o.devices?.[n];if(!i)return null;if(i.area_id)return i.area_id;n=i.parent_device_id}return null}function Ce(o,e){let t=o.entities?.[e];return t?t.area_id?t.area_id:kf(o,t.device_id):null}function di(o,e){let t=o.entities?.[e];return!!t&&(!!t.hidden||!!t.hidden_by||!!t.disabled_by)}function Kd(o,e){let t=B(e);if(!t)return!1;let n=o.entities?.[e];if(di(o,e)||n?.entity_category)return!1;let i=o.states[e];if(!i)return!1;let r=i.attributes.device_class,s=String(i.attributes.unit_of_measurement??"");return t==="sensor"?r?vf.has(r)||r==="voltage"&&s==="mV":wf.has(s):t==="binary"?r?yf.has(r):!!n?.area_id:!0}var $f=new Set(["battery","signal_strength","timestamp","date","duration","data_rate","data_size","frequency","enum"]);function Ud(o,e){if(B(e)!=="sensor")return!1;let t=o.entities?.[e];if(di(o,e)||t?.entity_category)return!1;let n=o.states[e];return!n||!n.attributes.unit_of_measurement||$f.has(String(n.attributes.device_class??""))?!1:Number.isFinite(Number(n.state))||Q(n)}var es=null;function ro(o){let e=es;if(e&&e.entities===o.entities&&e.devices===o.devices&&(e.states===o.states||(e.states=o.states,Object.keys(o.states).length===e.stateCount)))return e;let t=new Map,n=new Map,i=[],r=new Map,s=new Map;for(let l of Object.keys(o.entities??{})){let d=o.entities[l],c=d.device_id;c&&d.area_id&&(s.get(c)??s.set(c,new Set).get(c)).add(d.area_id),c&&ds(o,l)&&(n.get(c)??n.set(c,[]).get(c)).push(l),c&&!di(o,l)&&!d.entity_category&&(r.get(c)??r.set(c,new Set).get(c)).add(Xd(l));let h=Kd(o,l),p=Ce(o,l);if(!p){(h||Ud(o,l))&&Vd(B(l))&&i.push(l);continue}h&&(t.get(p)??t.set(p,[]).get(p)).push(l)}if(o.entities)for(let l of Object.keys(o.states))o.entities[l]||(Kd(o,l)||Ud(o,l))&&Vd(B(l))&&i.push(l);i.sort((l,d)=>si.indexOf(B(l))-si.indexOf(B(d))||U(o,l).localeCompare(U(o,d)));for(let[l,d]of t){let c=o.areas?.[l]?.name;d.sort((h,p)=>{let u=si.indexOf(B(h)),b=si.indexOf(B(p));return u-b||U(o,h,c).localeCompare(U(o,p,c))})}let a=new Set([...s].filter(([,l])=>l.size>1).map(([l])=>l));return es={entities:o.entities,devices:o.devices,states:o.states,stateCount:Object.keys(o.states).length,areas:t,power:n,unassigned:i,domains:r,hubs:a},es}function ye(o,e){return!e||!o.entities?[]:ro(o).areas.get(e)??[]}var Sf={temperature:"temperature",humidity:"humidity",co2:"carbon_dioxide"},Mf=new Set(["climate","water_heater","switch","button","camera","media_player","vacuum","light","fan","lawn_mower"]),If=/((^|[^a-z])soll|set[ _-]?point|target|ziel[ _-]?temp|vorlauf|r(ü|ue)cklauf|flow|return|d(ü|ue)se|nozzle|hotend|extruder|druckbett|heatbed|(^|[^a-z])bed($|[^a-z])|chamber|cpu|gpu|chip|soc|akku|batter|wasser|water|kessel|boiler|au(ß|ss)en|outdoor|outside|abgas|exhaust|sole|brine|verdampfer|kondensat|verdichter|compressor|motor|k(ü|ue)hl|freezer|fridge|gefrier)/i;function Ef(o,e){let t=o.entities?.[e]?.device_id,n=t&&!ro(o).hubs.has(t)?ro(o).domains.get(t):void 0;return n&&[...n].some(i=>Mf.has(i))?!1:!If.test(`${e} ${o.states[e]?.attributes.friendly_name??""}`)}function ns(o,e,t,n){let i=t.climate?.[n];if(i==="none")return[];if(i)return o.states[i]?[i]:[];let r=Sf[n],s=(u,b)=>K([u,b],t.points),a=e?.placements.filter(u=>u.entity_id.startsWith("sensor."))??[],l=a.filter(u=>s(u.x,u.z)).map(u=>u.entity_id),d=new Set(a.filter(u=>!s(u.x,u.z)).map(u=>u.entity_id)),c=[...new Set([...ye(o,t.area_id).filter(u=>!d.has(u)),...l])],h=c.filter(u=>u.startsWith("sensor.")&&o.states[u]?.attributes.device_class===r&&(t.outdoor||Ef(o,u)));if(h.length)return h;let p=Jd[n];return p?c.filter(u=>u.startsWith("climate.")&&typeof o.states[u]?.attributes[p]=="number"):[]}var Jd={temperature:"current_temperature",humidity:"current_humidity"};function Pf(o,e,t){let n=o.states[e];if(e.startsWith("climate.")){let r=Jd[t],s=r?Number(n?.attributes[r]):Number.NaN;return t==="temperature"?Gd(s,Ve(o)):s}let i=Number(n?.state);return t==="temperature"?Gd(i,n?.attributes.unit_of_measurement):i}function Ve(o){return o.config?.unit_system?.temperature==="\xB0F"?"\xB0F":"\xB0C"}function Gd(o,e){return e==="\xB0F"?(o-32)*5/9:e==="K"?o-273.15:o}function St(o,e){return Ve(o)==="\xB0F"?e*9/5+32:e}function Ke(o,e,t,n){let i=ns(o,e,t,n).map(r=>Pf(o,r,n)).filter(r=>Number.isFinite(r));return i.length?i.reduce((r,s)=>r+s,0)/i.length:null}function Tf(o,e){return!!o.entities&&ro(o).hubs.has(e)}function zf(o,e){return o.entities?ro(o).power.get(e)??[]:[]}function U(o,e,t,n=!1){let i=o.states[e],r=o.entities?.[e],s=i?.attributes.friendly_name??r?.name??e;if(n&&r?.name&&r.device_id){let a=o.devices?.[r.device_id],l=(a?.name_by_user||a?.name||"").trim();l&&s.toLowerCase()===`${l} ${r.name}`.toLowerCase()&&(s=r.name)}if(t&&s.length>t.length+1&&s.toLowerCase().startsWith(t.toLowerCase()+" ")){let a=s.slice(t.length+1);return a.charAt(0).toUpperCase()+a.slice(1)}return s}function os(o,e){if(!e||e==="none")return null;let t=o.states[e];if(!t||Q(t))return null;let n=t.state.toLowerCase();if(["on","open","opened","heating","heat","true","active","running"].includes(n))return!0;if(["off","closed","idle","false","inactive","standby"].includes(n))return!1;let i=Number(n);return Number.isFinite(i)?i>0:null}function ec(o){let e=o.toLowerCase().trim().replace(/[\s-]+/g,"_"),t=/(^|_)(not|no|nicht|kein|keine|un|dis)_?(charging|charge|connected|plugged|verbunden|angesteckt)/.test(e),n=/charger_free|^available$|^idle$|frei|abgesteckt|no_car|kein_fahrzeug/.test(e),i=!t&&!/ready_to_charge|charger_|complete|finish|charged|fertig|beendet|voll$|full/.test(e)&&/(^|_)(charging|charge|laden|lädt|ladend|lade)($|_)/.test(e),r=i||!t&&!n&&/connect|plug|ready|insert|angesteckt|verbunden|wait|paused|suspend|preparing|complete|finish|charged|fertig|full|voll/.test(e);return{charging:i,plugged:r}}function Q(o){return!o||o.state==="unavailable"||o.state==="unknown"}var Af=new Set(["run","cooking","running","printing","prepare","preparing","slicing","heating","busy","working","active","washing","rinsing","spinning","drying","cleaning","in_progress","in progress","on"]);function is(o){return!!o&&o.entity_id.startsWith("sensor.")&&o.attributes.device_class==="enum"}function rs(o){return o?o==="cleaning"||/clean|sweep|mop/.test(o.toLowerCase()):!1}function Re(o){if(!o)return!1;if(o.entity_id.startsWith("vacuum."))return rs(o.state)||o.state==="returning";switch(B(o.entity_id)){case"light":case"switch":case"fan":case"binary":return o.state==="on";case"cover":return o.state==="open"||o.state==="opening";case"climate":return o.attributes.hvac_action==="heating"||o.attributes.hvac_action==="cooling";case"media":return o.state==="playing";case"lock":return o.state==="unlocked"||o.state==="open";case"sensor":return is(o)&&Af.has(String(o.state).toLowerCase());default:return!1}}function tc(o,e){if(!o||Q(o))return e?1:0;let t=String(o.state).toLowerCase();return e||t==="run"||t==="cooking"||t==="on"?1:t==="ready"||t==="standby"||t==="pause"||t==="paused"?.3:0}function nc(o){if(!o||Q(o))return null;let e=String(o.state).toLowerCase();if(e==="off")return null;let t=String(o.attributes.hvac_action??"").toLowerCase(),n=e==="heat"?[1,.32,.12]:e==="cool"?[.3,.65,1]:e==="dry"?[1,.85,.3]:e==="fan_only"?[.85,.92,1]:[.3,1,.5],i=["heating","cooling","drying","fan"].includes(t);return{color:n,level:i||!t?1:.45}}function oc(o,e){if(!o||!e||!/^#[0-9a-f]{6}$/i.test(e))return o;let t=[1,3,5].map(a=>parseInt(e.slice(a,a+2),16)/255),n=a=>{let l=Math.max(...a),d=Math.min(...a),c=l-d;return l<=0||c/l<.25?[-1,0]:[(l===a[0]?((a[1]-a[2])/c+6)%6:l===a[1]?(a[2]-a[0])/c+2:(a[0]-a[1])/c+4)*60,c/l]},[i]=n(t),[r]=n(o.color);if(i<0||r<0)return i<0&&r<0?o:null;let s=Math.abs(i-r);return Math.min(s,360-s)<=30?o:null}function ic(o,e){if(!o||!e||!/^#[0-9a-f]{6}$/i.test(e))return o;let t=[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)/255);return{...o,color:t}}function dt(o,e){if(!o||o.state!=="on")return null;let t=e&&!["unavailable","unknown"].includes(e.state)?e.attributes:o.attributes,n=typeof t.brightness=="number"?.2+.8*Math.sqrt(Math.min(1,Math.max(0,t.brightness/255))):1,i=t.rgb_color,r;return i&&t.color_mode!=="color_temp"&&t.color_mode!=="brightness"&&t.color_mode!=="onoff"?r=[i[0]/255,i[1]/255,i[2]/255]:typeof t.color_temp_kelvin=="number"?r=Rf(t.color_temp_kelvin):r=[1,.71,.28],{color:r,level:n}}function rc(o){let e=o.attributes.supported_color_modes;return!Array.isArray(e)||!e.length?!0:e.some(t=>["hs","rgb","rgbw","rgbww","xy"].includes(String(t)))}function Rf(o){let e=Math.min(1,Math.max(0,(o-2200)/4300)),t=[1,.66,.26],n=[.78,.9,1];return[t[0]+(n[0]-t[0])*e,t[1]+(n[1]-t[1])*e,t[2]+(n[2]-t[2])*e]}function bn(o,e,t=null){if(o==="camera")return t==="ceiling"?Math.max(.5,e-.05):2.2;if(o==="light"&&t){if(t==="floor")return 1.95;if(t==="table")return 1.25;if(t==="wall")return 1.95}switch(o){case"light":return Math.max(.5,e-.25);case"cover":return Math.min(2,e-.3);case"climate":return .6;case"media":return .9;case"binary":case"sensor":return 1.4;default:return 1.05}}var Ff=new Set([void 0,"shutter","blind","awning","shade","curtain","window"]),Hf=new Set(["garage","gate"]),Cf=new Set(["window","opening"]),Lf=/valve|ventil|actuator|aktor|stellantrieb|klep/i,Df=/window|fenster|raam|fen[eê]tre|finestra|ventana/i,Of=(o,e)=>{let t=o.states[e],n=t?.attributes.device_class;if(!n||!Cf.has(n))return!1;if(n==="window")return!0;let i=`${e} ${String(t?.attributes.friendly_name??"")}`;return!Lf.test(i)||Df.test(i)};function io(o,e,t=!1){let n=new Map;return e.length&&o.forEach((i,r)=>{let s=t&&e.length===1?e[0]:e[r];s&&n.set(i.id,s)}),n}function so(o,e){let t=new Map,n=(r,s)=>r==="none"?null:r??s??null,i=(r,s,a)=>{let l=n(r.cover,s);return{cover:l,contact:r.sensor==="handle"&&r.contact==null?null:n(r.contact,a),tilt:r.tilt==="none"?null:r.tilt,contact2:r.leaves===2&&r.contact2&&r.contact2!=="none"?r.contact2:null,lock:(r.type==="door"||r.type==="window"&&r.sill<=.01)&&r.lock&&r.lock!=="none"?r.lock:null,tilt2:r.leaves===2&&r.tilt2&&r.tilt2!=="none"?r.tilt2:null,position:l&&B(l)==="cover"&&r.position&&r.position!=="none"?r.position:null,positionInverted:!!r.position_inverted,...r.slat_invert?{slatInvert:!0}:{},tiltAngle:r.tilt_angle&&r.tilt_angle!=="none"?r.tilt_angle:null,tiltMax:r.tilt_max??null,tiltOffset:r.tilt_offset??null,tiltInvert:!!r.tilt_invert,shut:!!r.shut,...r.contact_invert?{contactInvert:!0}:{}}};for(let r of e){for(let s of r.rooms){let a=r.openings.filter(w=>w.room_id===s.id).sort((w,g)=>w.edge-g.edge||w.offset-g.offset);if(!a.length)continue;let l=ye(o,s.area_id),d=w=>o.states[w]?.attributes.device_class,c=l.filter(w=>B(w)==="cover"&&Ff.has(d(w))),h=a.filter(w=>w.type==="window"),p=a.filter(w=>w.type==="door"),u=a.filter(w=>w.type==="garage"),b=io(h,c,!0),_=io(h,l.filter(w=>B(w)==="binary"&&Of(o,w))),m=io(p,l.filter(w=>B(w)==="binary"&&d(w)==="door")),v=io(u,l.filter(w=>B(w)==="cover"&&Hf.has(d(w)??""))),k=io(u,l.filter(w=>B(w)==="binary"&&d(w)==="garage_door"));for(let w of a){let g=w.type==="window"?b:w.type==="garage"?v:null,$=w.type==="window"?_:w.type==="garage"?k:m;t.set(w.id,i(w,g?.get(w.id),$.get(w.id)))}}for(let s of r.openings)t.has(s.id)||t.set(s.id,i(s))}return t}var Wf=[[/^(tilted|tilt|gekippt|kipp)/i,"tilted"],[/^(open|opened|offen|geöffnet|on)$/i,"open"],[/^(closed|close|geschlossen|zu|off)$/i,"closed"]];function Nf(o){if(!o||Q(o))return null;let e=o.attributes.window_state;for(let t of[typeof e=="string"?e:null,o.state]){if(!t)continue;let n=Wf.find(([i])=>i.test(t.trim()));if(n)return n[1]}return null}var Bf=new Set(["unlocked","unlocking","open","opening"]);function ss(o){return!!o&&/^(switch|button|input_button)\./.test(o)}var Vf=.5;function ct(o,e,t="window"){e.cover&&ss(e.cover)&&(e={...e,cover:null,position:null});let n=e.lock?o.states[e.lock]:void 0,i=n&&Bf.has(n.state)?{unlocked:!0}:{},r=g=>!!g&&o.states[g]?.state==="on",s=g=>!!g&&!!o.states[g]&&!Q(o.states[g]),a=g=>g?Nf(o.states[g]):null,l=g=>{let $=a(g);return e.contactInvert&&g&&g!==e.tilt&&g!==e.tilt2&&$!=="tilted"&&$?$==="open"?"closed":"open":$},d=r(e.tilt2)||l(e.tilt2)==="tilted"||l(e.contact2)==="tilted",c=l(e.contact2)==="open"&&!d?1:0,h=r(e.tilt)||l(e.tilt)==="tilted"||l(e.contact)==="tilted",p=h?1:0,u=e.tiltAngle?Number(o.states[e.tiltAngle]?.state):NaN;if(Number.isFinite(u)){let g=(u-(e.tiltOffset??0))*(e.tiltInvert?-1:1);p=Math.min(1,Math.max(0,g/(e.tiltMax||15))),p<.08&&(p=0),h=p>0}let b=l(e.contact)==="open"&&!h?1:0,_=null,m=e.cover?o.states[e.cover]:void 0,v=ac(o,e.position);if(v!==null)_=e.positionInverted?v:1-v;else if(m&&!Q(m)){let g=m.attributes.current_position;typeof g=="number"?_=1-Math.min(100,Math.max(0,g))/100:_=m.state==="closed"?1:m.state==="opening"||m.state==="closing"?.5:0}else e.cover&&(_=0);let k=m&&!Q(m)?_n(m,!!e.slatInvert):null,w=k===null?{}:{slats:k/100};if(t==="door"){let g=l(e.contact);return _!==null&&m&&mc.has(String(m.attributes.device_class??""))?{open:g===null?1-_:g==="closed"?0:1,open2:l(e.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:null,sensed:!0,...i}:{open:g===null?e.shut?0:Vf:g==="closed"?0:1,open2:l(e.contact2)==="open"?1:0,tilt:0,tilt2:0,cover:_,...w,sensed:g!==null||_!==null,...i}}if(t==="garage"){let g=l(e.contact),$=_!==null||g!==null;return _===null&&(_=g===null||g==="closed"?1:0),{open:0,open2:0,tilt:0,tilt2:0,cover:_,sensed:$}}return{open:b,open2:c,tilt:p,tilt2:d?1:0,cover:_,...w,sensed:s(e.contact)||s(e.tilt)||Number.isFinite(u),...i}}function sc(o,e){return e==="garage"?(o.cover??1)<.98:o.open>.02||o.open2>.02}function _n(o,e=!1){let t=o?.attributes.current_tilt_position;if(typeof t!="number"||!Number.isFinite(t))return null;let n=Math.min(100,Math.max(0,t));return e?100-n:n}function ao(o,e){return!!o?.floors.some(t=>t.openings.some(n=>n.cover===e&&n.slat_invert))}function ac(o,e){let t=e?o.states[e]:void 0;if(!t||Q(t))return null;let n=Number(t.state);if(!Number.isFinite(n))return null;let i=t.attributes.unit_of_measurement==="%"||n>1;return Math.min(1,Math.max(0,i?n/100:n))}function as(o,e){let t=new Map,n=[];for(let s of e){let a=B(s)==="camera"?`camera:${s}`:o.entities?.[s]?.device_id??`entity:${s}`,l=t.get(a);l||(t.set(a,l=[]),n.push(a)),l.push(s)}let i=n.map(s=>{let a=t.get(s),l=a.find(d=>!o.entities?.[d]?.name)??a[0];return{primary:l,others:a.filter(d=>d!==l)}}),r=new Map(e.map((s,a)=>[s,a]));return i.sort((s,a)=>r.get(s.primary)-r.get(a.primary))}function ci(o,e){return as(o,e).map(t=>t.primary)}var jd={robot_vacuum:/(saug|vacuum|robo|roomba|roborock|dreame|ecovacs|deebot)/i,tv_board:/\b(tv|fernseh|television|fire ?tv|apple ?tv|chromecast|shield)/i,tv_wall:/\b(tv|fernseh|television|fire ?tv|apple ?tv|chromecast|shield)/i,desk:/\b(pc|computer|rechner|desktop|monitor|workstation)/i,fridge:/(kühl|fridge|gefrier|freezer)/i,fridge_smart:/(kühl|fridge|gefrier|freezer)/i,stove:/(herd|kochfeld|cooktop|stove|induktion)/i,kitchen_tall:/(backofen|oven|ofen)/i,dishwasher:/(spülmaschine|geschirrspül|dishwasher)/i,washer:/(waschmaschine|washer|washing)/i,dryer:/(trockner|dryer)/i,kitchen:/(kaffee|coffee|wasserkocher|kettle)/i,island:/(kochfeld|herd|induktion|cooktop)/i,sink:/(spülmaschine|geschirrspül|dishwasher)/i,radiator:/(heiz|radiator|thermostat|climate|hk|trv)/i,ac_unit:/(klima|air ?con|aircon|airco|split|\bac\b|clim)/i,awning:/(markise|awning|sonnensegel|beschattung|store|zonnescherm)/i},lc=new Set(["tv_board","tv_wall"]);function dc(o,e){let t=o.states[e.entity];if(!t)return!1;let n=e.attribute?t.attributes[e.attribute]:t.state;if(n==null)return!1;let i=String(n).toLowerCase(),r=e.state.trim().toLowerCase();return e.state.trim()==="*"||i===r||r.length>=3&&i.includes(r)}function cc(o){return lc.has(o)||!!gd(o)}function hi(o){return cc(o)||o==="desk"||o==="fridge_smart"}function vn(o,e){let t=new Set,n=qt(o,e),i=e.some(r=>r.openings.some(s=>s.confirm))?so(o,e):null;for(let r of e){for(let s of r.placements)s.confirm&&t.add(s.entity_id);for(let s of r.openings){let a=s.confirm?i?.get(s.id)?.cover:null;a&&a!=="none"&&t.add(a)}for(let s of r.furniture){let a=s.confirm?n.get(s.id)?.entity:null;if(a&&a!=="none"&&t.add(a),s.confirm)for(let l of s.gangs??[])l.entity&&l.entity!=="none"&&t.add(l.entity)}}return t}function hc(o,e,t){let n=new Map;for(let i of e)for(let r of i.furniture){if(r.type!=="awning"&&!Qo(r.type))continue;let s=r.entity??t?.get(r.id)?.entity??null,a=s&&s!=="none"?s:null,l=a?o.states[a]:void 0,d=r.awning_time??20;if(!l||Q(l)){n.set(r.id,{out:0,moving:0,time:d});continue}let c=b=>r.awning_invert?1-b:b,h=ac(o,r.awning_position&&r.awning_position!=="none"?r.awning_position:null),p=l.attributes.current_position,u=l.state==="opening"?r.awning_invert?-1:1:l.state==="closing"?r.awning_invert?1:-1:0;h!==null?n.set(r.id,{out:c(h),moving:0,time:d}):typeof p=="number"&&Number.isFinite(p)?n.set(r.id,{out:c(Math.min(1,Math.max(0,p/100))),moving:0,time:d}):u?n.set(r.id,{out:null,moving:u,time:d}):n.set(r.id,{out:c(l.state==="open"||l.state==="on"?1:0),moving:0,time:d})}for(let i of e)for(let r of i.outdoor??[])if(r.type==="fence")for(let s of r.gates??[])n.set(s.id,Kf(o,s));return n}function Kf(o,e){let t=e.time??(e.kind==="slide"?15:4),n=a=>a&&a!=="none"?o.states[a]:void 0,i=n(e.contact);if(i&&!Q(i))return{out:null,moving:i.state==="on"||i.state==="open"?1:-1,time:t,settled:!0};let r=n(e.entity);if(!r||Q(r))return{out:null,moving:-1,time:t,settled:!0};let s=r.attributes.current_position;return typeof s=="number"&&Number.isFinite(s)?{out:Math.min(1,Math.max(0,s/100)),moving:0,time:t}:r.state==="opening"?{out:null,moving:1,time:t}:r.state==="closing"?{out:null,moving:-1,time:t}:{out:null,moving:r.state==="open"||r.state==="on"?1:-1,time:t,settled:!0}}function ls(o,e){let t=i=>{if(!i||i==="none")return!1;let r=o.states[i]?.state;return r==="on"||r==="open"},n=new Map;for(let i of e)for(let r of i.furniture)r.type==="fridge_smart"&&n.set(r.id,{left:t(r.door_left),right:t(r.door_right)});return n}var qd={lamp_ceiling:/(decke|ceiling|haupt|main)/i,lamp_downlight:/(spot|strahler|downlight|einbau)/i,lamp_spot:/(spot|strahler)/i,lamp_panel:/(panel|decke|ceiling)/i,lamp_uplight:/(fluter|uplight|steh)/i,lamp_bollard:/(weg|garten|garden|path|poller|außen|aussen|outdoor)/i,lamp_garden:/(garten|garden|spot|außen|aussen|outdoor|baum|tree)/i,lamp_pendant:/(pendel|pendant|hänge|esstisch|dining)/i,lamp_fan:/(ventilator|fan|lüfter|luefter|decke|ceiling)/i,lamp_floor:/(steh|floor)/i,lamp_table:/(tisch|nacht|table|bedside|lese|reading)/i,lamp_wall:/(wand|wall)/i,led_strip:/(led|strip|streifen|leiste|band)/i};function ds(o,e){return e.startsWith("sensor.")&&o.states[e]?.attributes.device_class==="power"}function cs(o,e){if(ds(o,e))return e;if(e.startsWith("binary_sensor."))return null;let t=o.entities?.[e]?.device_id;if(!t)return null;let n=Tf(o,t),i=Ce(o,e),r=zf(o,t).filter(_=>_!==e);if(!r.length)return null;let s=`sensor.${e.slice(e.indexOf(".")+1)}_power`;if(r.includes(s))return s;let a=_=>String(o.states[_]?.attributes.friendly_name??"").trim().toLowerCase(),l=(_,m)=>{let v=m.slice(m.indexOf(".")+1),k=a(m);return v.length>=4&&_.slice(_.indexOf(".")+1).includes(v)?v.length:k.length>=4&&a(_).includes(k)?k.length:0},d=r.length>1||n?Object.values(o.entities??{}).filter(_=>_.device_id===t&&!_.entity_id.startsWith("sensor.")).map(_=>_.entity_id):[e],c=_=>{let m=null,v=0;for(let k of d){let w=l(_,k);w>v&&([m,v]=[k,w])}return m},h=new Map(r.map(_=>[_,c(_)])),p=r.find(_=>h.get(_)===e);if(p)return p;let u=r.filter(_=>h.get(_)===null),b=u.find(_=>i!==null&&Ce(o,_)===i);return b||n?b??null:u.find(_=>i===null||Ce(o,_)===null||Ce(o,_)===i)??null}function qt(o,e){let t=new Map;for(let n of e){let i=new Set([...n.furniture.flatMap(r=>[r.entity,r.power]),...n.placements.map(r=>r.entity_id)].filter(r=>!!r&&r!=="none"));for(let r of n.furniture){let s=r.type in qd,a=s?qd[r.type]:jd[r.type]??(Gt(r.type)?jd.robot_vacuum:void 0);if(!a&&r.entity==null&&r.power==null)continue;let l=n.rooms.find(u=>u.points.length>=3&&K([r.x,r.z],u.points))??(r.type==="awning"?jr(n).find(u=>K([r.x,r.z],u.points)):void 0),d=l?ci(o,ye(o,l.area_id)):[],c=u=>`${u} ${U(o,u)}`,h=r.entity==="none"?null:r.entity??null;if(r.entity==null){let u=d.filter(b=>!i.has(b));if(s){let b=u.filter(_=>B(_)==="light");h=b.find(_=>a.test(c(_)))??b[0]??null}else if(Gt(r.type)){let b=l?.area_id??null;h=Object.keys(o.entities??{}).find(_=>_.startsWith("vacuum.")&&!i.has(_)&&!di(o,_)&&Ce(o,_)===b)??null}else if(r.type==="radiator"||r.type==="ac_unit"){let b=u.filter(_=>B(_)==="climate");h=b.find(_=>a.test(c(_)))??b[0]??null}else if(cc(r.type)){let b=u.filter(_=>B(_)==="media");h=b.find(_=>o.states[_]?.attributes.device_class==="tv")??b.find(_=>a?.test(c(_)))??(lc.has(r.type)?b[0]??null:null)}else r.type==="awning"?h=u.find(b=>b.startsWith("cover.")&&(a?.test(c(b))||o.states[b]?.attributes.device_class==="awning"))??null:a&&(h=u.find(b=>["switch","media","fan"].includes(B(b)??"")&&a.test(c(b)))??null);h&&i.add(h)}let p=r.power==="none"?null:r.power??null;r.power==null&&(p=h?cs(o,h):null,!p&&a&&l&&!s&&(p=ye(o,l.area_id).find(b=>ds(o,b)&&!i.has(b)&&a.test(c(b)))??null),p&&i.add(p)),(h||p)&&t.set(r.id,{entity:h,power:p})}}return t}function hs(o){if(!o)return null;let e=String(o.state).toLowerCase();return e==="unavailable"?!1:e==="unknown"||e===""?null:!["off","disconnected","offline","not_home","disabled","down","isolated"].includes(e)}function ui(o){if(!o||o.state!=="on")return 0;let e=o.attributes.percentage;return typeof e=="number"&&Number.isFinite(e)?Math.max(0,Math.min(1,e/100)):.6}function us(o){if(!o||o.state==="off"||o.state==="standby"||Q(o))return null;let e=o.attributes,t=`${e.app_name??""} ${e.source??""} ${e.app_id??""}`.toLowerCase();return t.includes("netflix")?[.9,.04,.08]:t.includes("youtube")?[1,.1,.15]:t.includes("prime")||t.includes("amazon")?[.1,.6,.95]:t.includes("disney")?[.2,.35,1]:t.includes("spotify")?[.12,.85,.4]:t.includes("zdf")||t.includes("ard")||t.includes("mediathek")?[1,.5,.1]:[.22,.88,1]}function wn(o,e,t,n=[]){let i=ti(e,t),r=qt(o,[e]),s=so(o,[e]),a=[...e.placements.filter(h=>i(h.x,h.z)).map(h=>h.entity_id),...e.furniture.filter(h=>i(h.x,h.z)).flatMap(h=>[r.get(h.id)?.entity,r.get(h.id)?.power]),...e.openings.filter(h=>h.room_id===t.id).flatMap(h=>{let p=s.get(h.id);return p?[p.cover,p.contact,p.tilt,p.contact2]:[]}),...n.flatMap(h=>[h.window,h.cover,h.contact,h.tilt]),...t.panel??[]].filter(h=>!!h&&!!o.states[h]),l=new Set(t.hidden??[]),d=[...new Set(a)].filter(h=>!l.has(h)),c=new Set(d);return{shown:d,more:ye(o,t.area_id).filter(h=>!c.has(h)&&!l.has(h))}}var Zd=/(^|_)(current_room|current_segment|aktueller_raum|current_area)($|_)/,Uf={soc:/(^|_)(soc|state_of_charge|battery_level|battery|ladestand|ladezustand|akku)($|_)/,range:/(^|_)(range|reichweite|remaining_range)($|_)/,charging:/(charging|charge_power|ladeleistung|laden|charger_power|lade)/,plugged:/(plug|cable|connected|stecker|kabel|angeschlossen)/,lock:/(lock|verriegel|schloss)/,climate:/(climat|preheat|precondition|hvac|heiz|klima|standheizung)/,tracker:/./};function pi(o,e){let t=e.car??{},n=h=>h&&h!=="none"?h:null,i=n(t.device)??n(e.entity),r=i?o.entities?.[i]?.device_id:null,s=r&&o.entities?Object.values(o.entities).filter(h=>h.device_id===r).map(h=>h.entity_id):[],a=h=>`${h} ${o.states[h]?.attributes.friendly_name??""} ${o.entities?.[h]?.translation_key??""}`.toLowerCase().replace(/[\s-]+/g,"_"),l=(h,p,u)=>s.find(b=>p.includes(b.split(".")[0])&&Uf[h].test(a(b))&&(!u||u(b)))??null,d=h=>String(o.states[h]?.attributes.unit_of_measurement??""),c=h=>String(o.states[h]?.attributes.device_class??"");return{soc:n(t.soc)??s.find(h=>h.startsWith("sensor.")&&c(h)==="battery")??l("soc",["sensor"],h=>d(h)==="%"),range:n(t.range)??l("range",["sensor"],h=>/km|mi/.test(d(h)))??l("range",["sensor"]),charging:n(t.charging)??l("charging",["sensor"],h=>/^k?W$/.test(d(h)))??l("charging",["binary_sensor","switch"]),plugged:n(t.plugged)??s.find(h=>h.startsWith("binary_sensor.")&&c(h)==="plug")??l("plugged",["binary_sensor"]),lock:n(t.lock)??s.find(h=>h.startsWith("lock."))??l("lock",["binary_sensor"]),climate:n(t.climate)??s.find(h=>h.startsWith("climate."))??l("climate",["switch","binary_sensor"]),tracker:n(t.tracker)??s.find(h=>h.startsWith("device_tracker."))??null}}function Gf(o){let e=o.entity_id,t=String(o.state).toLowerCase().trim();return e.startsWith("lock.")?t==="locked":e.startsWith("binary_sensor.")?o.attributes.device_class==="lock"?t==="off":t==="on":e.startsWith("sensor.")?/^(locked|secured|double_locked|verriegelt|gesichert|abgeschlossen)$/.test(t)?!0:/^(unlocked|unsecured|selective_locked|partially_locked|open|entriegelt|offen|unverriegelt)$/.test(t)?!1:null:t==="on"}function lo(o,e){let t=pi(o,e),n=m=>m?o.states[m]:void 0,i=m=>{let v=Number(n(m)?.state);return m&&Number.isFinite(v)?v:null},r=i(t.soc),s=i(t.range),a=n(t.charging),l=String(a?.attributes.unit_of_measurement??""),d=a&&/^k?W$/.test(l)?(i(t.charging)??0)*(l==="kW"?1e3:1):null,c=d!==null?d>50:!!a&&["on","charging","laden"].includes(a.state.toLowerCase()),h=n(t.plugged),p=n(t.lock),u=n(t.climate),b=n(t.tracker),_=b?.state.toLowerCase()??"";return{entities:t,soc:r!==null?Math.max(0,Math.min(100,r)):null,range:s,rangeUnit:String(n(t.range)?.attributes.unit_of_measurement??"km"),chargingW:d,charging:c,plugged:h?h.state==="on":null,locked:p?Gf(p):null,climateOn:u?u.entity_id.startsWith("climate.")?u.state!=="off"&&u.state!=="unavailable":u.state==="on":null,away:b&&_!=="home"&&!Q(b)?_==="not_home"?"":b.state:null}}function uc(o,e){return e.flatMap(t=>t.furniture.filter(n=>n.type==="parking"&&n.car).flatMap(n=>Object.values(pi(o,n)))).filter(t=>!!t)}function co(o,e,t){if(t==="none")return null;if(t)return t;let n=e?o.entities?.[e]?.device_id:null;if(!n||!o.entities)return null;for(let i of Object.values(o.entities))if(!(i.device_id!==n||!i.entity_id.startsWith("sensor."))&&(Zd.test(i.translation_key??"")||Zd.test(i.entity_id.split(".")[1])))return i.entity_id;return null}function Yd(o){return o.toLowerCase().replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ß/g,"ss").replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u").normalize("NFD").replace(/[^a-z0-9]/g,"")}function ps(o,e,t,n){if(typeof t!="string"||!t||t==="unknown"||t==="unavailable")return null;let i=Yd(t);if(!i)return null;let r=s=>[s.name,s.area_id??"",s.area_id&&o.areas?.[s.area_id]?.name||""].map(Yd).filter(Boolean);return(n!=="loose"?e.find(s=>r(s).includes(i)):void 0)??(n!=="exact"?e.find(s=>r(s).some(a=>a.length>=3&&(a.includes(i)||i.includes(a)))):void 0)??null}function pc(o,e,t,n,i,r=new Set){let s=n?o.states[n]?.attributes:void 0,a=[...e.filter(l=>l.id===t),...e.filter(l=>l.id!==t&&!r.has(l.id))];for(let l of[i?o.states[i]?.state:void 0,s?.current_room,s?.room,s?.current_segment])for(let d of["exact","loose"])for(let c of a){let h=ps(o,c.rooms,l,d);if(h)return{floor:c,room:h}}return null}var mc=new Set(["garage","gate","door"]);function yn(o,e){let t=new Set,n=new Set,i=r=>{if(!r||r==="none"||!o.states[r])return;let s=B(r);s==="light"?t.add(r):s==="cover"&&!mc.has(String(o.states[r].attributes.device_class??""))&&n.add(r)};for(let r of e.rooms){let s=new Set(r.hidden??[]);for(let a of ci(o,ye(o,r.area_id)))s.has(a)||i(a)}for(let r of e.placements)i(r.entity_id);for(let r of e.furniture)i(r.entity);return{lights:[...t],covers:[...n]}}function fc(o,e){let t=new Set,n=i=>{i&&i.startsWith("climate.")&&o.states[i]&&t.add(i)};for(let i of e.rooms){let r=new Set(i.hidden??[]);for(let s of ye(o,i.area_id))r.has(s)||n(s)}for(let i of e.placements)n(i.entity_id);for(let i of e.furniture)n(i.entity);return[...t]}function ht(o){let e=o.split(".")[0];return e==="scene"||e==="script"?[e,"turn_on"]:e==="automation"?[e,"trigger"]:e==="button"||e==="input_button"?[e,"press"]:["homeassistant","toggle"]}function ho(o){o!==location.pathname+location.search&&(history.pushState({from:location.pathname},"",o),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0,detail:{replace:!1}})))}function gc(o,e,t){let n=t.target?.trim()??"";if(t.action==="navigate"&&n)ho(n);else if(t.action==="more_info"&&n)e.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}));else if(t.action==="service"&&n.includes(".")){let[i,r]=n.split(".",2);o.callService(i,r,t.data??{})}else t.action==="fire_dom_event"&&e.dispatchEvent(new CustomEvent("ll-custom",{detail:t.data??{},bubbles:!0,composed:!0}))}function jf(o,e,t){let n=o.q[0]-o.p[0],i=o.q[1]-o.p[1],r=n*n+i*i,s=r>0?Math.min(1,Math.max(0,((e-o.p[0])*n+(t-o.p[1])*i)/r)):0;return o.h0+(o.h1-o.h0)*s}var Pe=(o,e)=>[o[0]-e[0],o[1]-e[1]],Xe=(o,e)=>[o[0]+e[0],o[1]+e[1]],We=(o,e)=>[o[0]*e,o[1]*e],gs=(o,e)=>o[0]*e[0]+o[1]*e[1],Zt=(o,e)=>o[0]*e[1]-o[1]*e[0],uo=o=>Math.hypot(o[0],o[1]),ut=o=>{let e=uo(o)||1;return[o[0]/e,o[1]/e]},fs=o=>[-o[1],o[0]],bc=o=>[o[1],-o[0]];function Mt(o,e,t=[]){let n=e.eps??.005,i=[],r=t.filter(S=>Math.hypot(S.b[0]-S.a[0],S.b[1]-S.a[1])>.05),s=[],a=S=>{for(let T=0;T<s.length;T++)if(Math.abs(s[T][0]-S[0])<=n&&Math.abs(s[T][1]-S[1])<=n)return T;return s.push([S[0],S[1]]),s.length-1},l=[];for(let S of o){let T=S.points;if(T.length<3||Math.abs(Oe(T))<1e-6)continue;let L=Oe(T)>0,R=T.map(a);for(let N=0;N<T.length;N++){let j=R[N],F=R[(N+1)%T.length];j!==F&&l.push(L?{u:j,v:F,room:S.id,edge:N,forward:!0}:{u:F,v:j,room:S.id,edge:N,forward:!1})}}let d=r.map(S=>[a(S.a),a(S.b)]),c=new Set;for(let S of o){let T=S.points;T.length<3||(S.wall_splits??[]).forEach((L,R)=>{if(!L||R>=T.length)return;let N=T[R],j=Pe(T[(R+1)%T.length],N),F=uo(j);for(let q of L)q>n&&q<F-n&&c.add(a(Xe(N,We(j,q/F))))})}let h=[];for(let S of l){let T=s[S.u],L=s[S.v],R=Pe(L,T),N=uo(R),j=We(R,1/N),F=[];for(let W=0;W<s.length;W++){if(W===S.u||W===S.v)continue;let ee=Pe(s[W],T),X=gs(ee,j);X<=n||X>=N-n||Math.abs(Zt(j,ee))<=n&&F.push({t:X,id:W})}F.sort((W,ee)=>W.t-ee.t);let q=[{t:0,id:S.u},...F,{t:N,id:S.v}];for(let W=0;W+1<q.length;W++){let ee=q[W],X=q[W+1],pe=S.forward?ee.t:N-X.t,ve=S.forward?X.t:N-ee.t;h.push({u:ee.id,v:X.id,room:S.room,edge:S.edge,t0:pe,t1:ve})}}let p=new Map;for(let S of h){let T=S.u<S.v?`${S.u}-${S.v}`:`${S.v}-${S.u}`,L=p.get(T);L||p.set(T,L=[]),L.push(S)}let u=S=>({room_id:S.room,edge:S.edge,t0:S.t0,t1:S.t1}),b=new Map;for(let S of h){let T=`${S.room}:${S.edge}`;b.set(T,[...b.get(T)??[],S.t0].sort((L,R)=>L-R))}let _=S=>{let T=o.find(R=>R.id===S.room)?.wall_heights?.[S.edge];if(!Array.isArray(T))return T;let L=b.get(`${S.room}:${S.edge}`)??[];return T[L.indexOf(S.t0)]??null},m=S=>{let T=S.map(_).filter(R=>typeof R=="number"&&R>0);if(T.length)return Math.min(...T);let L=S.map(R=>o.find(N=>N.id===R.room)?.ceiling_height);return L.every(R=>typeof R=="number"&&R>0)?Math.max(...L):void 0},v=S=>{let T=S.map(L=>o.find(R=>R.id===L.room)?.wall_thickness?.[L.edge]).filter(L=>typeof L=="number"&&L>0);return T.length?Math.max(...T):void 0},k=S=>{for(let T of S){let L=o.find(F=>F.id===T.room),R=L?.wall_slopes?.[T.edge];if(!L||!R)continue;let N=L.points[T.edge],j=L.points[(T.edge+1)%L.points.length];return{p:[N[0],N[1]],q:[j[0],j[1]],h0:Math.max(.05,R[0]),h1:Math.max(.05,R[1])}}},w=S=>S.some(T=>_(T)===0),g=S=>{let T=k(S);return T?{height:Math.max(T.h0,T.h1),slope:T}:{height:m(S)}},$=[],x=[],I=[];for(let S of p.values()){let T=S[0],L=S.find(R=>R!==T&&R.u===T.v&&R.v===T.u&&R.room!==T.room);for(let R of S)R!==T&&R!==L&&R.room!==T.room&&i.push(`overlap:${T.room}:${R.room}`);if(w(L?[T,L]:[T])){L&&$.push([T.room,L.room]),x.push(L?[u(T),u(L)]:[u(T)]);continue}if(L){let R=v([T,L])??e.interior;I.push({a:T.u,b:T.v,left:R/2,right:R/2,exterior:!1,roomLeft:T.room,roomRight:L.room,sources:[u(T),u(L)],...g([T,L])})}else I.push({a:T.u,b:T.v,left:0,right:v([T])??e.exterior,exterior:!0,roomLeft:T.room,roomRight:null,sources:[u(T)],...g([T])})}let E=S=>ut(Pe(s[S.b],s[S.a]));for(let S of I){if(S.exterior||S.free)continue;let T=new Set;for(let R of[S.a,S.b])for(let N of I)!N.exterior||N.free||N.a!==R&&N.b!==R||Math.abs(Zt(E(S),E(N)))>1e-6||(N.roomLeft===S.roomLeft?T.add("left"):N.roomLeft===S.roomRight&&T.add("right"));if(T.size!==1)continue;let L=S.left+S.right;T.has("left")?(S.left=0,S.right=L):(S.left=L,S.right=0)}let H=new Map;for(let S of I)!S.exterior&&!S.free&&S.left+S.right>0&&(S.left===0||S.right===0)&&H.set(S,S.left===0?-1:1);for(let S=!0;S;){S=!1;for(let T of I){if(T.exterior||T.free||H.has(T)||T.left!==T.right||T.left<=0)continue;let L=new Set;for(let j of[T.a,T.b]){let F=I.filter(ee=>ee!==T&&!ee.free&&(ee.a===j||ee.b===j)&&Math.abs(Zt(E(T),E(ee)))<=1e-6);if(F.length!==1||F[0].exterior)continue;let q=H.get(F[0]);if(!q)continue;let W=E(T)[0]*E(F[0])[0]+E(T)[1]*E(F[0])[1];L.add(W>0?q:-q)}if(L.size!==1)continue;let R=T.left+T.right,N=[...L][0];T.left=N===1?R:0,T.right=N===1?0:R,H.set(T,N),S=!0}}r.forEach((S,T)=>{let[L,R]=d[T];if(L===R)return;let N=[(S.a[0]+S.b[0])/2,(S.a[1]+S.b[1])/2],j=o.find(X=>X.points.length>=3&&K(N,X.points))?.id??null,F=(S.thickness??e.interior)/2,q=typeof S.height=="number"&&S.height>0?S.height:void 0,W=S.slope,ee=W?{p:[S.a[0],S.a[1]],q:[S.b[0],S.b[1]],h0:Math.max(.05,W[0]),h1:Math.max(.05,W[1])}:void 0;I.push({free:S.id,a:L,b:R,left:F,right:F,exterior:!1,roomLeft:j,roomRight:j,sources:[],...ee?{height:Math.max(ee.h0,ee.h1),slope:ee}:{height:q}})}),I=Zf(I,s,c);let A=Qf(I,s);return{walls:I.map((S,T)=>{let L=s[S.a],R=s[S.b],N=A.get(`${T}:a`),j=A.get(`${T}:b`),F=Xf([N.right,j.left,R,j.right,N.left,L],1e-6);return{id:qf(L,R),a:[L[0],L[1]],b:[R[0],R[1]],left:S.left,right:S.right,exterior:S.exterior,roomLeft:S.roomLeft,roomRight:S.roomRight,sources:S.sources,footprint:F,...S.free?{free:S.free}:{},...S.height!==void 0?{height:S.height}:{},...S.slope?{slope:S.slope}:{}}}),warnings:[...new Set(i)],open:$,noWalls:x}}function qf(o,e){let t=r=>Math.round(r*100),[n,i]=o[0]<e[0]||o[0]===e[0]&&o[1]<=e[1]?[o,e]:[e,o];return`w_${t(n[0])}_${t(n[1])}_${t(i[0])}_${t(i[1])}`}function ms(o){return{...o,a:o.b,b:o.a,left:o.right,right:o.left,roomLeft:o.roomRight,roomRight:o.roomLeft}}function Zf(o,e,t=new Set){let n=o.slice(),i=!0;for(;i;){i=!1;let r=new Map;n.forEach((s,a)=>{for(let l of[s.a,s.b]){let d=r.get(l);d||r.set(l,d=[]),d.push(a)}});for(let[s,a]of r){if(a.length!==2||t.has(s))continue;let l=n[a[0]],d=n[a[1]],c=l.b!==s&&d.a!==s;if(l.b!==s&&(l=ms(l)),d.a!==s&&(d=ms(d)),l.a===d.b)continue;let h=ut(Pe(e[l.b],e[l.a])),p=ut(Pe(e[d.b],e[d.a]));if(Math.abs(Zt(h,p))>1e-6||gs(h,p)<=0||l.free||d.free||l.height!==d.height||l.slope||d.slope||l.exterior!==d.exterior||l.roomLeft!==d.roomLeft||l.roomRight!==d.roomRight||Math.abs(l.left-d.left)>1e-9||Math.abs(l.right-d.right)>1e-9)continue;let u={...l,b:d.b,sources:Yf(l.sources,d.sources)},b=c?ms(u):u,_=n.filter((m,v)=>v!==a[0]&&v!==a[1]);_.push(b),n.length=0,n.push(..._),i=!0;break}}return n}function Yf(o,e){let t=o.map(n=>({...n}));for(let n of e){let i=t.find(r=>r.room_id===n.room_id&&r.edge===n.edge&&(Math.abs(r.t1-n.t0)<1e-6||Math.abs(n.t1-r.t0)<1e-6));i?(i.t0=Math.min(i.t0,n.t0),i.t1=Math.max(i.t1,n.t1)):t.push({...n})}return t}function Qf(o,e){let t=new Map;o.forEach((i,r)=>{let s=ut(Pe(e[i.b],e[i.a])),a=[[i.a,{key:`${r}:a`,d:s,left:i.left,right:i.right,angle:Math.atan2(s[1],s[0])}],[i.b,{key:`${r}:b`,d:We(s,-1),left:i.right,right:i.left,angle:Math.atan2(-s[1],-s[0])}]];for(let[l,d]of a){let c=t.get(l);c||t.set(l,c=[]),c.push(d)}});let n=new Map;for(let[i,r]of t){let s=e[i];r.sort((d,c)=>d.angle-c.angle);let a=d=>({left:Xe(s,We(fs(d.d),d.left)),right:Xe(s,We(bc(d.d),d.right))});for(let d of r)n.set(d.key,a(d));if(r.length<2)continue;let l=4*Math.max(...r.map(d=>Math.max(d.left,d.right)))+1e-9;for(let d=0;d<r.length;d++){let c=r[d],h=r[(d+1)%r.length],p=Xe(s,We(fs(c.d),c.left)),u=Xe(s,We(bc(h.d),h.right)),b=Zt(c.d,h.d);if(Math.abs(b)<1e-4)continue;let _=Zt(Pe(u,p),h.d)/b,m=Xe(p,We(c.d,_));uo(Pe(m,s))>l||(n.get(c.key).left=m,n.get(h.key).right=m)}}return n}function Xf(o,e){let t=o.filter((i,r)=>uo(Pe(i,o[(r+1)%o.length]))>e),n=!0;for(;n&&t.length>3;){n=!1;for(let i=0;i<t.length;i++){let r=t[(i+t.length-1)%t.length],s=t[i],a=t[(i+1)%t.length],l=Pe(s,r),d=Pe(a,s);if(Math.abs(Zt(ut(l),ut(d)))<1e-7&&gs(l,d)>0){t=t.filter((c,h)=>h!==i),n=!0;break}}}return t}function mi(o,e,t){let n=o.points[e],i=o.points[(e+1)%o.points.length],r=ut(Pe(i,n));return Xe(n,We(r,t))}function Jf(o,e){let t=Pe(o.b,o.a),n=fs(ut(t)),i=a=>e.some(l=>l.points.length>=3&&K(a,l.points)),r=0,s=0;for(let a of[.2,.5,.8]){let l=Xe(o.a,We(t,a));i(Xe(l,We(n,o.left+.2)))&&r++,i(Pe(l,We(n,o.right+.2)))&&s++}return r>=2&&s===0?!0:s>=2&&r===0?!1:null}function _c(o,e,t,n){let i=o.wall?t.find(s=>s.id===o.wall):void 0;if(!i||Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1])<.05)return!1;let r=(i.thickness??n)/2;return Jf({a:i.a,b:i.b,left:r,right:r},e)===!1}function vc(o,e,t){if(o.wall){let i=t.find(a=>a.id===o.wall);if(!i||Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1])<.05)return null;let r=ut(Pe(i.b,i.a));return{room:{id:o.room_id,name:"",area_id:null,points:[i.a,i.b,Xe(i.a,[-r[1],r[0]])]},edge:0}}let n=e.find(i=>i.id===o.room_id);return n&&o.edge<n.points.length?{room:n,edge:o.edge}:null}function wc(o,e,t,n){let i=e.rotation*Math.PI/180,r=[-Math.sin(i),Math.cos(i)],s=Math.max(.005,e.d),a=null;for(let d of o){let c=Math.hypot(d.b[0]-d.a[0],d.b[1]-d.a[1]);if(c<.05)continue;let h=[(d.b[0]-d.a[0])/c,(d.b[1]-d.a[1])/c],p=(e.x-d.a[0])*h[0]+(e.z-d.a[1])*h[1];if(p<-.02||p>c+.02)continue;let u=[-h[1],h[0]],b=(e.x-d.a[0])*u[0]+(e.z-d.a[1])*u[1],_=r[0]*u[0]+r[1]*u[1]>=0?1:-1;if(Math.abs(r[0]*u[0]+r[1]*u[1])<.5)continue;let m=_>0?d.left:-d.right,v=b>-d.right-1e-4&&b<d.left+1e-4,k=Math.abs(b-(m+_*(s/2)));if(!v&&k>.03||a&&k>=a.off)continue;let w=d.a[0]+h[0]*p,g=d.a[1]+h[1]*p,$=v?m+_*(s/2):b,x=d.slope?jf(d.slope,e.x,e.z):(d.height??t);a={x:w+u[0]*$,z:g+u[1]*$,top:x,off:k}}if(!a)return{x:e.x,z:e.z,y:n};let l=e.mount_y==null?Math.max(.02,Math.min(n,a.top-.1,a.top-e.h-.02)):n;return{x:a.x,z:a.z,y:l}}var pt=Math.PI/180;function xn(o){let e=o.rotation??0;if(!e||o.points&&o.points.length>=3)return null;let t=e*pt;return{p:o.pivot??[(o.x0+o.x1)/2,(o.z0+o.z1)/2],c:Math.cos(t),s:Math.sin(t)}}function Ue(o,e,t=!1){if(!o)return e;let n=e[0]-o.p[0],i=e[1]-o.p[1],r=t?-o.s:o.s;return[o.p[0]+n*o.c-i*r,o.p[1]+n*r+i*o.c]}function mt(o){let e=Math.min(o.x0,o.x1),t=Math.max(o.x0,o.x1),n=Math.min(o.z0,o.z1),i=Math.max(o.z0,o.z1),r=xn(o),s=o.axis==="x"?(l,d)=>[l,o.flip?i-d:n+d]:(l,d)=>[o.flip?t-d:e+d,l],a=r?(l,d)=>Ue(r,s(l,d)):s;return o.axis==="x"?{u0:e,u1:t,w:i-n,at:a}:{u0:n,u1:i,w:t-e,at:a}}function eg(o,e,t,n=1e-6){let[i,r]=Tc(o,e,t),s=mt({...o,rotation:0});return i>=s.u0-n&&i<=s.u1+n&&r>=-n&&r<=s.w+n}function kn(o){let e=mt(o).w,t=o.eave_a,n=o.eave_b,i=Math.tan(Math.min(80,Math.max(0,o.pitch_a))*pt),r=Math.tan(Math.min(80,Math.max(0,o.pitch_b))*pt);if(o.shape==="flat"||o.shape==="parapet")return{vr:e/2,rh:t,y:()=>t};if(o.shape==="pent")return{vr:e,rh:t+e*i,y:l=>t+l*i};if(o.shape==="mansard"){let l=Ec(e,t,n,i,r,Ic(o));return{vr:l.vr,rh:l.rh,y:l.y}}let s=i+r>1e-6?Math.min(e,Math.max(0,(n-t+e*r)/(i+r))):e/2,a=t+s*i;return{vr:s,rh:a,y:l=>l<=s?t+l*i:n+(e-l)*r}}function bs(o){let e=o.settings.roof;return e.type===void 0||e.type==="custom"?e.sections??[]:[]}var xc=.14,tg=.03;function kc(o,e){return!o.open&&Math.min(o.base,o.eave_a,o.eave_b)<e-.05}function _s(o,e){return kn(o).rh-xc>e+.01}function hsRoofNearOutline(points,x,z,d){for(let i=0;i<points.length;i++){let [ax,az]=points[i],[bx,bz]=points[(i+1)%points.length],dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz,t=l2<1e-12?0:Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/l2));if(Math.hypot(x-ax-dx*t,z-az-dz*t)<=d)return true}return false}function $c(o,e,t,n){let i=null,r=[],s=[],a=Math.max(0,o.settings.roof.overhang??0),l=bs(o);for(let c of l){if(c.open||n!==void 0&&!_s(c,n))continue;let h=c.points&&c.points.length>=3?null:c.overhang_sides??null,p=T=>typeof h?.[T]=="number"?Math.max(0,h[T]):null,[u,b]=Tc(c,e,t),_=mt({...c,rotation:0}),m=1e-6,[v,k,w,g]=[_.u0-(p(2)??0),_.u1+(p(3)??0),-(p(0)??0),_.w+(p(1)??0)],$=Math.max(v-u,u-k,w-b,b-g),x=!!c.points&&c.points.length>=3;if($>tg||x&&!K([e,t],c.points)&&!hsRoofNearOutline(c.points,e,t,tg))continue;let I=c.shape==="flat"||c.shape==="parapet",E=Math.max(0,c.overhang??a),[H,A]=[Math.min(k,Math.max(v,u)),Math.min(g,Math.max(w,b))],S=((I?null:lg(ag(c,{a:p(0)??E,b:p(1)??E,u0:p(2)??E,u1:p(3)??E}),H,A))??kn(c).y(A))-(I?0:xc);$>m&&!x?r.push({s:c,y:S}):(i=i===null?S:Math.max(i,S),s.push(c))}let d=null;if(i!==null)for(let{s:c,y:h}of r){if(d!==null&&h<=d)continue;let p=ys(l,c);p&&s.includes(p)||(d=h)}return i!==null&&d!==null&&d>i?d:i}function Sc(o,e){let t=o.length;if(t<3||Math.abs(e)<1e-9)return o.map(r=>[r[0],r[1]]);let n=Qn(o)>=0?1:-1,i=[];for(let r=0;r<t;r++){let s=o[(r+t-1)%t],a=o[r],l=o[(r+1)%t],d=yc([a[0]-s[0],a[1]-s[1]]),c=yc([l[0]-a[0],l[1]-a[1]]),h=[d[1]*n,-d[0]*n],p=[c[1]*n,-c[0]*n],u=h[0]+p[0],b=h[1]+p[1],_=Math.hypot(u,b);if(_<1e-6){i.push([a[0]+h[0]*e,a[1]+h[1]*e]);continue}let m=(u*h[0]+b*h[1])/_,v=Math.min(4,1/Math.max(.25,m));i.push([a[0]+u/_*e*v,a[1]+b/_*e*v])}return i}function yc(o){let e=Math.hypot(o[0],o[1])||1;return[o[0]/e,o[1]/e]}function Mc(o,e){if(o.points&&o.points.length>=3)return Sc(o.points,e);let t=Math.min(o.x0,o.x1)-e,n=Math.max(o.x0,o.x1)+e,i=Math.min(o.z0,o.z1)-e,r=Math.max(o.z0,o.z1)+e,s=xn(o);return[[t,i],[n,i],[n,r],[t,r]].map(a=>Ue(s,a))}function ng(o){let e=o.map(n=>n[0]),t=o.map(n=>n[1]);return{x0:Math.min(...e),z0:Math.min(...t),x1:Math.max(...e),z1:Math.max(...t)}}var og=30,ig=5,rg=60;function sg(o){let e=o.pitch_upper;return typeof e=="number"&&Number.isFinite(e)?Math.min(rg,Math.max(ig,e)):og}function Ic(o){return Math.tan(sg(o)*pt)}function Ec(o,e,t,n,i,r){let s=Math.min(o*.3,n>1e-6?2.4/n:o*.3),a=Math.min(o*.3,i>1e-6?2.4/i:o*.3),l=e+s*n,d=t+a*i,c=Math.min(o-a,Math.max(s,(d-l+r*(o-a+s))/(2*r))),h=l+(c-s)*r;return{vla:s,vlb:a,yla:l,ylb:d,vr:c,rh:h,y:u=>u<=s?e+u*n:u<=c?l+(u-s)*r:u<=o-a?d+(o-a-u)*r:t+(o-u)*i}}function ag(o,e){let t=mt(o),n=kn(o),i=t.w,r=Math.max(0,e.a),s=Math.max(0,e.b),a=t.u0-Math.max(0,e.u0),l=t.u1+Math.max(0,e.u1),d=(F,q)=>[F,q,n.y(q)],c=d(a,-r),h=d(l,-r),p=d(l,i+s),u=d(a,i+s),b=Math.tan(Math.min(80,Math.max(0,o.pitch_a))*pt),_=Math.tan(Math.min(80,Math.max(0,o.pitch_b))*pt);if(o.shape==="pent"){let F=[c,h,p,u],q=[[0,n.y(0)],[i,n.y(i)]];return{faces:[F],rim:F,ridges:[[p,u]],gable:q,gables:[q,q]}}if(o.shape==="pyramid"){let F=[(t.u0+t.u1)/2,n.vr,n.rh];return{faces:[[c,h,F],[h,p,F],[p,u,F],[u,c,F]],rim:[c,h,p,u],ridges:[[c,F],[u,F],[h,F],[p,F]],gable:null,gables:[null,null]}}if(o.shape==="mansard"){let F=Ec(i,o.eave_a,o.eave_b,b,_,Ic(o)),q=[[0,n.y(0)],[F.vla,F.yla],[F.vr,F.rh],[i-F.vlb,F.ylb],[i,n.y(i)]],W=[a,F.vla,F.yla],ee=[l,F.vla,F.yla],X=[a,i-F.vlb,F.ylb],pe=[l,i-F.vlb,F.ylb],ve=[a,F.vr,F.rh],He=[l,F.vr,F.rh];return{faces:[[c,h,ee,W],[W,ee,He,ve],[ve,He,pe,X],[X,pe,p,u]],rim:[c,h,ee,He,pe,p,u,X,ve,W],ridges:[[ve,He],[W,ee],[X,pe]],gable:q,gables:[q,q]}}let[m,v]=vs(o)??["gable","gable"],k=ws(o,[m,v]),w=m==="gable"?[a,n.vr,n.rh]:[t.u0+k.d0,n.vr,n.rh],g=v==="gable"?[l,n.vr,n.rh]:[t.u1-k.d1,n.vr,n.rh],$=[a,k.vah,k.yh],x=[a,k.vbh,k.yh],I=[l,k.vah,k.yh],E=[l,k.vbh,k.yh],H=m==="halfhip",A=v==="halfhip",C=[[c,h,...A?[I]:[],g,w,...H?[$]:[]],[w,g,...A?[E]:[],p,u,...H?[x]:[]]];m==="hip"&&C.push([u,c,w]),H&&C.push([x,$,w]),v==="hip"&&C.push([h,p,g]),A&&C.push([I,E,g]);let S=[c,h,...v==="gable"?[g]:A?[I,E]:[],p,u,...m==="gable"?[w]:H?[x,$]:[]],T=[[w,g]];m==="hip"&&T.push([c,w],[u,w]),H&&T.push([$,w],[x,w]),v==="hip"&&T.push([h,g],[p,g]),A&&T.push([I,g],[E,g]);let L=[[0,n.y(0)],[n.vr,n.rh],[i,n.y(i)]],R=[[0,n.y(0)],[k.vah,k.yh],[k.vbh,k.yh],[i,n.y(i)]],N=F=>F==="gable"?L:F==="halfhip"?R:null,j=[N(m),N(v)];return{faces:C,rim:S,ridges:T,gable:j[0]??j[1],gables:j}}function vs(o){if(o.shape!=="gable"&&o.shape!=="hip"&&o.shape!=="halfhip")return null;let e=o.shape,t=n=>n==="gable"||n==="hip"||n==="halfhip"?n:e;return[t(o.end_u0),t(o.end_u1)]}function ws(o,e){let t=mt(o),n=kn(o),i=t.w,r=Math.tan(Math.min(80,Math.max(0,o.pitch_a))*pt),s=Math.tan(Math.min(80,Math.max(0,o.pitch_b))*pt),a=t.u1-t.u0,l=e[0]!=="gable"&&e[1]!=="gable"?a/2:a,d=Math.min(n.y(0),n.y(i)),c=d+(n.rh-d)*.55,h=r>1e-6?Math.min(n.vr,(c-o.eave_a)/r):n.vr,p=s>1e-6?Math.max(n.vr,i-(c-o.eave_b)/s):n.vr,u=Math.min(l,Math.min(n.vr,i-n.vr)||i/2),b=Math.min(l-.1,(n.rh-c)/Math.max(.2,r)),_=m=>m==="hip"?u:m==="halfhip"?b:0;return{d0:_(e[0]),d1:_(e[1]),yh:c,vah:h,vbh:p}}function lg(o,e,t){let n=null;for(let i of o.faces){if(!K([e,t],i.map(k=>[k[0],k[1]])))continue;let[r,s]=i,a=i.slice(2).find(k=>Math.abs((s[0]-r[0])*(k[1]-r[1])-(s[1]-r[1])*(k[0]-r[0]))>1e-9);if(!a)continue;let l=s[0]-r[0],d=s[2]-r[2],c=s[1]-r[1],h=a[0]-r[0],p=a[2]-r[2],u=a[1]-r[1],b=d*u-c*p,_=c*h-l*u,m=l*p-d*h;if(Math.abs(_)<1e-9)continue;let v=r[2]-(b*(e-r[0])+m*(t-r[1]))/_;n=n===null?v:Math.min(n,v)}return n}function Pc(o,e,t){let n=e*pt,i={p:t,c:Math.cos(n),s:Math.sin(n)};if(o.points&&o.points.length>=3)return{...o,points:o.points.map(c=>Ue(i,c)),...ng(o.points.map(c=>Ue(i,c)))};let r=o.pivot??[(o.x0+o.x1)/2,(o.z0+o.z1)/2],s=Ue(i,r),a=s[0]-r[0],l=s[1]-r[1],d=(((o.rotation??0)+e)%360+360)%360;return d>180&&(d-=360),{...o,x0:o.x0+a,x1:o.x1+a,z0:o.z0+l,z1:o.z1+l,pivot:s,rotation:Math.abs(d)<1e-9?0:d}}function Tc(o,e,t){let[n,i]=Ue(xn(o),[e,t],!0),r=Math.min(o.x0,o.x1),s=Math.max(o.x0,o.x1),a=Math.min(o.z0,o.z1),l=Math.max(o.z0,o.z1);return o.axis==="x"?[n,o.flip?l-i:i-a]:[i,o.flip?s-n:n-r]}function ys(o,e){let[t,n]=Ue(xn(e),[(e.x0+e.x1)/2,(e.z0+e.z1)/2]),i=s=>Math.abs((s.x1-s.x0)*(s.z1-s.z0)),r=null;for(let s of o)s===e||s.dormer||s.open||s.shape==="flat"||s.shape==="parapet"||i(s)<i(e)*1.5||eg(s,t,n)&&(!r||i(s)<i(r))&&(r=s);return r}function zc(o,e,t){let n=mt(e),i=o.floors.flatMap(_=>_.rooms.filter(m=>m.points.length>=3&&_.elevation+_.height>e.base+.05)),r=o.settings.wall_exterior,s=i.map(_=>Sc(_.points,Math.max(r,...(_.wall_thickness??[]).map(m=>m??0))+.01)),a=.35,l=(_,m)=>{if(i.some(k=>K(_(a),k.points)))return!0;let v=_(-Math.min(.3,m/2));return s.some(k=>!K(v,k)&&[.05,.2,a].some(w=>K(_(w),k)))},d=[.15,.5,.85],c=d.map(_=>n.u0+(n.u1-n.u0)*_),h=d.map(_=>n.w*_),p=_=>_==="a"?c.some(m=>l(v=>n.at(m,-v),n.w)):_==="b"?c.some(m=>l(v=>n.at(m,n.w+v),n.w)):_==="u0"?h.some(m=>l(v=>n.at(n.u0-v,m),n.u1-n.u0)):h.some(m=>l(v=>n.at(n.u1+v,m),n.u1-n.u0)),u=e.overhang_sides??null,b=(_,m)=>{let v=u?.[_];return typeof v=="number"?Math.max(0,v):p(m)?0:t};return{a:b(0,"a"),b:b(1,"b"),u0:b(2,"u0"),u1:b(3,"u1")}}function Ac(o,e){let t=o.floors.filter(i=>i.rooms.length>0).sort((i,r)=>i.elevation-r.elevation),n=[...t].reverse().filter(i=>i.elevation<e.base-.05);if(e.x0!==void 0&&e.z0!==void 0&&e.x1!==void 0&&e.z1!==void 0){let i=Mc({x0:e.x0,z0:e.z0,x1:e.x1,z1:e.z1,points:e.points,rotation:e.rotation,pivot:e.pivot},0),r=i.reduce((h,p)=>h+p[0],0)/i.length,s=i.reduce((h,p)=>h+p[1],0)/i.length,a=[[r,s],...i.map(h=>[r+(h[0]-r)*.6,s+(h[1]-s)*.6])],l=h=>h.rooms.some(p=>p.points.length>=3&&a.some(u=>K(u,p.points))),d=t.find(h=>Math.abs(h.elevation-e.base)<=.05&&l(h));if(d)return d;let c=n.length>1?n.find(l):void 0;if(c)return c}return n[0]??t[0]}function Rc(o,e=t=>`roof_${t+1}`){let t=o.settings.roof?.pitch??35,n=o.settings.wall_exterior,i=o.floors.filter(l=>l.rooms.some(d=>d.points.length>=3)).sort((l,d)=>d.elevation-l.elevation),r=[],s=[],a=l=>Math.round(l*1e3)/1e3;for(let l of i){let d=l.rooms.filter(w=>w.points.length>=3),c=[...new Set(d.flatMap(w=>w.points.map(g=>a(g[0]))))].sort((w,g)=>w-g),h=[...new Set(d.flatMap(w=>w.points.map(g=>a(g[1]))))].sort((w,g)=>w-g),p=c.length-1,u=h.length-1,b=(w,g)=>w.some($=>K(g,$.points)),_=[];for(let w=0;w<u;w++){_.push([]);for(let g=0;g<p;g++){let $=[(c[g]+c[g+1])/2,(h[w]+h[w+1])/2];_[w].push(b(d,$)&&!b(s,$))}}let m=_.map(w=>w.map(()=>!1)),v=(w,g)=>_[g][w]&&!m[g][w],k=l.elevation+l.height;for(let w=0;w<u;w++)for(let g=0;g<p;g++){if(!v(g,w))continue;let $=g;for(;$+1<p&&v($+1,w);)$++;let x=w;for(;x+1<u&&Array.from({length:$-g+1},(C,S)=>v(g+S,x+1)).every(Boolean);)x++;for(let C=w;C<=x;C++)for(let S=g;S<=$;S++)m[C][S]=!0;let I=c[g]-n,E=c[$+1]+n,H=h[w]-n,A=h[x+1]+n;Math.min(E-I,A-H)<.8||r.push({id:e(r.length),x0:a(I),z0:a(H),x1:a(E),z1:a(A),shape:"gable",axis:E-I>=A-H?"x":"z",eave_a:a(k),eave_b:a(k),pitch_a:t,pitch_b:t,base:a(k),overhang:null})}s.push(...d)}return r}var gi=Math.PI/180,dg=1.13,cg=1.72,bi=.025,Yt=.07,Fc=.25;function mo(o,e){let t=[];for(let n of o.floors){if(e&&n.id!==e)continue;let{walls:i}=Mt(n.rooms,{exterior:o.settings.wall_exterior,interior:o.settings.wall_interior},n.walls??[]);for(let r of i){if(!r.exterior&&!r.free)continue;let s=r.b[0]-r.a[0],a=r.b[1]-r.a[1],l=Math.hypot(s,a);if(l<.5)continue;let d=a/l,c=-s/l,h=(r.height??n.height),p=r.sources.find(_=>_.room_id===r.roomLeft)?.edge??null,u={floorId:n.id,room:r.roomLeft,edge:p,free:!!r.free},b=(_,m,v,k)=>t.push({key:_,section:null,side:"top",flat:!1,o:m,eu:v,es:[0,1,0],n:k,lu:l,ls:h,pitch:90,span:()=>[0,l],facing:[k[0],k[2]],wall:u});b(`wall:${n.id}:${r.id}`,[r.a[0]+d*r.right,n.elevation,r.a[1]+c*r.right],[s/l,0,a/l],[d,0,c]),r.free&&b(`wall:${n.id}:${r.id}:back`,[r.b[0]-d*r.left,n.elevation,r.b[1]-c*r.left],[-s/l,0,-a/l],[-d,0,-c])}}return t}var Hc="ground";function hg(o){let e=[...o.floors.filter(t=>t.rooms.some(n=>n.points.length>=3))].sort((t,n)=>t.elevation-n.elevation);return e.find(t=>t.elevation>-.5)??e[0]??o.floors[0]??null}function ug(o,e){let t=(e.rotation??0)*Math.PI/180,n=[Math.cos(t),0,Math.sin(t)],i=[-Math.sin(t),0,Math.cos(t)],r=hg(o),s=n[0]*e.u+i[0]*e.v,a=n[2]*e.u+i[2]*e.v,l=r?r.elevation+(e.base!=null?e.base:lt(r,s,a)):e.base??0;return{key:Hc,section:null,side:"top",flat:!0,o:[0,l,0],eu:n,es:i,n:[0,1,0],lu:1e4,ls:1e4,pitch:0,span:()=>[-1e4,1e4],facing:[i[0],i[2]],unbounded:!0}}function Xt(o,e,t=Et(o)){return e.face===Hc?ug(o,e):e.face.startsWith("wall:")?mo(o,e.face.split(":")[1]).find(n=>n.key===e.face)??null:t.find(n=>n.key===e.face)??null}function xs(o){return o.floors.filter(t=>t.rooms.some(n=>n.points.length>=3)).sort((t,n)=>n.elevation-t.elevation)[0]??null}function pg(o,e){let t=o.settings.roof?.frame;if(t&&t.length===4&&t.every(r=>Number.isFinite(r)))return t;let n=e.rooms.flatMap(r=>r.points.map(s=>s[0])),i=e.rooms.flatMap(r=>r.points.map(s=>s[1]));return[Math.min(...n),Math.min(...i),Math.max(...n),Math.max(...i)]}function Et(o){let e=o.settings.roof;if(!e||e.type==="none")return[];if(e.type==="custom")return(e.sections??[]).flatMap(g=>mg(g,zc(o,g,g.overhang??e.overhang)));let t=xs(o);if(!t)return[];let[n,i,r,s]=pg(o,t),a=o.settings.wall_exterior+e.overhang,l=n-a,d=r+a,c=i-a,h=s+a,p=t.elevation+t.height;if(e.type==="flat")return[Cc("main",null,l,c,d,h,p+Fc)];let u=d-l>=h-c,b=e.ridge==="short"?!u:u,_=(b?h-c:d-l)/2,m=_*Math.tan(e.pitch*gi),v=(g,$,x)=>b?[g,p+x,(c+h)/2+$]:[(l+d)/2+$,p+x,g],[k,w]=b?[l,d]:[c,h];return[-1,1].map(g=>fi(`main:${g<0?"a":"b"}`,null,g<0?"a":"b",v(k,g*_,0),v(w,g*_,0),v(k,0,m),e.pitch,()=>[0,w-k]))}function mg(o,e){let t=mt(o),n=kn(o),i=(w,g,$)=>{let[x,I]=t.at(w,g);return[x,$,I]},r=Math.max(0,e.a),s=Math.max(0,e.b),a=t.u0-Math.max(0,e.u0),l=t.u1+Math.max(0,e.u1),d=l-a;if(o.shape==="flat"||o.shape==="parapet"){let w=mt({...o,rotation:0}),g=w.at(a,-r),$=w.at(l,t.w+s),x=Cc(o.id,o.id,Math.min(g[0],$[0]),Math.min(g[1],$[1]),Math.max(g[0],$[0]),Math.max(g[1],$[1]),o.eave_a+Fc);return[gg(x,xn(o))]}if(o.shape==="pent")return[fi(`${o.id}:a`,o.id,"a",i(a,-r,n.y(-r)),i(l,-r,n.y(-r)),i(a,t.w+s,n.y(t.w+s)),o.pitch_a,()=>[0,d])];let c=vs(o),h=c?ws(o,c):null,p=o.shape==="pyramid"||c?.[0]==="hip",u=o.shape==="pyramid"||c?.[1]==="hip",b=o.shape==="pyramid"?(t.u1-t.u0)/2:p?h.d0:0,_=o.shape==="pyramid"?(t.u1-t.u0)/2:u?h.d1:0,m=p?t.u0+b-a:0,v=u?l-(t.u1-_):0,k=[];if(n.vr>.3){let w=Math.hypot(n.vr+r,n.rh-n.y(-r));k.push(fi(`${o.id}:a`,o.id,"a",i(a,-r,n.y(-r)),i(l,-r,n.y(-r)),i(a,n.vr,n.rh),o.pitch_a,g=>[m*(g/w),d-v*(g/w)]))}if(t.w-n.vr>.3){let w=Math.hypot(t.w+s-n.vr,n.rh-n.y(t.w+s));k.push(fi(`${o.id}:b`,o.id,"b",i(l,t.w+s,n.y(t.w+s)),i(a,t.w+s,n.y(t.w+s)),i(l,n.vr,n.rh),o.pitch_b,g=>[v*(g/w),d-m*(g/w)]))}if(p||u){let w=n.y(-r),g=n.y(t.w+s),$=[];p&&$.push([`${o.id}:c`,"c",i(a,t.w+s,g),i(a,-r,w),i(t.u0+b,n.vr,n.rh)]),u&&$.push([`${o.id}:d`,"d",i(l,-r,w),i(l,t.w+s,g),i(t.u1-_,n.vr,n.rh)]);for(let[x,I,E,H,A]of $){let C=fg(x,o.id,I,E,H,A);C&&k.push(C)}}return k}function fg(o,e,t,n,i,r){let s=po(Qt(i,n));if(s<.3)return null;let a=It(Qt(i,n)),l=Qt(r,n),d=l[0]*a[0]+l[1]*a[1]+l[2]*a[2],c=[l[0]-a[0]*d,l[1]-a[1]*d,l[2]-a[2]*d],h=po(c);if(h<.3)return null;let p=It(c),u=It(Oc(a,p));u[1]<0&&(u=[-u[0],-u[1],-u[2]]);let b=It([-p[0],0,-p[2]]),_=Math.atan2(p[1],Math.hypot(p[0],p[2]))/gi;return{key:o,section:e,side:t,flat:!1,o:n,eu:a,es:p,n:u,lu:s,ls:h,pitch:_,span:v=>{let k=Math.min(1,Math.max(0,v/h));return[d*k,s-(s-d)*k]},facing:[b[0],b[2]]}}function fi(o,e,t,n,i,r,s,a){let l=It(Qt(i,n)),d=It(Qt(r,n)),c=It(Oc(l,d));c[1]<0&&(c=[-c[0],-c[1],-c[2]]);let h=It([-d[0],0,-d[2]]);return{key:o,section:e,side:t,flat:!1,o:n,eu:l,es:d,n:c,lu:po(Qt(i,n)),ls:po(Qt(r,n)),pitch:s,span:a,facing:[h[0],h[2]]}}function gg(o,e){if(!e)return o;let t=a=>{let[l,d]=Ue({p:[0,0],c:e.c,s:e.s},[a[0],a[2]]);return[l,a[1],d]},[n,i]=Ue(e,[o.o[0],o.o[2]]),[r,s]=Ue({p:[0,0],c:e.c,s:e.s},o.facing);return{...o,o:[n,o.o[1],i],eu:t(o.eu),es:t(o.es),n:t(o.n),facing:[r,s]}}function Cc(o,e,t,n,i,r,s){let a=i-t>=r-n,l=a?i-t:r-n,d=a?r-n:i-t;return{key:`${o}:top`,section:e,side:"top",flat:!0,o:[t,s,n],eu:a?[1,0,0]:[0,0,1],es:a?[0,0,1]:[1,0,0],n:[0,1,0],lu:l,ls:d,pitch:0,span:()=>[0,l],facing:a?[0,1]:[1,0]}}function ks(o){let e=o.module_w||dg,t=o.module_h||cg;return o.portrait===!1?[t,e]:[e,t]}function Lc(o){return o.layout?.length?o.layout.slice(0,40).map(e=>Math.max(0,Math.min(60,Math.round(e)||0))):Array.from({length:Math.max(1,Math.min(40,Math.round(o.rows)||1))},()=>Math.max(1,Math.min(60,Math.round(o.cols)||1)))}function $s(o,e){return o.flat?Math.min(45,Math.max(0,e.tilt??15))*gi:o.wall?Math.min(90,Math.max(0,e.tilt??0))*gi:0}function Jt(o,e){let[t,n]=ks(e),i=Lc(e),r=Math.max(1,...i),a=(i.length-1)*Dc(o,e)+n*Math.cos($s(o,e));return[r*t+(r-1)*bi,a]}function Dc(o,e){let[,t]=ks(e),n=$s(o,e);return o.wall?t*Math.cos(n)+bi:o.flat?t*Math.cos(n)+Math.max(.3,2*t*Math.sin(n)):t+bi}function bg(o,e,t=!1){let[n,i]=ks(e),r=[],s=$s(o,e),a=i*Math.cos(s),l=Dc(o,e),d=Lc(e),c=Math.max(1,...d),h=new Set(e.skip??[]),p=!!o.wall&&n>o.lu+1e-6,u=(_,m,v)=>[o.o[0]+o.eu[0]*_+o.es[0]*m+o.n[0]*v,o.o[1]+o.eu[1]*_+o.es[1]*m+o.n[1]*v,o.o[2]+o.eu[2]*_+o.es[2]*m+o.n[2]*v],b=(_,m)=>{if(o.unbounded)return!0;if(m<-1e-6||m>o.ls+1e-6)return!1;let[v,k]=o.span(m);return _>=v-1e-6&&_<=k+1e-6};return d.forEach((_,m)=>{let v=e.align==="right"?c-_:e.align==="center"?(c-_)/2:0;for(let k=0;k<_;k++){let w=`${m}:${k}`,g=h.has(w);if(g&&!t)continue;let $=e.u+(k+v)*(n+bi),x=e.v+m*l,I=$+n,E=x+(o.flat||o.wall?a:i);if(p){if(!(b(($+I)/2,x)&&b(($+I)/2,E)))continue}else if(![[$,x],[I,x],[I,E],[$,E]].every(([L,R])=>b(L,R)))continue;if(o.wall&&s>.001){let L=Yt+i*Math.sin(s),[R,N]=e.flip?[L,Yt]:[Yt,L],j=[u($,x,R),u(I,x,R),u(I,E,N),u($,E,N)],F=e.flip?x:E,q=[$+.05,I-.05].map(W=>[u(W,F,0),u(W,F,L)]);r.push({corners:j,posts:q,cell:w,skipped:g});continue}if(!o.flat){r.push({corners:[u($,x,Yt),u(I,x,Yt),u(I,E,Yt),u($,E,Yt)],posts:[],cell:w,skipped:g});continue}let H=.15,A=H+i*Math.sin(s),[C,S]=e.flip?[E,x]:[x,E],T=[u($,C,H),u(I,C,H),u(I,S,A),u($,S,A)];r.push({corners:T,posts:[$+.05,I-.05].flatMap(L=>[[u(L,C,0),u(L,C,H)],[u(L,S,0),u(L,S,A)]]),cell:w,skipped:g})}}),r}function Qt(o,e){return[o[0]-e[0],o[1]-e[1],o[2]-e[2]]}function po(o){return Math.hypot(o[0],o[1],o[2])}function It(o){let e=po(o)||1;return[o[0]/e,o[1]/e,o[2]/e]}function Oc(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}var _g=.78,vg=1.18;function wg(o){return{id:o.id,face:o.face,u:o.u,v:o.v,rows:1,cols:1,portrait:!0,tilt:0,module_w:o.w||_g,module_h:o.h||vg}}function yg(o,e){let t=bg(o,wg(e))[0];if(!t)return null;let n=i=>[i[0]-o.n[0]*.05,i[1]-o.n[1]*.05,i[2]-o.n[2]*.05];return[n(t.corners[0]),n(t.corners[1]),n(t.corners[2]),n(t.corners[3])]}function Ss(o,e,t){let n=e?yg(e,t):null;if(!n)return null;let i=(n[0][0]+n[2][0])/2,r=(n[0][1]+n[2][1])/2,s=(n[0][2]+n[2][2])/2;for(let a of[...o.floors].sort((l,d)=>d.elevation-l.elevation)){if(a.elevation>r)continue;let l=a.rooms.find(d=>K([i,s],d.points));if(l)return{floor:a,roomId:l.id,corners:n}}return null}function _i(o,e){let t=o.settings.roof?.windows??[];if(!t.length)return[];let n=new Map(Et(o).map(i=>[i.key,i]));return t.filter(i=>Ss(o,n.get(i.face),i)?.roomId===e)}function Wc(o,e){let[t,n]=Jt(o,e);return[o.o[0]+o.eu[0]*(e.u+t/2)+o.es[0]*(e.v+n/2),o.o[2]+o.eu[2]*(e.u+t/2)+o.es[2]*(e.v+n/2)]}var xg=new Set(["window","door","opening","garage_door"]),$n=null;function kg(o,e,t,n){(!$n||$n.entities!==o.entities||$n.building!==e)&&($n={entities:o.entities,building:e,rooms:new Map});let i=$n.rooms.get(n.id);return i||(i=wn(o,t,n,_i(e,n.id)).shown,$n.rooms.set(n.id,i)),i}function Pt(o,e,t){let n=t?e.floors.filter(r=>r.id===t):[...e.floors].sort((r,s)=>r.elevation-s.elevation),i=[];for(let r of n)for(let[s,a]of ae(r).entries()){if(!a.name?.trim()||a.outdoor&&ae(r).findIndex(m=>m.outdoor&&m.area_id===a.area_id&&m.name===a.name)<s)continue;let l=kg(o,e,r,a),d=l.filter(m=>B(m)==="light"&&o.states[m]),c=d.filter(m=>o.states[m].state==="on"),h=l.filter(m=>{let v=o.states[m];return B(m)==="binary"&&v?.state==="on"&&xg.has(String(v.attributes.device_class??""))}).length,p=l.some(m=>B(m)==="media"&&o.states[m]?.state==="playing"),u=Ke(o,r,a,"temperature"),b=u===null?null:St(o,u);if(b===null&&a.climate?.temperature!=="none"){let m=l.filter(v=>B(v)==="climate").map(v=>o.states[v]?.attributes.current_temperature).find(v=>typeof v=="number");typeof m=="number"&&(b=m)}let _=Ke(o,r,a,"humidity");i.push({floorId:r.id,roomId:a.id,name:a.name,temp:b,humidity:_,lights:d,lightsOn:c,open:h,playing:p,active:c.length>0||h>0||p})}return i}function Nc(o){return o.lightsOn.length?["turn_off",o.lightsOn]:["turn_on",o.lights]}function Bc(o,e){return(e.settings.favorites??[]).filter(t=>o.states[t]).map(t=>{let[n,i]=ht(t);return{id:t,domain:n,service:i,on:n==="homeassistant"&&o.states[t].state==="on"}})}var Sn=(o,e=4)=>(o.length>e?[...o.slice(0,e),"\u2026"]:o).join(", ");function Vc(o){let e=new Set;return o.openings.filter(t=>(t.open||t.tilted)&&!e.has(t.id)&&!!e.add(t.id))}function Kc(o,e){let t=[];for(let h of o.alerts)t.push({kind:"alert",level:2,title:h.text,detail:"",targets:[h]});let n=Vc(o);if(n.length){let h=n.map(u=>u.tilted?`${u.room} (${e.tilted})`:u.room).filter(Boolean),p=n.map(u=>({entity:u.entity,opening:u.id,floorId:u.floorId,roomId:u.roomId,label:[u.room,u.name,u.tilted?`(${e.tilted})`:""].filter(Boolean).join(" ")}));t.push({kind:"open",level:1,title:e.open(n.length),detail:Sn([...new Set(h)]),targets:p})}if(o.unlocked.length&&t.push({kind:"unlocked",level:1,title:e.unlocked(o.unlocked.length),detail:Sn(o.unlocked.map(h=>h.name)),targets:o.unlocked.map(h=>({entity:h.entity,floorId:h.floorId,roomId:h.roomId,label:h.name})),action:{kind:"lock",entities:o.unlocked.flatMap(h=>h.entity?[h.entity]:[])}}),o.people.length){let h=o.people.filter(_=>_.home),p=o.people.filter(_=>!_.home),u=h.length?`${e.home}: ${Sn(h.map(_=>_.room?`${_.name} (${_.room})`:_.name))}`:e.nobodyHome,b=h.filter(_=>_.roomId).map(_=>({floorId:_.floorId,roomId:_.roomId,label:`${_.name} \xB7 ${_.room}`}));t.push({kind:"people",level:0,title:u,detail:p.length?`${e.away}: ${Sn(p.map(_=>_.name))}`:"",targets:b})}let i=o.household.filter(h=>h.hot),r=o.household.filter(h=>!h.hot);for(let h of i)t.push({kind:"household",level:1,title:h.text,detail:"",targets:h.entity?[{entity:h.entity}]:[]});r.length&&t.push({kind:"household",level:0,title:r[0].text,detail:Sn(r.slice(1).map(h=>h.text),3),targets:[]});let s=o.lights.filter(h=>h.count>0),a=s.reduce((h,p)=>h+p.count,0);if(a){let h=s.flatMap(p=>p.on??[]);t.push({kind:"lights",level:0,title:e.lights(a),detail:Sn(s.map(p=>p.room)),targets:s.map(p=>({floorId:p.floorId,roomId:p.roomId,label:p.count>1?`${p.room} (${p.count})`:p.room})),...h.length?{action:{kind:"lights_off",entities:h}}:{}})}for(let h of o.cars){let p=h.soc!==null?`${Math.round(h.soc)} %`:"",u=h.present?h.charging?e.charging:"":e.carAway;(u||p)&&t.push({kind:"car",level:0,title:h.name,detail:[u,p].filter(Boolean).join(" \xB7 "),targets:[]})}let l=o.energy;if(l&&(l.consumption!==null||l.solar!==null)){let h=[];l.solar!==null&&l.solar>5&&h.push(`${e.energySolar} ${e.watts(l.solar)}`),l.grid!==null&&Math.abs(l.grid)>5&&h.push(`${l.grid<0?e.energyFeed:e.energyGrid} ${e.watts(Math.abs(l.grid))}`),l.soc!==null&&h.push(`${e.battery} ${Math.round(l.soc)} %`),t.push({kind:"energy",level:0,title:l.consumption!==null?`${e.energyUse} ${e.watts(l.consumption)}`:h.shift(),detail:h.join(" \xB7 "),targets:[]})}let d=h=>h.level===2?0:o.away&&h.kind==="people"?1:h.level===1?2:3,c=t.map((h,p)=>({it:h,n:p})).sort((h,p)=>d(h.it)-d(p.it)||h.n-p.n).map(h=>h.it);return c.some(h=>h.level>0)||c.unshift({kind:"calm",level:0,title:e.calm,detail:e.calmDetail,targets:[]}),c}function Uc(o){let e=o.filter(r=>r.level===2);if(e.length)return{text:e.length>1?`${e[0].title} (+${e.length-1})`:e[0].title,level:2};let t=o.filter(r=>r.level===1),n=o.find(r=>r.kind==="lights");return t.length?{text:[...t.slice(0,2).map(r=>r.title),...n&&t.length<2?[n.title]:[]].join(" \xB7 "),level:1}:{text:[o.find(r=>r.kind==="calm")?.title??"",n?.title??""].filter(Boolean).join(" \xB7 "),level:0}}function Gc(o,e){let t=[];for(let n of Vc(o))t.push({kind:"open",title:[n.room,n.name,n.tilted?`(${e.tilted})`:""].filter(Boolean).join(" \xB7 "),target:{entity:n.entity,opening:n.id,floorId:n.floorId,roomId:n.roomId}});for(let n of o.unlocked)t.push({kind:"unlocked",title:n.name,target:{entity:n.entity,floorId:n.floorId,roomId:n.roomId},...n.entity?{action:{kind:"lock",entities:[n.entity]}}:{}});for(let n of o.lights)n.count<=0||t.push({kind:"lights",title:`${n.room} \xB7 ${e.lights(n.count)}`,target:{floorId:n.floorId,roomId:n.roomId},...n.on?.length?{action:{kind:"lights_off",entities:n.on}}:{}});return t}var $g=new Set(["lights","climate","action","link"]);function Ms(o){if(!Array.isArray(o))return[];let e=[];for(let t of o)if(!(!t||typeof t!="object"||!$g.has(String(t.kind)))&&!(t.kind==="action"&&!/^[a-z_]+\.[a-z0-9_]+$/.test(String(t.entity??"")))&&!(t.kind==="link"&&!/^\/[^/]/.test(String(t.path??"")))&&(e.push({kind:t.kind,name:typeof t.name=="string"?t.name.slice(0,24):void 0,icon:typeof t.icon=="string"?t.icon.slice(0,4):void 0,entity:t.entity,path:t.path}),e.length===2))break;return e}function jc(o,e){return[...o].sort((t,n)=>t.elevation-n.elevation).map(t=>{let n=e.filter(i=>i.floorId===t.id);return{id:t.id,name:t.name,rooms:n,lightsOn:n.reduce((i,r)=>i+r.lightsOn.length,0)}}).filter(t=>t.rooms.length>0)}function qc(o,e,t,n,i=[]){let r=o.length===2?o.map(s=>({id:`floor:${s.id}`,label:s.name,badge:s.lightsOn})):o.length?[{id:"rooms",label:"",badge:o.reduce((s,a)=>s+a.lightsOn,0)}]:[];return[{id:"now",label:"",badge:e},...r,...n?[{id:"covers",label:"",badge:t}]:[],...i,{id:"more",label:"",badge:0}]}var Sg=5;function Zc(o,e=Sg){let t=[...o];if(t.length>e){let i=t.filter(r=>r.id.startsWith("floor:"));if(i.length>1){let r=t.indexOf(i[0]);t=t.filter(s=>!s.id.startsWith("floor:")),t.splice(r,0,{id:"rooms",label:"",badge:i.reduce((s,a)=>s+a.badge,0)})}}let n=[];for(;t.length>e;){let i=t.length-2;if(i<1||t[i].id==="rooms"||t[i].id.startsWith("floor:"))break;n.unshift(...t.splice(i,1))}return{bar:t,over:n}}function Yc(o,e,t,n){let i=typeof n=="number"&&Number.isFinite(n)?Math.round(n):null;return{entity:o,name:e,position:i,shut:t==="closed"||i===0}}var Mg={alert:"\u26A0\uFE0F",open:"\u{1FA9F}",unlocked:"\u{1F513}",people:"\u{1F464}",household:"\u{1F9FA}",lights:"\u{1F4A1}",energy:"\u26A1",car:"\u{1F697}",calm:"\u2705"},Ig={open:"\u{1FA9F}",unlocked:"\u{1F513}",lights:"\u{1F4A1}"},Is=class extends ne{static properties={items:{attribute:!1},stops:{attribute:!1},labels:{attribute:!1},favorites:{attribute:!1},summary:{attribute:!1},mode:{reflect:!0},_open:{state:!0},_step:{state:!0},_did:{state:!0}};constructor(){super(),this.items=[],this.stops=[],this.favorites=[],this.summary={text:"",level:0},this.mode="bar",this._open=null,this._step=0,this._did=0}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}willUpdate(e){e.has("mode")&&(this._open=null,this.mode==="check"&&(this._step=0,this._did=0))}updated(e){if(this.mode==="check"&&(e.has("mode")||e.has("_step"))){let t=this.stops[this._step];t&&this.fire("now-go",t.target)}}tapRow(e,t){if(e.targets.length){if(e.targets.length===1)return this.fire("now-go",e.targets[0]);this._open=this._open===t?null:t}}actLabel(e){return e.kind==="lock"?this.labels.lock:this.labels.lightsOff}renderBar(){return f`<button class="bar level${this.summary.level}" @click=${()=>this.fire("now-mode","page")}>
      <span class="dot" aria-hidden="true"></span>
      <span class="sum">${this.summary.text}</span>
      <span class="go" aria-hidden="true">›</span>
    </button>`}renderPage(){return f`<header>
        <b>${this.labels.title}</b>
        <button class="x" aria-label=${this.labels.close} @click=${()=>this.fire("now-mode","bar")}>✕</button>
      </header>
      ${this.favorites.length?f`<div class="favs">${this.favorites.map(e=>f`<button @click=${()=>this.fire("now-fav",e.entity)}>★ ${e.name}</button>`)}</div>`:y}
      <ul>
        ${this.items.map((e,t)=>{let n=e.targets.length>1,i=this._open===t;return f`<li class="level${e.level}">
            <div class="line">
              <button class="row" ?disabled=${!e.targets.length} aria-expanded=${n?i:y} @click=${()=>this.tapRow(e,t)}>
                <span class="icon" aria-hidden="true">${Mg[e.kind]}</span>
                <span class="text"><b>${e.title}</b>${e.detail?f`<small>${e.detail}</small>`:y}</span>
                ${e.targets.length?f`<span class="go" aria-hidden="true">${n?i?"\u25BE":"\u25B8":"\u203A"}</span>`:y}
              </button>
              ${e.action?f`<button class="act" @click=${()=>this.fire("now-act",e.action)}>${this.actLabel(e.action)}</button>`:y}
            </div>
            ${n&&i?f`<div class="places">
                  ${e.targets.map(r=>f`<button class="place" @click=${()=>this.fire("now-go",r)}>${r.label??""}<span aria-hidden="true">›</span></button>`)}
                </div>`:y}
          </li>`})}
      </ul>
      <footer>
        <button class="check" @click=${()=>this.fire("now-mode","check")}>
          <b>🚪 ${this.labels.check}</b>
          <small>${this.labels.checkHint}</small>
        </button>
      </footer>`}renderCheck(){let e=this.stops[this._step],t=f`<button class="x" aria-label=${this.labels.close} @click=${()=>this.fire("now-mode","bar")}>✕</button>`;if(!e)return f`<div class="card">
        <div class="card-top"><b>✅ ${this.stops.length?this.labels.checkDone:this.labels.checkNothing}</b>${t}</div>
        <div class="card-btns"><button class="primary" @click=${()=>this.fire("now-mode","bar")}>${this.labels.done}</button></div>
      </div>`;let n=()=>this._step+=1,i=this.stops.slice(this._step).filter(s=>s.kind==="lights"&&s.action),r=e.kind==="lights"&&i.length>1?[...new Set(i.flatMap(s=>s.action.entities))]:null;return f`<div class="card">
      <div class="card-top">
        <span class="icon" aria-hidden="true">${Ig[e.kind]}</span>
        <span class="text"><b>${e.title}</b><small>${this._step+1} / ${this.stops.length}${e.kind==="open"?f` · ${this.labels.windowHint}`:y}</small></span>
        ${t}
      </div>
      <div class="card-btns">
        ${e.action?f`<button
              class="primary"
              @click=${()=>{this.fire("now-act",e.action),this._did+=1,n()}}
            >
              ${this.actLabel(e.action)}
            </button>`:y}
        <button @click=${n}>${this.labels.next}</button>
      </div>
      ${r?f`<div class="card-btns">
            <button
              @click=${()=>{this.fire("now-act",{kind:"lights_off",entities:r}),this._step=this.stops.length}}
            >
              ${this.labels.allLightsOff.replace("{n}",String(r.length))}
            </button>
          </div>`:y}
    </div>`}render(){return this.mode==="page"?this.renderPage():this.mode==="check"?this.renderCheck():this.renderBar()}static styles=se`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 0;
      color: #e8f0ff;
      font: 14px/1.3 var(--hs3d-font, system-ui, sans-serif);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    /* ---- the line under the house */
    .bar {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      min-height: 44px;
      padding: 8px 14px;
      background: #0e1626;
      border: 1px solid rgba(120, 160, 255, 0.25);
      border-radius: 999px;
      text-align: left;
    }
    .dot {
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #3ddc84;
    }
    .level1 .dot {
      background: #ffb547;
    }
    .level2 .dot {
      background: #ff5a5a;
    }
    .bar.level2 {
      border-color: #ff5a5a;
    }
    .sum {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 600;
    }
    .go {
      flex: none;
      opacity: 0.6;
    }
    /* ---- the page */
    :host([mode="page"]) {
      background: #0b1220;
    }
    header {
      display: flex;
      align-items: center;
      padding: 14px 10px 8px 18px;
    }
    header b {
      flex: 1;
      font-size: 19px;
    }
    .x {
      flex: none;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: none;
      border: 0;
      font-size: 18px;
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0 10px;
      overflow-y: auto;
      overscroll-behavior: contain;
      flex: 1;
      min-height: 0;
    }
    li {
      border-radius: 14px;
      margin-bottom: 6px;
      background: #121c30;
    }
    li.level2 {
      background: rgba(255, 70, 70, 0.18);
    }
    .line {
      display: flex;
      align-items: center;
      gap: 6px;
      padding-right: 8px;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      min-width: 0;
      min-height: 56px;
      padding: 10px 6px 10px 12px;
      background: none;
      border: 0;
      text-align: left;
    }
    .row:disabled {
      cursor: default;
    }
    .icon {
      flex: none;
      width: 28px;
      text-align: center;
      font-size: 19px;
    }
    .text {
      flex: 1;
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    .text b {
      font-weight: 600;
      font-size: 15px;
    }
    .text small {
      opacity: 0.75;
      font-size: 13px;
    }
    .level2 .text b {
      color: #ff9a9a;
    }
    .level1 .text b {
      color: #ffc46b;
    }
    .act {
      flex: none;
      min-height: 40px;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid #00e5ff;
      background: rgba(0, 229, 255, 0.12);
      color: #7df3ff;
      font-weight: 600;
    }
    .places {
      display: grid;
      gap: 2px;
      padding: 0 8px 8px 50px;
    }
    .place {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      min-height: 40px;
      align-items: center;
      padding: 6px 10px;
      border-radius: 10px;
      background: rgba(120, 160, 255, 0.1);
      border: 0;
      text-align: left;
    }
    footer {
      padding: 8px 10px calc(10px + env(safe-area-inset-bottom, 0px));
    }
    .check {
      display: grid;
      gap: 2px;
      width: 100%;
      padding: 12px 16px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: #16233c;
      text-align: left;
    }
    .check b {
      font-size: 15px;
    }
    .check small {
      opacity: 0.75;
    }
    .favs {
      display: flex;
      gap: 8px;
      padding: 0 10px 10px;
      overflow-x: auto;
    }
    .favs button {
      flex: none;
      min-height: 46px;
      padding: 8px 16px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: #16233c;
      font-weight: 600;
    }
    /* ---- the house check */
    .card {
      background: #0e1626;
      border: 1px solid rgba(120, 160, 255, 0.3);
      border-radius: 16px;
      padding: 8px 8px 10px 12px;
    }
    .card-top {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .card-top > b {
      flex: 1;
      font-size: 15px;
      padding: 6px 0;
    }
    .card-btns {
      display: flex;
      gap: 8px;
      padding: 6px 4px 0 0;
    }
    .card-btns button {
      flex: 1;
      min-height: 44px;
      border-radius: 999px;
      border: 1px solid rgba(120, 160, 255, 0.35);
      background: #16233c;
      font-weight: 600;
    }
    .card-btns .primary {
      border-color: #00e5ff;
      background: #00e5ff;
      color: #06101c;
    }
  `};customElements.get("hs3d-now-list")||customElements.define("hs3d-now-list",Is);var Eg={now:"\u25CF",rooms:"\u25A6",covers:"\u25A4",more:"\u22EF"},Es=class extends ne{static properties={slots:{attribute:!1},floors:{attribute:!1},covers:{attribute:!1},more:{attribute:!1},group:{attribute:!1},labels:{attribute:!1},sheet:{},floorId:{},active:{},level:{type:Number},attention:{},roomId:{}};constructor(){super(),this.slots=[],this.floors=[],this.covers=[],this.more=[],this.group=null,this.sheet=null,this.floorId=null,this.active=null,this.level=0,this.attention="",this.roomId=null}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}slotLabel(e){return e.label||(e.id==="now"?this.labels.now:e.id==="rooms"?this.labels.rooms:e.id==="covers"?this.labels.covers:this.labels.more)}renderRooms(){let e=this.floors.find(t=>t.id===this.floorId)??this.floors[0];return e?f`${this.floors.length>1&&this.slots.some(t=>t.id==="rooms")?f`<div class="tabs">${this.floors.map(t=>f`<button aria-pressed=${t.id===e.id} @click=${()=>this.fire("nav-floor",t.id)}>${t.name}</button>`)}</div>`:y}
      <div class="tiles">
        <button class="tile whole" @click=${()=>this.fire("nav-room",{floorId:e.id,roomId:null})}><b>${this.labels.wholeFloor}</b><small>${e.name}</small></button>
        ${e.rooms.map(t=>f`<button class="tile ${t.active?"on":""}" aria-pressed=${t.roomId===this.roomId} @click=${()=>this.fire("nav-room",{floorId:t.floorId,roomId:t.roomId})}>
            <b>${t.name}</b>
            <small>${t.temp!==null?`${t.temp.toLocaleString(void 0,{maximumFractionDigits:1})}\xB0`:""}</small>
            <span class="marks">
              ${t.lightsOn.length?f`<span class="mark light">💡 ${t.lightsOn.length}</span>`:y} ${t.open?f`<span class="mark open">🪟 ${t.open}</span>`:y}
              ${t.playing?f`<span class="mark">♪</span>`:y}
            </span>
          </button>`)}
      </div>`:y}renderCovers(){let e=(t,n)=>this.fire("nav-cover",{entities:t,service:n});return f`${this.covers.map(t=>f`<section>
        <header>
          <b>${t.name}</b>
          <button @click=${()=>e(t.items.map(n=>n.entity),"open_cover")}>▲ ${this.labels.allUp}</button>
          <button @click=${()=>e(t.items.map(n=>n.entity),"close_cover")}>▼ ${this.labels.allDown}</button>
        </header>
        ${t.items.map(n=>f`<div class="cover">
            <span class="name">${n.name}</span>
            <span class="pos">${n.position!==null?`${n.position} %`:""}</span>
            <button aria-label="▲" @click=${()=>e([n.entity],"open_cover")}>▲</button>
            <button aria-label="■" @click=${()=>e([n.entity],"stop_cover")}>■</button>
            <button aria-label="▼" @click=${()=>e([n.entity],"close_cover")}>▼</button>
          </div>`)}
      </section>`)}`}renderGroup(){let e=this.group;if(!e)return y;let t=(n,i)=>this.fire("nav-group",{entities:n,on:i});return f`${e.floors.map(n=>f`<section>
        <header>
          <b>${n.name}</b>
          ${e.allOn?f`<button @click=${()=>t(n.items.map(i=>i.entity),!0)}>${this.labels.allOn}</button>`:y}
          <button @click=${()=>t(n.items.filter(i=>i.on).map(i=>i.entity),!1)}>${this.labels.allOff}</button>
        </header>
        ${n.items.map(i=>f`<div class="cover">
            <span class="name">${i.name}</span>
            <span class="pos">${i.detail}</span>
            <button class="power" aria-pressed=${i.on} @click=${()=>t([i.entity],!i.on)}>${i.on?this.labels.on:this.labels.off}</button>
          </div>`)}
      </section>`)}`}renderMore(){return f`<div class="more">
      ${this.more.map(e=>f`<button aria-pressed=${e.pressed===void 0?y:e.pressed} @click=${()=>this.fire("nav-more",e.id)}>
          <span class="icon" aria-hidden="true">${e.icon}</span>
          <span class="text"><b>${e.label}</b>${e.hint?f`<small>${e.hint}</small>`:y}</span>
          ${e.pressed===void 0?y:f`<span class="switch" aria-hidden="true"></span>`}
        </button>`)}
    </div>`}render(){let e=this.sheet==="rooms"?"":this.sheet==="covers"?this.labels.covers:this.sheet==="more"?this.labels.more:this.sheet==="group"?this.group?.title??"":"";return f`${this.sheet?f`<div class="veil" @click=${()=>this.fire("nav-close")}></div>
            <div class="sheet" role="dialog">
              ${e?f`<h3>${e}</h3>`:y} ${this.sheet==="rooms"?this.renderRooms():this.sheet==="covers"?this.renderCovers():this.sheet==="group"?this.renderGroup():this.renderMore()}
            </div>`:y}
      ${this.attention&&!this.sheet&&this.active!=="now"?f`<button class="attention level${this.level}" @click=${()=>this.fire("nav-slot","now")}><span class="dot"></span><span class="sum">${this.attention}</span><span aria-hidden="true">›</span></button>`:y}
      <nav>
        ${this.slots.map(t=>f`<button class="slot" aria-pressed=${this.active===t.id} @click=${()=>this.fire("nav-slot",t.id)}>
            <span class="glyph ${t.id==="now"?`dot level${this.level}`:""}" aria-hidden="true">${t.id==="now"?"":t.icon?t.icon:t.id.startsWith("floor:")?"\u25A6":Eg[t.id]}</span>
            <span class="label">${this.slotLabel(t)}</span>
            ${t.badge?f`<span class="badge">${t.badge}</span>`:y}
          </button>`)}
      </nav>`}static styles=se`
    :host {
      display: block;
      color: #e8f0ff;
      font: 14px/1.3 var(--hs3d-font, system-ui, sans-serif);
    }
    button {
      font: inherit;
      color: inherit;
      cursor: pointer;
    }
    nav {
      position: relative;
      z-index: 3;
      display: flex;
      gap: 2px;
      padding: 6px 6px calc(6px + env(safe-area-inset-bottom, 0px));
      background: #0b1220;
      border-top: 1px solid rgba(120, 160, 255, 0.22);
    }
    .slot {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      min-height: 52px;
      display: grid;
      justify-items: center;
      align-content: center;
      gap: 3px;
      background: none;
      border: 0;
      border-radius: 14px;
      padding: 4px 2px;
    }
    .slot[aria-pressed="true"] {
      background: rgba(0, 229, 255, 0.16);
      color: #7df3ff;
    }
    .glyph {
      font-size: 18px;
      line-height: 20px;
      height: 20px;
    }
    .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #3ddc84;
      display: inline-block;
    }
    .glyph.dot {
      margin-top: 3px;
      height: 14px;
    }
    .level1.dot,
    .level1 .dot {
      background: #ffb547;
    }
    .level2.dot,
    .level2 .dot {
      background: #ff5a5a;
    }
    .label {
      font-size: 11.5px;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .badge {
      position: absolute;
      top: 2px;
      left: calc(50% + 8px);
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      box-sizing: border-box;
      border-radius: 9px;
      background: #ffb547;
      color: #1a1200;
      font-size: 11px;
      font-weight: 700;
      line-height: 18px;
      text-align: center;
    }
    .attention {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: center;
      gap: 10px;
      width: calc(100% - 16px);
      margin: 0 8px 6px;
      min-height: 40px;
      padding: 6px 14px;
      border-radius: 999px;
      background: #0e1626;
      border: 1px solid rgba(255, 181, 71, 0.6);
      text-align: left;
    }
    .attention.level2 {
      border-color: #ff5a5a;
    }
    .sum {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-weight: 600;
    }
    .veil {
      position: fixed;
      inset: 0;
      z-index: 1;
      background: rgba(0, 0, 0, 0.45);
    }
    .sheet {
      position: relative;
      z-index: 2;
      max-height: 62vh;
      overflow-y: auto;
      overscroll-behavior: contain;
      margin: 0 8px 6px;
      padding: 12px;
      border-radius: 18px;
      background: #0e1626;
      border: 1px solid rgba(120, 160, 255, 0.25);
    }
    h3 {
      margin: 0 0 10px 4px;
      font-size: 17px;
    }
    .tabs {
      display: flex;
      gap: 6px;
      margin-bottom: 10px;
      overflow-x: auto;
    }
    .tabs button {
      flex: none;
      min-height: 38px;
      padding: 6px 14px;
      border-radius: 999px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: none;
    }
    .tabs button[aria-pressed="true"] {
      background: #00e5ff;
      border-color: #00e5ff;
      color: #06101c;
      font-weight: 600;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
      gap: 8px;
    }
    .tile {
      position: relative;
      min-height: 76px;
      display: grid;
      align-content: start;
      gap: 2px;
      padding: 10px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.2);
      background: #121c30;
      text-align: left;
    }
    .tile.on {
      border-color: rgba(255, 196, 107, 0.7);
      background: #1d2334;
    }
    .tile[aria-pressed="true"] {
      border-color: #00e5ff;
    }
    .tile.whole {
      background: #16233c;
    }
    .tile b {
      font-size: 14px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tile small {
      opacity: 0.75;
      min-height: 16px;
    }
    .marks {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      font-size: 12px;
    }
    .mark.light {
      color: #ffc46b;
    }
    section + section {
      margin-top: 14px;
    }
    section header {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 6px;
    }
    section header b {
      flex: 1;
      font-size: 15px;
    }
    section header button,
    .cover button {
      min-height: 40px;
      min-width: 44px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid rgba(120, 160, 255, 0.3);
      background: #16233c;
    }
    .cover .power {
      min-width: 60px;
    }
    .cover .power[aria-pressed="true"] {
      background: #ffb02e;
      border-color: #ffb02e;
      color: #1a1205;
      font-weight: 600;
    }
    .cover {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 4px 0;
    }
    .cover .name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .cover .pos {
      opacity: 0.7;
      font-size: 12.5px;
      min-width: 44px;
      text-align: right;
    }
    .more {
      display: grid;
      gap: 6px;
    }
    .more button {
      display: flex;
      align-items: center;
      gap: 12px;
      min-height: 54px;
      padding: 8px 12px;
      border-radius: 14px;
      border: 1px solid rgba(120, 160, 255, 0.2);
      background: #121c30;
      text-align: left;
    }
    .more .icon {
      flex: none;
      width: 28px;
      text-align: center;
      font-size: 19px;
    }
    .more .text {
      flex: 1;
      display: grid;
      gap: 2px;
    }
    .more small {
      opacity: 0.75;
      font-size: 12.5px;
    }
    .switch {
      flex: none;
      width: 38px;
      height: 22px;
      border-radius: 11px;
      background: #33425c;
      position: relative;
    }
    .switch::after {
      content: "";
      position: absolute;
      top: 3px;
      left: 3px;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background: #e8f0ff;
      transition: left 0.15s;
    }
    button[aria-pressed="true"] .switch {
      background: #00e5ff;
    }
    button[aria-pressed="true"] .switch::after {
      left: 19px;
    }
  `};customElements.get("hs3d-phone-nav")||customElements.define("hs3d-phone-nav",Es);var Ps=class extends ne{static properties={hass:{attribute:!1},building:{attribute:!1},view:{attribute:!1},floorId:{attribute:!1},roomId:{attribute:!1},extras:{attribute:!1},solo:{type:Boolean},hide:{attribute:!1},places:{attribute:!1},_own:{state:!0},start:{attribute:!1},watts:{attribute:!1},mode:{reflect:!0},_sheet:{state:!0},_navFloor:{state:!0}};started=!1;stops=[];lastFloors=[];constructor(){super(),this.building=null,this.view=()=>null,this.floorId=null,this.roomId=null,this.extras=[],this.solo=!1,this.hide=[],this.start=void 0,this.places=void 0,this._own=0,this.watts=e=>`${Math.round(e)} W`,this.mode="bar",this._sheet=null,this._navFloor=null}t(e){return P(this.hass,e)}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}words(){let e=(t,n)=>i=>this.t(i===1?t:n).replace("{n}",String(i));return{open:e("now_open_one","now_open"),tilted:this.t("now_tilted"),unlocked:e("now_unlocked_one","now_unlocked"),home:this.t("now_home"),away:this.t("now_away"),nobodyHome:this.t("now_nobody"),lights:e("now_lights_one","now_lights"),energyUse:this.t("energy_consumption"),energySolar:this.t("energy_solar"),energyGrid:this.t("energy_grid_import"),energyFeed:this.t("energy_grid_export"),battery:this.t("now_battery"),charging:this.t("wallbox_charging"),carAway:this.t("now_car_away"),calm:this.t("now_calm"),calmDetail:this.t("now_calm_detail"),watts:this.watts}}setMode(e){if(e==="check"){let t=this.view()?.nowInput();this.stops=t?Gc(t,this.words()):[]}this.mode==="check"&&e!=="check"&&this.fire("phone-room",{floorId:this.floorId,roomId:null}),e==="check"!=(this.mode==="check")&&this.view()?.quietCards?.(e==="check"),this._sheet=null,this.mode=e,this.fire("phone-mode",e)}updated(){this.started||!this.hass||!this.building||(this.started=!0,this.start==="now"&&this.mode==="bar"&&this.setMode("page"))}openList(){this.setMode("page")}go(e){this.mode==="page"&&this.setMode("bar"),this.view()?.showNow(e)}act(e){!this.hass||!e.entities.length||(e.kind==="lock"?this.hass.callService("lock","lock",{entity_id:e.entities}):this.hass.callService("homeassistant","turn_off",{entity_id:e.entities}))}fav(e){let[t,n]=ht(e);this.hass?.callService(t,n,{entity_id:e})}groupOf(e){let t=this.hass,n=this.building;if(!t||!n||e.kind!=="lights"&&e.kind!=="climate")return null;let i=e.kind==="lights",r=l=>typeof l=="number"?`${l.toLocaleString(t.language,{maximumFractionDigits:1})}\xB0`:"",s=l=>{let d=t.states[l],c=d?.attributes??{},h=i?d?.state==="on":!!d&&d.state!=="off"&&d.state!=="unavailable"&&d.state!=="unknown",p=i?h&&typeof c.brightness=="number"?`${Math.round(c.brightness/2.55)} %`:"":[r(c.current_temperature),h?r(c.temperature):""].filter(Boolean).join(" \u2192 ");return{entity:l,name:U(t,l),on:h,detail:p}},a=[...n.floors].sort((l,d)=>l.elevation-d.elevation).map(l=>({id:l.id,name:l.name,items:(i?yn(t,l).lights:fc(t,l)).map(s)})).filter(l=>l.items.length);return{title:e.name||this.t(i?"nav_lights":"nav_climate"),allOn:i,floors:a}}switchGroup(e,t){let n=this.hass;if(!n||!e.length)return;let i=e.filter(s=>s.startsWith("climate.")),r=e.filter(s=>!s.startsWith("climate."));r.length&&n.callService("homeassistant",t?"turn_on":"turn_off",{entity_id:r});for(let s of i){let a=n.states[s]?.attributes.hvac_modes??[],l=t?["heat","auto","heat_cool"].find(d=>a.includes(d))??a.find(d=>d!=="off"):"off";l&&(t||a.includes("off")||!a.length)&&n.callService("climate","set_hvac_mode",{entity_id:s,hvac_mode:l})}}tapSlot(e,t){if(e==="now")return this.setMode(this.mode==="page"?"bar":"page");if(this.mode!=="bar"&&this.setMode("bar"),e.startsWith("own:")){let s=Number(e.slice(4)),a=Ms(this.places)[s];if(!a)return;if(a.kind==="action"&&a.entity){this._sheet=null;let[l,d]=ht(a.entity);this.hass?.callService(l,d==="toggle"?"turn_on":d,{entity_id:a.entity})}else if(a.kind==="link"&&a.path)this._sheet=null,this.fire("phone-link",a.path);else{let l=this._sheet==="group"&&this._own===s;this._own=s,this._sheet=l?null:"group"}return}let n=e.startsWith("floor:")?e.slice(6):null,i=n||e==="rooms"?"rooms":e==="covers"?"covers":"more",r=this._sheet===i&&(!n||n===this._navFloor);this._sheet=r?null:i,i==="rooms"&&(this._navFloor=n??(t.some(s=>s.id===this.floorId)?this.floorId:t[0]?.id??null))}tapMore(e){this._sheet=null,e==="check"?this.setMode("check"):e==="house"?this.fire("phone-room",{floorId:null,roomId:null}):e==="solo"?this.fire("phone-solo",!this.solo):e==="find"?this.view()?.openFind?.():e.startsWith("slot:")?this.tapSlot(e.slice(5),this.lastFloors):this.fire("phone-more",e)}render(){let e=this.hass,t=this.building;if(!e||!t)return y;let n=this.view()?.nowInput()??null,i=this.words();n?.away&&(i.calm=this.t("now_calm_away"));let r=n?Kc(n,i):[],s=n?Uc(r):{text:"",level:0},a=jc(t.floors,Pt(e,t,null)),l=[...t.floors].sort((x,I)=>x.elevation-I.elevation).map(x=>({id:x.id,name:x.name,items:yn(e,x).covers.map(I=>Yc(I,U(e,I),e.states[I]?.state,e.states[I]?.attributes.current_position))})).filter(x=>x.items.length),d=l.reduce((x,I)=>x+I.items.filter(E=>E.shut).length,0),c=new Set(this.hide??[]),h=Ms(this.places),p=h.map(x=>this.groupOf(x)),u={lights:"\u{1F4A1}",climate:"\u{1F321}",action:"\u25B6",link:"\u2197"},b=h.map((x,I)=>({id:`own:${I}`,label:x.name||(x.kind==="lights"?this.t("nav_lights"):x.kind==="climate"?this.t("nav_climate"):x.kind==="action"&&x.entity?U(e,x.entity):this.t("nav_page")),icon:x.icon||u[x.kind],badge:x.kind==="lights"?p[I]?.floors.reduce((E,H)=>E+H.items.filter(A=>A.on).length,0)??0:0})).filter((x,I)=>p[I]?p[I].floors.length>0:h[I].kind==="link"||!!e.states[h[I].entity??""]),{bar:_,over:m}=Zc(qc(c.has("rooms")?[]:a,r.filter(x=>x.level>0).length,d,l.length>0&&!c.has("covers"),b));this.lastFloors=a;let v=this.mode==="page"?"now":this._sheet==="rooms"?_.some(x=>x.id==="rooms")?"rooms":`floor:${this._navFloor}`:this._sheet==="group"?`own:${this._own}`:this._sheet,k={title:this.t("now_title"),close:this.t("close"),lightsOff:this.t("now_lights_off"),lock:this.t("now_lock"),check:this.t("now_check"),checkHint:this.t("now_check_hint"),next:this.t("now_next"),done:this.t("now_done"),checkDone:this.t("now_check_done"),checkNothing:this.t("now_check_nothing"),windowHint:this.t("now_window_hint"),allLightsOff:this.t("now_all_lights_off")},w={now:this.t("nav_now"),rooms:this.t("nav_rooms"),covers:this.t("nav_covers"),more:this.t("nav_more"),wholeFloor:this.t("nav_whole_floor"),allUp:this.t("nav_all_up"),allDown:this.t("nav_all_down"),allOn:this.t("nav_all_on"),allOff:this.t("nav_all_off"),on:this.t("nav_dev_on"),off:this.t("nav_dev_off"),close:this.t("close")},g=[...m.map(x=>({id:`slot:${x.id}`,icon:x.icon??(x.id==="covers"?"\u25A4":"\u25A6"),label:x.label||this.t(x.id==="covers"?"nav_covers":"nav_rooms"),hint:x.badge?String(x.badge):void 0})),{id:"find",icon:"\u{1F50D}",label:this.t("find")},{id:"check",icon:"\u{1F6AA}",label:this.t("now_check"),hint:this.t("now_check_hint")},{id:"house",icon:"\u{1F3E0}",label:this.t("nav_house")},{id:"solo",icon:"\u{1F50E}",label:this.t("nav_solo"),hint:this.t("nav_solo_hint"),pressed:this.solo},...this.extras],$=c.has("favorites")?[]:(t.settings.favorites??[]).filter(x=>!!e.states[x]).map(x=>({entity:x,name:U(e,x)}));return f`${this.mode!=="bar"?f`<hs3d-now-list
            class="list"
            .items=${r}
            .summary=${s}
            .stops=${this.stops}
            .labels=${k}
            .favorites=${$}
            .mode=${this.mode}
            @now-mode=${x=>this.setMode(x.detail)}
            @now-go=${x=>this.go(x.detail)}
            @now-act=${x=>this.act(x.detail)}
            @now-fav=${x=>this.fav(x.detail)}
          ></hs3d-now-list>`:y}
      ${this.mode!=="check"?f`<hs3d-phone-nav
            class="nav"
            .slots=${_}
            .floors=${a}
            .covers=${l}
            .more=${g}
            .group=${this._sheet==="group"?p[this._own]??null:null}
            .labels=${w}
            .sheet=${this._sheet}
            .floorId=${this._navFloor}
            .roomId=${this.roomId}
            .active=${v}
            .level=${s.level}
            .attention=${s.level>0&&!this.roomId?s.text:""}
            @nav-slot=${x=>this.tapSlot(x.detail,a)}
            @nav-floor=${x=>this._navFloor=x.detail}
            @nav-close=${()=>this._sheet=null}
            @nav-room=${x=>{this._sheet=null,this.fire("phone-room",x.detail)}}
            @nav-cover=${x=>{e.callService("cover",x.detail.service,{entity_id:x.detail.entities})}}
            @nav-group=${x=>this.switchGroup(x.detail.entities,x.detail.on)}
            @nav-more=${x=>this.tapMore(x.detail)}
          ></hs3d-phone-nav>`:y}`}static styles=se`
    /* over the 3D view, without taking its touches: only the bar, the pages and the card catch them */
    :host {
      position: absolute;
      inset: 0;
      z-index: 9;
      pointer-events: none;
    }
    .nav,
    .list {
      pointer-events: auto;
      position: absolute;
      left: 0;
      right: 0;
    }
    .nav {
      bottom: 0;
      z-index: 2;
    }
    .list[mode="page"] {
      top: 0;
      bottom: calc(64px + env(safe-area-inset-bottom, 0px));
      z-index: 1;
    }
    .list[mode="check"] {
      left: 8px;
      right: 8px;
      bottom: 8px;
    }
  `};customElements.get("hs3d-phone-shell")||customElements.define("hs3d-phone-shell",Ps);var Qc;function Ts(){let o=new URL("./homestudio-editor.js?v=hs-0.3.39",new URL(import.meta.url)).href;return Qc??=import(o),Qc}var Pg={"clear-night":{},sunny:{},partlycloudy:{cloud:.45},cloudy:{cloud:.9},fog:{fog:1,cloud:.6},hail:{rain:.8,cloud:1},lightning:{lightning:!0,cloud:.9},"lightning-rainy":{rain:.8,lightning:!0,cloud:1},pouring:{rain:1,cloud:1},rainy:{rain:.55,cloud:.85},snowy:{snow:.8,cloud:.9},"snowy-rainy":{rain:.35,snow:.5,cloud:1},windy:{wind:.8,cloud:.2},"windy-variant":{wind:.8,cloud:.7},exceptional:{cloud:.5}};function Ne(o,e){return e&&o.states[e]?e:Object.keys(o.states).filter(t=>t.startsWith("weather.")).sort()[0]??null}function zs(o,e){let t=e?o.states[e]:void 0;if(!t||t.state==="unavailable"||t.state==="unknown")return null;if(t.entity_id.startsWith("binary_sensor."))return t.state==="on"?.6:0;let n=Number(t.state);if(!Number.isFinite(n))return null;let r=String(t.attributes.unit_of_measurement??"").startsWith("in")?n*25.4:n;return r<=.1?0:Math.min(1,.3+r/10)}function Xc(o,e,t){let n=e?o.states[e]:void 0;if(!n||n.state==="unavailable"||n.state==="unknown")return null;let i=Pg[n.state];if(!i)return null;let r=n.attributes,s=i.cloud??0;typeof r.cloud_coverage=="number"&&(s=Math.min(1,Math.max(0,r.cloud_coverage/100)));let a=i.wind??0;if(typeof r.wind_speed=="number"){let d=r.wind_speed_unit==="m/s"?r.wind_speed*3.6:r.wind_speed_unit==="mph"?r.wind_speed*1.609:r.wind_speed;a=Math.max(a,Math.min(1,d/60))}let l=zs(o,t);return l!==null&&l>0&&(s=Math.max(s,.85)),{entity:n.entity_id,condition:n.state,rain:l??i.rain??0,snow:i.snow??0,fog:i.fog??0,cloud:s,wind:a,lightning:!!i.lightning}}function Jc(o,e){let t=new Set(e??$d);return{...o,rain:t.has("rain")?o.rain:0,snow:t.has("snow")?o.snow:0,fog:t.has("fog")?o.fog:0,cloud:t.has("clouds")?o.cloud:0,lightning:t.has("lightning")&&o.lightning,sky:t.has("sky")}}var Le=!1,Tg=["camera_cockpit","weather","screens","energy_pro","sound","auto_pro","time_travel","pool","household","frames"],zg=["fun_pets","fun_halloween","fun_winter"],As=["pool","room_bar"];function Rs(){try{let o=new URLSearchParams(location.search).get("hs3d_lab");return o==="1"?localStorage.setItem("homestudio.lab","1"):o==="0"&&localStorage.removeItem("homestudio.lab"),localStorage.getItem("homestudio.lab")==="1"}catch{return!1}}function eh(){try{let o=new URLSearchParams(location.search).get("hs3d_projection");return o==="1"?localStorage.setItem("homestudio.projection","1"):o==="0"&&localStorage.removeItem("homestudio.projection"),localStorage.getItem("homestudio.projection")==="1"}catch{return!1}}function ft(o){return o!=="diagnostics"&&(!As.includes(o)||o!=="diagnostics"&&o!=="locate"&&o!=="room_bar"&&V(o)||Rs())}var Ag=["fridge_smart"];function Rg(o){return Tg.includes(o)||Ag.includes(o)||zg.includes(o)}var Fs=o=>(o??navigator.language).toLowerCase().startsWith("de");function th(o){return`https://mastershort.de/my-account/?lang=${Fs(o)?"de":"en"}&src=neonplan-app`}function nh(o){return Fs(o)?"https://mastershort.de/homestudio/?lang=de":"https://mastershort.de/en/homestudio/?lang=en"}var Fg={camera_cockpit:{de:"6-pro-erweiterungen/#61-kamera-cockpit",en:"6-pro-add-ons/#61-camera-cockpit"},weather:{de:"6-pro-erweiterungen/#62-wetter-drau%C3%9Fen",en:"6-pro-add-ons/#62-weather-outside"},screens:{de:"6-pro-erweiterungen/#63-bildschirme-live",en:"6-pro-add-ons/#63-live-screens"},energy_pro:{de:"6-pro-erweiterungen/#64-energie-pro",en:"6-pro-add-ons/#64-energy-pro"},sound:{de:"6-pro-erweiterungen/#65-klang-kino",en:"6-pro-add-ons/#65-sound-cinema"},auto_pro:{de:"6-pro-erweiterungen/#66-auto-pro",en:"6-pro-add-ons/#66-auto-pro"},time_travel:{de:"6-pro-erweiterungen/#67-zeitreise",en:"6-pro-add-ons/#67-time-travel"},pool:{de:"6-pro-erweiterungen/#68-pool-pro",en:"6-pro-add-ons/#68-pool-pro"},household:{de:"6-pro-erweiterungen/#68-haushalt-pro",en:"6-pro-add-ons/#68-household-pro"},extensions:{de:"7-erweiterungen-shop-und-moebel-packs/",en:"7-extensions-shop-and-furniture-packs/"}};function oh(o,e){let t=Fs(o),n=t?"https://neonplan.app/de/anleitung/":"https://neonplan.app/manual/",i=e?Fg[e]:void 0,r=i?t?i.de:i.en:"",[s,a]=r.split("#");return`${n}${s}${a?`#${a}`:""}`}function Hg(o=xt()){let e=new Set;for(let t of o)for(let n of t.features??[])Rg(n)&&e.add(n);return e}function V(o,e){return Hg(e).has(o)}var Cg=new Set(["ob","on_battery","onbattery","on battery","battery","outage","power_outage","power outage","offline","off_grid","off grid","off-grid","no_grid","no grid"]),Lg=new Set(["power","plug","connectivity","running"]);function vi(o){if(!o||o.state==="unavailable"||o.state==="unknown")return!1;let e=o.entity_id.split(".")[0];if(e==="binary_sensor")return Lg.has(String(o.attributes.device_class))?o.state==="off":o.state==="on";if(e==="input_boolean"||e==="switch")return o.state==="on";let t=Number(o.state);if(o.state!==""&&Number.isFinite(t))return o.attributes.unit_of_measurement==="V"&&t<100;let n=String(o.state).toLowerCase().trim();return Cg.has(n)||n.startsWith("ob ")}function Ls(o){let e=we(o);if(!e)return!1;if(Dg.test([e.id,...e.tags??[],...Object.values(e.name??{})].join(" ")))return!e.light||/plant|pflanz/i.test(e.id);if(e.light)return!1;let t=e.parts.filter(n=>n.color==="plant").length;return t>0&&t+e.parts.filter(n=>n.color==="pot").length>=e.parts.length/2}var Dg=/plant|pflanz|palm|monstera|ficus|feige|\bfig\b|fig_|bonsai|kaktus|cactus|yucca|orchid|bambus|bamboo|bogenhanf|snake_|einblatt|lily|gummibaum|rubber|olive|kräuter|\bherb|\bfarn|\bfern\b|\befeu\b|\bivy\b|blumen|flower|tulp|tulip/i;var xe=["#3a3f47","#3a3f47"],en=["#23262b","#23262b"],Ge=["#5a3b25","#5a3b25"],be=["#1f4fa8","#1f4fa8"],Tt=["#e3b616","#e3b616"],te=["#2f7d3b","#2f7d3b"],ih={default:{rest:xe,bio:Ge,paper:be,plastic:Tt,glass:te,garden:te,recycling:Tt,other:xe},DE:{rest:en,bio:Ge,paper:be,plastic:Tt,glass:te,garden:te,recycling:Tt},AT:{rest:xe,bio:Ge,paper:[xe[0],"#c0262d"],plastic:Tt,glass:te,garden:te},CH:{rest:["#d8d8d8","#d8d8d8"],bio:te,paper:be,plastic:xe,glass:te,garden:te},NL:{rest:xe,bio:te,paper:be,plastic:["#3a3f47","#e57a1f"],glass:te,garden:te},BE:{rest:xe,bio:te,paper:be,plastic:be,glass:te,garden:te},GB:{rest:en,bio:["#3a3f47","#5a3b25"],paper:be,plastic:be,glass:en,garden:Ge,recycling:be},US:{rest:en,bio:te,paper:be,plastic:be,glass:be,garden:te,recycling:be},CA:{rest:en,bio:te,paper:be,plastic:be,glass:be,garden:te,recycling:be},AU:{rest:["#2f7d3b","#c0262d"],bio:["#2f7d3b","#55b043"],paper:["#2f7d3b","#e3b616"],plastic:["#2f7d3b","#e3b616"],recycling:["#2f7d3b","#e3b616"],glass:["#2f7d3b","#7a3e9d"],garden:["#2f7d3b","#55b043"]},FR:{rest:xe,bio:Ge,paper:[xe[0],"#e3b616"],plastic:[xe[0],"#e3b616"],recycling:[xe[0],"#e3b616"],glass:te,garden:te},IT:{rest:xe,bio:Ge,paper:be,plastic:Tt,glass:te,garden:te},ES:{rest:xe,bio:Ge,paper:be,plastic:Tt,glass:te,garden:te},PT:{rest:xe,bio:Ge,paper:be,plastic:Tt,glass:te,garden:te},DK:{rest:en,bio:te,paper:be,plastic:xe,glass:te,garden:te},SE:{rest:en,bio:Ge,paper:be,plastic:xe,glass:te,garden:te},NO:{rest:xe,bio:Ge,paper:be,plastic:xe,glass:te,garden:te},FI:{rest:xe,bio:Ge,paper:be,plastic:xe,glass:te,garden:te}},lh="DE";function dh(o){lh=o}function ch(o){let e=o?.config?.country;if(e)return e.toUpperCase();let t=(o?.language??"").split("-")[1];return t?t.toUpperCase():"DE"}function Og(o,e){return ih[e]?.[o]??ih.default[o]??xe}function hh(o,e=lh){let t=Og(o.bin_kind??"rest",e),n=o.bin_color||t[0];return[n,o.bin_lid||(o.bin_color?n:t[1])]}var Wg={rest:["rest","hausm\xFCll","hausmuell","general","garbage","trash","refuse","landfill","residual","black bin","grijs","ordures","m\xE9nag","indifferenzia","secco","residu","restavfall","sekaj\xE4te","sekajate","dagrenovation","hushold","kommunal","zmieszane","sm\u011Bsn","smesn","vegyes","rifiut","basura","resto","lixo","indiferenciad","\u5176\u4ED6\u5783\u573E"],bio:["bio","organic","food","gft","vgf","compost","kompost","organico","organique","umido","matavfall","bioj\xE4te","biojate","madaffald","bioaffald","bioodpad","organik","org\xE1nic","organic","\u53A8\u4F59"],paper:["papier","paper","papp","karton","cardboard","carta","cart\xF3n","carton","pap\xEDr","paperi","papper","pap ","pap\xEDr","papel","makulatur","\u7EB8"],plastic:["gelb","gelbe","verpackung","lvp","plastic","plastik","plastica","pmd","emballage","packaging","envases","embalag","muovi","f\xF6rpackning","forpackning","emballasje","obaly","m\u0171anyag","tworzyw","\u5851\u6599"],glass:["glas","glass","verre","vetro","vidrio","vidro","lasi","sklo","\xFCveg","szk\u0142o","\u73BB\u7483"],garden:["garten","gr\xFCn","gruen","baum","laub","garden","yard","green waste","tuin","snoei","sfalci","potature","d\xE9chets verts","dechets verts","jard\xEDn","jardin","tr\xE4dg\xE5rd","tradgard","have","puutarha","zahrad","z\xF6ld","zielone"],recycling:["recycl","wertstoff","recyclage","riciclo","reciclaje","kierr\xE4tys","\xE5tervinning","genbrug","gjenvinning","\u53EF\u56DE\u6536"]};function Cs(o,e,t){let n=` ${o.toLowerCase()} `;return t&&t.trim()?t.toLowerCase().split(/[,;|]/).some(i=>i.trim()&&n.includes(i.trim())):e==="other"?!1:Wg[e].some(i=>n.includes(i))}function Ds(o){let e=typeof o=="string"?o:o?.date??o?.dateTime;if(!e)return null;let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e),n=t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):new Date(e);return Number.isNaN(n.getTime())?null:new Date(n.getFullYear(),n.getMonth(),n.getDate())}function Ng(o){return o.map(e=>({day:Ds(e.start),summary:String(e.summary??"")})).filter(e=>!!e.day).sort((e,t)=>e.day.getTime()-t.day.getTime())}function uh(o){let e=new Set;for(let t of o.flatMap(n=>n.furniture))t.type==="waste_bin"&&typeof t.bin_source=="string"&&t.bin_source.startsWith("calendar.")&&e.add(t.bin_source);return[...e]}async function ph(o,e,t=new Date,n=42){let i=new Map,r=o.callApi;if(!r)return i;let s=new Date(t.getFullYear(),t.getMonth(),t.getDate()),a=xi(s,n);return await Promise.all(e.map(async l=>{try{let d=await r.call(o,"GET",`calendars/${l}?start=${encodeURIComponent(s.toISOString())}&end=${encodeURIComponent(a.toISOString())}`);i.set(l,Ng(Array.isArray(d)?d:[]))}catch{}})),i}function rh(o){let e=typeof o=="string"?o:o?.dateTime??o?.date;if(!e)return null;let t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e),n=t?new Date(Number(t[1]),Number(t[2])-1,Number(t[3])):new Date(e);return Number.isNaN(n.getTime())?null:{at:n,allDay:!!t}}function Bg(o,e){return o.map(t=>{let n=rh(t.start),i=rh(t.end);return{summary:String(t.summary??"").trim(),calendar:e,allDay:!!n?.allDay,start:n?.at??null,end:i?.at??null}}).filter(t=>t.summary)}async function mh(o,e,t=new Date){let n=o.callApi;if(!n||!e.length)return[];let i=new Date(t.getFullYear(),t.getMonth(),t.getDate()),r=xi(i,1);return(await Promise.all(e.map(async a=>{try{let l=await n.call(o,"GET",`calendars/${a}?start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(r.toISOString())}`);return Bg(Array.isArray(l)?l:[],a)}catch{return[]}}))).flat()}function fh(o,e=new Date,t,n=6){let i=new Date(e.getFullYear(),e.getMonth(),e.getDate()),r=xi(i,1),s=a=>a.toLocaleTimeString(t||void 0,{hour:"2-digit",minute:"2-digit"});return o.filter(a=>a.allDay?(!a.start||a.start<r)&&(!a.end||a.end>i):a.end&&a.end<=e?!1:!a.start||a.start<r).sort((a,l)=>Number(l.allDay)-Number(a.allDay)||(a.start?.getTime()??0)-(l.start?.getTime()??0)).filter((a,l,d)=>d.findIndex(c=>c.summary===a.summary&&c.start?.getTime()===a.start?.getTime())===l).slice(0,n).map(a=>{let l=!a.allDay&&a.start&&a.start>=i,d=!a.allDay&&!!a.start&&a.start.getTime()-e.getTime()<=36e5&&(!a.end||a.end>e);return{icon:"calendar-clock",text:l?`${s(a.start)} ${a.summary}`:a.summary,entity:a.calendar,...d?{hot:!0}:{}}})}var Mn=o=>new Date(o.getFullYear(),o.getMonth(),o.getDate()),xi=(o,e)=>new Date(o.getFullYear(),o.getMonth(),o.getDate()+e),wi=(o,e)=>Math.round((Mn(e).getTime()-Mn(o).getTime())/864e5);function Hs(o,e,t={}){let n=t.from??14,i=t.until??12,r=e.getHours()+e.getMinutes()/60;return o===1&&r>=n||o===0&&r<i}function gh(o,e,t,n=new Date,i=3){let r=typeof o.bin_source=="string"&&o.bin_source!=="none"?o.bin_source:null;if(!r)return[];if(r.startsWith("calendar.")){let a=Mn(n);return(t.get(r)??[]).filter(l=>l.day>=a&&Cs(l.summary,o.bin_kind??"rest",o.bin_match)).slice(0,i)}let s=Os(o,e,t,n);return s?[{day:s.day,summary:s.summary}]:[]}function Os(o,e,t,n=new Date,i={}){let r=typeof o.bin_source=="string"&&o.bin_source!=="none"?o.bin_source:null;if(!r)return null;let s=Mn(n);if(r.startsWith("calendar.")){let c=(t.get(r)??[]).find(p=>p.day>=s&&Cs(p.summary,o.bin_kind??"rest",o.bin_match));if(!c)return null;let h=wi(s,c.day);if(h===0&&n.getHours()+n.getMinutes()/60>=(i.until??12)){let p=(t.get(r)??[]).find(u=>u.day>s&&Cs(u.summary,o.bin_kind??"rest",o.bin_match));if(p)return{days:wi(s,p.day),day:p.day,summary:p.summary,glow:Hs(wi(s,p.day),n,i)}}return{days:h,day:c.day,summary:c.summary,glow:Hs(h,n,i)}}let a=e.states[r];if(!a)return null;let l=Ug(a,n);if(l===null||l<0)return null;let d=xi(s,l);return{days:l,day:d,summary:String(a.attributes.friendly_name??""),glow:Hs(l,n,i)}}function Vg(o,e){let t=typeof o=="string"&&o!=="none"?o:null,n=t?e.states[t]:void 0;return!!n&&wh.has(String(n.state).toLowerCase())}function Ws(o,e){return Vg(o.bin_out,e)}function bh(o){return typeof o.bin_out=="string"&&/^(input_boolean|switch)\./.test(o.bin_out)}function _h(o,e=.3){let t=o.filter(a=>!a.icon),n=t.map((a,l)=>l),i=a=>n[a]===a?a:n[a]=i(n[a]);for(let a=0;a<t.length;a++)for(let l=a+1;l<t.length;l++){let d=t[a],c=t[l];d.floorId===c.floorId&&Math.hypot(d.x-c.x,d.z-c.z)<=d.r+c.r+e&&(n[i(l)]=i(a))}let r=new Map;t.forEach((a,l)=>r.set(i(l),[...r.get(i(l))??[],a]));let s=[];for(let a of r.values())a.sort((l,d)=>l.days-d.days||l.name.localeCompare(d.name)),s.push({floorId:a[0].floorId,x:a.reduce((l,d)=>l+d.x,0)/a.length,z:a.reduce((l,d)=>l+d.z,0)/a.length,y:Math.max(...a.map(l=>l.y)),lines:a});for(let a of o)a.icon&&s.push({floorId:a.floorId,x:a.x,z:a.z,y:a.y,lines:[a]});return s}function vh(o,e={}){let t=typeof e.ahead=="number"&&e.ahead>=0?e.ahead:null,n=o.length?Math.min(...o.map(i=>i.days)):0;return new Set(o.filter(i=>(t===null||i.days<=t)&&(!e.nextOnly||i.days===n)).map(i=>i.id))}function Kg(o,e=new Date){let t=/(\d{4})-(\d{1,2})-(\d{1,2})/.exec(o),n=/(?:^|[^\d])(\d{1,2})([./])(\d{1,2})\2(\d{4}|\d{2})?(?![\d])/.exec(o)??/(?:^|[^\d])(\d{1,2})(-)(\d{1,2})-(\d{4})(?![\d])/.exec(o),i,r,s;if(t)[i,r,s]=[Number(t[1]),Number(t[2]),Number(t[3])];else if(n){let l=Number(n[1]),d=Number(n[3]);n[2]==="/"&&d>12&&l<=12&&([l,d]=[d,l]),s=l,r=d;let c=n[4];i=c?c.length===2?2e3+Number(c):Number(c):e.getFullYear(),!c&&new Date(i,r-1,s)<Mn(e)&&(i+=1)}else return null;if(r<1||r>12||s<1||s>31)return null;let a=new Date(i,r-1,s);return a.getMonth()===r-1?a:null}function Ug(o,e=new Date){let t=o.attributes;if(typeof t.daysTo=="number")return t.daysTo;for(let l of["Days_until","days_until"]){let d=t[l];if(typeof d=="number"&&Number.isFinite(d))return Math.round(d);if(typeof d=="string"&&/^-?\d+$/.test(d.trim()))return Number(d.trim())}let n=String(o.state).trim();if(/^-?\d+(\.\d+)?$/.test(n))return Math.round(Number(n));let i=/^\d{4}-\d{2}-\d{2}T/.test(n)?Ds(n):Kg(n,e);if(i)return wi(e,i);let r=n.toLowerCase();if(/(^|\s)(heute|today|vandaag|aujourd|oggi|hoy|hoje|idag|i dag|tänään|dnes|ma$|dziś|dzis|今天)/.test(r))return 0;if(/(^|\s)(morgen|tomorrow|demain|domani|mañana|amanhã|imorgon|i morgen|huomenna|zítra|holnap|jutro|明天)/.test(r))return 1;let s=/(\d+)\s*(tag|day|dag|jour|giorn|día|dia|päiv|paiv|den|dn|nap|天)/.exec(r)??/\bin\s+(\d+)/.exec(r);if(s)return Number(s[1]);let a=r.match(/\d+/g);return a?Number(a[a.length-1]):null}var wh=new Set(["on","open","true","detected","home"]);function sh(o){let e=o?.last_changed?Date.parse(o.last_changed):NaN;return Number.isFinite(e)?e:null}function yh(o,e,t=Date.now()){let n=typeof o.entity=="string"&&o.entity!=="none"?o.entity:null;if(!n)return!1;let i=e.states[n];if(!i||i.state==="unavailable"||i.state==="unknown")return!1;let r=typeof o.mailbox_door=="string"&&o.mailbox_door!=="none"?o.mailbox_door:null;if(!r){let l=Number(i.state);return wh.has(i.state.toLowerCase())||Number.isFinite(l)&&l>0}let s=sh(i),a=sh(e.states[r]);return s===null||t-s>7*864e5?!1:a===null||s>a+1e3}function xh(o){return o.type==="waste_bin"?[o.bin_source??null,o.bin_out??null]:o.type==="mailbox"?[o.entity??null,o.mailbox_door??null]:qg(o)}function kh(o){if(o==="washer"||o==="dryer"||o==="dishwasher")return o;let e=we(o)?.id;return e?/dishwasher|geschirr/.test(e)?"dishwasher":/dryer|trockner/.test(e)?"dryer":/washer|washing|waschmaschine/.test(e)?"washer":/oven|cooker|backofen/.test(e)?"oven":null:null}var $h=o=>{let e=o?Number(o.state):NaN;return Number.isFinite(e)?e:null};function Ns(o,e){let t=typeof o.moisture=="string"&&o.moisture!=="none"?o.moisture:null,n=t?e.states[t]:void 0;if(!t||!n)return!1;if(t.startsWith("plant.")){let r=n.attributes,s=String(r.problem??"").toLowerCase();return String(r.moisture_status??"").toLowerCase()==="low"||n.state==="problem"&&s.includes("moisture")&&!s.includes("high")}let i=$h(n);return i!==null&&i<(o.moisture_min??20)}function Bs(o,e=Date.now()){if(!o||o.state==="unavailable"||o.state==="unknown")return null;let t=String(o.state).trim(),n=String(o.attributes.unit_of_measurement??"min").toLowerCase();if(/^-?\d+(\.\d+)?$/.test(t)){let s=Number(t),a=n==="s"?s/60:n==="h"?s*60:s;return Math.max(0,Math.round(a))}let i=/^(\d+):(\d{2})(?::(\d{2}))?$/.exec(t);if(i)return Number(i[1])*60+Number(i[2])+Math.round(Number(i[3]??0)/60);let r=Date.parse(t);return Number.isFinite(r)&&/\d{4}-\d{2}-\d{2}T/.test(t)?Math.max(0,Math.round((r-e)/6e4)):null}var Gg=new Set(["finished","end","ended","done","complete","completed","program_finished","programfinished","fertig","beendet","ende","termine","finito","klaar","klar","valmis"]);function Vs(o){if(!o)return!1;let e=String(o.state).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g,"").replace(/\s+/g,"_");return Gg.has(e)}var jg=new Set(["off","idle","standby","stand_by","ready","inactive","sleep","sleeping","power_off","aus","bereit","unavailable"]);function Ks(o,e,t){let n=o?String(o.state).toLowerCase().replace(/\s+/g,"_"):null;if(n!==null&&jg.has(n))return!0;let i=!!o&&/^(switch|input_boolean|light)\./.test(o.entity_id),r=!!o&&!i&&n!==null&&(n==="on"||/run|wash|dry|rinse|spin|clean|läuft|laeuft|betrieb/.test(n));return e!==null&&e<=t&&!r}function Sh(o){return o>=60?`${Math.floor(o/60)}:${String(o%60).padStart(2,"0")} h`:`${o} min`}function ah(o,e,t,n){let i=typeof o=="string"&&o!=="none"?o:null,r=i?t.states[i]:void 0;if(!i||!r||r.state==="unavailable"||r.state==="unknown")return!1;if(i.startsWith("binary_sensor.")||i.startsWith("input_boolean."))return r.state==="on";let s=$h(r);if(s!==null)return s<=(e??10);let a=Ds(r.state);return!!a&&a.getTime()<=Mn(n).getTime()}function Mh(o,e,t=new Date){let n=[];return ah(o.service,o.service_min,e,t)&&n.push(o.service),o.service2!==o.service&&ah(o.service2,o.service2_min,e,t)&&n.push(o.service2),n}var zt=o=>[o.door_left,o.door_right].filter(e=>typeof e=="string"&&e!=="none"),Ih=o=>!!o&&(o.state==="on"||o.state==="open");function ki(o,e,t=Date.now()){let n=(o.door_alarm??2)*6e4;for(let i of zt(o)){let r=e.states[i];if(Ih(r)&&r?.last_changed&&t-Date.parse(r.last_changed)>=n)return i}return null}function Eh(o,e,t=Date.now()){let n=null;for(let i of o)if(!(i.type!=="fridge"&&i.type!=="fridge_smart"))for(let r of zt(i)){let s=e.states[r];if(!Ih(s)||!s?.last_changed)continue;let a=Date.parse(s.last_changed)+(i.door_alarm??2)*6e4-t;a>0&&(n===null||a<n)&&(n=a)}return n}var yi=class{running=new Map;ended=new Map;update(e,t,n,i=Date.now()){let r=this.running.get(e);if(this.running.set(e,t),t)return this.ended.delete(e),!1;r===!0&&this.ended.set(e,i);let s=this.ended.get(e);return s===void 0?!1:i-s>12*36e5||n(s)?(this.ended.delete(e),!1):!0}};function qg(o){return[o.moisture??null,o.remaining??null,o.service??null,o.service2??null]}var Zg=10*6e4,Yg=new Set(["rainy","pouring","lightning-rainy","hail","snowy-rainy"]),Ph={smoke:"smoke",gas:"gas",carbon_monoxide:"co",moisture:"water"};function fo(o,e,t){let n=[];for(let c of e.floors)for(let h of c.rooms){let p=ye(o,h.area_id).filter(u=>u.startsWith("binary_sensor.")&&!!Ph[String(o.states[u]?.attributes.device_class)]);p.length&&n.push({floorId:c.id,roomId:h.id,sensors:p})}let i=Object.keys(o.states),r=e.settings.rain_warning===!1?null:Ne(o,t??e.settings.weather_entity),s=e.settings.outage_entity&&o.states[e.settings.outage_entity]?e.settings.outage_entity:null,a=V("household")?e.floors.flatMap(c=>c.furniture.filter(h=>(h.type==="fridge"||h.type==="fridge_smart")&&zt(h).length).map(h=>({floorId:c.id,roomId:c.rooms.find(p=>p.points.length>=3&&K([h.x,h.z],p.points))?.id??null,furnitureId:h.id,ids:zt(h)}))):[],l=e.settings.rain_warning===!1?null:e.settings.rain_entity,d=l&&o.states[l]?l:null;return{rooms:n,alarms:i.filter(c=>c.startsWith("alarm_control_panel.")),weather:r,outage:s,rain:d,fridges:a}}function Us(o){return[...o.rooms.flatMap(e=>e.sensors),...o.alarms,...o.weather?[o.weather]:[],...o.outage?[o.outage]:[],...o.rain?[o.rain]:[],...(o.fridges??[]).flatMap(e=>e.ids)]}function $i(o,e,t,n){let i=[];for(let a of t.rooms)for(let l of a.sensors){let d=o.states[l];d?.state==="on"&&i.push({kind:Ph[String(d.attributes.device_class)],entity:l,roomId:a.roomId,floorId:a.floorId})}let r=t.rain?zs(o,t.rain):null;if(r!==null?r>0:!!t.weather&&Yg.has(o.states[t.weather]?.state??""))for(let a of e.floors)for(let l of a.openings){if(l.type!=="window"||l.rain_ignore)continue;let d=n.get(l.id);if(!d)continue;let c=ct(o,d,"window");c.open<.5&&c.tilt<.5&&c.open2<.5&&c.tilt2<.5||i.push({kind:"window_rain",entity:d.contact??d.tilt??d.contact2??l.id,roomId:l.room_id,floorId:a.id})}if(t.outage&&vi(o.states[t.outage])&&i.push({kind:"power_outage",entity:t.outage,roomId:null,floorId:null}),e.settings.alert_unavailable){let a=Date.now(),l=new Set;for(let d of e.floors)for(let c of d.openings){let h=n.get(c.id);if(h)for(let p of[h.contact,h.tilt,h.contact2,h.tilt2]){if(!p||l.has(p))continue;let u=o.states[p];if(!u||u.state!=="unavailable"&&u.state!=="unknown")continue;let b=Date.parse(u.last_changed??"");Number.isFinite(b)&&a-b<Zg||(l.add(p),i.push({kind:"contact_unavailable",entity:p,roomId:c.room_id,floorId:d.id}))}}}for(let a of t.fridges??[]){let l=e.floors.find(c=>c.id===a.floorId)?.furniture.find(c=>c.id===a.furnitureId),d=l?ki(l,o):null;d&&i.push({kind:"fridge_door",entity:d,roomId:a.roomId,floorId:a.floorId})}for(let a of t.alarms){let l=o.states[a]?.state;l==="triggered"?i.push({kind:"alarm",entity:a,roomId:null,floorId:null}):l==="pending"&&i.push({kind:"alarm_pending",entity:a,roomId:null,floorId:null})}return i}function Th(o){if(o.color)return o.color;switch(o.kind){case"water":return[.2,.6,1];case"window_rain":return[.35,.72,1];case"alarm_pending":return[1,.62,.2];case"power_outage":return[1,.78,.2];case"fridge_door":return[.45,.85,1];case"contact_unavailable":return[.72,.62,1];default:return[1,.2,.25]}}function At(o,e,t){let n=t.roomId?e.floors.flatMap(s=>s.rooms).find(s=>s.id===t.roomId):null;if(t.text!==void 0)return n?`${n.name} \xB7 ${t.text}`:t.text;let i=o?U(o,t.entity):t.entity,r=P(o,`alert_${t.kind}`,{name:i});return n?e.settings.alert_names===!1?`${n.name} \xB7 ${P(o,`alert_short_${t.kind}`)}`:`${n.name} \xB7 ${r}`:r}function Si(o,e){let t=Pt(o,e,null),n=t.map(r=>r.temp).filter(r=>r!==null),i=$i(o,e,fo(o,e),new Map).filter(r=>r.roomId!==null);return{rooms:t.length,lightsOn:t.reduce((r,s)=>r+s.lightsOn.length,0),open:t.reduce((r,s)=>r+s.open,0),playing:t.filter(r=>r.playing).length,temp:n.length?Math.round(n.reduce((r,s)=>r+s,0)/n.length*10)/10:null,alerts:i}}var Te=se`
  :host {
    --hs3d-bg: #070b14;
    --hs3d-bg2: #0d1424;
    --hs3d-chrome: rgba(14, 21, 38, 0.86);
    --hs3d-chrome-solid: #0f1729;
    --hs3d-line: rgba(120, 170, 255, 0.16);
    --hs3d-text: #e6eefc;
    --hs3d-muted: #8a9bb8;
    --hs3d-accent: #37e0ff;
    --hs3d-accent-text: #041018;
    --hs3d-soft: #5b7cff;
    --hs3d-warm: #ffb547;
    --hs3d-danger: #ff6b8b;
    --hs3d-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
    --hs3d-font: "Figtree", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    --hs3d-title-font: "Bricolage Grotesque", "Figtree", system-ui, sans-serif;
    color-scheme: dark;
    font-family: var(--hs3d-font);
    color: var(--hs3d-text);
  }
`,Fe=se`
  .hs3d-seg {
    display: inline-flex;
    padding: 3px;
    gap: 2px;
    border-radius: 999px;
    background: var(--hs3d-chrome);
    box-shadow: var(--hs3d-shadow);
  }
  .hs3d-seg button,
  .hs3d-chip {
    font: inherit;
    font-weight: 500;
    border: none;
    background: none;
    color: var(--hs3d-muted);
    padding: 7px 13px;
    border-radius: 999px;
    cursor: pointer;
    white-space: nowrap;
    min-height: 34px;
  }
  .hs3d-seg button[aria-pressed="true"],
  .hs3d-chip[aria-pressed="true"] {
    background: var(--hs3d-accent);
    color: var(--hs3d-accent-text);
  }
  .hs3d-seg button:disabled {
    opacity: 0.4;
    cursor: default;
  }
  .hs3d-chip {
    background: var(--hs3d-chrome);
    color: var(--hs3d-text);
    box-shadow: var(--hs3d-shadow);
  }
  button:focus-visible,
  input:focus-visible,
  select:focus-visible {
    outline: 2px solid var(--hs3d-accent);
    outline-offset: 2px;
  }
  .hs3d-btn {
    font: inherit;
    font-weight: 600;
    border: 1px solid var(--hs3d-line);
    background: rgba(55, 224, 255, 0.06);
    color: var(--hs3d-text);
    border-radius: 10px;
    padding: 7px 12px;
    cursor: pointer;
    min-height: 34px;
  }
  .hs3d-btn:hover {
    border-color: var(--hs3d-accent);
  }
  .hs3d-btn.hs3d-danger {
    color: var(--hs3d-danger);
  }
  .hs3d-btn.hs3d-primary {
    background: var(--hs3d-accent);
    color: var(--hs3d-accent-text);
    border-color: transparent;
  }
  .hs3d-field {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--hs3d-muted);
  }
  .hs3d-field input,
  .hs3d-field select {
    font: inherit;
    font-size: 14px;
    color: var(--hs3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--hs3d-line);
    border-radius: 8px;
    padding: 7px 9px;
    min-width: 0;
  }
  .hs3d-field input[type="range"] {
    padding: 0;
    accent-color: var(--hs3d-accent);
  }
  /* a colour picker shows its colour as a full swatch, not a line inside the text field's padding */
  .hs3d-field input[type="color"] {
    padding: 3px;
    height: 36px;
    width: 100%;
    cursor: pointer;
  }
  .hs3d-field select option,
  select option {
    /* the opened list keeps the dark look (else light text on the browser's white list) */
    background: var(--hs3d-chrome-solid);
    color: var(--hs3d-text);
  }
  /* the group titles of an opened list (the styles): dark too, else a white bar with light text */
  .hs3d-field select optgroup,
  select optgroup {
    background: var(--hs3d-chrome-solid);
    color: var(--hs3d-accent);
    font-style: normal;
    font-weight: 700;
  }
  /* a list to edit line by line (a module's sentences): ✕ per line, a field to add one */
  .hs3d-lines {
    display: grid;
    gap: 4px;
    font-size: 12px;
    color: var(--hs3d-muted);
  }
  .hs3d-lines-row {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 4px 4px 9px;
    border: 1px solid var(--hs3d-line);
    border-radius: 8px;
    font-size: 14px;
    color: var(--hs3d-text);
  }
  .hs3d-lines-row span {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .hs3d-lines-row button {
    border: 0;
    background: none;
    color: var(--hs3d-muted);
    font: inherit;
    cursor: pointer;
    padding: 2px 8px;
    border-radius: 6px;
  }
  .hs3d-lines-row button:hover:not(:disabled) {
    color: var(--hs3d-danger);
  }
  .hs3d-lines-add {
    display: flex;
    gap: 6px;
  }
  .hs3d-lines-add input {
    flex: 1;
    min-width: 0;
    font: inherit;
    font-size: 14px;
    color: var(--hs3d-text);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--hs3d-line);
    border-radius: 8px;
    padding: 7px 9px;
  }
  /* fingers need 40 px */
  @media (pointer: coarse) {
    .hs3d-seg button,
    .hs3d-chip,
    .hs3d-btn {
      min-height: 40px;
    }
  }
`;var Mi=o=>o?.icon||"\u{1F3E0}";function In(o,e,t){return e.find(i=>i.id===t)?.name||(t===fe?P(o,"plan_main"):"?")}var Gs=class extends ne{static properties={hass:{attribute:!1},plans:{attribute:!1},current:{attribute:!1},admin:{type:Boolean},alerts:{attribute:!1},site:{type:Boolean},hasSite:{type:Boolean},_open:{state:!0}};constructor(){super(),this.plans=[],this.current=fe,this.admin=!1,this.alerts=null,this.site=!1,this.hasSite=!1,this._open=!1}t(e,t){return P(this.hass,e,t)}fire(e,t={}){this._open=!1,this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}close=e=>{e.composedPath().includes(this)||(this._open=!1)};connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.close)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.close)}render(){let e=this.plans.find(n=>n.id===this.current),t=[...this.alerts??new Map].filter(([n,i])=>n!==this.current&&i>0).reduce((n,[,i])=>n+i,0);return f`<button
        class="hs3d-pp-btn"
        aria-haspopup="listbox"
        aria-expanded=${this._open}
        title=${this.t("plan_pick")}
        @click=${()=>this._open=!this._open}
      >
        <span class="hs3d-pp-icon">${this.site?"\u{1F3D8}":Mi(e)}</span>
        <span class="hs3d-pp-name">${this.site?this.t("plan_site"):In(this.hass,this.plans,this.current)}</span>
        ${t?f`<span class="hs3d-pp-alert" title=${this.t("plan_alerts_elsewhere",{n:t})}>${t}</span>`:y}
        <span class="hs3d-pp-caret">▾</span>
      </button>
      ${this._open?f`<div class="hs3d-pp-menu" role="listbox">
            ${this.plans.map(n=>f`<button role="option" aria-selected=${!this.site&&n.id===this.current} @click=${()=>this.fire("plan-pick",{plan:n.id})}>
                <span class="hs3d-pp-icon">${Mi(n)}</span>
                <span class="hs3d-pp-name">${In(this.hass,this.plans,n.id)}</span>
                ${this.alerts?.get(n.id)?f`<span class="hs3d-pp-alert">${this.alerts.get(n.id)}</span>`:y}
                <span class="hs3d-pp-size">${this.t(n.rooms===1?"floor_rooms_one":"floor_rooms",{n:n.rooms})}</span>
              </button>`)}
            ${this.hasSite?f`<button role="option" aria-selected=${this.site} @click=${()=>this.fire("plan-site")}>
                  <span class="hs3d-pp-icon">🏘</span><span class="hs3d-pp-name">${this.t("plan_site")}</span>
                </button>`:y}
            ${this.plans.length>1?f`<button class="hs3d-pp-extra" @click=${()=>this.fire("plan-overview")}>▦ ${this.t("plan_all")}</button>`:y}
            ${this.admin?f`<hr />
                  <button class="hs3d-pp-extra" @click=${()=>this.fire("plan-new")}>＋ ${this.t("plan_new")}</button>
                  <button class="hs3d-pp-extra" @click=${()=>this.fire("plan-manage")}>⚙ ${this.t("plan_manage")}</button>`:y}
          </div>`:y}`}static styles=[Te,Fe,se`
      :host {
        position: relative;
        display: inline-block;
        min-width: 0;
      }
      .hs3d-pp-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 260px;
        min-height: 36px;
        padding: 4px 10px;
        border: 1px solid var(--hs3d-line);
        border-radius: 10px;
        background: transparent;
        color: var(--hs3d-text);
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }
      .hs3d-pp-btn:hover,
      .hs3d-pp-btn[aria-expanded="true"] {
        border-color: var(--hs3d-accent);
      }
      .hs3d-pp-name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hs3d-pp-caret {
        color: var(--hs3d-muted);
        font-size: 11px;
      }
      .hs3d-pp-alert {
        min-width: 18px;
        padding: 0 5px;
        border-radius: 9px;
        background: var(--hs3d-alert, #ff4d6d);
        color: #fff;
        font-size: 11.5px;
        font-weight: 700;
        line-height: 18px;
        text-align: center;
      }
      .hs3d-pp-menu {
        position: absolute;
        z-index: 20;
        top: calc(100% + 6px);
        left: 0;
        display: grid;
        min-width: 240px;
        max-width: min(340px, 90vw);
        max-height: 60vh;
        overflow: auto;
        padding: 6px;
        border: 1px solid var(--hs3d-line);
        border-radius: 12px;
        background: var(--hs3d-chrome-solid);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      }
      .hs3d-pp-menu button {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 40px;
        padding: 6px 10px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--hs3d-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .hs3d-pp-menu button:hover,
      .hs3d-pp-menu button[aria-selected="true"] {
        background: color-mix(in srgb, var(--hs3d-accent) 16%, transparent);
      }
      .hs3d-pp-menu .hs3d-pp-name {
        flex: 1;
      }
      .hs3d-pp-size {
        color: var(--hs3d-muted);
        font-size: 12px;
        white-space: nowrap;
      }
      .hs3d-pp-extra {
        color: var(--hs3d-muted) !important;
      }
      hr {
        width: 100%;
        margin: 4px 0;
        border: 0;
        border-top: 1px solid var(--hs3d-line);
      }
    `]};customElements.get("hs3d-plan-picker")||customElements.define("hs3d-plan-picker",Gs);var js=class extends ne{static properties={hass:{attribute:!1},plans:{attribute:!1},buildings:{attribute:!1},current:{attribute:!1}};t(e,t){return P(this.hass,e,t)}fire(e,t={}){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}render(){let e=String(this.hass?.config?.unit_system?.temperature??"\xB0C");return f`<div class="hs3d-po-veil" @click=${t=>t.target===t.currentTarget&&this.fire("close")}>
      <section class="hs3d-po" role="dialog" aria-label=${this.t("plan_all")}>
        <header>
          <h2>${this.t("plan_all")}</h2>
          <button class="hs3d-btn" aria-label=${this.t("close")} @click=${()=>this.fire("close")}>✕</button>
        </header>
        <div class="hs3d-po-grid">
          ${this.plans.map(t=>{let n=this.buildings.get(t.id),i=n&&this.hass?Si(this.hass,n):null;return f`<button class="hs3d-po-tile ${i?.alerts.length?"hs3d-po-alert":""} ${t.id===this.current?"hs3d-po-current":""}" @click=${()=>this.fire("plan-pick",{plan:t.id})}>
              <span class="hs3d-po-head"><span class="hs3d-po-icon">${Mi(t)}</span><strong>${In(this.hass,this.plans,t.id)}</strong></span>
              ${i?f`<span class="hs3d-po-facts">
                      <span>${this.t(i.rooms===1?"floor_rooms_one":"floor_rooms",{n:i.rooms})}</span>
                      <span title=${this.t("plan_lights_on")}>💡 ${i.lightsOn}</span>
                      ${i.open?f`<span title=${this.t("plan_open_now")}>${this.t("plan_open_n",{n:i.open})}</span>`:y}
                      ${i.playing?f`<span>♪ ${i.playing}</span>`:y}
                      ${i.temp!==null?f`<span>🌡 ${re(this.hass,i.temp,1)} ${e}</span>`:y}
                    </span>
                    ${i.alerts.slice(0,3).map(r=>f`<span class="hs3d-po-warn">⚠ ${At(this.hass,n,r)}</span>`)}`:f`<span class="hs3d-po-facts">…</span>`}
            </button>`})}
        </div>
      </section>
    </div>`}static styles=[Te,Fe,se`
      .hs3d-po-veil {
        position: fixed;
        inset: 0;
        z-index: 30;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.55);
      }
      .hs3d-po {
        width: min(920px, 100%);
        max-height: 90vh;
        overflow: auto;
        padding: 16px;
        border: 1px solid var(--hs3d-line);
        border-radius: 16px;
        background: var(--hs3d-chrome-solid);
      }
      header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }
      h2 {
        margin: 0;
        font-family: var(--hs3d-title-font);
        font-size: 20px;
      }
      .hs3d-po-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 12px;
      }
      .hs3d-po-tile {
        display: grid;
        align-content: start;
        gap: 8px;
        min-height: 120px;
        padding: 14px;
        border: 1px solid var(--hs3d-line);
        border-radius: 14px;
        background: rgba(255, 255, 255, 0.03);
        color: var(--hs3d-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .hs3d-po-tile:hover,
      .hs3d-po-current {
        border-color: var(--hs3d-accent);
        box-shadow: 0 0 18px -6px var(--hs3d-accent);
      }
      .hs3d-po-alert {
        border-color: var(--hs3d-alert, #ff4d6d);
        box-shadow: 0 0 20px -6px var(--hs3d-alert, #ff4d6d);
      }
      .hs3d-po-head {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16px;
      }
      .hs3d-po-icon {
        font-size: 24px;
      }
      .hs3d-po-facts {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 12px;
        color: var(--hs3d-muted);
        font-size: 13px;
      }
      .hs3d-po-warn {
        color: var(--hs3d-alert, #ff4d6d);
        font-size: 13px;
        font-weight: 600;
      }
    `]};customElements.get("hs3d-plan-overview")||customElements.define("hs3d-plan-overview",js);function zh(o,e,t,n){if(o)return{tanks:o.tanks.map(i=>{let[r,s]=e([i.x,i.z]);return{...i,id:n(i.id),x:r,z:s,rotation:(((i.rotation??0)-t)%360+360)%360,ports:i.ports.map(a=>({...a}))}}),pipes:o.pipes.map(i=>({...i,id:n(i.id),points:i.points.map(r=>{let[s,a]=e([r.x,r.z]);return{...r,x:s,z:a,port:r.port?n(r.port):void 0}})}))}}var qs=":",Qg=.05;function Rh(o,e){let t=o.indexOf(qs);return t>0?{plan:o.slice(0,t),id:o.slice(t+1)}:{plan:e,id:o}}function Xg(o,e){let t=e.rot*Math.PI/180,n=Math.cos(t),i=Math.sin(t),r=s=>Math.round(s*1e3)/1e3;return[r(o[0]*n-o[1]*i+e.x),r(o[0]*i+o[1]*n+e.y)]}function Jg(o,e,t){let n=s=>`${e}${qs}${s}`,i=s=>Xg(s,t),r=s=>(((s??0)+t.rot)%360+360)%360;return{...o,id:n(o.id),thermal:zh(o.thermal,i,t.rot,n),rooms:o.rooms.map(s=>({...s,id:n(s.id),points:s.points.map(i),start_view:null})),openings:o.openings.map(s=>({...s,id:n(s.id),room_id:n(s.room_id),wall:s.wall?n(s.wall):s.wall})),furniture:o.furniture.map(s=>{let[a,l]=i([s.x,s.z]);return{...s,id:n(s.id),x:a,z:l,rotation:r(s.rotation)}}),placements:o.placements.map(s=>{let[a,l]=i([s.x,s.z]);return{...s,x:a,z:l,rotation:r(s.rotation)}}),outdoor:(o.outdoor??[]).map(s=>({...s,id:n(s.id),points:s.points.map(i)})),walls:(o.walls??[]).map(s=>({...s,id:n(s.id),a:i(s.a),b:i(s.b)})),background:null,start_view:null}}function Ah(o,e=""){let t=o.settings.roof;if(!t||t.type==="none")return[];if(t.type===void 0||t.type==="custom")return t.sections??[];let n=Rc(o,i=>`${e}roof_${i+1}`);return t.type==="flat"?n.map(i=>({...i,shape:"flat"})):n}function eb(o,e,t){let n=t.rot?Pc(o,t.rot,[0,0]):o,i=r=>[r[0]+t.x,r[1]+t.y];return{...n,id:`${e}${qs}${o.id}`,x0:n.x0+t.x,x1:n.x1+t.x,z0:n.z0+t.y,z1:n.z1+t.y,pivot:n.pivot?i(n.pivot):n.pivot,points:n.points?n.points.map(i):n.points}}function hsPipeAt(points,fraction){
 const lengths=points.slice(1).map((p,i)=>Math.hypot(p.x-points[i].x,p.y-points[i].y,p.z-points[i].z)),total=lengths.reduce((a,b)=>a+b,0);
 if(!points.length)return null;
 let distance=Math.min(1,Math.max(0,fraction))*total;
 for(let i=0;i<lengths.length;i++){const len=lengths[i];if(len>1e-9&&distance<=len+1e-9){const a=points[i],b=points[i+1],t=Math.min(1,distance/len);return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t,dx:(b.x-a.x)/len,dy:(b.y-a.y)/len,dz:(b.z-a.z)/len}}distance-=len}
 return {...points.at(-1),dx:0,dy:1,dz:0}
}
function hsPipeActive(pipe,states){const pumps=(pipe.attachments??[]).filter(a=>a.kind==="pump");const active=id=>{const s=states[id]?.state;if(s==null||s==="")return false;return ["on","heating","running"].includes(s)||Number.isFinite(Number(s))&&Number(s)>0};return pumps.length?pumps.some(p=>active(p.entity)):!!pipe.entity&&active(pipe.entity)}
function hsHeatKey(ref){return JSON.stringify([ref.plan,ref.floor,ref.tank,ref.port])}
function hsHeatCatalog(main,others){
 const result={ports:[],tanks:[],rooms:[],local:[]};
 const plans=[{id:"main",building:main,site:{on:true,x:0,y:0,rot:0}},...others.filter(p=>p.site?.on&&p.building)];
 for(const p of plans){if(!p.building)continue;const s=p.site,rad=s.rot*Math.PI/180,cs=Math.cos(rad),sn=Math.sin(rad);
  const move=(x,z)=>({x:x*cs-z*sn+s.x,z:x*sn+z*cs+s.y});
  for(const fl of p.building.floors){
   for(const room of fl.rooms??[])result.rooms.push({plan:p.id,floor:fl.id,name:room.name,points:room.points.map(([x,z])=>move(x,z))});
   const byPort=new Map;
   for(const tank of fl.thermal?.tanks??[]){
    const pos=move(tank.x,tank.z),t={...pos,plan:p.id,floor:fl.id,floorName:fl.name,tank:tank.id,name:tank.name,kind:tank.kind??"storage",diameter:tank.diameter,elevation:fl.elevation,y:fl.elevation+tank.y,ports:[]};
    for(const port of tank.ports??[]){const angle=(port.angle+(tank.rotation??0))*Math.PI/180,r=tank.diameter/2+.1,ref={plan:p.id,floor:fl.id,tank:tank.id,port:port.id};const localHeight=tank.y+tank.height*port.height/100+(tank.kind==="solar_thermal"?Math.cos(port.angle*Math.PI/180)*r*Math.tan((tank.pitch??0)*Math.PI/180):0);const point={...move(tank.x+Math.sin(angle)*r,tank.z+Math.cos(angle)*r),y:fl.elevation+localHeight};const entry={ref,key:hsHeatKey(ref),point,role:port.role,name:port.name,tankName:tank.name,floorName:fl.name,height:port.height,angle:((port.angle+(tank.rotation??0)-s.rot)%360+360)%360,localHeight};result.ports.push(entry);t.ports.push(entry);byPort.set(tank.id+":"+port.id,point);}
    result.tanks.push(t);
   }
   for(const pipe of fl.thermal?.pipes??[])result.local.push({role:pipe.role,points:pipe.points.map(pt=>byPort.get(pt.port)??{...move(pt.x,pt.z),y:fl.elevation+pt.y})});
  }
 }
 return result
}
function hsHeatDefaultRoute(from,to){
 if(!from||!to||from.ref.plan===to.ref.plan)return null;
 const outside=p=>{const a=p.angle*Math.PI/180;return {x:p.point.x+.3*Math.sin(a),z:p.point.z+.3*Math.cos(a),y:p.point.y}};
 const start=outside(from),end=outside(to);
 if(![start.x,start.y,start.z,end.x,end.y,end.z].every(Number.isFinite))return null;
 return [start,{...start,y:-.5},{...end,y:-.5},end]
}
function hsHeatInsertIndex(points,p){
 let best=Infinity,index=Math.max(0,points.length-2);
 for(let i=0;i<points.length-1;i++){const a=points[i],b=points[i+1];if(!a||!b)continue;const dx=b.x-a.x,dz=b.z-a.z,l=dx*dx+dz*dz;if(l<1e-12)continue;const t=Math.max(0,Math.min(1,((p.x-a.x)*dx+(p.z-a.z)*dz)/l));const distance=(p.x-a.x-t*dx)**2+(p.z-a.z-t*dz)**2+(p.y-a.y-t*(b.y-a.y))**2;if(distance<best){best=distance;index=i}}
 return index
}
function hsHeatResolve(pipes,catalog){
 const byKey=new Map(catalog.ports.map(p=>[p.key,p.point]));
 return (pipes??[]).flatMap(pipe=>{
  const points=pipe.points.map(p=>p.plan?byKey.get(hsHeatKey(p)):p);
  return points.every(p=>p&&[p.x,p.y,p.z].every(Number.isFinite))?[{...pipe,hsEndpoints:pipe.points.filter(p=>p.plan),points:points.map(p=>({x:p.x,y:p.y,z:p.z}))}]:[];
 })
}
function hsHeatColor(role){return role==="supply"?"#ff6449":role==="return"?"#329bff":"#aab8ca"}
function hsHeatEqual(a,b){const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==="object"?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;return JSON.stringify(canonical(a))===JSON.stringify(canonical(b))}
async function hsHeatWrite({read,write,old,next,refresh}){for(let attempt=0;attempt<3;attempt++){const r=await read(),current=r.building.settings.homestudio_site_thermal??[];if(!hsHeatEqual(current,old)){await refresh(r.building);throw Error("Wärmenetz wurde inzwischen geändert. Die aktuelle Version wurde geladen. Bitte prüfe deine Änderung.")}if(r.building.settings.lock_plan)throw Error("Hauptplan ist gesperrt.");const updated={...r.building,settings:{...r.building.settings,homestudio_site_thermal:next}};try{await write(updated,r.revision)}catch(err){if((err?.code==="stale_plan"||/saved elsewhere|revision conflict/i.test(String(err?.message??err)))&&attempt<2)continue;throw err}await refresh(updated);return}throw Error("Speicherkonflikt. Bitte erneut versuchen.")}
function Fh(o,e){let t=o.floors.map(d=>({...d,rooms:[...d.rooms],openings:[...d.openings],furniture:[...d.furniture],placements:[...d.placements],outdoor:[...d.outdoor??[]],walls:[...d.walls??[]]}));for(let d of e)if(d.site?.on)for(let c of d.building.floors){let h=Jg(c,d.id,d.site),p=t.find(u=>Math.abs(u.elevation-c.elevation)<Qg);if(!p){t.push(h);continue}p.rooms.push(...h.rooms),p.openings.push(...h.openings),p.furniture.push(...h.furniture),h.thermal&&(p.thermal={tanks:[...p.thermal?.tanks??[],...h.thermal.tanks],pipes:[...p.thermal?.pipes??[],...h.thermal.pipes]}),p.placements.push(...h.placements),p.outdoor.push(...h.outdoor),p.walls=[...p.walls??[],...h.walls??[]]}t.sort((d,c)=>d.elevation-c.elevation);let n=d=>d.floors.some(c=>c.rooms.some(h=>h.points.length>=3)),i=n(o)?Ah(o):[],r=o.settings.roof.type!=="custom"&&o.settings.roof.type!==void 0,s=(o.settings.roof.solar??[]).map(d=>r&&i[0]&&d.face.startsWith("main:")?{...d,face:`${i[0].id}:${d.face.slice(5)}`}:d),a=[...i,...e.filter(d=>d.site?.on&&n(d.building)).flatMap(d=>Ah(d.building).map(c=>eb(c,d.id,d.site)))],l={...o.settings.roof,type:"custom",sections:a,solar:s};return{...o,floors:t,siteThermalPipes:hsHeatResolve(o.settings.homestudio_site_thermal,hsHeatCatalog(o,e)),card_templates:[],settings:{...o.settings,start_view:null,roof:l}}}var En=class{others=new Map;watched="";unsubscribe=null;siteOf=null;host;constructor(e){this.host=e}watch(e,t){let n=t.plans.map(s=>s.id).filter(s=>s!==t.planId),i=`${t.planId}|${n.join(",")}`;if(!e||i===this.watched)return;this.watched=i;let r=(s,tries=0)=>hn(e,s).then(a=>{i!==this.watched||!t.plans.some(l=>l.id===s)||s===t.planId||(this.others=new Map(this.others).set(s,to(a.building)),this.host.requestUpdate())},()=>{if(tries<5)setTimeout(()=>{if(this.watched===i)r(s,tries+1)},3000)});this.others=new Map([...this.others].filter(([s])=>n.includes(s)));for(let s of n)r(s);n.length&&!this.unsubscribe&&Bl(e,s=>{s!==t.planId&&t.plans.some(a=>a.id===s)&&r(s)}).then(s=>this.unsubscribe=s,()=>{})}stop(){this.unsubscribe?.(),this.unsubscribe=null,this.watched=""}all(e){let t=new Map(this.others);return e.building&&t.set(e.planId,e.building),t}site(e){let t=this.all(e),n=t.get(fe);if(!n)return null;let i=e.plans.filter(a=>a.id!==fe&&a.site?.on).map(a=>({id:a.id,site:a.site,building:t.get(a.id)}));if(i.some(a=>!a.building))return null;let r=[n,...i.flatMap(a=>[a.building,a.site?.x,a.site?.y,a.site?.rot])];if(this.siteOf&&this.siteOf.key.length===r.length&&this.siteOf.key.every((a,l)=>a===r[l]))return this.siteOf.to;let s=Fh(n,i.map(a=>({id:a.id,site:a.site,building:a.building})));return this.siteOf={key:r,to:s},s}};var Hh={light:"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2v.5h5V16c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z",switch:"M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM12 8v8",fan:"M12 12c0-4 1-8 4-8s2 5-4 8zm0 0c4 0 8 1 8 4s-5 2-8-4zm0 0c0 4-1 8-4 8s-2-5 4-8zm0 0c-4 0-8-1-8-4s5-2 8 4z",cover:"M4 4h16v3H4zM5 7v13M19 7v13M7 10h10M7 13h10M7 16h10",climate:"M12 14.5V5a2 2 0 1 0-4 0v9.5a4 4 0 1 0 4 0zM10 11v6M16 6h4M16 10h3",media:"M4 6h16v10H4zM9 20h6M12 16v4M10.5 8.8v4.4l3.8-2.2z",lock:"M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2",sensor:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",binary:"M5 21V4h11v17M16 21H4M8 21V7h5v14M12.5 13.5h.01",camera:"M4 7h11v10H4zM15 10.5l5-3v9l-5-3",scene:"M5 19l9-9M14 4l.8 2.2L17 7l-2.2.8L14 10l-.8-2.2L11 7l2.2-.8zM19 11l.5 1.5L21 13l-1.5.5L19 15l-.5-1.5L17 13l1.5-.5z",script:"M8 4h9a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-2h9M8 4a2 2 0 0 0-2 2v10M9 9h6M9 12h4"};function Pn(o){return Hh[o]}function Je(o){return`<ha-icon icon="mdi:${o.replace(/^mdi:/,"").replace(/[^a-z0-9-]/gi,"")}" style="--mdc-icon-size:18px"></ha-icon>`}function tn(o){return`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Hh[o]}"/></svg>`}var Ch="homestudio.roombar_min",tb="M5 4h14v16H5zM12 4v16M5 12h14",Lh="M8 5.5v13l10.5-6.5z",Ii=o=>f`<svg class="hs3d-rb-ico" viewBox="0 0 24 24" aria-hidden="true">${st`<path d=${o} />`}</svg>`,Zs=class extends ne{static properties={hass:{attribute:!1},building:{attribute:!1},floorId:{attribute:!1},roomId:{attribute:!1},favorites:{type:Boolean},readOnly:{type:Boolean},_min:{state:!0},_fired:{state:!0}};constructor(){super(),this.building=null,this.floorId=null,this.roomId=null,this.favorites=!1,this.readOnly=!1,this._fired=null;try{this._min=localStorage.getItem(Ch)==="1"}catch{this._min=!1}}t(e,t){return P(this.hass,e,t)}setMin(e){this._min=e;try{localStorage.setItem(Ch,e?"1":"0")}catch{}}toggleLights(e,t){if(e.stopPropagation(),this.readOnly)return;let[n,i]=Nc(t);i.length&&this.hass.callService("light",n,{entity_id:i})}pick(e,t){this.dispatchEvent(new CustomEvent("room-pick",{detail:{floorId:e,roomId:t},bubbles:!0,composed:!0}))}render(){let e=this.building;if(!e||!this.hass)return y;if(this._min)return f`<button class="hs3d-chip hs3d-rb-open" aria-expanded="false" title=${this.t("room_bar")} @click=${()=>this.setMin(!1)}>▴ ${this.t("room_bar_rooms")}</button>`;let t=this.hass,n=Pt(t,e,this.floorId),i=this.favorites?Bc(t,e):[],r=!this.floorId&&e.floors.length>1,s=a=>e.floors.find(l=>l.id===a)?.name??"";return f`<div class="hs3d-rb" role="toolbar" aria-label=${this.t("room_bar")}>
      <button class="hs3d-rb-min" aria-expanded="true" title=${this.t("room_bar_hide")} aria-label=${this.t("room_bar_hide")} @click=${()=>this.setMin(!0)}>▾</button>
      ${i.map(a=>{let l=t.states[a.id],d=a.domain!=="homeassistant",c=this.readOnly||Q(l),h=()=>{c||(t.callService(a.domain,a.service,{entity_id:a.id}),this._fired=a.id,setTimeout(()=>this._fired=null,700))};return f`<div class="hs3d-rb-card hs3d-rb-fav ${a.on||this._fired===a.id?"hs3d-rb-on":""} ${c?"hs3d-rb-off":""}">
          <div class="hs3d-rb-top"><b class="hs3d-rb-name">${U(t,a.id)}</b></div>
          <div class="hs3d-rb-row"></div>
          ${d?f`<button class="hs3d-rb-act" ?disabled=${c} @click=${h}>${Ii(Lh)} ${this.t("room_bar_activate")}</button>`:f`<button class="hs3d-rb-switch" role="switch" aria-checked=${a.on} ?disabled=${c} @click=${h}>
                <span>${a.on?this.t("room_bar_on"):this.t("room_bar_off")}</span><i aria-hidden="true"></i>
              </button>`}
        </div>`})}
      ${i.length&&n.length?f`<span class="hs3d-rb-sep" aria-hidden="true"></span>`:y}
      ${n.map(a=>{let l=a.temp===null&&!a.lights.length&&!a.open&&!a.playing,d=a.lightsOn.length>0;return f`<div
          class="hs3d-rb-card ${l?"hs3d-rb-quiet":""} ${a.active?"hs3d-rb-active":""} ${a.roomId===this.roomId?"hs3d-rb-sel":""}"
          role="button"
          tabindex="0"
          title=${r?`${a.name} \xB7 ${s(a.floorId)}`:a.name}
          aria-pressed=${a.roomId===this.roomId}
          @click=${()=>this.pick(a.floorId,a.roomId)}
          @keydown=${c=>c.target===c.currentTarget&&(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),this.pick(a.floorId,a.roomId))}
        >
          <div class="hs3d-rb-top">
            <b class="hs3d-rb-name">${a.name}</b>
            ${a.temp===null?y:f`<span class="hs3d-rb-temp">${re(t,a.temp,1)}°</span>`}
          </div>
          <div class="hs3d-rb-row">
            ${r?f`<span class="hs3d-rb-floor">${s(a.floorId)}</span>`:y}
            ${a.humidity===null?y:f`<span>${re(t,a.humidity,0)} %</span>`}
            ${a.open?f`<span class="hs3d-rb-state hs3d-rb-win" title=${this.t("room_bar_open")}>${Ii(tb)}${a.open>1?a.open:""}</span>`:y}
            ${a.playing?f`<span class="hs3d-rb-state hs3d-rb-play" title=${this.t("room_bar_playing")}>${Ii(Lh)}</span>`:y}
          </div>
          ${a.lights.length?f`<button
                class="hs3d-rb-switch"
                role="switch"
                aria-checked=${d}
                aria-label=${`${this.t("room_bar_light")} ${a.name}`}
                ?disabled=${this.readOnly}
                @click=${c=>this.toggleLights(c,a)}
                @keydown=${c=>c.stopPropagation()}
              >
                <span>${Ii(Pn("light"))} ${d?`${this.t("room_bar_light")} \xB7 ${this.t("room_bar_lights",{n:a.lightsOn.length})}`:this.t("room_bar_light")}</span><i aria-hidden="true"></i>
              </button>`:f`<div class="hs3d-rb-switch-gap"></div>`}
        </div>`})}
    </div>`}static styles=[Te,Fe,se`
      :host {
        display: block;
        pointer-events: none;
      }
      .hs3d-rb,
      .hs3d-rb-open {
        pointer-events: auto;
      }
      /* one row of even cards, solid like the room panel, scrolling sideways */
      .hs3d-rb {
        display: flex;
        align-items: stretch;
        gap: 8px;
        padding: 2px;
        overflow-x: auto;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
      }
      .hs3d-rb::-webkit-scrollbar {
        display: none;
      }
      .hs3d-rb-min {
        flex: none;
        width: 26px;
        padding: 0;
        border-radius: 12px;
        border: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome);
        color: var(--hs3d-muted);
        font: inherit;
        cursor: pointer;
      }
      .hs3d-rb-sep {
        flex: none;
        width: 1px;
        margin: 8px 0;
        background: var(--hs3d-line);
      }
      .hs3d-rb-card {
        flex: none;
        box-sizing: border-box;
        width: 164px;
        height: 96px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding: 9px 10px 8px 12px;
        border-radius: 14px;
        border: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome-solid);
        box-shadow: var(--hs3d-shadow);
        color: var(--hs3d-text);
        cursor: pointer;
        user-select: none;
      }
      .hs3d-rb-top {
        display: flex;
        align-items: baseline;
        gap: 6px;
        min-width: 0;
      }
      .hs3d-rb-name {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13px;
        font-weight: 700;
      }
      .hs3d-rb-temp {
        flex: none;
        color: var(--hs3d-accent);
        font-family: var(--hs3d-title-font);
        font-size: 19px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-rb-row {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 16px;
        color: var(--hs3d-muted);
        font-size: 11px;
      }
      .hs3d-rb-floor {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hs3d-rb-ico {
        width: 14px;
        height: 14px;
        flex: none;
        fill: none;
        stroke: currentColor;
        stroke-width: 1.9;
        stroke-linecap: round;
        stroke-linejoin: round;
        vertical-align: -2px;
      }
      .hs3d-rb-state {
        display: inline-flex;
        align-items: center;
        gap: 2px;
      }
      .hs3d-rb-win {
        color: var(--hs3d-danger);
      }
      .hs3d-rb-play {
        color: var(--hs3d-accent);
      }
      /* the switch at the foot of a card: a label and a small toggle */
      .hs3d-rb-switch,
      .hs3d-rb-act {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        height: 26px;
        padding: 0 4px 0 9px;
        border-radius: 999px;
        border: 1px solid var(--hs3d-line);
        background: rgba(255, 255, 255, 0.04);
        color: var(--hs3d-muted);
        font: inherit;
        font-size: 11px;
        cursor: pointer;
      }
      .hs3d-rb-switch span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hs3d-rb-switch i {
        flex: none;
        position: relative;
        width: 28px;
        height: 16px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.14);
        transition: background 0.15s;
      }
      .hs3d-rb-switch i::after {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #c9d6ee;
        transition: transform 0.15s;
      }
      .hs3d-rb-switch[aria-checked="true"] {
        color: var(--hs3d-warm);
        border-color: rgba(255, 181, 71, 0.45);
        background: rgba(255, 181, 71, 0.1);
      }
      .hs3d-rb-switch[aria-checked="true"] i {
        background: var(--hs3d-warm);
      }
      .hs3d-rb-switch[aria-checked="true"] i::after {
        transform: translateX(12px);
        background: #1a1200;
      }
      .hs3d-rb-act {
        justify-content: center;
        padding: 0 10px;
        color: var(--hs3d-text);
      }
      .hs3d-rb-switch:disabled,
      .hs3d-rb-act:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .hs3d-rb-switch-gap {
        height: 26px;
      }
      /* something on or open: a warm edge; the open room: the accent */
      .hs3d-rb-active,
      .hs3d-rb-on {
        border-color: rgba(255, 181, 71, 0.65);
        box-shadow: 0 0 14px rgba(255, 181, 71, 0.2), var(--hs3d-shadow);
      }
      .hs3d-rb-sel {
        border-color: var(--hs3d-accent);
        box-shadow: 0 0 0 1px var(--hs3d-accent) inset, var(--hs3d-shadow);
      }
      .hs3d-rb-quiet .hs3d-rb-name {
        color: var(--hs3d-muted);
      }
      .hs3d-rb-fav {
        cursor: default;
      }
      .hs3d-rb-off {
        opacity: 0.55;
      }
      @media (max-width: 600px) {
        .hs3d-rb-card {
          width: 132px;
          height: 86px;
          padding: 7px 8px 6px 10px;
        }
        .hs3d-rb-temp {
          font-size: 16px;
        }
      }
    `]};customElements.get("hs3d-room-bar")||customElements.define("hs3d-room-bar",Zs);function Ys(o){return o?.settings.person_look??"figure"}function Pi(o){return Ys(o)!=="off"}var Dh=["#ff5fd2","#37e0ff","#ffb84d","#7dff8a","#b18cff","#ff7a6b","#4dd2c0","#f5e663"];function Ei(o){let e=0;for(let t of o)e=e*31+t.charCodeAt(0)>>>0;return Dh[e%Dh.length]}var Oh=o=>o.toLowerCase().replace(/[_\-]+/g," ").replace(/\s+/g," ").trim();function nb(o,e,t){let n=Oh(t);if(!n||n==="unknown"||n==="unavailable"||n==="not home"||n==="away")return null;for(let i of e.floors)for(let r of i.rooms)if([r.name,r.area_id??"",r.area_id?o.areas?.[r.area_id]?.name??"":""].filter(Boolean).map(Oh).includes(n))return{floorId:i.id,room:r};return null}function Wh(o){let e=o.trim().split(/\s+/).filter(Boolean);return e.length?(e.length>1?e[0][0]+e[e.length-1][0]:e[0].slice(0,2)).toUpperCase():"?"}function ob(o,e){return["home","on","unknown","unavailable",""].includes(o)?!1:!(e&&o!=="not_home"&&ib(e,o))}function ib(o,e){let t=o.states["zone.home"]?.attributes;if(!t||typeof t.latitude!="number"||typeof t.longitude!="number")return!1;let n=Math.PI/180;for(let[i,r]of Object.entries(o.states)){if(!i.startsWith("zone.")||i==="zone.home")continue;let s=r.attributes;if(s.friendly_name!==e||typeof s.latitude!="number"||typeof s.longitude!="number")continue;let a=(s.latitude-t.latitude)*n,l=(s.longitude-t.longitude)*n,d=Math.sin(a/2)**2+Math.cos(t.latitude*n)*Math.cos(s.latitude*n)*Math.sin(l/2)**2;if(2*6371e3*Math.asin(Math.sqrt(d))<=(typeof t.radius=="number"?t.radius:100)+(typeof s.radius=="number"?s.radius:0))return!0}return!1}function Nh(o,e){let t=[],n=new Map;for(let i of e.presence){let r=o.states[i.person];if(!r||!i.sensor||r.state!=="home"&&r.state!=="on")continue;let s=o.states[i.sensor];if(!s)continue;let a=nb(o,e,s.state);if(!a)continue;let l=n.get(a.room.id)??0;n.set(a.room.id,l+1);let[d,c]=Yr(a.room.points),h=-Math.PI/2+.9+l*1.15,p=.75,u=r.attributes.friendly_name??i.person;t.push({id:i.person,name:u,initials:Wh(u),picture:r.attributes.entity_picture??null,floorId:a.floorId,roomId:a.room.id,x:d+Math.cos(h)*p,z:c+Math.sin(h)*p})}return t}function Ti(o,e,t=new Set,n=Date.now()){let i=[];for(let[h,p]of Object.entries(o.states)){let u=p.attributes;if(!h.startsWith("sensor.")||u.neonplan_locate!==!0||typeof u.room_id!="string")continue;let b=null;for(let v of e.floors){let k=ae(v).find(w=>w.id===u.room_id);k&&(b={floorId:v.id,room:k})}if(!b)continue;let _=typeof u.last_seen=="string"?Date.parse(u.last_seen):NaN,m=typeof u.since=="string"?Date.parse(u.since):NaN;i.push({entityId:h,name:typeof u.device_name=="string"?u.device_name:h,person:typeof u.person=="string"?u.person:null,floorId:b.floorId,room:b.room,seen:Number.isFinite(_)?_:0,since:Number.isFinite(m)?m:0,probability:typeof u.probability=="number"?u.probability:0,worn:u.wearable===!0})}let r=[],s=new Map,a=new Map,l=(h,p)=>{let u=s.get(h.room.id)??0;if(s.set(h.room.id,u+1),!p.thing){let g=a.get(h.room.id);if(!g){try{g=db(o,e,h.floorId,h.room)}catch{g=[]}a.set(h.room.id,g)}let $=g.shift();for(;$&&!K($,h.room.points);)$=g.shift();if($){r.push({...p,floorId:h.floorId,roomId:h.room.id,x:$[0],z:$[1]});return}}let[b,_]=Yr(h.room.points),m=-Math.PI/2+.9+u*1.15,v=[b+Math.cos(m)*.75,_+Math.sin(m)*.75],[k,w]=K(v,h.room.points)?v:[b,_];r.push({...p,floorId:h.floorId,roomId:h.room.id,x:k,z:w})},d=(h,p)=>l(h,{id:h.entityId,name:h.name,initials:h.name.slice(0,1).toUpperCase(),picture:null,color:p,entity:h.entityId,tag:h.name,thing:!0}),c=new Map;for(let h of i)h.person?c.set(h.person,[...c.get(h.person)??[],h]):d(h,Ei(h.entityId));for(let[h,p]of c){if(t.has(h))continue;let u=o.states[h];if(u&&ob(u.state,o)){for(let g of p)d(g,Ei(h));continue}let b=g=>g.reduce(($,x)=>x.seen>$.seen?x:$),_=p.filter(g=>g.worn&&n-g.seen<12e4),m=b(_.length?_:p),v=g=>n-g.seen<3e4&&n-m.seen<3e4&&g.since>=m.since-12e4,k=null;if(m.worn){let g=p.filter(x=>!x.worn&&x.room.id!==m.room.id&&v(x)),$=g.length?g.reduce((x,I)=>I.probability>x.probability?I:x):null;$&&n-m.since>=6e5&&$.since>m.since+12e4?(k=m,m=$):$&&$.probability>m.probability+.15&&(m=$)}let w=u?.attributes.friendly_name??m.name;l(m,{id:h,name:w,initials:Wh(w),picture:u?.attributes.entity_picture??null,color:Ei(h),entity:m.entityId,tag:w.split(/\s+/)[0]});for(let g of p)g===m||g.room.id===m.room.id||g!==k&&(g.worn&&n-g.seen<12e4||v(g))||d(g,Ei(h))}return r}var rb=[[/sofa|couch|corner|chesterfield|recamiere|chaise|^module_/,["sofa","couch","wohnlandschaft","ecksofa","eckcouch"]],[/armchair|club_chair|wingback|recliner|lounge_chair|cocktail_chair|rocking_chair|bean_bag/,["sessel","armchair","ohrensessel","relaxsessel","chair"]],[/bed/,["bett","bed"]],[/^dining/,["esstisch","essen","essbereich","dining","tisch","table"]],[/^coffee/,["couchtisch"]],[/desk/,["schreibtisch","desk","arbeitsplatz","office"]]],sb=["terrasse","garten","balkon","aussen","draussen","terrace","garden","patio","balcony","outside"];function ab(o,e){let t=[],[n,i]=Ae(e.points),r=(s,a)=>s.points.some((l,d)=>{let c=s.points[(d+1)%s.points.length],[h,p]=[c[0]-l[0],c[1]-l[1]],u=h*h+p*p||1,b=Math.max(0,Math.min(1,((a[0]-l[0])*h+(a[1]-l[1])*p)/u));return Math.hypot(l[0]+b*h-a[0],l[1]+b*p-a[1])<.3});for(let s of o.openings){if(s.wall||s.type==="window"&&s.sill>.3||s.type==="garage")continue;let a=o.rooms.find(b=>b.id===s.room_id);if(!a)continue;let l=a.points[s.edge],d=a.points[(s.edge+1)%a.points.length];if(!l||!d)continue;let c=Math.hypot(d[0]-l[0],d[1]-l[1])||1,h=[l[0]+(d[0]-l[0])*s.offset/c,l[1]+(d[1]-l[1])*s.offset/c];if(!r(e,h))continue;let p=o.rooms.find(b=>b.id!==e.id&&r(b,h)),u=.6/(Math.hypot(n-h[0],i-h[1])||1);t.push({to:p?Tn(p.name):null,spot:[h[0]+(n-h[0])*u,h[1]+(i-h[1])*u]})}return t}var lb=["praesenz","presence","occupancy","anwesenheit","belegt","zone","bereich","raum","room","rest","sensor","fp2"],Tn=o=>o.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").split(/[^a-z0-9]+/).filter(e=>e.length>1);function db(o,e,t,n){let i=e.floors.find(d=>d.id===t);if(!i||!n.area_id)return[];let r=i.furniture.filter(d=>K([d.x,d.z],n.points)),s=ab(i,n),a=[],l=new Set([...Tn(n.name),...Tn(o.areas?.[n.area_id]?.name??""),...Tn(n.area_id),...lb]);for(let[d,c]of Object.entries(o.states)){if(!d.startsWith("binary_sensor.")||c.state!=="on")continue;let h=c.attributes.device_class;if(h!=="occupancy"&&h!=="presence"||Ce(o,d)!==n.area_id)continue;let u=new Set(Tn(String(c.attributes.friendly_name??d.slice(14))).filter(v=>!l.has(v))),b=r.find(v=>v.name&&Tn(v.name).some(k=>u.has(k))||rb.some(([k,w])=>k.test(v.type.split(":").pop()??"")&&w.some(g=>u.has(g)))),_=b?null:s.find(v=>v.to?v.to.some(k=>u.has(k)):[...u].some(k=>sb.some(w=>k.includes(w)))),m=b?[b.x,b.z]:_?_.spot:null;m&&!a.some(([v,k])=>v===m[0]&&k===m[1])&&a.push(m)}return a}function Bh(o,e,t,n){let i=new Map,r=s=>!!s&&o.states[s]?.state==="on";for(let s of e.floors){let a=new Set;for(let d of s.rooms)for(let c of ci(o,ye(o,d.area_id)))B(c)==="light"&&a.add(c);for(let d of s.placements)B(d.entity_id)==="light"&&a.add(d.entity_id);let l=s.openings.filter(d=>{let c=t.get(d.id);if(!c)return!1;if(d.type==="garage")return(ct(o,c,"garage").cover??1)<.95;if(d.type==="door")return r(c.contact)||r(c.contact2??null);let h=ct(o,c,"window");return h.open>.5||h.tilt>.5||h.open2>.5||h.tilt2>.5}).length;i.set(s.id,{rooms:s.rooms.length,lightsOn:[...a].filter(d=>o.states[d]?.state==="on").length,open:l,persons:n.filter(d=>d.floorId===s.id).length})}return i}function Vh(o,e){let t=[e.rooms===1?P(o,"floor_rooms_one"):P(o,"floor_rooms",{n:e.rooms})];return e.lightsOn&&t.push(P(o,"floor_lights",{n:e.lightsOn})),e.open&&t.push(P(o,"floor_open",{n:e.open})),e.persons&&t.push(P(o,"floor_persons",{n:e.persons})),t.join(" \xB7 ")}var Rt=(o,e)=>P(o,e);function _e(o,e){if(!e||Q(e))return Rt(o,"state_unavailable");let t=e.attributes;switch(B(e.entity_id)){case"light":return e.state!=="on"?Rt(o,"state_off"):typeof t.brightness=="number"?`${Math.round(t.brightness/255*100)} %`:Rt(o,"state_on");case"switch":case"fan":return Rt(o,e.state==="on"?"state_on":"state_off");case"cover":return typeof t.current_position=="number"&&e.state!=="opening"&&e.state!=="closing"?`${t.current_position} %`:zi(o,e.state);case"climate":{let n=typeof t.current_temperature=="number"?`${re(o,t.current_temperature,1)} ${o?Ve(o):"\xB0C"}`:null;return e.state==="off"?n?`${n} \xB7 ${Rt(o,"state_off")}`:Rt(o,"state_off"):n??zi(o,e.state)}case"media":{let n=e.state==="playing"||e.state==="paused"||e.state==="on"||e.state==="idle",i=[t.app_name,t.media_title,t.source].find(r=>typeof r=="string"&&r);return n&&i?i:zi(o,e.state)}case"lock":case"camera":return zi(o,e.state);case"binary":return["door","window","opening","garage_door"].includes(t.device_class)?Rt(o,e.state==="on"?"state_open":"state_closed"):Rt(o,e.state==="on"?"state_detected":"state_clear");case"sensor":{let n=Number(e.state),i=t.unit_of_measurement??"",r=o?.entities?.[e.entity_id]?.display_precision??1;return Number.isFinite(n)?`${re(o,n,r)}${i?` ${i}`:""}`:e.state}default:return""}}function zi(o,e){let t=`state_${e}`,n=P(o,t);return n===t?e:n}function Kh(o,e){let t=[],n=new Set(e.floors.flatMap(i=>i.furniture.map(r=>r.look_of).filter(r=>!!r)));for(let i of e.floors)for(let r of i.placements){let s=B(r.entity_id),a=o.states[r.entity_id];if(!s||!a)continue;let l=i.rooms.find(c=>c.points.length>=3&&K([r.x,r.z],c.points))??null,d=l?.area_id?o.areas?.[l.area_id]?.name:void 0;t.push({id:r.entity_id,floorId:i.id,roomId:l?.id??null,x:r.x,z:r.z,y:r.y??bn(s,i.height,r.mount??null),lamp:s==="light"?r.mount??"ceiling":null,model:s==="camera"?r.mount==="ceiling"?"camera_ceiling":"camera_wall":void 0,...s==="camera"&&n.has(r.entity_id)?{ownLook:!0}:{},motion:s==="camera"?cb(o,r.entity_id):void 0,fov:r.fov??void 0,reach:r.reach??void 0,tilt:r.tilt??void 0,rotation:r.rotation??0,icon:r.icon?Je(r.icon):tn(s),cone:s==="camera"&&r.cone===!1?!1:void 0,name:r.name||U(o,r.entity_id,d),ownName:r.name||void 0,showName:!!r.show_name,text:_e(o,a),active:Re(a),unavailable:Q(a),glow:s==="light"?Qs(dt(a),r.glow_scale):null,show:r.marker??void 0,fixed:!!r.locked})}return t}function go(o,e){let t=`${e} ${String(o.states[e]?.attributes.friendly_name??"")}`.toLowerCase().replace(/[_.-]/g," ");return/person|people|human|pedestrian/.test(t)?"person":/\bcar\b|vehicle|truck|bus|motorcycle|bicycle|fahrzeug|auto\b/.test(t)?"car":/\bdog\b|\bcat\b|\bpet\b|animal|bird|hund|katze|tier/.test(t)?"pet":"motion"}function cb(o,e){return je(o,e).some(t=>o.states[t]?.state==="on")}var Uh=new Map;function Gh(o){Uh=new Map(o?.floors.flatMap(e=>e.placements.filter(t=>Array.isArray(t.detect_sensors)).map(t=>[t.entity_id,t.detect_sensors]))??[])}function je(o,e){return Uh.get(e)??hb(o,e)}function hb(o,e){let t=o.entities?.[e]?.device_id;return t?Object.values(o.entities??{}).filter(n=>n.device_id===t&&n.entity_id.startsWith("binary_sensor.")).map(n=>n.entity_id).filter(n=>["motion","occupancy","presence"].includes(String(o.states[n]?.attributes.device_class))):[]}function jh(o){return o.floors.flatMap(e=>e.placements.map(t=>t.entity_id))}function Ie(o,e){o.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}function Ai(o,e){let t=e.slice(0,e.indexOf("."));return o.callService(t,"toggle",{entity_id:e})}function Qs(o,e){return!o||e==null||e===1?o:{...o,level:Math.max(.02,Math.min(1.5,o.level*e))}}function Ri(o,e,t){let{shown:n,more:i}=wn(o,e,t),r=ti(e,t),s=new Set(e.furniture.filter(b=>r(b.x,b.z)&&Jn(b.type)&&b.entity?.startsWith("switch.")).map(b=>b.entity)),a=[],l=[],d=[],c=[],h=[];for(let b of new Set([...n,...i])){let _=o.states[b];if(!_||Q(_))continue;let m=b.split(".")[0];m==="light"&&_.state==="on"?a.push(b):m==="fan"&&_.state==="on"?l.push(b):m==="switch"&&_.state==="on"&&s.has(b)?d.push(b):m==="media_player"&&_.state!=="off"&&_.state!=="standby"&&(_.attributes.device_class==="tv"?c.push(b):_.state==="playing"&&h.push(b))}let p=[],u=(b,_,m)=>m.length&&p.push({domain:b,service:_,data:{entity_id:m}});return u("light","turn_off",a),u("fan","turn_off",l),u("switch","turn_off",d),u("media_player","turn_off",c),u("media_player","media_pause",h),p}function Fi(o){return o.reduce((e,t)=>e+t.data.entity_id.length,0)}function Hi(o,e){let t=e.cleaning;if(!t||!o.states[t])return null;let[n,i]=ht(t);return{domain:n,service:i,data:{entity_id:t}}}function qh(o,e){if(!e)return null;for(let t of o){let n=t.rooms.find(i=>i.area_id===e);if(n)return{floor:t,room:n}}return null}var ub=4,pb=3e3,mb=8,fb=[[255,181,71],[255,236,210],[55,224,255],[91,124,255],[255,95,210],[120,255,150]],gb=o=>f`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d=${Pn(o)} />
  </svg>`,Ci={previous:"M6 6h2v12H6zM20 6v12l-10-6z",play:"M8 5v14l11-7z",pause:"M7 5h4v14H7zM13 5h4v14h-4z",next:"M16 6h2v12h-2zM4 6v12l10-6z"},Xs=o=>f`<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d=${o} /></svg>`,Js=class extends ne{static properties={hass:{attribute:!1},room:{attribute:!1},floor:{attribute:!1},building:{attribute:!1},confirmEntities:{attribute:!1},sheets:{attribute:!1},readOnly:{type:Boolean},replayActive:{type:Boolean},walk:{type:Boolean},collapsible:{type:Boolean},compact:{type:Boolean,reflect:!0},_showAll:{state:!0},_tick:{state:!0}};cameraTimer;memo=null;hasCameras=!1;constructor(){super(),this.room=null,this.floor=null,this.building=null,this.sheets=null,this.readOnly=!1,this.replayActive=!1,this._showAll=!1,this._tick=0}connectedCallback(){super.connectedCallback(),this.cameraTimer=setInterval(()=>{this.hasCameras&&!document.hidden&&this._tick++},pb)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.cameraTimer)}t(e,t){return P(this.hass,e,t)}call(e,t,n){this.readOnly||this.hass.callService(e,t,n)}renderRoomActions(e){if(this.readOnly)return y;let t=Hi(this.hass,e),n=this.floor?Ri(this.hass,this.floor,e):[];if(!t&&!n.length)return y;let i=r=>r.forEach(s=>this.call(s.domain,s.service,s.data));return f`<div class="hs3d-rp-sheets">
      ${t?f`<button class="hs3d-rp-sheet" @click=${()=>i([t])}><span aria-hidden="true">🧹</span>${this.t("panel_clean")}</button>`:y}
      ${n.length?f`<button class="hs3d-rp-sheet" @click=${()=>i(n)}><span aria-hidden="true">⏻</span>${this.t("panel_everything_off",{n:Fi(n)})}</button>`:y}
    </div>`}get areaName(){return this.room?.area_id?this.hass.areas?.[this.room.area_id]?.name:void 0}name(e){return U(this.hass,e,this.areaName,!0)}nameButton(e){return f`<button class="hs3d-rp-name" title=${this.t("details")} @click=${()=>!this.readOnly&&Ie(this,e)}>${this.name(e)}</button>`}askFor(e){return!this.confirmEntities?.has(e)||confirm(this.t("confirm_switch",{name:this.name(e)}))}toggle(e,t,n){let i=()=>{this.readOnly||this.confirmEntities?.has(e.entity_id)&&!confirm(this.t("confirm_switch",{name:this.name(e.entity_id)}))||n()};return f`<button
      class="hs3d-switch"
      role="switch"
      aria-checked=${t?"true":"false"}
      aria-label=${this.name(e.entity_id)}
      ?disabled=${Q(e)}
      @click=${i}
    ></button>`}renderHere(e){if(!this.building||!ft("locate")||!Pi(this.building))return y;let t=Ti(this.hass,this.building).filter(n=>n.roomId===e.id);return t.length?f`<p class="hs3d-rp-facts hs3d-rp-here">
      ${t.map((n,i)=>f`${i?", ":""}<span style="color:${n.color}">●</span> ${n.name}`)}
    </p>`:y}willUpdate(e){this.collapsible&&(e.has("room")||e.has("collapsible"))&&e.get("room")?.id!==this.room?.id&&(this.compact=!0),!this.collapsible&&this.compact&&(this.compact=!1)}render(){let e=this.room;if(!e||!this.hass)return y;let t=ye(this.hass,e.area_id),n=this.memo,{shown:i,more:r}=n&&n.entities===this.hass.entities&&n.floor===this.floor&&n.building===this.building&&n.room===e?n:this.memo={entities:this.hass.entities,floor:this.floor,building:this.building,room:e,...this.floor?wn(this.hass,this.floor,e,this.building?_i(this.building,e.id):[]):{shown:t,more:[]}},s=as(this.hass,r).map(g=>g.primary),a=s.length,l=this._showAll?[...i,...s]:i,d=g=>l.filter($=>g.includes(B($))).map($=>this.hass.states[$]).filter($=>!!$),c=d(["light"]),h=d(["cover"]),p=d(["climate"]),u=d(["media"]),b=d(["switch","fan","lock"]),_=d(["sensor","binary"]),m=d(["camera"]);this.hasCameras=m.length>0;let v=d(["scene","script"]),k=this.facts(p),w=c.filter(g=>g.state==="on");return f`<section class="hs3d-rp ${this.readOnly?"hs3d-rp-ro":""}" aria-label=${e.name}>
      <header class="hs3d-rp-head">
        <div>
          <h2>${e.name}</h2>
          ${k.length?f`<p class="hs3d-rp-facts">${k.join(" \xB7 ")}</p>`:y}
          ${this.renderHere(e)}
          ${this.renderRoomActions(e)}
          ${this.replayActive?f`<p class="hs3d-rp-facts hs3d-rp-ro-note">⏪ ${this.t("tt_readonly")}</p>`:y}
          ${this.sheets?.length&&!this.readOnly?f`<div class="hs3d-rp-sheets">
                ${this.sheets.map(g=>f`<button class="hs3d-rp-sheet" @click=${()=>this.dispatchEvent(new CustomEvent("sheet-open",{detail:{id:g.id},bubbles:!0,composed:!0}))}>
                    <span aria-hidden="true">${g.icon}</span>${g.title}
                  </button>`)}
              </div>`:y}
        </div>
        ${this.walk&&!this.readOnly&&e.points.length>=3?f`<button class="hs3d-rp-close hs3d-rp-walk" title=${this.t("walk_start")} aria-label=${this.t("walk_start")} @click=${()=>this.fire("walk-here")}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.5" r="1.8" /><path d="m9 20 2.5-6 2.5 2.5V21M7.5 11l3-3.5 3.5 1.5 2 3.5M11.5 14l1-5" /></svg>
            </button>`:y}
        <button class="hs3d-rp-close" aria-label=${this.t("close")} @click=${()=>this.fire("close")}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </header>
      ${this.collapsible&&e.area_id&&l.length?f`<button class="hs3d-rp-fold" aria-expanded=${!this.compact} @click=${()=>this.compact=!this.compact}>
            <span aria-hidden="true">${this.compact?"\u25B4":"\u25BE"}</span>
            ${this.compact?`${this.t("panel_fold_open")}${w.length?` \xB7 ${this.t("panel_fold_lights",{n:w.length})}`:""}`:this.t("panel_fold_close")}
          </button>`:y}
      <div class="hs3d-rp-body">
        ${e.area_id?l.length?y:f`<p class="hs3d-rp-note">${this.t("panel_empty")}</p>`:f`<p class="hs3d-rp-note">${this.t("panel_no_area")}</p>`}
        ${c.length?this.section("panel_lights",c.map(g=>this.lightRow(g)),f`${w.length<c.length?f`<button class="hs3d-btn hs3d-rp-small" @click=${()=>this.call("light","turn_on",{entity_id:c.filter(g=>!Q(g)).map(g=>g.entity_id)})}>
                    ${this.t("panel_all_on")}
                  </button>`:y}${w.length?f`<button class="hs3d-btn hs3d-rp-small" @click=${()=>this.call("light","turn_off",{entity_id:w.map(g=>g.entity_id)})}>
                    ${this.t("panel_all_off")}
                  </button>`:y}`):y}
        ${h.length?this.section("panel_covers",h.map(g=>this.coverRow(g)),h.length>1?f`<button class="hs3d-btn hs3d-rp-small" @click=${()=>this.covers(h,"open")}>
                      ${this.t("panel_all_open")}</button
                    ><button class="hs3d-btn hs3d-rp-small" @click=${()=>this.covers(h,"close")}>
                      ${this.t("panel_all_close")}
                    </button>`:y):y}
        ${p.length?this.section("panel_climate",p.map(g=>this.climateRow(g))):y}
        ${u.length?this.section("panel_media",u.map(g=>this.mediaRow(g))):y}
        ${b.length?this.section("panel_switches",b.map(g=>this.switchRow(g))):y}
        ${m.length?this.section("panel_cameras",m.map(g=>this.cameraTile(g))):y}
        ${_.length?this.section("panel_sensors",_.map(g=>this.sensorRow(g))):y}
        ${v.length?this.section("panel_scenes",[f`<div class="hs3d-rp-scenes">
                  ${v.map(g=>f`<button
                      class="hs3d-btn"
                      ?disabled=${Q(g)}
                      @click=${()=>this.call(B(g.entity_id)==="scene"?"scene":"script","turn_on",{entity_id:g.entity_id})}
                    >
                      ${this.name(g.entity_id)}
                    </button>`)}
                </div>`]):y}
        ${a?f`<button class="hs3d-btn hs3d-rp-small hs3d-rp-more" @click=${()=>this._showAll=!this._showAll}>
              ${this._showAll?this.t("panel_less"):this.t("panel_more",{n:a})}
            </button>`:y}
      </div>
    </section>`}facts(e){let t=[],n=this.room,i=(l,d)=>{let c=Ke(this.hass,this.floor,n,l);if(c===null)return null;if(l==="temperature")return`${re(this.hass,St(this.hass,c),1)} ${Ve(this.hass)}`;let h=ns(this.hass,this.floor,n,l)[0],p=this.hass.states[h]?.attributes.unit_of_measurement??d;return`${re(this.hass,c,1)} ${p}`},r=e.find(l=>typeof l.attributes.current_temperature=="number"),s=i("temperature","\xB0C");s?t.push(s):r&&n.climate?.temperature!=="none"&&t.push(`${re(this.hass,r.attributes.current_temperature,1)} ${Ve(this.hass)}`);let a=i("humidity","%");return a&&t.push(a),t}section(e,t,n=y){return f`<div class="hs3d-rp-sec">
      <div class="hs3d-rp-sec-head"><h3>${this.t(e)}</h3>${n}</div>
      ${t}
    </div>`}rowIcon(e,t){let n=this.floor,i=n?.furniture.find(s=>s.icon&&(s.entity===t||s.fan===t))?.icon??n?.placements.find(s=>s.icon&&s.entity_id===t)?.icon;if(!i)return gb(e);let r=i.replace(/^mdi:/,"").replace(/[^a-z0-9-]/gi,"");return f`<ha-icon icon=${`mdi:${r}`} style="--mdc-icon-size:18px"></ha-icon>`}lightRow(e){let t=e.attributes,n=e.state==="on",i=t.supported_color_modes??[],r=i.some(p=>p!=="onoff"),s=i.includes("color_temp"),a=i.some(p=>["hs","rgb","rgbw","rgbww","xy"].includes(p)),l=typeof t.brightness=="number"?Math.round(t.brightness/255*100):100,d=t.min_color_temp_kelvin??2200,c=t.max_color_temp_kelvin??6500,h=e.entity_id;return f`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${n?"hs3d-rp-on":""}">${this.rowIcon("light",h)}</span>
      ${this.nameButton(h)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
      ${this.toggle(e,n,()=>this.call("light","toggle",{entity_id:h}))}
      ${n&&r?f`<label class="hs3d-rp-slider"
            ><span>${this.t("brightness")}</span>
            <input
              type="range"
              min="1"
              max="100"
              .value=${String(l)}
              @change=${p=>this.call("light","turn_on",{entity_id:h,brightness_pct:Number(p.target.value)})}
          /></label>`:y}
      ${n&&s?f`<label class="hs3d-rp-slider hs3d-rp-ct"
            ><span>${this.t("color_temp")}</span>
            <input
              type="range"
              min=${d}
              max=${c}
              step="50"
              .value=${String(t.color_temp_kelvin??d)}
              @change=${p=>this.call("light","turn_on",{entity_id:h,color_temp_kelvin:Number(p.target.value)})}
          /></label>`:y}
      ${n&&a?f`<div class="hs3d-rp-swatches" role="group" aria-label=${this.t("color")}>
            ${fb.map(p=>f`<button
                class="hs3d-rp-swatch"
                style="--c: rgb(${p.join(",")})"
                aria-label="rgb(${p.join(", ")})"
                @click=${()=>this.call("light","turn_on",{entity_id:h,rgb_color:p})}
              ></button>`)}
          </div>`:y}
    </div>`}covers(e,t){let n=e.filter(i=>!Q(i)).map(i=>i.entity_id);for(let i of li(this.hass,n,t))this.call("cover",i.service,i.data)}coverRow(e){let t=e.attributes,n=t.supported_features??0,i=e.entity_id,r=Q(e);return f`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon">${this.rowIcon("cover",e.entity_id)}</span>
      ${this.nameButton(i)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
      <div class="hs3d-rp-buttons">
        <button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.askFor(i)&&this.covers([e],"open")}>${this.t("cover_open")}</button>
        ${n&mb||n&64&&!(n&3)?f`<button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.covers([e],"stop")}>${this.t("cover_stop")}</button>`:y}
        <button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.askFor(i)&&this.covers([e],"close")}>${this.t("cover_close")}</button>
      </div>
      ${n&ub&&typeof t.current_position=="number"?f`<label class="hs3d-rp-slider"
            ><span>${this.t("position")}</span>
            <input
              type="range"
              min="0"
              max="100"
              ?disabled=${r}
              .value=${String(t.current_position)}
              @change=${s=>this.call("cover","set_cover_position",{entity_id:i,position:Number(s.target.value)})}
          /></label>`:y}
      ${n&128&&typeof t.current_tilt_position=="number"?f`<label class="hs3d-rp-slider"
            ><span>${this.t("cover_tilt")}</span>
            <input
              type="range"
              min="0"
              max="100"
              ?disabled=${r}
              .value=${String(_n(e,ao(this.building,i))??0)}
              @change=${s=>{let a=Number(s.target.value);this.call("cover","set_cover_tilt_position",{entity_id:i,tilt_position:ao(this.building,i)?100-a:a})}}
          /></label>`:ai(this.hass?.states[i])?f`<div class="hs3d-rp-buttons">
              ${n&16?f`<button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.call("cover","open_cover_tilt",{entity_id:i})}>${this.t("cover_tilt_open")}</button>`:y}
              ${n&32?f`<button class="hs3d-btn hs3d-rp-small" ?disabled=${r} @click=${()=>this.call("cover","close_cover_tilt",{entity_id:i})}>${this.t("cover_tilt_close")}</button>`:y}
            </div>`:y}
    </div>`}climateRow(e){let t=e.attributes,n=e.entity_id,i=typeof t.temperature=="number"?t.temperature:null,r=t.target_temp_step??.5,s=t.min_temp??5,a=t.max_temp??30,l=t.hvac_modes??[],d=c=>this.call("climate","set_temperature",{entity_id:n,temperature:Math.min(a,Math.max(s,Math.round(c/r)*r))});return f`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${t.hvac_action==="heating"?"hs3d-rp-on":""}">${this.rowIcon("climate",e.entity_id)}</span>
      ${this.nameButton(n)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
      ${i!==null?f`<div class="hs3d-rp-stepper hs3d-rp-wide">
            <button class="hs3d-btn" aria-label=${this.t("temp_down")} @click=${()=>d(i-r)}>−</button>
            <span><small>${this.t("target_temp")}</small> ${re(this.hass,i,1)} ${Ve(this.hass)}</span>
            <button class="hs3d-btn" aria-label=${this.t("temp_up")} @click=${()=>d(i+r)}>+</button>
          </div>`:y}
      ${l.length>1?f`<div class="hs3d-rp-chips">
            ${l.map(c=>f`<button
                class="hs3d-chip"
                aria-pressed=${e.state===c}
                @click=${()=>this.call("climate","set_hvac_mode",{entity_id:n,hvac_mode:c})}
              >
                ${this.stateLabel(c)}
              </button>`)}
          </div>`:y}
    </div>`}stateOf(e,t=_e(this.hass,e)){if(this.room?.no_state?.includes(e.entity_id))return"";let n=B(e.entity_id);return e.state==="unknown"&&n!=="sensor"&&n!=="binary"?"":t}stateLabel(e){let t=`state_${e}`,n=this.t(t);return n===t?e:n}mediaRow(e){let t=e.attributes,n=e.entity_id,i=Q(e)||e.state==="off",r=[t.media_title,t.media_artist].filter(s=>typeof s=="string"&&s).join(" \xB7 ");return f`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${e.state==="playing"?"hs3d-rp-on":""}">${this.rowIcon("media",e.entity_id)}</span>
      ${this.nameButton(n)}
      <span class="hs3d-rp-state">${this.stateOf(e,this.stateLabel(e.state))}</span>
      ${r?f`<p class="hs3d-rp-media hs3d-rp-wide">${r}</p>`:y}
      <div class="hs3d-rp-buttons hs3d-rp-wide">
        <button class="hs3d-btn hs3d-rp-small" aria-label=${this.t("previous")} ?disabled=${i} @click=${()=>this.call("media_player","media_previous_track",{entity_id:n})}>
          ${Xs(Ci.previous)}
        </button>
        <button class="hs3d-btn hs3d-rp-small" aria-label=${this.t("play_pause")} ?disabled=${Q(e)} @click=${()=>this.call("media_player",e.state==="playing"?"media_pause":"media_play",{entity_id:n})}>
          ${Xs(e.state==="playing"?Ci.pause:Ci.play)}
        </button>
        <button class="hs3d-btn hs3d-rp-small" aria-label=${this.t("next")} ?disabled=${i} @click=${()=>this.call("media_player","media_next_track",{entity_id:n})}>
          ${Xs(Ci.next)}
        </button>
      </div>
      ${typeof t.volume_level=="number"?f`<label class="hs3d-rp-slider"
            ><span>${this.t("volume")}</span>
            <input
              type="range"
              min="0"
              max="100"
              .value=${String(Math.round(t.volume_level*100))}
              @change=${s=>this.call("media_player","volume_set",{entity_id:n,volume_level:Number(s.target.value)/100})}
          /></label>`:y}
    </div>`}switchRow(e){let t=e.entity_id,n=B(t),i=t.slice(0,t.indexOf(".")),r=n==="lock"?e.state==="unlocked"||e.state==="open":e.state==="on",s=()=>n==="lock"?this.call("lock",r?"lock":"unlock",{entity_id:t}):this.call(i,"toggle",{entity_id:t});return f`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${r?"hs3d-rp-on":""}">${this.rowIcon(n,t)}</span>
      ${this.nameButton(t)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
      ${this.toggle(e,r,s)}
    </div>`}cameraTile(e){let t=e.attributes.entity_picture,n=t&&!Q(e)?t.startsWith("data:")?t:`${t}${t.includes("?")?"&":"?"}hs3d=${this._tick}`:null,i=this.floor?.placements.some(r=>r.entity_id===e.entity_id);return f`<div class="hs3d-rp-camera-wrap">
      <button class="hs3d-rp-camera" title=${this.t("camera_live")} @click=${()=>!this.readOnly&&Ie(this,e.entity_id)}>
        ${n?f`<img src=${n} alt=${this.name(e.entity_id)} loading="lazy" />`:f`<span class="hs3d-rp-note">${_e(this.hass,e)}</span>`}
        <span class="hs3d-rp-camera-name">${this.name(e.entity_id)}</span>
      </button>
      ${i?f`<button
            class="hs3d-rp-look"
            title=${this.t("through_camera")}
            @click=${()=>this.dispatchEvent(new CustomEvent("camera-look",{detail:{entity:e.entity_id},bubbles:!0,composed:!0}))}
          >
            ${V("camera_cockpit")?"":"\u{1F512} "}${this.t("through_camera")}
          </button>`:y}
    </div>`}sensorRow(e){let t=B(e.entity_id),n=t==="binary"&&e.state==="on";return f`<div class="hs3d-rp-row">
      <span class="hs3d-rp-icon ${n?"hs3d-rp-on":""}">${this.rowIcon(t,e.entity_id)}</span>
      ${this.nameButton(e.entity_id)}
      <span class="hs3d-rp-state">${this.stateOf(e)}</span>
    </div>`}fire(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}static styles=[Te,Fe,se`
      :host {
        display: block;
      }
      .hs3d-rp {
        /* the host may be pointer-events: none so the 3D view stays usable around the panel */
        pointer-events: auto;
        display: flex;
        flex-direction: column;
        max-height: 100%;
        min-height: 0;
        background: var(--hs3d-chrome-solid);
        border: 1px solid var(--hs3d-line);
        border-radius: 18px;
        box-shadow: var(--hs3d-shadow);
        overflow: hidden;
      }
      /* time travel: the controls show the past and take no touches (the list still scrolls) */
      .hs3d-rp-ro .hs3d-rp-body :is(button, input, select) {
        pointer-events: none;
      }
      .hs3d-rp-ro-note {
        color: #ffb020;
      }
      .hs3d-rp-head {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 14px 14px 10px 16px;
        border-bottom: 1px solid var(--hs3d-line);
      }
      .hs3d-rp-head > div {
        flex: 1;
        min-width: 0;
      }
      .hs3d-rp-sheets {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 8px;
      }
      .hs3d-rp-sheet {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 32px;
        padding: 0 12px;
        border-radius: 999px;
        border: 1px solid var(--hs3d-line);
        background: color-mix(in srgb, var(--hs3d-accent, #37e0ff) 12%, transparent);
        color: inherit;
        font: inherit;
        font-size: 13px;
        cursor: pointer;
      }
      .hs3d-rp-sheet:hover {
        border-color: var(--hs3d-accent, #37e0ff);
      }
      h2 {
        margin: 0;
        font: 700 21px var(--hs3d-title-font);
        letter-spacing: -0.01em;
      }
      .hs3d-rp-facts {
        margin: 2px 0 0;
        color: var(--hs3d-muted);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
      }
      @media (pointer: coarse) {
        .hs3d-rp-close {
          width: 40px;
          height: 40px;
        }
        .hs3d-rp-swatch {
          width: 36px;
          height: 36px;
        }
        .hs3d-rp-small {
          min-height: 36px;
        }
      }
      .hs3d-rp-close {
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.06);
        color: var(--hs3d-text);
        cursor: pointer;
      }
      .hs3d-rp-fold {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 40px;
        padding: 6px 14px;
        border: none;
        border-bottom: 1px solid var(--hs3d-line);
        background: rgba(255, 255, 255, 0.04);
        color: var(--hs3d-text);
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      :host([compact]) .hs3d-rp-fold {
        border-bottom: none;
      }
      :host([compact]) .hs3d-rp-body {
        display: none;
      }
      .hs3d-rp-walk {
        margin-right: 6px;
        color: #37e0ff;
      }
      .hs3d-rp-body {
        overflow-y: auto;
        padding: 6px 14px 16px 16px;
        display: grid;
        gap: 14px;
        overscroll-behavior: contain;
      }
      .hs3d-rp-note {
        color: var(--hs3d-muted);
        font-size: 13px;
        margin: 8px 0 0;
      }
      .hs3d-rp-sec-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 6px;
      }
      h3 {
        margin: 0;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--hs3d-muted);
      }
      .hs3d-rp-row {
        display: grid;
        grid-template-columns: 28px 1fr auto auto;
        align-items: center;
        gap: 6px 10px;
        padding: 9px 0;
        border-bottom: 1px solid var(--hs3d-line);
      }
      .hs3d-rp-row:last-child {
        border-bottom: none;
      }
      .hs3d-rp-row > :nth-child(n + 5),
      .hs3d-rp-row > .hs3d-rp-wide {
        grid-column: 2 / -1;
      }
      .hs3d-rp-icon {
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        color: var(--hs3d-muted);
        background: rgba(91, 124, 255, 0.12);
      }
      .hs3d-rp-on {
        color: #2a1a00;
        background: var(--hs3d-warm);
        box-shadow: 0 0 14px rgba(255, 181, 71, 0.55);
      }
      .hs3d-rp-name {
        font: inherit;
        font-weight: 500;
        color: var(--hs3d-text);
        background: none;
        border: none;
        padding: 0;
        text-align: left;
        cursor: pointer;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hs3d-rp-state {
        font-size: 12.5px;
        color: var(--hs3d-muted);
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        max-width: 110px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .hs3d-rp-row > .hs3d-rp-state:last-child {
        grid-column: 3 / -1;
        justify-self: end;
      }
      .hs3d-switch {
        position: relative;
        width: 44px;
        height: 26px;
        border-radius: 999px;
        border: none;
        background: rgba(255, 255, 255, 0.1);
        cursor: pointer;
      }
      .hs3d-switch::after {
        content: "";
        position: absolute;
        top: 3px;
        left: 3px;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: #e6eefc;
        transition: transform 0.2s ease;
      }
      .hs3d-switch[aria-checked="true"] {
        background: var(--hs3d-warm);
      }
      .hs3d-switch[aria-checked="true"]::after {
        transform: translateX(18px);
      }
      .hs3d-switch:disabled {
        opacity: 0.4;
        cursor: default;
      }
      .hs3d-rp-slider {
        display: grid;
        grid-template-columns: 110px 1fr;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        color: var(--hs3d-muted);
      }
      .hs3d-rp-slider input {
        width: 100%;
        accent-color: var(--hs3d-accent);
      }
      .hs3d-rp-ct input {
        accent-color: var(--hs3d-warm);
      }
      .hs3d-rp-swatches,
      .hs3d-rp-buttons,
      .hs3d-rp-chips,
      .hs3d-rp-scenes {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .hs3d-rp-swatch {
        width: 26px;
        height: 26px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: var(--c);
        box-shadow: 0 0 10px var(--c);
        cursor: pointer;
      }
      .hs3d-rp-camera {
        position: relative;
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        margin: 6px 0;
        padding: 0;
        border: 1px solid var(--hs3d-line);
        border-radius: 12px;
        overflow: hidden;
        background: #05080f;
        cursor: pointer;
      }
      .hs3d-rp-camera img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .hs3d-rp-camera-wrap {
        position: relative;
      }
      .hs3d-rp-look {
        position: absolute;
        right: 8px;
        bottom: 12px;
        padding: 4px 10px;
        border: 1px solid var(--hs3d-line);
        border-radius: 999px;
        background: rgba(7, 11, 20, 0.8);
        color: var(--hs3d-accent);
        font: inherit;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      .hs3d-rp-camera-name {
        position: absolute;
        left: 8px;
        bottom: 6px;
        padding: 2px 8px;
        border-radius: 8px;
        background: rgba(7, 11, 20, 0.75);
        color: var(--hs3d-text);
        font-size: 12px;
        font-weight: 600;
      }
      .hs3d-rp-more {
        justify-self: start;
      }
      .hs3d-rp-small {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 5px 10px;
        min-height: 30px;
        font-size: 13px;
      }
      .hs3d-rp-stepper {
        display: flex;
        align-items: center;
        gap: 10px;
        font-variant-numeric: tabular-nums;
        font-weight: 600;
      }
      .hs3d-rp-stepper small {
        color: var(--hs3d-muted);
        font-weight: 500;
        margin-right: 4px;
      }
      .hs3d-rp-stepper .hs3d-btn {
        width: 36px;
        padding: 4px 0;
        font-size: 17px;
      }
      .hs3d-rp-chips .hs3d-chip {
        box-shadow: none;
        border: 1px solid var(--hs3d-line);
        min-height: 30px;
        padding: 4px 11px;
        font-size: 13px;
      }
      .hs3d-rp-media {
        margin: 0;
        font-size: 12.5px;
        color: var(--hs3d-muted);
      }
      button:focus-visible,
      input:focus-visible {
        outline: 2px solid var(--hs3d-accent);
        outline-offset: 2px;
      }
    `]};customElements.get("hs3d-room-panel")||customElements.define("hs3d-room-panel",Js);function Zh(o,e,t,n,i=!1){let r=s=>{let a=s?.value.trim();!s||!a||(s.value="",n([...o,a]))};return f`<div class="hs3d-lines ${i?"hs3d-wide":""}" role="group" aria-label=${t.label}>
    ${t.label}
    ${o.map((s,a)=>f`<div class="hs3d-lines-row">
        <span>${s}</span>
        <button type="button" title=${t.remove} aria-label=${`${t.remove}: ${s}`} ?disabled=${e} @click=${()=>n(o.filter((l,d)=>d!==a))}>✕</button>
      </div>`)}
    <div class="hs3d-lines-add">
      <input
        type="text"
        maxlength="160"
        placeholder=${t.placeholder}
        aria-label=${t.placeholder}
        ?disabled=${e}
        @keydown=${s=>{s.key==="Enter"&&(s.preventDefault(),r(s.target))}}
      />
      <button type="button" class="hs3d-btn" ?disabled=${e} @click=${s=>r(s.currentTarget.previousElementSibling)}>
        ${t.add}
      </button>
    </div>
  </div>`}var bb="#ff3fb4";function Qh(o){let e=String(o??"").split(/\s*(?:\||\n)\s*/).map(t=>t.trim().slice(0,40)).filter(Boolean).slice(0,2);return e.length?e:["Neon"]}function Yh(o){return!o||!/^#[0-9a-f]{6}$/i.test(o)?null:[1,3,5].map(e=>parseInt(o.slice(e,e+2),16)/255)}function Xh(o,e,t){let n=Yh(o.sign_color)??Yh(bb);if(!t)return{on:!0,color:n,level:1};if(!e)return{on:!1,color:n,level:0};if(e.entity_id.split(".")[0]==="light"){let s=dt(e);if(!s)return{on:!1,color:n,level:0};let a=e.attributes.color_mode;return{on:!0,color:Array.isArray(e.attributes.rgb_color)&&a!=="color_temp"&&a!=="brightness"&&a!=="onoff"&&a!=="white"?s.color:n,level:s.level}}let r=["on","open","home","playing","heat","cool","auto"].includes(e.state);return{on:r,color:n,level:r?1:0}}var bo=new Map;function Jh(o,e,t,n,i){let r=Math.min(8,Math.max(.25,Number.isFinite(i)&&i>0?i:3)),s=t?Math.round(Math.min(1,Math.max(.2,n))*10)/10:0,a=`${o.join(`
`)}|${e.map(g=>Math.round(g*32)).join(",")}|${s}|${r.toFixed(2)}`,l=bo.get(a);if(l)return l;if(typeof document>"u")return null;let d=r>=1?1024:Math.round(1024*r),c=r>=1?Math.round(1024/r):1024,h=document.createElement("canvas");h.width=d,h.height=c;let p=h.getContext("2d");if(!p)return null;let u="'Dancing Script', 'Segoe Script', 'Brush Script MT', 'Comic Sans MS', cursive";p.font=`600 100px ${u}`;let b=Math.max(...o.map(g=>p.measureText(g).width),1),_=Math.max(12,Math.min(d*.86*100/b,c*.78/(o.length*1.15)));p.font=`600 ${_}px ${u}`,p.textAlign="center",p.textBaseline="middle",p.lineJoin="round";let m=(g,$,x=1)=>`rgba(${g.map(I=>Math.round(Math.min(1,Math.max(0,I*$))*255)).join(",")},${x})`,v=e.map(g=>g+(1-g)*.65),k=c/2-(o.length-1)*_*1.15/2;o.forEach((g,$)=>{let x=k+$*_*1.15;t?(p.shadowColor=m(e,1),p.shadowBlur=_*.45*s,p.strokeStyle=m(e,1,.55*s),p.lineWidth=_*.12,p.strokeText(g,d/2,x),p.shadowBlur=_*.2*s,p.fillStyle=m(v,.55+.45*s),p.fillText(g,d/2,x)):(p.shadowBlur=0,p.fillStyle=m(e.map(I=>.12+I*.22),1),p.fillText(g,d/2,x))});let w=h.toDataURL("image/png");return bo.size>40&&bo.delete(bo.keys().next().value),bo.set(a,w),w}var De=.03,Li=o=>o&&o!=="none"?o:null;function An(o,e=t=>Li(t.power)){let t={grid:null,gridExport:null,solar:[],battery:[],charge:[],batteries:[],soc:[]};for(let n of o.floors)for(let i of n.furniture){let r=e(i);if(i.type==="meter")t.grid??=r,t.gridExport??=Li(i.export);else if(i.type==="inverter"&&r&&!t.solar.includes(r))t.solar.push(r);else if(i.type==="home_battery"){r&&!t.battery.includes(r)&&t.battery.push(r);let s=Li(i.charge);s&&!t.charge.includes(s)&&t.charge.push(s),(r||s)&&t.batteries.push({power:r,charge:s});let a=Li(i.soc);a&&!t.soc.includes(a)&&t.soc.push(a)}}return t}function ta(o){if(_b(o))return o.energy.meter;for(let e of o.floors){let t=e.furniture.find(n=>n.type==="meter");if(t)return{floor_id:e.id,x:t.x,z:t.z}}return o.energy.meter}function _b(o){let e=o.energy.meter;return!!o.energy.hub_point&&!!e&&o.floors.some(t=>t.id===e.floor_id)}async function su(o,e){let t=new Date;t.setHours(0,0,0,0);try{let n=await o.callWS({type:"recorder/statistics_during_period",start_time:t.toISOString(),statistic_ids:e,period:"hour",types:["change"]}),i=new Map;for(let r of e)i.set(r,(n?.[r]??[]).reduce((s,a)=>s+(typeof a.change=="number"?a.change:0),0));return i}catch{return null}}var au=.07;function he(o,e=!1){if(!o)return null;let t=Number(o.state);if(!Number.isFinite(t))return null;let n=String(o.attributes.unit_of_measurement??"W"),i=n==="kW"?t*1e3:n==="MW"?t*1e6:t;return e?-i:i}function yo(o,e){return cs(o,e)}function lu(o,e){let t=e.energy,n=new Set([t.grid,t.solar,t.battery].filter(Boolean)),i=[],r=new Set;for(let s of e.floors)for(let a of s.placements){let l=yo(o,a.entity_id);!l||n.has(l)||r.has(l)||(r.add(l),i.push({id:a.entity_id,powerEntity:l,floorId:s.id,x:a.x,z:a.z,power:Math.max(0,he(o.states[l])??0)}))}return i}function Wi(o,e,t){let n=(e.settings.roof.strings??[]).filter(i=>(t===void 0||i.inverter===t)&&i.entity&&i.entity!=="none").map(i=>he(o.states[i.entity])).filter(i=>i!==null);return n.length?n.reduce((i,r)=>i+Math.max(0,r),0):null}function Ni(o,e){return e===null?o:o===null||Math.max(0,o)<5&&e>50?e:o}function du(o,e,t,n=An(e)){let i=e.energy,r=i.grid??n.grid,s=r?he(o.states[r],i.grid_invert):null;if(!i.grid&&n.gridExport){let _=Math.max(0,he(o.states[n.gridExport])??0);s=Math.max(0,s??0)-_}let a=i.solar?he(o.states[i.solar]):null;if(!i.solar&&n.solar.length){let _=n.solar.map(m=>he(o.states[m])).filter(m=>m!==null);a=_.length?_.reduce((m,v)=>m+v,0):null}a=Ni(a,Wi(o,e));let l=i.battery?he(o.states[i.battery],i.battery_invert):null;if(!i.battery&&n.batteries.length){let _=n.batteries.map(m=>{if(m.charge){let v=m.power?Math.max(0,he(o.states[m.power])??0):0,k=Math.max(0,he(o.states[m.charge])??0);return v-k}return m.power?he(o.states[m.power],i.battery_invert):null}).filter(m=>m!==null);l=_.length?_.reduce((m,v)=>m+v,0):null}let c=(i.battery_soc?[i.battery_soc]:n.soc).map(_=>Number(o.states[_]?.state)).filter(_=>Number.isFinite(_)),h=c.length?c.reduce((_,m)=>_+m,0)/c.length:NaN,p=i.tariff?o.states[i.tariff]:void 0,u=Number(p?.state),b=i.consumption?he(o.states[i.consumption]):null;return b!==null?b=Math.max(0,b):s!==null||a!==null||l!==null?b=Math.max(0,(s??0)+Math.max(0,a??0)+(l??0)):t.length&&(b=t.reduce((_,m)=>_+m.power,0)),{grid:s,solar:a===null?null:Math.max(0,a),battery:l,soc:Number.isFinite(h)?h:null,tariff:p&&Number.isFinite(u)?{value:u,unit:String(p.attributes.unit_of_measurement??"")}:null,consumption:b}}function nn(o,e){return o.pos.push(e),o.adj.push([]),o.pos.length-1}function Ft(o,e,t){let n=Math.hypot(o.pos[e][0]-o.pos[t][0],o.pos[e][1]-o.pos[t][1]);o.adj[e].push({to:t,w:n}),o.adj[t].push({to:e,w:n})}function vb(o,e){let t=o.length,n=o.map((i,r)=>{let s=o[(r+1)%t],a=s[0]-i[0],l=s[1]-i[1],d=Math.hypot(a,l)||1,c=-l/d,h=a/d;return{p:[i[0]+c*e[r],i[1]+h*e[r]],d:[a/d,l/d],n:[c,h]}});return o.map((i,r)=>{let s=n[(r-1+t)%t],a=n[r],l=s.d[0]*a.d[1]-s.d[1]*a.d[0];if(Math.abs(l)<1e-6)return[i[0]+a.n[0]*e[r],i[1]+a.n[1]*e[r]];let d=((a.p[0]-s.p[0])*a.d[1]-(a.p[1]-s.p[1])*a.d[0])/l;return[s.p[0]+s.d[0]*d,s.p[1]+s.d[1]*d]})}function wb(o){return Oe(o.points)>=0?{pts:o.points,flipped:!1}:{pts:[...o.points].reverse(),flipped:!0}}function na(o,e,t){let n={pos:[],adj:[],rings:new Map},{walls:i}=Mt(o.rooms,{exterior:e,interior:t},o.walls??[]);for(let r of o.rooms){if(r.points.length<3)continue;let{pts:s,flipped:a}=wb(r),l=s.length,d=s.map((p,u)=>{let b=a?(l-2-u+l)%l:u,_=i.some(m=>!m.exterior&&m.sources.some(v=>v.room_id===r.id&&v.edge===b));return au+(_?t/2:0)}),c=vb(s,d).map(p=>nn(n,p)),h=c.map((p,u)=>[p,c[(u+1)%l]]);for(let[p,u]of h)Ft(n,p,u);n.rings.set(r.id,h)}for(let r of i){if(r.exterior||!r.roomLeft||!r.roomRight)continue;let s=[(r.a[0]+r.b[0])/2,(r.a[1]+r.b[1])/2],a=vo(n,r.roomLeft,s),l=vo(n,r.roomRight,s);a!==null&&l!==null&&Ft(n,a,l)}return xb(n),n}var yb=1;function xb(o){let e=[...o.rings.entries()];for(;;){let t=new Array(o.pos.length).fill(-1),n=0;for(let s=0;s<o.pos.length;s++){if(t[s]>=0)continue;let a=[s];for(t[s]=n;a.length;)for(let{to:l}of o.adj[a.pop()])t[l]<0&&(a.push(l),t[l]=n);n++}if(n<2)return;let i=null;for(let[,s]of e)for(let a of new Set(s.flat()))for(let[l,d]of e)if(t[d[0][0]]!==t[a])for(let[c,h]of d){let p=o.pos[a],u=o.pos[c],b=o.pos[h],_=b[0]-u[0],m=b[1]-u[1],v=Math.min(1,Math.max(0,((p[0]-u[0])*_+(p[1]-u[1])*m)/(_*_+m*m||1))),k=Math.hypot(p[0]-u[0]-_*v,p[1]-u[1]-m*v);(!i||k<i.d)&&(i={a,room:l,d:k})}if(!i||i.d>yb+2*au)return;let r=vo(o,i.room,o.pos[i.a]);if(r===null)return;Ft(o,i.a,r)}}function vo(o,e,t){let n=o.rings.get(e);if(!n)return null;let i=null;for(let s of n){let a=o.pos[s[0]],l=o.pos[s[1]],d=l[0]-a[0],c=l[1]-a[1],h=d*d+c*c||1,p=Math.min(1,Math.max(0,((t[0]-a[0])*d+(t[1]-a[1])*c)/h)),u=[a[0]+d*p,a[1]+c*p],b=Math.hypot(t[0]-u[0],t[1]-u[1]);(!i||b<i.d)&&(i={seg:s,q:u,d:b})}if(!i)return null;let r=nn(o,i.q);return Ft(o,r,i.seg[0]),Ft(o,r,i.seg[1]),r}function Di(o,e,t){let n=o.pos[t],i=vo(o,e.id,n);if(i===null)return!1;let r=o.pos[i],s=o.pos[o.adj[i][0].to],a=o.pos[o.adj[i][1].to],l=Math.hypot(a[0]-s[0],a[1]-s[1])||1,d=[(a[0]-s[0])/l,(a[1]-s[1])/l],c=(n[0]-r[0])*d[0]+(n[1]-r[1])*d[1],h=(n[1]-r[1])*d[0]-(n[0]-r[0])*d[1];if(Math.abs(c)<.01||Math.abs(h)<.01)return Ft(o,t,i),!0;let p=[r[0]+d[0]*c,r[1]+d[1]*c],u=[r[0]-d[1]*h,r[1]+d[0]*h],b=nn(o,K(u,e.points)||!K(p,e.points)?u:p);return Ft(o,i,b),Ft(o,b,t),!0}function wo(o,e){let t=o.rooms.filter(r=>r.points.length>=3),n=t.find(r=>K(e,r.points));if(n)return n;let i=null;for(let r of t)for(let s of r.points){let a=Math.hypot(e[0]-s[0],e[1]-s[1]);(!i||a<i.d)&&(i={room:r,d:a})}return i?.room??null}function cu(o,e){let t=o.pos.map(()=>1/0),n=o.pos.map(()=>-1),i=o.pos.map(()=>!1);for(t[e]=0;;){let r=-1;for(let s=0;s<t.length;s++)!i[s]&&t[s]<1/0&&(r<0||t[s]<t[r])&&(r=s);if(r<0)break;i[r]=!0;for(let{to:s,w:a}of o.adj[r])t[r]+a<t[s]-1e-9&&(t[s]=t[r]+a,n[s]=r)}return{dist:t,prev:n}}function eu(o,e){return o.every(t=>e[t].kind==="battery")?"battery":o.every(t=>e[t].kind==="wallbox")?"wallbox":"consumer"}var tu=new WeakMap;function kb(o,e){let t=ta(o),n=o.floors.find(c=>c.id===t.floor_id),i=[],{wall_exterior:r,wall_interior:s}=o.settings,a=new Map,l=new Map;e.forEach((c,h)=>l.set(c.floorId,[...l.get(c.floorId)??[],h]));let d=o.floors.filter(c=>l.has(c.id));for(let c of d){if(c.id===n.id)continue;let h=c.elevation>n.elevation,p=l.get(c.id),u=eu(p,e);i.push({floorId:n.id,a:[t.x,De,t.z],b:[t.x,h?n.height:-.2,t.z],dist:0,members:p,kind:u});let b=Math.abs(c.elevation-n.elevation);i.push({floorId:c.id,a:[t.x,h?-.2:c.height,t.z],b:[t.x,De,t.z],dist:b,members:p,kind:u}),a.set(c.id,b+.25)}for(let c of d){let h=na(c,r,s),p=wo(c,[t.x,t.z]);if(!p)continue;let u=nn(h,[t.x,t.z]);if(!Di(h,p,u))continue;let b=[];for(let w of l.get(c.id)){let g=e[w],$=wo(c,[g.x,g.z]);if(!$)continue;let x=nn(h,[g.x,g.z]);Di(h,$,x)&&b.push({node:x,member:w})}let{dist:_,prev:m}=cu(h,u),v=new Map;for(let w of b)if(Number.isFinite(_[w.node]))for(let g=w.node;m[g]>=0;g=m[g]){let $=m[g],x=`${$}>${g}`,I=v.get(x)??{a:$,b:g,members:[]};I.members.push(w.member),v.set(x,I)}let k=a.get(c.id)??0;for(let{a:w,b:g,members:$}of v.values()){let x=h.pos[w],I=h.pos[g],E=eu($,e);i.push({floorId:c.id,a:[x[0],De,x[1]],b:[I[0],De,I[1]],dist:k+_[w],members:$,kind:E})}}return i}function hu({building:o,consumers:e,summary:t,battery:n,fieldPower:i,devicePower:r}){let s=ta(o);if(!s)return[];let a=o.floors.find(A=>A.id===s.floor_id);if(!a)return[];let l=A=>r?.get(A),d=ea(o,"inverter"),c=ea(o,"home_battery");!c.length&&n&&c.push({id:"battery",type:"home_battery",floorId:n.floorId,x:n.x,z:n.z,h:1.1,variant:null});let h=A=>{let C=null;for(let S of d)S.floorId===A.floorId&&(!C||Math.hypot(S.x-A.x,S.z-A.z)<Math.hypot(C.x-A.x,C.z-A.z))&&(C=S);return C},p=A=>l(A.id)??(c.length===1?t.battery??0:0),u=new Map;for(let A of c){let C=h(A);C&&u.set(A.id,C)}let b=e.map(A=>({floorId:A.floorId,x:A.x,z:A.z,kind:A.wallbox?"wallbox":"consumer",power:A.power}));for(let A of c)!u.has(A.id)&&t.battery!==null&&b.push({floorId:A.floorId,x:A.x,z:A.z,kind:"battery",power:Math.abs(p(A))});let _=`${s.floor_id}:${s.x},${s.z}|${b.map(A=>`${A.floorId}:${A.x},${A.z}:${A.kind}`).join(";")}`,m=tu.get(o);m||tu.set(o,m=new Map);let v=m.get(_);v||(v=kb(o,b),m.clear(),m.set(_,v));let k=v.map(A=>({floorId:A.floorId,a:A.a,b:A.b,dist:A.dist,power:A.members.reduce((C,S)=>C+b[S].power,0),kind:A.kind})),w=t.grid!==null?Oi(o):null,g=o.settings.roof.cables??[],$=A=>g.find(C=>C.id===A),x=(A,C)=>A.map(S=>({...S,key:C}));if(w){let A=t.grid>=0,C=$("grid"),S=C?_o(o,C,[w.end[0],a.elevation+Math.max(De,w.height),w.end[1]],[s.x,a.elevation+.4+1.1,s.z]):[...w.height>.05?[[w.end[0],w.height,w.end[1]]]:[],[w.end[0],De,w.end[1]],[w.wall[0],De,w.wall[1]],[s.x,De,s.z]],T=C?zn(o,A?S:[...S].reverse(),Math.abs(t.grid),A?"grid":"export",a):pu(a.id,A?S:[...S].reverse(),Math.abs(t.grid),A?"grid":"export",0);k.push(...x(T,"grid"))}if(t.battery!==null&&t.battery>0)for(let A of k)A.kind==="battery"&&([A.a,A.b]=[A.b,A.a]);let I=o.settings.roof.solar??[],E=o.settings.roof.strings??[],H=new Map;if(i&&I.length){let A=[...Et(o),...mo(o)];for(let C of I){let S=i.get(C.id)??0,T=C.string?E.find(ee=>ee.id===C.string)?.inverter:null,L=T?c.find(ee=>ee.id===T)??null:null,R=T&&!L?d.find(ee=>ee.id===T)??null:null;if(L){let ee=u.get(L.id);ee&&H.set(ee.id,(H.get(ee.id)??0)+S);let X=L.variant==="wall"?.5+L.h:.9,pe=$(`solar:${C.id}`),ve=pe?iu(o,C):null,He=o.floors.find(bt=>bt.id===L.floorId);pe&&ve&&He?k.push(...x(zn(o,_o(o,pe,ve,[L.x,He.elevation+X,L.z]),S,"solar",He),`solar:${C.id}`)):k.push(...x(ru(o,C,S,L,X),`solar:${C.id}`));continue}if(!R&&d.length){let ee=Xt(o,C,A),X=ee?Wc(ee,C):[C.u,C.v];R=d.reduce((pe,ve)=>!pe||Math.hypot(ve.x-X[0],ve.z-X[1])<Math.hypot(pe.x-X[0],pe.z-X[1])?ve:pe,null)}R&&H.set(R.id,(H.get(R.id)??0)+S);let N=R??{floorId:s.floor_id,x:s.x,z:s.z},j=R?1.1+R.h:1.5,F=$(`solar:${C.id}`),q=F?iu(o,C):null,W=o.floors.find(ee=>ee.id===N.floorId);F&&q&&W?k.push(...x(zn(o,_o(o,F,q,[N.x,W.elevation+j,N.z]),S,"solar",W),`solar:${C.id}`)):k.push(...x(ru(o,C,S,N,j),`solar:${C.id}`))}}else t.solar!==null&&!d.length&&k.push({floorId:a.id,a:[s.x+.08,a.height+.6,s.z+.08],b:[s.x+.08,De,s.z+.08],dist:0,power:t.solar,kind:"solar"});for(let A of d){let C=1.1+A.h,S=c.filter(R=>u.get(R.id)===A),T=l(A.id);if(T===void 0){T=H.get(A.id)??(d.length===1?t.solar??0:0);for(let R of S)T+=p(R)}let L=o.floors.find(R=>R.id===A.floorId);if(t.solar!==null||t.battery!==null){let R=$(`inv:${A.id}`),N=$b(o,A.id)?Oi(o):null,j=N?{floorId:N.floorId,x:N.end[0],z:N.end[1],y:Math.max(De,N.height)}:{floorId:s.floor_id,x:s.x,z:s.z,y:1.5},F=N?o.floors.find(W=>W.id===N.floorId)??a:a,q=R&&L?zn(o,_o(o,R,[A.x,L.elevation+C,A.z],[j.x,F.elevation+j.y,j.z]),Math.max(0,T),"inverter",L):ou(o,A,C,j,j.y,Math.max(0,T),"inverter",0);k.push(...x(q,`inv:${A.id}`))}for(let R of S){let N=p(R);if(t.battery===null&&l(R.id)===void 0)continue;let j=R.variant==="wall"?.5+R.h:.9,F=$(`bat:${R.id}`),q=F&&L?zn(o,_o(o,F,[A.x,L.elevation+C-.1,A.z],[R.x,L.elevation+j,R.z]),Math.abs(N),"battery",L):ou(o,A,C-.1,R,j,Math.abs(N),"battery",0);k.push(...x(N<=0?q:q.map(W=>({...W,a:W.b,b:W.a})).reverse(),`bat:${R.id}`))}}return k}function Oi(o){let e=ta(o),t=e?o.floors.find(u=>u.id===e.floor_id):void 0;if(!e||!t)return null;let{wall_exterior:n,wall_interior:i}=o.settings,{walls:r}=Mt(t.rooms,{exterior:n,interior:i},t.walls??[]),s=ea(o,"grid_point")[0],a=r.filter(u=>u.exterior);if(s){let u=null;for(let m of a){let v=m.b[0]-m.a[0],k=m.b[1]-m.a[1],w=s.x-e.x,g=s.z-e.z,$=w*k-g*v;if(Math.abs($)<1e-9)continue;let x=((m.a[0]-e.x)*k-(m.a[1]-e.z)*v)/$,I=((m.a[0]-e.x)*g-(m.a[1]-e.z)*w)/$;if(x<=0||x>1||I<0||I>1||u&&x>=u.t)continue;let E=Math.hypot(v,k)||1;u={q:[e.x+w*x,e.z+g*x],out:[k/E,-v/E],t:x}}let b=u?[u.q[0]+u.out[0]*(n/2+.05),u.q[1]+u.out[1]*(n/2+.05)]:[e.x,e.z],_=o.floors.flatMap(m=>m.furniture).find(m=>m.id===s.id)?.mount_y??0;return{floorId:t.id,wall:b,end:[s.x,s.z],height:Math.max(0,_)}}let l=null;for(let u of a){let b=u.b[0]-u.a[0],_=u.b[1]-u.a[1],m=b*b+_*_||1,v=Math.min(1,Math.max(0,((e.x-u.a[0])*b+(e.z-u.a[1])*_)/m)),k=[u.a[0]+b*v,u.a[1]+_*v],w=Math.hypot(e.x-k[0],e.z-k[1]),g=Math.sqrt(m);(!l||w<l.d)&&(l={q:k,out:[_/g,-b/g],d:w})}if(!l)return null;let{q:d,out:c}=l,h=0;for(let u of o.floors)for(let b of u.outdoor??[]){let _=b.points.length;for(let m=0;m<_;m++){let v=b.points[m],k=b.points[(m+1)%_],w=k[0]-v[0],g=k[1]-v[1],$=c[0]*g-c[1]*w;if(Math.abs($)<1e-9)continue;let x=((v[0]-d[0])*g-(v[1]-d[1])*w)/$,I=((v[0]-d[0])*c[1]-(v[1]-d[1])*c[0])/$;x>0&&I>=0&&I<=1&&(h=Math.max(h,Math.min(15,x)))}}let p=h>n+1?h:n+2.5;return{floorId:t.id,wall:[d[0]+c[0]*(n/2+.05),d[1]+c[1]*(n/2+.05)],end:[d[0]+c[0]*p,d[1]+c[1]*p],height:0}}function $b(o,e){return o.floors.some(t=>t.furniture.some(n=>n.id===e&&n.type==="inverter"&&n.cable_to==="grid"))}function ea(o,e){let t=[];for(let n of o.floors)for(let i of n.furniture)i.type===e&&t.push({id:i.id,type:i.type,floorId:n.id,x:i.x,z:i.z,h:i.h,variant:i.variant??null});return t}var nu=new WeakMap;function uu(o,e,t,n){let i=`${e.id}:${t.join(",")}>${n.join(",")}`,r=nu.get(o);r||nu.set(o,r=new Map);let s=r.get(i);if(s)return s;let{wall_exterior:a,wall_interior:l}=o.settings,d=na(e,a,l),c=[t,n],h=wo(e,t),p=wo(e,n);if(h&&p){let u=nn(d,t),b=nn(d,n);if(Di(d,h,u)&&Di(d,p,b)){let{dist:_,prev:m}=cu(d,u);if(Number.isFinite(_[b])){c.length=0;for(let v=b;v>=0;v=m[v])c.unshift(d.pos[v])}}}return r.set(i,c),c}function ou(o,e,t,n,i,r,s,a){let l=o.floors.find(h=>h.id===e.floorId);if(!l||e.floorId!==n.floorId)return[];let d=uu(o,l,[e.x,e.z],[n.x,n.z]),c=[[e.x,t,e.z],...d.map(h=>[h[0],De,h[1]]),[n.x,i,n.z]];return pu(l.id,c,r,s,a)}function pu(o,e,t,n,i){let r=[];for(let s=0;s+1<e.length;s++){let a=e[s],l=e[s+1],d=Math.hypot(l[0]-a[0],l[1]-a[1],l[2]-a[2]);d<1e-4||(r.push({floorId:o,a,b:l,dist:i,power:t,kind:n}),i+=d)}return r}function _o(o,e,t,n){let r=(o.floors.find(s=>s.id===e.floor_id)?.elevation??0)+Math.max(De,e.height);return[t,...e.points.map(s=>[s[0],r,s[1]]),n]}function iu(o,e){let t=Xt(o,e,[...Et(o),...mo(o)]);if(!t)return null;let[n,i]=Jt(t,e),r=e.u+n/2,s=t.unbounded?e.v+i/2:e.v;return[t.o[0]+t.eu[0]*r+t.es[0]*s,t.o[1]+t.eu[1]*r+t.es[1]*s,t.o[2]+t.eu[2]*r+t.es[2]*s]}function Sb(o,e,t){let{wall_exterior:n,wall_interior:i}=o.settings,r=na(e,n,i),s=wo(e,t),a=s?vo(r,s.id,t):null;return a===null?t:r.pos[a]}function zn(o,e,t,n,i){let r=[...o.floors].sort((d,c)=>d.elevation-c.elevation),s=d=>{let c=i;for(let h of r)d>=h.elevation-.01&&(c=h);return c},a=[],l=0;for(let d=0;d+1<e.length;d++){let c=e[d],h=e[d+1];if(Math.hypot(h[0]-c[0],h[1]-c[1],h[2]-c[2])<1e-4)continue;let u=[];if(Math.abs(h[1]-c[1])>.01){let b=Math.min(c[1],h[1]),_=Math.max(c[1],h[1]);for(let m of r)m.elevation>b+.01&&m.elevation<_-.01&&u.push(m.elevation);h[1]<c[1]&&u.reverse()}for(let b of[...u,h[1]]){let _=(b-c[1])/(h[1]-c[1]||1),m=Math.abs(h[1]-c[1])>.01?[c[0]+(h[0]-c[0])*_,b,c[2]+(h[2]-c[2])*_]:h,v=s((c[1]+m[1])/2),k=Math.hypot(m[0]-c[0],m[1]-c[1],m[2]-c[2]);k>1e-4&&a.push({floorId:v.id,a:[c[0],c[1]-v.elevation,c[2]],b:[m[0],m[1]-v.elevation,m[2]],dist:l,power:t,kind:n}),l+=k,c=m}}return a}function ru(o,e,t,n,i){let r=[...Et(o),...mo(o)],s=Xt(o,e,r),a=o.floors.find(m=>m.id===n.floorId);if(!s||!a)return[];let[l,d]=Jt(s,e),c=(m,v)=>[s.o[0]+s.eu[0]*m+s.es[0]*v,s.o[1]+s.eu[1]*m+s.es[1]*v,s.o[2]+s.eu[2]*m+s.es[2]*v],h=e.u+l/2,p=a.elevation+De,u=[],b;if(s.unbounded){let m=c(h,e.v+d/2);b=[m[0],p,m[2]],u.push(b)}else if(s.wall){let m=c(h,e.v);b=[m[0],p,m[2]],u.push(m,b)}else{let m=c(h,e.v),v=xs(o)??a,k=Math.max(a.elevation+.5,Math.min(m[1]-.25,v.elevation+v.height-.12));b=[m[0],k,m[2]],u.push(m)}let _=Sb(o,a,[b[0],b[2]]);u.push([_[0],b[1],_[1]]),Math.abs(b[1]-p)>.05&&u.push([_[0],p,_[1]]);for(let m of uu(o,a,_,[n.x,n.z]).slice(1))u.push([m[0],p,m[1]]);return u.push([n.x,a.elevation+i,n.z]),zn(o,u,t,"solar",a)}function mu(o,e=new Date){let t=new Date(e);t.setHours(0,0,0,0);let n=Math.max(1,Math.floor((e.getTime()-t.getTime())/3e5)+1),i=new Array(n).fill(0),r=-1;for(let a of Object.values(o))for(let l of a){let d=typeof l.start=="number"?l.start:Date.parse(l.start),c=Math.floor((d-t.getTime())/3e5);c<0||c>=n||typeof l.mean!="number"||(i[c]+=Math.max(0,l.mean),r=Math.max(r,c))}return i.length=Math.max(r+1,n-3,1),{kwh:i.reduce((a,l)=>a+l*5/60/1e3,0),peak:Math.max(0,...i),curve:i}}async function fu(o,e){let t=new Date;t.setHours(0,0,0,0);try{return await o.callWS({type:"recorder/statistics_during_period",start_time:t.toISOString(),statistic_ids:e,period:"5minute",types:["mean"],units:{power:"W"}})??{}}catch{return null}}function oa(o,e){let n=l=>42-(e>0?l/e*36:0),i=o.map((l,d)=>[d/288*220,n(l)]),r=i.map(([l,d],c)=>`${c?"L":"M"}${l.toFixed(1)} ${d.toFixed(1)}`).join(" "),[s,a]=i[i.length-1];return{line:r,area:`${r} L${s.toFixed(1)} 44 L0 44 Z`,endX:s,endY:a}}function gu(o){return Math.max(1,o.rows*o.cols-(o.skip?.length??0))}var Mb=400;function bu(o,e){let t=new Map;for(let n of o.settings.roof.solar??[]){let i=Math.min(1,(e.get(n.id)??0)/(gu(n)*(n.wp??Mb)));t.set(n.id,i>.003?Math.pow(i,.6):0)}return t}function _u(o,e,t){let n=new Map,i=e.settings.roof.solar??[],r=e.settings.roof.strings??[],s=gu,a=[],l=0,d=new Map;for(let p of i){let u=p.entity&&p.entity!=="none"?he(o.states[p.entity]):null;if(u!==null){n.set(p.id,Math.max(0,u)),l+=Math.max(0,u);continue}let b=p.string?r.find(m=>m.id===p.string):void 0,_=b?.entity&&b.entity!=="none"?he(o.states[b.entity]):null;if(b&&_!==null){d.set(b.id,[...d.get(b.id)??[],p]);continue}a.push(p)}for(let[p,u]of d){let b=r.find(v=>v.id===p),_=Math.max(0,he(o.states[b.entity])??0),m=u.reduce((v,k)=>v+s(k),0);for(let v of u)n.set(v.id,_*s(v)/m);l+=_}let c=Math.max(0,(t??0)-l),h=a.reduce((p,u)=>p+s(u),0);for(let p of a)n.set(p.id,h?c*s(p)/h:0);return n}var qe={solar:[1,.78,.2],battery:[.25,1,.6],wallbox:[.3,.75,1],house:[.6,.72,1],export:[.2,.95,1],import:[1,.3,.65]};function vu(o,e){if(o==="grid")return qe.import;if(o==="export")return qe.export;if(o==="solar")return qe.solar;if(o==="battery")return qe.battery;if(o==="wallbox")return qe.wallbox;if(o==="inverter")return(e.solar??0)>5?qe.solar:qe.battery;let t=[[Math.max(0,e.grid??0),qe.house],[Math.max(0,(e.solar??0)-Math.max(0,-(e.grid??0))-Math.max(0,-(e.battery??0))),qe.solar],[Math.max(0,e.battery??0),qe.battery]],[n]=t.reduce((i,r)=>r[0]>i[0]?r:i);return n>0?t.find(i=>i[0]===n)[1]:qe.house}var xo={neon:{night:[[11,17,32],[7,11,20]],day:[[26,44,78],[12,20,36]]},blueprint:{night:[[26,70,130],[10,38,78]],day:[[34,86,150],[14,48,96]]},day:{night:[[214,224,238],[176,190,210]],day:[[242,246,251],[205,216,230]]}};var ia={natural:!0,signal:!0,shadows:!0,floors:1,cutDark:!0,sun:.45,ao:.45},Rn=[{id:"neon",base:"neon",group:"neon",aliases:["neon","standard"]},{id:"blueprint",base:"blueprint",group:"neon",aliases:["blueprint","bauplan","blaupause"]},{id:"day",base:"day",group:"neon",aliases:["tag","day","hell","light"]},{id:"focus",base:"neon",group:"neon",palette:{line:"#394150",dark:"#07090d",light:"#2c313a",hue:0,lift:.05,contrast:2.5},signal:!0,sun:.2,bg:["#030407","#0b0e14"],aliases:["fokus","focus","nacht","night","dunkel","dark"]},{id:"synth",base:"neon",group:"neon",palette:{line:"#ff3fd2",dark:"#12051f",light:"#3a1460",hue:.2,lift:.05,contrast:2.5},signal:!0,sun:.2,bg:["#08010f","#2a0838"],aliases:["synthwave","synth","retro","party"]},{"id":"studio_arch","name":"Studio Architektur","base":"day","group":"homely","natural":true,"signal":true,"shadows":true,"floors":1,"cutDark":true,"sun":0.42,"ao":0.25,"dim":0,"bg":["#e5e9ec","#a9b5bf"],"aliases":["studio architektur","studio architecture","premium","clean"]},{"id":"studio_dusk","name":"Studio Abend","base":"neon","group":"homely","natural":true,"signal":true,"shadows":true,"floors":1,"cutDark":true,"sun":0.52,"ao":0.32,"dim":0.18,"bg":["#101b2b","#344758"],"aliases":["studio abend","studio dusk","premium evening"]},{id:"cozy",base:"day",group:"homely",...ia,palette:null,bg:["#f1efeb","#d9d5ce"],aliases:["wohnlich","gem\xFCtlich","cozy","homely","echt","real"]},{id:"evening",base:"neon",group:"homely",...ia,sun:.4,dim:.75,bg:["#14161c","#272630"],aliases:["wohnlich abend","abend","abendstimmung","evening","cozy evening"]},{id:"winter",base:"neon",group:"homely",...ia,sun:.4,dim:.8,bg:["#0b1322","#1d2a40"],aliases:["winterabend","winter","advent","weihnachten","christmas"]},{id:"model",base:"day",group:"designed",palette:{line:"#8a8f98",dark:"#cfcac2",light:"#fbfaf7",hue:.08,lift:.35,contrast:3.2},signal:!0,sun:.3,ao:.3,shadows:!0,bg:["#eeece8","#d6d2cb"],aliases:["architekturmodell","modell","model","architect","wei\xDF","white"]},{id:"pastel",base:"day",group:"designed",palette:{line:"#3b3f5c",dark:"#b7c4e6",light:"#fff4ea",hue:.55,lift:.3,contrast:3},signal:!0,sun:.25,ao:.2,shadows:!0,bg:["#f4efe8","#e3e7f2"],aliases:["pastell","pastel","bunt","kids"]},{id:"warm",base:"day",group:"designed",palette:{line:"#5a4632",dark:"#b0906c",light:"#f4ead9",hue:.15,lift:.3,contrast:3},signal:!0,sun:.3,ao:.3,shadows:!0,bg:["#f0e7d7","#d9cbb3"],aliases:["warm","holz","papier","holz und papier","wood","paper"]}],Ew=Rn.map(o=>o.id),Ib=new Map(Rn.map(o=>[o.id,o])),Vi=[];function Fn(o){Vi=(o??[]).filter(e=>e&&typeof e.id=="string"&&e.id.startsWith("my_")&&typeof e.name=="string").map(e=>({...e,group:"custom",aliases:[e.name]}))}function on(){return Vi.length?[...Rn,...Vi]:Rn}function Ht(o){return o?Ib.get(o)??Vi.find(e=>e.id===o):void 0}function ra(o){let e=/^(\d{1,2}):(\d{2})$/.exec(o?.trim()??"");if(!e)return null;let t=Number(e[1]),n=Number(e[2]);return t<24&&n<60?t*60+n:null}function Eb(o,e,t){let n=e.getHours()*60+e.getMinutes(),i=ra(o?.style_morning_at)??420,r=ra(o?.style_evening_at)??1080,s=ra(o?.style_night_at)??1380,a=s>i?n>=s||n<i:n>=s&&n<i;return(o?.style_switch??"sun")==="sun"&&t!==null?t?"day":e.getHours()<12||a?"night":"evening":a?"night":n>=r?"evening":"day"}function Bi(o){return o.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]+/g,"")}function Ki(o,e={}){if(!o)return null;let t=Bi(o);if(!t)return null;for(let n of on())if(Bi(n.id)===t||n.aliases.some(i=>Bi(i)===t)||(e[n.id]??[]).some(i=>Bi(i)===t))return n.id;return null}function wu(o){let e=d=>Ht(d)?d:null,t=e(o.override);if(t)return t;let n=Ki(o.entityState,o.names);if(n)return n;let i=o.choice||"neon";if(i==="auto")return o.sunUp===!1?"neon":o.sunUp===!0?"day":"neon";let r=(d,c,h,p)=>{let u=Eb(p,o.now,o.sunUp);return u==="night"?h??c??d??"neon":u==="evening"?c??d??"neon":d??"neon"};if(i==="house"){let d=o.plan;return r(e(d?.style_day),e(d?.style_evening),e(d?.style_night),d)}let s=e(i)??"neon",a=e(o.evening),l=e(o.night);return a||l?r(s,a,l,o.plan):s}var Ui={temperature:{deviceClass:"temperature",unit:"\xB0C",stops:[[17,[.24,.48,1]],[20.5,[.2,.9,.7]],[23,[1,.75,.25]],[25.5,[1,.32,.2]]]},humidity:{deviceClass:"humidity",unit:"%",stops:[[30,[1,.6,.2]],[45,[.3,.9,.5]],[60,[.2,.8,1]],[75,[.3,.4,1]]]},co2:{deviceClass:"carbon_dioxide",unit:"ppm",stops:[[450,[.3,.9,.5]],[800,[1,.85,.3]],[1200,[1,.5,.2]],[1600,[1,.25,.25]]]}};function yu(o,e){let t=Ui[o].stops;if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++){let[i,r]=t[n],[s,a]=t[n-1];if(e<=i){let l=(e-s)/(i-s);return[a[0]+(r[0]-a[0])*l,a[1]+(r[1]-a[1])*l,a[2]+(r[2]-a[2])*l]}}return t[t.length-1][1]}function xu(o,e,t){let n=new Map;for(let i of e.floors)for(let r of i.rooms){let s=Ke(o,i,r,t);s!==null&&n.set(r.id,s)}return n}function ku(o){let e=Ui[o].stops,t=e[0][0],n=e[e.length-1][0];return`linear-gradient(90deg, ${e.map(([i,r])=>`rgb(${r.map(s=>Math.round(s*255)).join(",")}) ${Math.round((i-t)/(n-t)*100)}%`).join(", ")})`}function ke(o,e){if(!kt(e))return P(o,`furn_${e}`);let t=we(e);return t?bd(t,o?.language??navigator.language):P(o,"pack_missing_item")}var sa=.06;function $u(o,e,t){let n=t[0]-e[0],i=t[1]-e[1],r=Math.hypot(n,i)||1e-9,s=((o[0]-e[0])*n+(o[1]-e[1])*i)/r;return{off:Math.abs((o[0]-e[0])*i-(o[1]-e[1])*n)/r,at:s,len:r}}function aa(o,e){for(let t=0;t<e.length;t++){let n=$u(o,e[t],e[(t+1)%e.length]);if(n.off<sa&&n.at>-sa&&n.at<n.len+sa)return t}return-1}function Pb(o,e,t){let n=o.points[e],i=o.points[(e+1)%o.points.length];if(!n||!i)return null;let r=Math.hypot(i[0]-n[0],i[1]-n[1])||1e-9;return[n[0]+(i[0]-n[0])*t/r,n[1]+(i[1]-n[1])*t/r]}function Gi(o,e){if(!o||!e?.length)return[];let t=new Set(o.floors.flatMap(n=>[...n.rooms.map(i=>i.id),...(n.outdoor??[]).map(i=>i.id)]));return e.filter(n=>t.has(n))}function ji(o,e){o.settings.surroundings&&(o={...o,settings:{...o.settings,surroundings:null}});let t=new Set(e),n=o.settings.wall_interior??.12,i=[];for(let u of o.floors){let b=u.rooms.filter(I=>t.has(I.id)),_=(u.outdoor??[]).filter(I=>t.has(I.id));if(!b.length&&!_.length)continue;let m=[...b.map(I=>I.points),..._.map(I=>I.points)].filter(I=>I.length>=3),v=(I,E)=>m.some(H=>K([I,E],H)),k=u.rooms.filter(I=>!t.has(I.id)&&I.points.length>=3),w=b.map(I=>{let E=I.points.length,H=Array.from({length:E},(C,S)=>I.wall_thickness?.[S]??null),A=!1;for(let C=0;C<E;C++){if(H[C]!==null)continue;let S=I.points[C],T=I.points[(C+1)%E],L=[(S[0]+T[0])/2,(S[1]+T[1])/2];k.some(R=>aa(L,R.points)>=0)&&(H[C]=n,A=!0)}return A?{...I,wall_thickness:H}:I}),g=(u.walls??[]).filter(I=>v((I.a[0]+I.b[0])/2,(I.a[1]+I.b[1])/2)),$=new Set(g.map(I=>I.id)),x=[];for(let I of u.openings){if(I.wall){$.has(I.wall)&&x.push(I);continue}let E=u.rooms.find(S=>S.id===I.room_id),H=E?Pb(E,I.edge,I.offset):null,C=I.type==="door"&&!I.style&&!!H&&u.rooms.some(S=>S.id!==I.room_id&&S.points.length>=3&&aa(H,S.points)>=0)?{...I,style:"interior"}:I;if(t.has(C.room_id)){x.push(C);continue}if(H)for(let S of b){let T=aa(H,S.points);if(T<0)continue;let L=$u(H,S.points[T],S.points[(T+1)%S.points.length]);x.push({...C,room_id:S.id,edge:T,offset:L.at,hinge:C.hinge==="left"?"right":"left",swing:C.swing==="in"?"out":"in"});break}}i.push({...u,rooms:w,outdoor:_,walls:g,openings:x,furniture:u.furniture.filter(I=>v(I.x,I.z)),placements:u.placements.filter(I=>v(I.x,I.z))})}let r=Tb(o),s=o.settings.roof;if(s?.type==="custom"&&s.sections?.length){let u=new Set(i.map(v=>v.id)),b=s.sections,_=new Set(b.filter(v=>u.has(Ac(o,v)?.id??""))),m=b.filter(v=>_.has(v.dormer&&ys(b,v)||v));return m.length===b.length?{...o,floors:i}:{...o,floors:i,settings:{...o.settings,roof:m.length?{...s,sections:m}:{...s,type:"none"}}}}if(!(!s||s.type==="none"||r===null||i.some(u=>u.id===r)))return{...o,floors:i,settings:{...o.settings,roof:{...s,type:"none"}}};let d=s&&(s.type==="flat"||s.type==="gable")&&r!==null?(o.floors.find(u=>u.id===r)?.rooms??[]).filter(u=>u.points.length>=3):[];if(!d.length)return{...o,floors:i};let c=d.flatMap(u=>u.points.map(b=>b[0])),h=d.flatMap(u=>u.points.map(b=>b[1])),p=[Math.min(...c),Math.min(...h),Math.max(...c),Math.max(...h)];return{...o,floors:i,settings:{...o.settings,roof:{...s,frame:p}}}}function Tb(o){return o.floors.filter(t=>t.rooms.some(n=>n.points.length>=3)).sort((t,n)=>n.elevation-t.elevation)[0]?.id??null}function zb(o,e){let t=o?.states[e.entity]?.state;if(t===void 0)return!1;let n=(e.state??"").trim(),i=n.startsWith("!");i&&(n=n.slice(1).trim());let r=n?n.split(",").map(l=>l.trim()).filter(Boolean):["on"],s=Number(t),a=r.some(l=>{let d=/^([<>]=?)\s*(-?\d+(?:[.,]\d+)?)$/.exec(l);if(d){if(!Number.isFinite(s)||t.trim()==="")return!1;let c=Number(d[2].replace(",","."));return d[1]==="<"?s<c:d[1]==="<="?s<=c:d[1]===">"?s>c:s>=c}return t.toLowerCase()===l.toLowerCase()});return i?!a:a}function la(o,e){return!e.show_if?.entity||zb(o,e.show_if)}function da(o,e){if(!e)return"";let t="";for(let n of e.floors)for(let i of n.furniture)i.show_if?.entity&&(t+=`${i.id}:${la(o,i)?1:0};`);return t}var Ct=o=>o?.settings?.winter??{},Ab=o=>cd(o)>0;function Iu(o,e,t=new Date){let n=Ct(e);if(!V("fun_winter")||n.roof_lights===!1)return!1;if(n.roof_entity)return o.states[n.roof_entity]?.state==="on";let i=o.states["sun.sun"],r=i?i.state==="below_horizon":t.getHours()>=16||t.getHours()<7;return Ab(t)&&r}var Eu=new Set(["snowy","snowy-rainy"]),Su="homestudio.winter_last_snow";function Rb(o,e){let t=e?o.states[e]:void 0,n=t?.attributes.temperature;return typeof n!="number"?null:String(t.attributes.temperature_unit??"\xB0C").includes("F")?(n-32)*5/9:n}var Pu=72*36e5,qi=new Map,Mu=new Map;function Fb(o,e){let t=0;return o.forEach((n,i)=>{if(!Eu.has(n.s??""))return;let r=o[i+1],s=r?(r.lu??r.lc??0)*1e3:e;t=Math.max(t,Math.min(e,s))}),t}async function Tu(o,e,t=Date.now()){if(!e||!V("fun_winter")||t-(Mu.get(e)??0)<36e5)return!1;Mu.set(e,t);try{let n=await o.callWS({type:"history/history_during_period",start_time:new Date(t-Pu).toISOString(),entity_ids:[e],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}),i=Fb(n?.[e]??[],t),r=qi.get(e)!==i;return qi.set(e,i),r}catch{return!1}}function zu(o,e,t,n=Date.now(),i=Hb()){if(!V("fun_winter")||Ct(e).snow===!1||!t)return 0;let r=o.states[t]?.state??"",s=qi.get(t);if(Eu.has(r)){s!==void 0&&qi.set(t,n);try{i?.setItem(Su,String(n))}catch{}return 1}let a=s??Number(i?.getItem(Su)??0);if(!a||n-a>Pu)return 0;let l=Rb(o,t);return l===null||l<=1?1:Math.max(0,1-(n-a)/(6*36e5))}function Hb(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}function Au(o,e){if(e<=0)return[];let t=[];for(let n of o.floors)for(let i of n.outdoor??[])i.type==="lawn"&&i.points.length>=3&&t.push({floorId:n.id,points:i.points,y:ni(n,i)+Ur[i.type]+.025,color:[.93,.96,1],opacity:.78*e,...i.slope?{follow:{areaId:i.id,lift:.025}}:{}});return t}function Ru(o,e=new Date){if(!V("fun_winter")||Ct(o).firework===!1)return!1;if(typeof location<"u"&&new URLSearchParams(location.search).has("hs3d_firework"))return!0;let t=e.getMonth(),n=e.getDate(),i=e.getHours()*60+e.getMinutes();return t===11&&n===31&&i>=1439||t===0&&n===1&&i<10}var Yi=new Set(["on","home","true","present","occupied","detected","parked","yes","1"]);function Zi(o){return o&&o!=="none"?o:null}function Hn(o,e){if(e.type!=="parking")return null;let t=Zi(e.entity);if(t){let r=o.states[t];if(!r||!Yi.has(r.state.toLowerCase()))return null}let n=e.vehicle??null,i=Zi(e.type_entity);if(i&&e.types?.length){let r=(o.states[i]?.state??"").trim().toLowerCase();if(r){let s=l=>l.trim().toLowerCase(),a=e.types.find(l=>s(l.state)===r)??e.types.find(l=>s(l.state)&&r.includes(s(l.state)));a&&(n=a.vehicle)}}return n&&we(n)?n:null}function ca(o,e){let t=new Map;for(let n of e.floors)for(let i of n.furniture){let r=Hn(o,i);r&&t.set(i.id,r)}return t}function Fu(o){return o.flatMap(e=>e.furniture.filter(t=>t.type==="parking").flatMap(t=>[Zi(t.entity),Zi(t.type_entity)])).filter(e=>!!e)}function Hu(o,e){let t=we(e);if(!t)return null;let n=o.scale??1;return{id:`${o.id}:vehicle`,type:e,x:o.x,z:o.z,rotation:o.rotation,w:t.size[0]*n,d:t.size[1]*n,h:t.size[2]*n,variant:null,entity:null,power:null}}var ko=1800*1e3,Cb=new Set(["motion","occupancy","presence"]);function Cu(o,e){return e.startsWith("binary_sensor.")&&Cb.has(String(o.states[e]?.attributes.device_class))}function $o(o,e){let t=[],n=new Set,i=(r,s,a,l)=>{n.has(r)||(n.add(r),t.push({entity:r,floorId:s,x:a,z:l}))};for(let r of e.floors)for(let s of r.placements)if(Cu(o,s.entity_id))i(s.entity_id,r.id,s.x,s.z);else if(B(s.entity_id)==="camera")for(let a of je(o,s.entity_id))i(a,r.id,s.x,s.z);for(let r of e.floors)for(let s of r.rooms){if(!s.area_id||s.points.length<3)continue;let[a,l]=Ae(s.points);for(let d of ye(o,s.area_id))Cu(o,d)&&i(d,r.id,a,l)}return t}function Lu(o,e,t,n=ko){let i=t-n,r=[];for(let[s,a]of Object.entries(o)){let l="";for(let d of a){let c=(d.lc??d.lu)*1e3;d.s==="on"&&l!=="on"&&c>=i&&c<=t&&r.push({entity:s,time:c}),l=d.s}}for(let s of e){let a=s.lastChanged??NaN;s.state!=="on"||!(a>=i&&a<=t)||r.some(l=>l.entity===s.entity&&Math.abs(l.time-a)<2e3)||r.push({entity:s.entity,time:a})}return r.sort((s,a)=>s.time-a.time)}function Du(o,e,t,n=ko){let i=new Map(o.map(s=>[s.entity,s])),r=[];for(let s of e){let a=i.get(s.entity);if(!a)continue;let l=r[r.length-1];l&&l.entity===s.entity&&s.time-l.time<6e4||r.push({...a,time:s.time,age:Math.min(1,Math.max(0,(t-s.time)/n))})}return r.slice(-40)}function Qi(o,e){return new Date(e).toLocaleTimeString(o.language,{hour:"2-digit",minute:"2-digit",...Vn(o)})}var Ou='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6z"/></svg>';var Xi=o=>o.toLocaleLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");function Ji(o,e){let t=[],n=qt(o,e.floors),i=e.floors.length>1;for(let r of e.floors){let s=(c,h)=>r.rooms.find(p=>p.points.length>=3&&K([c,h],p.points))??null,a=(c,h)=>[s(c,h)?.name,i?r.name:null].filter(Boolean).join(" \xB7 ");for(let c of r.rooms){if(c.points.length<3)continue;let[h,p]=Ae(c.points);t.push({kind:"room",name:c.name,where:i?r.name:"",floorId:r.id,roomId:c.id,entity:null,icon:null,x:h,z:p,y:0})}let l=new Set,d=(c,h,p,u)=>{l.has(c)||!o.states[c]||(l.add(c),t.push({kind:"device",name:U(o,c),where:a(h,p),floorId:r.id,roomId:s(h,p)?.id??null,entity:c,icon:B(c),x:h,z:p,y:u}))};for(let c of r.placements)d(c.entity_id,c.x,c.z,c.y??bn(B(c.entity_id)??"sensor",r.height,c.mount));for(let c of r.furniture){let h=n.get(c.id),p=h?.entity??h?.power;p&&d(p,c.x,c.z,Math.min(r.height-.3,Math.max(.5,c.h)))}}return t}function Wu(o,e,t=8){let n=Xi(e).split(/\s+/).filter(Boolean);if(!n.length)return[];let i=o.filter(a=>{let l=Xi(`${a.name} ${a.where} ${a.entity??""}`);return n.every(d=>l.includes(d))}),r=Xi(e.trim()),s=a=>(Xi(a.name).startsWith(r)?0:2)+(a.kind==="room"?0:1);return i.sort((a,l)=>s(a)-s(l)||a.name.localeCompare(l.name)).slice(0,t)}var et=new Map,ha=new Map,Nu=new Map;async function Lb(o,e){return o.callWS({type:"homestudio/modules/code",pack_id:e})}async function Db(o,e){let t=await Lb(o,e.id);if(t.api!==1)return null;let n=URL.createObjectURL(new Blob([t.code],{type:"text/javascript"}));try{let r=(await import(n)).default;if(!r||r.api!==1||typeof r.id!="string")return null;let s=Nu.get(e.id);s&&URL.revokeObjectURL(s),Nu.set(e.id,n);let a={id:e.id,release:t.release,module:r};return et.set(e.id,a),a}catch(i){throw URL.revokeObjectURL(n),i}}async function ua(o,e){let t=new Map(e.filter(n=>n.module&&n.module.api===1&&n.module.approved===!0).map(n=>[n.id,n]));for(let n of[...et.keys()])t.has(n)||et.delete(n);await Promise.all([...t.values()].map(n=>{let i=et.get(n.id);if(i&&i.release===(n.release??1))return Promise.resolve(i);let r=ha.get(n.id);return r||(r=Db(o,n).catch(s=>(console.warn(`HomeStudio: module ${n.id} did not load`,s),null)).finally(()=>ha.delete(n.id)),ha.set(n.id,r)),r}))}async function Bu(o,e){for(let t of et.values())if(t.module.voice)try{let n=await t.module.voice(o,e);if(n)return n}catch(n){console.warn(`HomeStudio: module ${t.id} failed on "${o}"`,n)}return null}function Vu(o){return sn(e=>e.scene?.(o))}function Ku(o){return[...et.values()].flatMap(e=>e.module.popups?.(o)??[])}function Uu(o){return sn(e=>e.cards?.(o))}function Gu(o){return sn(e=>e.alerts?.(o))}function ju(o){return sn(e=>e.watched?.(o))}function pa(o,e){return sn(t=>t.roomSheets?.(o,e))}function ma(o){return sn(e=>e.menuSheets?.(o))}function fa(){return[...et.values()].filter(o=>!!o.module.settings).map(o=>o.id)}function qu(o,e){let t=et.get(o);if(!t?.module.settings)return[];try{return t.module.settings(e)??[]}catch(n){return console.warn(`HomeStudio: module ${t.id} failed`,n),[]}}function Zu(o){return sn(e=>e.pools?.(o))}function rn(){return et.size>0}function sn(o){let e=[];for(let t of et.values())try{e.push(...o(t.module)??[])}catch(n){console.warn(`HomeStudio: module ${t.id} failed`,n)}return e}function Qu(o,e,t){let n=o.filter(l=>Number.isFinite(l));if(n.length<2)return"";let i=Math.min(...n),s=Math.max(...n)-i||1,a=l=>Math.round(l*10)/10;return n.map((l,d)=>`${a(d/(n.length-1)*e)},${a(t-1-(l-i)/s*(t-2))}`).join(" ")}function Yu(o,e){if(!o.length)return[.25,.7,1];if(o.length===1)return o[0];let t=Math.min(1,Math.max(0,e))*(o.length-1),n=Math.min(o.length-2,Math.floor(t)),i=t-n,[r,s]=[o[n],o[n+1]];return[r[0]+(s[0]-r[0])*i,r[1]+(s[1]-r[1])*i,r[2]+(s[2]-r[2])*i]}function Xu(o){let e=[];for(let t of o){let n=t.points;if(n.length<2)continue;let i=[],r=0;for(let l=1;l<n.length;l++){let d=Math.hypot(n[l][0]-n[l-1][0],n[l][1]-n[l-1][1],n[l][2]-n[l-1][2]);i.push(d),r+=d}if(r<.01)continue;let s=t.colors.length===n.length,a=0;for(let l=1;l<n.length;l++){let d=i[l-1];if(d<.005)continue;let c=s?Yu([t.colors[l-1],t.colors[l]],.5):Yu(t.colors,(a+d/2)/r);e.push({floorId:t.floorId,a:[...n[l-1]],b:[...n[l]],dist:a,power:Math.max(0,t.flow),color:c,...t.width?{width:Math.min(3,Math.max(.5,t.width))}:{},...t.look==="pipe"?{pipe:!0}:{},...t.views==="house"?{house:!0}:t.views==="floor"?{floor:!0}:{}}),a+=d}}return e}function Ju(o){return o&&[...o].length<=4&&!/[<>&"'\\\sA-Za-z0-9]/.test(o)?o:null}function ep(o){return o&&o.length<2e3&&/^[MmLlHhVvCcSsQqTtAaZz0-9 .,-]+$/.test(o)?o:null}function er(o,e){return(o??[]).filter(t=>!e||!t.minor)}var tp="https://www.openstreetmap.org/copyright";var Ob=[[255,181,71],[255,236,210],[55,224,255],[91,124,255],[190,90,255],[255,95,210],[255,70,70],[120,255,150]],Wb=[2200,2700,3200,4e3,5e3,6500],Nb=["hs","rgb","rgbw","rgbww","xy"],Bb=4,Vb=16,Kb=32,Ub=128;function ba(o){let e=o.attributes.supported_color_modes??[],t=e.some(n=>Nb.includes(n));return{dim:e.some(n=>n!=="onoff"),color:t,temp:e.includes("color_temp")}}function _a(o){return((o.attributes.supported_features??0)&Bb)!==0&&typeof o.attributes.current_position=="number"}var ga=class extends ne{static properties={hass:{attribute:!1},entity:{attribute:!1},car:{attribute:!1},presets:{attribute:!1},confirmSwitch:{type:Boolean},doorLock:{type:Boolean},pro:{type:Boolean},slatInvert:{type:Boolean},low:{type:Boolean,reflect:!0},_tick:{state:!0}};tickTimer;connectedCallback(){super.connectedCallback(),this._tick=0,this.tickTimer=setInterval(()=>{B(this.entity)==="camera"&&!document.hidden&&this._tick++},3e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tickTimer)}renderCamera(e){let t=e.attributes.entity_picture,n=t?t.startsWith("data:")?t:`${t}${t.includes("?")?"&":"?"}hs3d=${this._tick}`:null;return f`<button class="qm-camera" title=${this.t("camera_live")} @click=${()=>this.details()}>
        ${n?f`<img src=${n} alt=${U(this.hass,this.entity)} />`:f`<span class="qm-note">${_e(this.hass,e)}</span>`}
      </button>
      <button class="qm-details qm-look" @click=${()=>this.dispatchEvent(new CustomEvent("camera-look",{detail:{entity:this.entity},bubbles:!0,composed:!0}))}>
        ${this.pro?"":"\u{1F512} "}${this.t("through_camera")}
      </button>`}t(e,t){return P(this.hass,e,t)}ask(){return!this.confirmSwitch||confirm(this.t("confirm_switch",{name:U(this.hass,this.entity)}))}call(e,t,n={}){this.hass.callService(e,t,{entity_id:this.entity,...n})}cover(e,t){let n=ts(e,t);this.call("cover",n.service,n.data)}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}details(){Ie(this,this.entity),this.close()}ring(e){let t=e.length;return e.map((n,i)=>{let r=i/t*Math.PI*2-Math.PI/2;return f`<div class="qm-at" style="left:${50+Math.cos(r)*39}%;top:${50+Math.sin(r)*39}%">${n}</div>`})}renderLight(e){let t=ba(e),n=e.state==="on",i=n&&typeof e.attributes.brightness=="number"?Math.round(e.attributes.brightness/2.55):n?100:0,r=t.color?Ob.map(s=>f`<button class="qm-swatch" style="background:rgb(${s.join(",")})" aria-label=${`RGB ${s.join(", ")}`} @click=${()=>this.call("light","turn_on",{rgb_color:s})}></button>`):t.temp?Wb.map(s=>f`<button class="qm-swatch" style="background:${Gb(s)}" aria-label=${`${s} K`} @click=${()=>this.call("light","turn_on",{color_temp_kelvin:s})}></button>`):[];return f`<div class="qm-ring ${r.length?"":"qm-ring-small"}">
        ${this.ring(r)}
        <button class="qm-power ${n?"qm-on":""}" aria-pressed=${n} @click=${()=>this.ask()&&this.call("light","toggle")}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
          <b>${n?`${i} %`:this.t("qm_off")}</b>
        </button>
      </div>
      ${t.dim?f`<input
            class="qm-slider"
            type="range"
            min="1"
            max="100"
            .value=${String(Math.max(1,i))}
            aria-label=${this.t("brightness")}
            @change=${s=>this.call("light","turn_on",{brightness_pct:Number(s.target.value)})}
          />`:y}`}renderCover(e){let t=typeof e.attributes.current_position=="number"?e.attributes.current_position:null,n=e.state==="opening"||e.state==="closing",i=_a(e),r=(c,h,p,u=!1)=>f`<button class="qm-swatch qm-slot ${u?"qm-slot-on":""}" aria-label=${h} @click=${p}>${c}</button>`,s=c=>t!==null&&Math.abs(t-c)<3,a=[r("\u25B2",this.t("cover_open"),()=>this.ask()&&this.cover(e,"open"),s(100)),...i?[75,50].map(c=>r(`${c}`,`${c} %`,()=>this.ask()&&this.call("cover","set_cover_position",{position:c}),s(c))):[],r("\u25BC",this.t("cover_close"),()=>this.ask()&&this.cover(e,"close"),s(0)),...i?[25].map(c=>r(`${c}`,`${c} %`,()=>this.ask()&&this.call("cover","set_cover_position",{position:c}),s(c))):[],r("\u25A0",this.t("cover_stop"),()=>this.cover(e,"stop"),n)],l=_n(e,this.slatInvert),d=t!==null?100-t:l!==null?100-l:e.state==="closed"?100:0;return f`<div class="qm-ring">
        ${this.ring(a)}
        <button
          class="qm-power qm-blind ${d<100?"qm-on":""}"
          style="--closed:${d}%"
          aria-label=${n?this.t("cover_stop"):d>50?this.t("cover_open"):this.t("cover_close")}
          @click=${()=>n?this.cover(e,"stop"):this.ask()&&this.cover(e,d>50?"open":"close")}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16M5 4v15M19 4v15M7 8h10M7 12h10M7 16h10" /></svg>
          <b>${t!==null?`${t} %`:_e(this.hass,e)}</b>
        </button>
      </div>
      ${i?f`<input
            class="qm-slider"
            type="range"
            min="0"
            max="100"
            .value=${String(t??0)}
            aria-label=${this.t("position")}
            @change=${c=>this.call("cover","set_cover_position",{position:Number(c.target.value)})}
          />`:y}
      ${this.renderTilt(e)}`}renderTilt(e){let t=(e.attributes.supported_features??0)|0,n=_n(e,this.slatInvert),i=r=>this.slatInvert?100-r:r;return t&Ub&&n!==null?f`<label class="qm-tilt"
        ><span>${this.t("cover_tilt")} · ${n} %</span>
        <input
          class="qm-slider"
          type="range"
          min="0"
          max="100"
          .value=${String(n)}
          aria-label=${this.t("cover_tilt")}
          @change=${r=>this.call("cover","set_cover_tilt_position",{tilt_position:i(Number(r.target.value))})}
      /></label>`:ai(e)?f`<div class="qm-tilt-buttons">
        ${t&Vb?f`<button class="qm-swatch qm-slot" @click=${()=>this.call("cover","open_cover_tilt")}>${this.t("cover_tilt_open")}</button>`:y}
        ${t&Kb?f`<button class="qm-swatch qm-slot" @click=${()=>this.call("cover","close_cover_tilt")}>${this.t("cover_tilt_close")}</button>`:y}
      </div>`:y}renderCar(e){let t=e.entities,n=(h,p,u,b={})=>{this.hass.callService(h,p,{entity_id:u,...b})},i=t.lock,r=!!i&&i.startsWith("lock."),s=h=>/^(switch|input_boolean|fan|light)\./.test(h),a=t.climate,l=!!a&&a.startsWith("climate."),d=t.charging&&s(t.charging)?t.charging:null,c=[e.soc!==null?`${Math.round(e.soc)} %`:null,e.range!==null?`${Math.round(e.range)} ${e.rangeUnit}`:null,e.charging?`\u26A1 ${this.t("car_charging_short")}`:e.plugged?"\u{1F50C}":null].filter(Boolean).join(" \xB7 ");return f`<p class="qm-car-line">${c||_e(this.hass,this.hass.states[this.entity])}</p>
      <div class="qm-car">
        ${r||i&&s(i)?f`<button
              class="qm-swatch qm-slot ${e.locked?"qm-slot-on":""}"
              @click=${()=>e.locked?confirm(this.t("car_unlock_confirm"))&&(r?n("lock","unlock",i):n("homeassistant","turn_off",i)):r?n("lock","lock",i):n("homeassistant","turn_on",i)}
            >
              ${e.locked?`\u{1F513} ${this.t("car_unlock_btn")}`:`\u{1F512} ${this.t("car_lock_btn")}`}
            </button>`:y}
        ${a?f`<button class="qm-swatch qm-slot ${e.climateOn?"qm-slot-on":""}" @click=${()=>n(l?"climate":"homeassistant",e.climateOn?"turn_off":"turn_on",a)}>
              ${e.climateOn?`\u2744 ${this.t("car_climate_off")}`:`\u{1F321} ${this.t("car_climate_on")}`}
            </button>`:y}
        ${d?f`<button class="qm-swatch qm-slot ${e.charging?"qm-slot-on":""}" @click=${()=>n("homeassistant",e.charging?"turn_off":"turn_on",d)}>
              ${e.charging?`\u23F9 ${this.t("car_charge_stop")}`:`\u26A1 ${this.t("car_charge_start")}`}
            </button>`:y}
        ${!r&&!a&&!d?f`<p class="qm-note">${this.t("car_no_controls")}</p>`:y}
      </div>`}renderMedia(e){let t=e.attributes,n=e.state==="playing",i=e.state==="off"||e.state==="standby",r=typeof t.volume_level=="number"?Math.round(t.volume_level*100):null,s=[t.media_title,t.media_artist].filter(l=>typeof l=="string"&&l).join(" \xB7 "),a=typeof t.entity_picture=="string"?t.entity_picture:null;return f`<div class="qm-media">
        <button class="qm-swatch qm-slot" aria-label=${this.t("previous")} ?disabled=${i} @click=${()=>this.call("media_player","media_previous_track")}>⏮</button>
        <button class="qm-power qm-media-main ${n?"qm-on":""}" aria-label=${this.t("play_pause")} style=${a?`background-image:url(${a})`:""} @click=${()=>this.call("media_player",i?"turn_on":n?"media_pause":"media_play")}>
          <span>${i?"\u23FB":n?"\u23F8":"\u25B6"}</span>
        </button>
        <button class="qm-swatch qm-slot" aria-label=${this.t("next")} ?disabled=${i} @click=${()=>this.call("media_player","media_next_track")}>⏭</button>
      </div>
      ${s?f`<p class="qm-media-title">${s}</p>`:y}
      ${r!==null?f`<input
            class="qm-slider"
            type="range"
            min="0"
            max="100"
            .value=${String(r)}
            aria-label=${this.t("volume")}
            @change=${l=>this.call("media_player","volume_set",{volume_level:Number(l.target.value)/100})}
          />`:y}
      ${this.renderPlay(e)}`}renderPlay(e){if(!V("sound"))return y;let t=Array.isArray(e.attributes.source_list)?e.attributes.source_list.slice(0,10):[],n=this.presets??[];if(!t.length&&!n.length)return y;let i=e.attributes.source;return f`<p class="qm-play-head">${this.t("media_play_head")}</p>
      <div class="qm-play">
        ${n.map(r=>f`<button class="qm-chip" @click=${()=>this.call("media_player","play_media",{media_content_type:r.type,media_content_id:r.content})}>
            ▶ ${r.label}
          </button>`)}
        ${t.map(r=>f`<button class="qm-chip ${r===i?"qm-chip-on":""}" @click=${()=>this.call("media_player","select_source",{source:r})}>${r}</button>`)}
      </div>`}renderDoorLock(e){let t=e.state==="locked"||e.state==="locking"||e.state==="jammed",n=U(this.hass,this.entity),i=()=>{confirm(this.t(t?"door_unlock_confirm":"door_lock_confirm",{name:n}))&&(this.call("lock",t?"unlock":"lock"),this.close())};return f`<p class="qm-car-line">${_e(this.hass,e)}</p>
      <div class="qm-car">
        <button class="qm-swatch qm-slot ${t?"qm-slot-on":""}" @click=${i}>${t?`\u{1F513} ${this.t("door_unlock_btn")}`:`\u{1F512} ${this.t("door_lock_btn")}`}</button>
      </div>`}renderToggle(e){let t=e.state==="on"||e.state==="unlocked"||e.state==="playing",n=e.entity_id.split(".")[0];return f`<div class="qm-ring qm-ring-small">
      <button
        class="qm-power ${t?"qm-on":""}"
        aria-pressed=${t}
        @click=${()=>this.ask()&&(n==="lock"?this.call("lock",t?"lock":"unlock"):this.call("homeassistant","toggle"))}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M6.3 6.8a8 8 0 1 0 11.4 0" /></svg>
        <b>${_e(this.hass,e)}</b>
      </button>
    </div>`}render(){let e=this.hass?.states[this.entity];if(!e)return y;let t=B(this.entity),n=this.car?this.renderCar(this.car):Q(e)?f`<p class="qm-note">${_e(this.hass,e)}</p>`:this.doorLock&&t==="lock"?this.renderDoorLock(e):t==="light"?this.renderLight(e):t==="cover"?this.renderCover(e):t==="camera"?this.renderCamera(e):t==="media"&&V("sound")?this.renderMedia(e):this.renderToggle(e);return f`<div class="qm" role="dialog" aria-label=${U(this.hass,this.entity)}>
      <div class="qm-title">${U(this.hass,this.entity)}</div>
      ${n}
      <button class="qm-details" @click=${()=>this.details()}>${this.t("details")} …</button>
    </div>`}static styles=[Te,se`
    .qm-play-head {
      margin: 10px 0 4px;
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.7;
    }
    .qm-play {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      max-height: 110px;
      overflow-y: auto;
    }
    .qm-chip {
      border: 1px solid rgba(160, 240, 255, 0.35);
      border-radius: 999px;
      padding: 5px 10px;
      background: rgba(8, 16, 34, 0.55);
      color: inherit;
      font: inherit;
      font-size: 12.5px;
      cursor: pointer;
    }
    .qm-chip-on {
      border-color: var(--hs3d-accent, #37e0ff);
      color: var(--hs3d-accent, #37e0ff);
    }
      .qm-camera {
        display: block;
        width: 100%;
        padding: 0;
        margin: 6px 0 8px;
        border: 0;
        border-radius: 12px;
        overflow: hidden;
        background: #000;
        cursor: pointer;
      }
      .qm-camera img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
      }
      .qm:has(.qm-camera) {
        width: 300px;
      }
      .qm {
        width: 232px;
        padding: 12px 14px 10px;
        border-radius: 22px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow), 0 0 0 1px var(--hs3d-line);
        backdrop-filter: blur(10px);
      }
      :host([low]) .qm {
        backdrop-filter: none;
        box-shadow: 0 0 0 1px var(--hs3d-line);
        animation: none;
        color: var(--hs3d-text);
        text-align: center;
        animation: qm-in 140ms ease-out;
      }
      @keyframes qm-in {
        from {
          opacity: 0;
          transform: scale(0.85);
        }
      }
      .qm-title {
        font: 700 14.5px var(--hs3d-title-font);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qm-ring {
        position: relative;
        width: 196px;
        height: 196px;
        margin: 6px auto 4px;
        display: grid;
        place-items: center;
      }
      .qm-ring-small {
        height: 110px;
      }
      .qm-at {
        position: absolute;
        transform: translate(-50%, -50%);
      }
      .qm-swatch {
        width: 34px;
        height: 34px;
        border: 2px solid rgba(255, 255, 255, 0.25);
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 0 12px rgba(0, 0, 0, 0.35);
      }
      .qm-swatch:active {
        transform: scale(0.9);
      }
      .qm-power {
        display: grid;
        place-items: center;
        gap: 2px;
        width: 88px;
        height: 88px;
        border: 0;
        border-radius: 50%;
        background: var(--hs3d-bg2, #16223a);
        color: var(--hs3d-muted);
        box-shadow: inset 0 0 0 2px var(--hs3d-line);
        cursor: pointer;
        font: inherit;
      }
      .qm-power b {
        font: 700 15px var(--hs3d-title-font);
        color: var(--hs3d-text);
      }
      .qm-power small {
        font-size: 11px;
      }
      .qm-on {
        color: #1a1204;
        background: var(--hs3d-warm);
        box-shadow: 0 0 24px rgba(255, 181, 71, 0.55);
      }
      .qm-on b {
        color: #1a1204;
      }
      .qm-slot {
        display: grid;
        place-items: center;
        border-color: var(--hs3d-line);
        background: var(--hs3d-bg2, #16223a);
        color: var(--hs3d-text);
        font: 700 12px var(--hs3d-title-font);
      }
      .qm-slot-on {
        background: var(--hs3d-accent);
        color: var(--hs3d-accent-text);
        border-color: transparent;
        box-shadow: 0 0 14px rgba(55, 224, 255, 0.45);
      }
      /* the blind: its closed part covers the circle from the top, the open part glows like daylight */
      .qm-blind.qm-on {
        background: linear-gradient(to bottom, #1e2c4c var(--closed), #9fd9ff var(--closed));
        box-shadow: 0 0 22px rgba(120, 200, 255, 0.4);
        color: #06101f;
      }
      .qm-blind b {
        text-shadow: 0 0 6px rgba(0, 0, 0, 0.6);
        color: #fff;
      }
      .qm-round {
        width: 46px;
        height: 46px;
        border: 0;
        border-radius: 50%;
        background: var(--hs3d-accent);
        color: var(--hs3d-accent-text);
        font-size: 17px;
        cursor: pointer;
      }
      .qm-car-line {
        margin: 2px 0 8px;
        text-align: center;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .qm-car {
        display: grid;
        gap: 6px;
        justify-items: stretch;
      }
      .qm-car .qm-slot {
        width: auto;
        padding: 6px 10px;
        font-size: 13px;
      }
      .qm-media {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        margin: 6px 0;
      }
      .qm-media-main {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background-size: cover;
        background-position: center;
        position: relative;
      }
      .qm-media-main span {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        font-size: 22px;
        text-shadow: 0 0 6px rgba(0, 0, 0, 0.8);
        color: #fff;
      }
      .qm-media .qm-slot {
        width: auto;
        padding: 0 10px;
      }
      .qm-media-title {
        margin: 2px 0 4px;
        text-align: center;
        font-size: 12px;
        opacity: 0.85;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .qm-tilt {
        display: grid;
        gap: 4px;
        margin-top: 8px;
        font-size: 12px;
        color: var(--hs3d-muted);
      }
      .qm-tilt-buttons {
        display: flex;
        gap: 6px;
        justify-content: center;
        margin-top: 8px;
      }
      .qm-tilt-buttons .qm-slot {
        width: auto;
        padding: 0 10px;
        font-size: 12px;
      }
      .qm-slider {
        width: 100%;
        margin: 4px 0 6px;
        accent-color: var(--hs3d-accent);
      }
      .qm-look {
        display: block;
        width: 100%;
        margin-top: -4px;
      }
      .qm-details {
        border: 0;
        background: none;
        color: var(--hs3d-accent);
        font: inherit;
        font-size: 13px;
        padding: 6px;
        cursor: pointer;
      }
      .qm-note {
        color: var(--hs3d-muted);
      }
    `]};function Gb(o){let e=Math.min(1,Math.max(0,(o-2200)/4300)),t=(n,i)=>Math.round(n+(i-n)*e);return`rgb(${t(255,200)},${t(170,225)},${t(80,255)})`}customElements.get("hs3d-quick-menu")||customElements.define("hs3d-quick-menu",ga);var jb=new URL(import.meta.url),qb=new URL("./homestudio-3d.js?v=hs-0.3.39",jb).href,np;function So(){return np??=import(qb),np}var va;function wa(){let o=new URL("./homestudio-fun.js?v=16e12eebfdd2",new URL(import.meta.url)).href;return va??=import(o).catch(e=>{throw va=void 0,e}),va}function op(o,e){let t=o.points,n=t[e],i=t[(e+1)%t.length],r=Math.hypot(i[0]-n[0],i[1]-n[1])||1,s=[(i[0]-n[0])/r,(i[1]-n[1])/r],a=[-s[1],s[0]],l=[(n[0]+i[0])/2,(n[1]+i[1])/2];K([l[0]+a[0]*.02,l[1]+a[1]*.02],t)||(a=[-a[0],-a[1]]);let d=[a[1],-a[0]];return{a:n,b:i,u:s,n:a,length:r,rightward:s[0]*d[0]+s[1]*d[1]>0}}function tr(o,e){let t=e[0]-o.a[0],n=e[1]-o.a[1];return{s:t*o.u[0]+n*o.u[1],d:t*o.n[0]+n*o.n[1]}}function ya(o,e,t){return[o.a[0]+o.u[0]*e+o.n[0]*t,o.a[1]+o.u[1]*e+o.n[1]*t]}var Zb=.45;function ip(o,e){let t=[];for(let n of e.openings){if(n.wall)continue;let i=e.rooms.find(a=>a.id===n.room_id);if(!i||n.edge>=i.points.length)continue;let{s:r,d:s}=tr(o,mi(i,n.edge,n.offset));Math.abs(s)>.4||r<-.05||r>o.length+.05||t.push(Yb(n,r))}return t}function Yb(o,e){return{kind:"opening",id:o.id,s0:e-o.width/2,s1:e+o.width/2,y0:o.sill,y1:o.sill+o.height,d:0}}function rp(o,e,t,n=Zb){let i=[];for(let r of e.furniture){if(r.type==="stairwell"||r.type==="parking")continue;let s=K([r.x,r.z],t.points),a=jt(r).map(u=>tr(o,u)),l=Math.min(...a.map(u=>u.d)),d=Math.min(...a.map(u=>u.s)),c=Math.max(...a.map(u=>u.s)),h=tr(o,[r.x,r.z]);if(!s&&h.d<=0||h.d<=0||l>n||l<-.3||c<.02||d>o.length-.02)continue;let p=ge(e,r);i.push({kind:"furniture",id:r.id,s0:d,s1:c,y0:p,y1:p+r.h,d:l})}return i}var sp=.3;function Mo(o,e){let t=o.from?e(o.from):null,n=o.to?e(o.to):null,i=o.height??sp,r=[];if(o.heights)t&&r.push([t.x,t.y,t.z]),o.points.forEach(([s,a],l)=>r.push([s,o.heights?.[l]??i,a])),n&&r.push([n.x,n.y,n.z]);else{if(!t||!n)return[];r.push([t.x,t.y,t.z],[t.x,i,t.z]);for(let[s,a]of o.points)r.push([s,i,a]);r.push([n.x,i,n.z],[n.x,n.y,n.z])}return r.filter((s,a)=>a===0||xa(s,r[a-1])>.001)}function xa(o,e){return Math.hypot(e[0]-o[0],e[1]-o[1],e[2]-o[2])}function nr(o){let e=0;for(let t=1;t<o.length;t++)e+=xa(o[t-1],o[t]);return e}function or(o,e){if(o.length<2)return null;let t=Math.max(0,e);for(let n=1;n<o.length;n++){let[i,r]=[o[n-1],o[n]],s=xa(i,r);if(!(s<1e-6)){if(t<=s||n===o.length-1){let a=Math.min(1,t/s),l=[(r[0]-i[0])/s,(r[1]-i[1])/s,(r[2]-i[2])/s];return{p:[i[0]+(r[0]-i[0])*a,i[1]+(r[1]-i[1])*a,i[2]+(r[2]-i[2])*a],dir:l,seg:n-1}}t-=s}}return null}function an(o){let[e="",t="",n]=o.split(":");return{kind:e,id:t,port:n||null}}function Qb(o,e){let{w:t,d:n,h:i}=o;if(o.type==="pool_pump")return e==="suction"?[t*.5,i*.55,0]:e==="pressure"?[t*.05,i*.9,0]:null;if(o.type==="pool_filter"){let r=Math.min(t,n)/2;if(o.variant==="side6"){let l=r+.08;return e==="pump"?[l,i*.6,0]:e==="return"?[l+.06,i*.48,0]:e==="waste"?[l,i*.36,0]:null}let s=i*.89,a=r*.45+.04;return e==="pump"?[-a,s,0]:e==="return"?[a,s,0]:e==="waste"?[0,s,-a]:null}if(o.type==="pool_heat_pump"){let r=o.variant==="left"||o.variant==="back"?o.variant:"right";if(e!=="in"&&e!=="out")return null;let s=e==="in"?i*.25:i*.45;return r==="back"?[e==="in"?-t*.15:t*.15,s,-n/2-.04]:[(r==="left"?-1:1)*(t/2+.04),s,-n*.2]}return null}function ap(o,e){let t=Qb(o,e);if(!t)return null;let n=o.rotation*Math.PI/180,[i,r]=[Math.cos(n),Math.sin(n)];return{x:o.x+t[0]*i-t[2]*r,y:t[1],z:o.z+t[0]*r+t[2]*i}}function Io(o,e){if(e==="outside"){if(o.kind==="floor")return{x:o.x,y:o.y-.3,z:o.z};if(o.kind==="wall"){let t=(o.depth??.3)+.05;return{x:o.x-(o.nx??0)*t,y:o.y,z:o.z-(o.nz??0)*t}}}return{x:o.x,y:o.y,z:o.z}}function dp(o){return o.flatMap(e=>(e.outdoor??[]).filter(t=>t.type==="pool"&&t.pool&&t.points.length>=3).map(t=>({floor:e,area:t})))}var ka=[.25,.7,1],Xb=900;function cp(o,e,t,n=i=>i){let i=[];for(let r of o){let s=n(Mo(r,t),r);if(s.length<2)continue;let a=e.get(r.id),l=a?.color??ka,d=0;for(let c=1;c<s.length;c++){let[h,p]=[s[c-1],s[c]],u=Math.hypot(p[0]-h[0],p[1]-h[1],p[2]-h[2]);u<.01||(i.push({floorId:r.floor_id,a:h,b:p,dist:d,power:a?.active?Xb:0,color:l}),d+=u)}}return i}function ir(o,e,t){let n=t.pool??{},i=mn(e,t);return r=>{let{kind:s,id:a,port:l}=an(r);if(s==="port"){let d=n.ports?.find(h=>h.id===a);if(!d)return null;let c=d.kind==="skimmer"?i-(d.depth??0):d.kind==="drain"?Xn(e,t)+.03:d.kind==="inlet"?i-(d.depth??.3):.02;return{x:d.x,z:d.z,y:c}}if(s==="joint"){let d=n.joints?.find(c=>c.id===a);return d?Io(d,l):null}if(s!=="dev")return null;for(let d of o.floors){let c=d.furniture.find(b=>b.id===a);if(!c||!Td.includes(c.type))continue;let h=l?ap(c,l):null,p=d.elevation-e.elevation;if(h)return{...h,y:h.y+ge(d,c)+p};let u=c.type==="pool_filter"?c.h*.88:c.type==="pool_dosing"?.95:c.type==="pool_valve"?zd:c.type==="pool_pump"?.2:.3;return{x:c.x,z:c.z,y:u+ge(d,c)+p}}return null}}function $a(o,e,t,n){let i=c=>{let{kind:h,id:p}=an(c);return h==="port"?t.pool?.ports?.find(u=>u.id===p)?.kind:void 0},r=c=>i(c)==="drain",s=c=>i(c)==="inlet"||i(c)==="skimmer",a=c=>{if(c.length<2)return c;let h=c[0],p=Sa(t,[h[0],h[2]]);if(!p)return c;let u=[h[0]+p[0]*.35,h[1],h[2]+p[1]*.35],b=1;for(;b<c.length&&Math.hypot(c[b][0]-h[0],c[b][2]-h[2])<.01;)b++;let _=c.slice(b).map(v=>[...v]);for(let v=0;v<_.length-1;v++){let k=(_[v][0]-h[0])*p[0]+(_[v][2]-h[2])*p[1];if(k>=.349999)break;_[v][0]+=p[0]*(.35-k),_[v][2]+=p[1]*(.35-k)}let m=_[0]??c[c.length-1];return[h,u,[u[0],m[1],u[2]],..._]},l=c=>{if(c.length<2)return c;let h=c[0];if(!K([h[0],h[2]],t.points))return c;let p=Xn(n,t)-.15,u=c.findIndex((v,k)=>k>0&&Math.hypot(v[0]-h[0],v[2]-h[2])>.01);if(u<0)return c;let b=c[u],_=[b[0],b[2]];for(let v=0;v<t.points.length;v++){let k=t.points[v],w=t.points[(v+1)%t.points.length],g=Jb([h[0],h[2]],[b[0],b[2]],k,w);g&&(_=g)}let m=Math.hypot(_[0]-h[0],_[1]-h[2])>1e-6?[_[0]+(_[0]-h[0])*.02,_[1]+(_[1]-h[2])*.02]:_;return[h,[h[0],p,h[2]],[m[0],p,m[1]],[m[0],b[1],m[1]],...c.slice(u)]},d=o;return e.from&&r(e.from)&&(d=l(d)),e.to&&r(e.to)&&(d=l([...d].reverse()).reverse()),e.from&&s(e.from)&&(d=a(d)),e.to&&s(e.to)&&(d=a([...d].reverse()).reverse()),d}function Sa(o,e){let t=o.points;if(t.length<3)return null;let n=0;for(let r=0;r<t.length;r++){let s=t[r],a=t[(r+1)%t.length];n+=s[0]*a[1]-a[0]*s[1]}let i=null;for(let r=0;r<t.length;r++){let s=t[r],a=t[(r+1)%t.length],l=a[0]-s[0],d=a[1]-s[1],c=Math.hypot(l,d);if(c<1e-6)continue;let h=Math.max(0,Math.min(1,((e[0]-s[0])*l+(e[1]-s[1])*d)/(c*c))),p=Math.hypot(s[0]+l*h-e[0],s[1]+d*h-e[1]),u=n>0?[d/c+0,-l/c+0]:[-d/c+0,l/c+0];(!i||p<i.d)&&(i={d:p,n:u})}return i?i.n:null}function Jb(o,e,t,n){let i=[e[0]-o[0],e[1]-o[1]],r=[n[0]-t[0],n[1]-t[1]],s=i[0]*r[1]-i[1]*r[0];if(Math.abs(s)<1e-9)return null;let a=((t[0]-o[0])*r[1]-(t[1]-o[1])*r[0])/s,l=((t[0]-o[0])*i[1]-(t[1]-o[1])*i[0])/s;return a>=0&&a<=1&&l>=0&&l<=1?[o[0]+i[0]*a,o[1]+i[1]*a]:null}var Se=o=>Math.round(o*1e3)/1e3;var hp=-.3;function up(o,e,t,n,i){let r=[],s=[],a=m=>e(m),l=[],d=o.from,c=[];for(let m of o.vias){if(m.kind!=="hole"){c.push(m.kind);continue}let v=t.find(x=>x.id===m.joint),k=a(d);if(!v||!k)continue;let w=a(`joint:${v.id}:inside`),g=a(`joint:${v.id}:outside`),$=m.dir?m.dir==="out":Math.hypot(k.x-w.x,k.z-w.z)<=Math.hypot(k.x-g.x,k.z-g.z);l.push({a:d,b:`joint:${v.id}:${$?"inside":"outside"}`,fits:c}),c=[],d=`joint:${v.id}:${$?"outside":"inside"}`}let h=o.to;if(h.length>1){let m=a(d),v=h.map(a).filter(k=>!!k);if(m&&v.length===h.length){let k=v.reduce((E,H)=>E+H.x,0)/v.length,w=v.reduce((E,H)=>E+H.z,0)/v.length,g=Math.hypot(m.x-k,m.z-w)||1,$=Math.min(1,g/2)/g,x=m.y<0||v.some(E=>E.y<0),I={id:i("joint"),kind:"tee",x:Se(k+(m.x-k)*$),z:Se(w+(m.z-w)*$),y:x?hp:Se(m.y)};s.push(I),l.push({a:d,b:`joint:${I.id}:in`,fits:c}),c=[],h.forEach((E,H)=>l.push({a:`joint:${I.id}:out${H+1}`,b:E,fits:[]})),h=[]}}h.length&&l.push({a:d,b:h[0],fits:c});let p=m=>{let{kind:v,id:k,port:w}=an(m),g=v==="joint"?s.find($=>$.id===k):void 0;return g?Io(g,w):a(m)},u=m=>n(m)==="source",b=m=>n(m)==="sink",_=o.to.some(u)&&!u(o.from)||b(o.from)&&!o.to.some(b);for(let m of l){let v=p(m.a),k=p(m.b);if(!v||!k)continue;let w=e_(v,k,lp(m.a,t),lp(m.b,t)),g={id:i("pipe"),from:m.a,to:m.b,floor_id:o.floorId,points:w.map(x=>[x[0],x[2]]),heights:w.map(x=>x[1])},$=nr(Mo(g,p));g.fittings=m.fits.map((x,I)=>({id:i("fit"),kind:x,at:Se(Math.min($/2,.4+I*.25)),...x==="valve"?{open:!0}:{}})),_&&(g={...g,from:g.to,to:g.from,points:[...g.points].reverse(),heights:[...g.heights??[]].reverse(),fittings:g.fittings?.map(x=>({...x,at:Se(Math.max(0,$-x.at))}))}),r.push(g)}return{pipes:r,joints:s}}function lp(o,e){let{kind:t,id:n,port:i}=an(o),r=t==="joint"&&i==="outside"?e.find(s=>s.id===n):void 0;return r?.kind==="wall"?[-(r.nx??0),-(r.nz??0)]:null}function e_(o,e,t=null,n=null){let i=o.y<0||e.y<0?hp:Se(Math.max(o.y,e.y)),r=[],[s,a]=[o.x,o.z];t&&([s,a]=[Se(s+t[0]*.5),Se(a+t[1]*.5)],r.push([s,Se(o.y),a]));let[l,d]=[e.x,e.z],c=[];return n&&([l,d]=[Se(l+n[0]*.5),Se(d+n[1]*.5)],c.push([l,Se(e.y),d])),r.push([Se(s),i,Se(a)]),Math.abs(l-s)>.01&&r.push([Se(l),i,Se(a)]),Math.abs(d-a)>.01&&r.push([Se(l),i,Se(d)]),r.push(...c),r.filter((h,p)=>p===0||Math.hypot(h[0]-r[p-1][0],h[1]-r[p-1][1],h[2]-r[p-1][2])>.001)}var t_=2e3;function pp(o){return Math.max(0,t_-o)}var mp=120;var fp="homestudio.gpu_lost",rr="0.3.39";function gp(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}function Ma(o,e=gp()){try{return!!e&&e.getItem(fp)===o}catch{return!1}}function bp(o,e,t,n,i=gp()){if(n||t-e>2e4||t<e||!i)return!1;try{return i.setItem(fp,o),!0}catch{return!1}}function _p(o,e,t,n=12,i=180){let r=Math.max(i,e),s=Math.max(i*.5625,t),a={cols:1,tile:Math.min(r,s*16/9)};for(let l=1;l<=Math.max(1,o);l++){let d=Math.ceil(o/l),c=(r-n*(l-1))/l,h=(s-n*(d-1))/d*16/9,p=Math.min(c,h);(p>a.tile||l===1)&&(a={cols:l,tile:p})}if(a.tile<i){let l=Math.max(1,Math.floor((r+n)/(i+n)));return{cols:Math.min(l,Math.max(1,o)),tile:i}}return{cols:a.cols,tile:Math.floor(a.tile)}}function Ia(o,e,t){let n=[...t.openings.values()].flatMap(E=>[E.cover,E.contact,E.tilt,E.contact2??null,E.tilt2??null,E.position??null,E.tiltAngle??null,E.lock??null]),i=jh(e),r=i.filter(E=>B(E)==="camera").flatMap(E=>je(o,E)),s=i.map(E=>yo(o,E)),a=e.energy,l=e.presence.flatMap(E=>[E.person,E.sensor]),d=e.floors.flatMap(E=>E.rooms.flatMap(H=>ye(o,H.area_id).filter(A=>B(A)==="light"))),c=[...t.furniture.values()].flatMap(E=>[E.entity,E.power]),h=e.floors.flatMap(E=>E.furniture.flatMap(H=>[H.state_entity??null,H.state_entity2??null,H.color_entity??null])),p=e.floors.flatMap(E=>E.furniture.flatMap(H=>[H.door_left??null,H.door_right??null,H.soc??null,H.status??null,H.charge??null,H.export??null])),u=e.floors.flatMap(E=>E.furniture.flatMap(H=>Object.values(H.binds??{}))),b=(e.settings.roof?.windows??[]).flatMap(E=>[E.cover,E.contact,E.tilt]).filter(E=>!!E&&E!=="none"),_=[...(e.settings.roof?.solar??[]).map(E=>E.entity),...(e.settings.roof?.strings??[]).map(E=>E.entity)].filter(E=>!!E&&E!=="none"),m=e.floors.flatMap(E=>E.furniture.filter(H=>H.type==="robot_vacuum").map(H=>co(o,t.furniture.get(H.id)?.entity??null,H.room_sensor))),v=e.floors.flatMap(E=>E.furniture.flatMap(H=>(H.pictures??[]).flatMap(A=>[A.entity,...A.image.startsWith("camera:")?[A.image.slice(7)]:[]]))),k=t.heat?e.floors.flatMap(E=>E.rooms.flatMap(H=>ye(o,H.area_id).filter(A=>A.startsWith("sensor.")))):[],w=[...Fu(e.floors),...V("auto_pro")?uc(o,e.floors):[]],g=$o(o,e).map(E=>E.entity),$=V("household")?[...e.floors.flatMap(E=>E.furniture.flatMap(xh)),e.settings.household?.notes??null].filter(E=>!!E&&E!=="none"):[],x=Ne(o,t.weatherEntityId??e.settings.weather_entity),I=[...i,...r,...n,...s,...c,...h,...p,...u,...m,...b,..._,...v,a.grid,a.solar,a.battery,a.battery_soc,a.consumption,a.tariff,...l,...d,...k,...t.warnings,...w,...g,...$,x,"sun.sun"];return[...new Set(I.filter(E=>!!E))]}var vp=/^#[0-9a-f]{3,8}$/i;function n_(o){let e=(o??"").trim();return!e||/["'()\\\s]/.test(e)?null:/^(https?:\/\/|\/)/i.test(e)||/^data:image\//i.test(e)?e:null}function wp(o){if(!o||!o.kind)return null;let e=o.color&&vp.test(o.color)?o.color:"#0b1426",t=o.color2&&vp.test(o.color2)?o.color2:"#03060c";if(o.kind==="color")return e;if(o.kind==="gradient")return`linear-gradient(180deg, ${e}, ${t})`;let n=n_(o.image);if(!n)return null;let i=Math.min(.9,Math.max(0,o.dim??.45));return`linear-gradient(rgba(4, 8, 16, ${i}), rgba(4, 8, 16, ${i})), url("${n}") center / cover no-repeat`}var Ea;function gt(){let o=new URL("./homestudio-voice.js?v=6b22905bdabf",new URL(import.meta.url)).href;return Ea??=import(o).catch(e=>{throw Ea=void 0,e}),Ea}function sr(){try{return/[?&#]hs3d_mic=1\b/.test(location.href)&&sessionStorage.setItem("homestudio.mic","1"),sessionStorage.getItem("homestudio.mic")==="1"}catch{return!1}}function Pa(){try{return localStorage.getItem("homestudio.voice")==="1"}catch{return!1}}function Ta(){try{return localStorage.getItem("homestudio.screen")??""}catch{return""}}function tt(){try{return localStorage.getItem("homestudio.voicePipeline")}catch{return null}}function za(){try{return localStorage.getItem("homestudio.voiceArea")}catch{return null}}function ar(){try{sessionStorage.removeItem("homestudio.mic")}catch{}}var o_=[[/KFTRWI|KFTRPWI|KFMAWI|KFSNWI|KFTUWI/,"Fire HD 10"],[/KFONWI|KFRAWI|KFRAPWI|KFTBWI|KFDOWI/,"Fire HD 8"],[/KFQUWI|KFMUWI|KFKAWI|KFGIWI/,"Fire 7"]];function yp(o=typeof navigator>"u"?"":navigator.userAgent){if(!o)return null;let e=/Fully/i.test(o)?"Fully Kiosk":/Home ?Assistant/i.test(o)?"HA app":/Silk\//.test(o)?"Silk":/Edg\//.test(o)?"Edge":/Firefox\//.test(o)?"Firefox":/Chrome\//.test(o)?"Chrome":/Safari\//.test(o)?"Safari":null,i=[o_.find(([r])=>r.test(o))?.[1]??(/KF[A-Z]{2,5}WI|Silk\//.test(o)?"Fire tablet":null)??(/iPad/.test(o)?"iPad":/iPhone/.test(o)?"iPhone":/Android/.test(o)?/Android [\d.]+; ([^;)]+?)(?: Build|\))/.exec(o)?.[1]?.trim()??"Android":/Windows/.test(o)?"Windows":/Mac OS X/.test(o)?"Mac":/Linux/.test(o)?"Linux":null),e].filter(Boolean).join(" \xB7 ");return i?i.slice(0,80):null}var i_=.25,xp=o=>Math.round(o*1e3)/1e3;function Aa(o,e,t,n,i){let r=o.rooms.find(s=>s.points.length>=3&&K([e,t],s.points));return!r||K([n,i],r.points)?[n,i]:K([n,t],r.points)?[n,t]:K([e,i],r.points)?[e,i]:[e,t]}function kp(o,e,t,n){let i=Math.hypot(n[0]-t[0],n[1]-t[1]);if(i<.01)return!1;let r=[(n[0]-t[0])/i,(n[1]-t[1])/i],s=l=>Math.abs(-(l[0]-t[0])*r[1]+(l[1]-t[1])*r[0]),a=l=>(l[0]-t[0])*r[0]+(l[1]-t[1])*r[1];return o.rooms.some(l=>l.id!==e&&l.points.some((d,c)=>{let h=l.points[(c+1)%l.points.length];return s(d)>.02||s(h)>.02?!1:Math.min(i,Math.max(a(d),a(h)))-Math.max(0,Math.min(a(d),a(h)))>.05}))}function $p(o,e,t,n=i_){let i=o.rooms.find(d=>d.points.length>=3&&K([e.x,e.z],d.points));if(!i)return null;let r=i.points,s=Oe(r)>=0?1:-1,a=t/2,l=null;for(let d=0;d<r.length;d++){let c=r[d],h=r[(d+1)%r.length],p=Math.hypot(h[0]-c[0],h[1]-c[1]);if(p<.3)continue;let u=[(h[0]-c[0])/p,(h[1]-c[1])/p],b=[-u[1]*s,u[0]*s],_=(e.x-c[0])*u[0]+(e.z-c[1])*u[1];if(_<0||_>p)continue;let v=o.rooms.some(E=>E.id!==i.id&&E.points.some((H,A)=>{let C=E.points[(A+1)%E.points.length],S=Math.abs((H[0]-c[0])*b[0]+(H[1]-c[1])*b[1]),T=Math.abs((C[0]-c[0])*b[0]+(C[1]-c[1])*b[1]);return S<.02&&T<.02}))?a:0,k=(e.x-c[0])*b[0]+(e.z-c[1])*b[1]-v,w=Math.atan2(-b[0],b[1])*180/Math.PI,g=E=>Math.abs((e.rotation-E+540)%360-180),x=[{rotation:w,extent:e.d/2},{rotation:w+90,extent:e.w/2},{rotation:w-90,extent:e.w/2}].reduce((E,H)=>g(H.rotation)<g(E.rotation)?H:E);if(g(x.rotation)>50)continue;let I=k-x.extent;Math.abs(I)>n||l&&Math.abs(I)>=Math.abs(l.gap)||(l={x:xp(e.x-b[0]*I),z:xp(e.z-b[1]*I),rotation:(Math.round(x.rotation)%360+360)%360,gap:I})}return l?{x:l.x,z:l.z,rotation:l.rotation}:null}function r_(o){return{a:o.a,b:o.b,u:o.u,n:o.n,length:o.length,rightward:!0}}var Ra={walls(o,e,t){let n=o.floors.find(r=>r.id===e),i=n?.rooms.find(r=>r.id===t);return!n||!i||i.points.length<3?[]:i.points.map((r,s)=>{let a=op(i,s),l=kp(n,i.id,a.a,a.b),d=[...rp(a,n,i).map(c=>[c.s0,c.s1]),...ip(a,n).filter(c=>c.y0<.05).map(c=>[c.s0,c.s1])];return{roomId:i.id,edge:s,a:a.a,b:a.b,u:a.u,n:a.n,length:a.length,shared:l,thickness:l?o.settings.wall_interior:o.settings.wall_exterior,taken:d}})},onWall(o,e,t){return ya(r_(o),e,t)},freeSpot(o,e,t=.1){let n=r=>r>=t&&r+e<=o.length-t&&!o.taken.some(([s,a])=>r<a+.05&&r+e>s-.05),i=o.length/2-e/2;for(let r=0;r<=o.length;r+=.05){if(n(i-r))return Math.round((i-r)*100)/100;if(n(i+r))return Math.round((i+r)*100)/100}return null},nodeAt(o,e,t){let n=o.floors.find(a=>a.id===e),i=n?.outdoor.find(a=>a.id===t);if(!n||!i)return()=>null;let r=ir(o,n,i),s=i.pool??{};return a=>{let{kind:l,id:d,port:c}=an(a),h=l==="joint"?(s.joints??[]).find(u=>u.id===d):void 0;if(h)return Io(h,c);let p=l==="port"?(s.ports??[]).find(u=>u.id===d):void 0;return p?r(a)??{x:p.x,y:.02,z:p.z}:r(a)}},connect(o,e,t,n,i,r){let s=o.floors.find(l=>l.id===e),a=s?.outdoor.find(l=>l.id===t);return!s||!a?{pipes:[],joints:[]}:up({...n,floorId:e},Ra.nodeAt(o,e,t),a.pool?.joints??[],i,r)}};var lr=30,s_=10,a_=600,Sp={alert:3,doorbell:2,trigger:1.5,motion:1,appliance:0},l_={alert:0,doorbell:2e4,trigger:3e4,motion:12e4,appliance:6e4},d_=2e4,c_=3*6e4,Fa=new Set(["unavailable","unknown",""]),h_="homestudio.director";function Ha(){try{return localStorage.getItem(h_)==="1"}catch{return!1}}function Ip(o){return!!o&&!!(o.doorbell||o.motion&&o.motion!=="off"||o.appliances||o.alerts||(o.triggers??[]).some(e=>e.entity))}var u_=/(doorbell|klingel|visitor|besucher|\bding\b|deurbel|sonnette|campanello)/;function Ep(o,e){return e?o.states[e]?[e]:[]:Object.keys(o.states).filter(t=>{let n=o.states[t];if(t.startsWith("event."))return n.attributes.device_class==="doorbell";if(!t.startsWith("binary_sensor."))return!1;let i=`${t} ${String(n.attributes.friendly_name??"")}`.toLowerCase().replace(/[_.-]/g," ");return u_.test(i)}).sort()}function Ca(o,e,t=Date.now()){if(!o||!e||Fa.has(e.state)||o.state===e.state)return!1;if(e.entity_id.startsWith("event.")){let n=Date.parse(e.state);return Number.isFinite(n)&&t-n<3e4}return o.state==="off"&&e.state==="on"}var Mp=new Set(["on","open","opening","unlocked","unlocking","detected","home","playing","triggered"]);function Pp(o,e,t=Date.now()){return!o||!e||Fa.has(e.state)||o.state===e.state?!1:e.entity_id.startsWith("event.")?Ca(o,e,t):Fa.has(o.state)?!1:Mp.has(e.state)&&!Mp.has(o.state)}function Tp(o,e,t,n){if(n)return n;let i=o.entities??{},r=i[e]?.device_id,s=t.filter(c=>c.startsWith("camera.")),a=r?s.find(c=>i[c]?.device_id===r):void 0;if(a)return a;let l=c=>Ce(o,c),d=l(e);return d&&s.find(c=>l(c)===d)||null}var Eo=class{seen=new Map;runs=new Map;shown=new Map;touchedAt=-1/0;current=null;edge(e,t,n){let i=this.seen.has(e),r=this.seen.get(e);return this.seen.set(e,t),i&&r!==t&&n(r,t)}stopped(e,t,n){let i=this.runs.get(e);return t?(i?.run||this.runs.set(e,{run:!0,since:n,ran:!0}),!1):!i||i.run?(this.runs.set(e,{run:!1,since:n,ran:!!i?.run}),!1):i.ran&&n-i.since>=c_?(i.ran=!1,!0):!1}resting(){for(let e of this.runs.values())if(!e.run&&e.ran)return!0;return!1}touch(e){this.touchedAt=e,this.current&&(this.current.touched=!0)}offer(e,t,n=lr){let i=this.shown.get(e.key);if(i!==void 0&&t-i<l_[e.kind]||!(e.kind==="alert"||e.kind==="doorbell")&&t-this.touchedAt<d_)return!1;let s=this.current;if(s&&t<s.until&&Sp[s.shot.kind]>Sp[e.kind])return!1;let a=Math.min(a_,Math.max(s_,n))*(e.kind==="doorbell"?2:1)*1e3;return this.current={shot:e,since:t,until:t+a,touched:!1},this.shown.set(e.key,t),!0}due(e){let t=this.current;return!t||e<t.until?null:(this.current=null,{shot:t.shot,back:!t.touched})}clear(){this.current=null}};var $e=Math.PI/180,dr=-.833;function p_(o,e,t){let n=(o/864e5+24405875e-1-2451545)/36525,i=((280.46646+n*(36000.76983+n*3032e-7))%360+360)%360,r=357.52911+n*(35999.05029-1537e-7*n),s=.016708634-n*(42037e-9+1267e-10*n),a=Math.sin(r*$e)*(1.914602-n*(.004817+14e-6*n))+Math.sin(2*r*$e)*(.019993-101e-6*n)+Math.sin(3*r*$e)*289e-6,l=125.04-1934.136*n,d=i+a-.00569-.00478*Math.sin(l*$e),h=23+(26+(21.448-n*(46.815+n*(59e-5-n*.001813)))/60)/60+.00256*Math.cos(l*$e),p=Math.asin(Math.sin(h*$e)*Math.sin(d*$e)),u=Math.tan(h/2*$e)**2,b=4*(u*Math.sin(2*i*$e)-2*s*Math.sin(r*$e)+4*s*u*Math.sin(r*$e)*Math.cos(2*i*$e)-.5*u*u*Math.sin(4*i*$e)-1.25*s*s*Math.sin(2*r*$e))/$e,_=new Date(o),k=(((_.getUTCHours()*60+_.getUTCMinutes()+_.getUTCSeconds()/60+b+4*t)%1440+1440)%1440/4-180)*$e,w=e*$e,g=Math.sin(w)*Math.sin(p)+Math.cos(w)*Math.cos(p)*Math.cos(k),$=90-Math.acos(Math.min(1,Math.max(-1,g)))/$e;return{azimuth:(Math.atan2(Math.sin(k),Math.cos(k)*Math.sin(w)-Math.tan(p)*Math.cos(w))/$e+180+360)%360,elevation:$}}function zp(o,e,t){let n=new Date(o);n.setHours(0,0,0,0);let i=n.getTime(),r=10*6e4,s=h=>({...p_(h,e,t),t:h}),a=[],l=null,d=null,c=s(i);for(let h=i+r;h<=i+24*36e5;h+=r){let p=s(h),u=p.elevation>dr,b=c.elevation>dr;if(u!==b){let _=c.t,m=p.t;for(let k=0;k<12;k++){let w=(_+m)/2;s(w).elevation>dr===b?_=w:m=w}let v=s(Math.round((_+m)/2));u?(l??=v,a.push(v)):(d=v,a.push(v))}u&&a.push(p),c=p}return!l&&a.length&&s(i).elevation>dr&&a.unshift(s(i)),{points:a,rise:l,set:d}}var La=Math.PI/180;function Ap(o,e,t,n){let i=o*La,r=(e-n)*La,s=t*La;return Math.sin(s)*Math.sin(i)+Math.cos(s)*Math.cos(i)*Math.cos(r)<0?null:[Math.cos(i)*Math.sin(r),Math.cos(s)*Math.sin(i)-Math.sin(s)*Math.cos(i)*Math.cos(r)]}var Rp=o=>o<0?0:o>1?1:o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2,m_={turn:1500,dive:1300,fade:600},Da=class extends ne{static properties={lat:{type:Number},lon:{type:Number}};raf=0;t0=0;dove=!1;ended=!1;constructor(){super(),this.lat=50,this.lon=10}firstUpdated(){this.t0=performance.now();let e=()=>{this.ended||(this.draw(performance.now()-this.t0),this.raf=requestAnimationFrame(e))};this.raf=requestAnimationFrame(e)}disconnectedCallback(){super.disconnectedCallback(),cancelAnimationFrame(this.raf)}skip=()=>this.finish(!0);finish(e){this.ended||(this.ended=!0,cancelAnimationFrame(this.raf),this.dove||this.dispatchEvent(new CustomEvent("flyin-dive",{detail:{fast:!0}})),this.dispatchEvent(new CustomEvent("flyin-done",{detail:{skipped:e}})))}draw(e){let t=this.renderRoot.querySelector("canvas"),n=t?.getContext("2d");if(!t||!n)return;let i=1,r=Math.round(t.clientWidth*i),s=Math.round(t.clientHeight*i);(t.width!==r||t.height!==s)&&(t.width=r,t.height=s);let{turn:a,dive:l,fade:d}=m_;if(e>a+l*.55&&!this.dove&&(this.dove=!0,this.dispatchEvent(new CustomEvent("flyin-dive",{detail:{fast:!1}}))),e>a+l+d)return this.finish(!1);n.clearRect(0,0,r,s);let c=e<a+l?0:(e-a-l)/d;n.globalAlpha=1-c,n.fillStyle="#02040a",n.fillRect(0,0,r,s);let h=Rp(e/a),p=this.lon-100*(1-h),u=this.lat*h,b=e<a?0:Rp((e-a)/l),m=Math.min(r,s)*.32*Math.pow(14,b),v=Ap(this.lat,this.lon,u,p),k=r/2-(v?v[0]*m*b:0),w=s/2+(v?v[1]*m*b:0);if(m<Math.max(r,s)){let $=n.createRadialGradient(k,w,m*.95,k,w,m*1.25);$.addColorStop(0,"rgba(62,232,255,0.35)"),$.addColorStop(1,"rgba(62,232,255,0)"),n.fillStyle=$;let x=m*1.25,I=Math.max(0,k-x),E=Math.max(0,w-x);n.fillRect(I,E,Math.min(r,k+x)-I,Math.min(s,w+x)-E)}n.fillStyle="#06101f",n.beginPath(),n.arc(k,w,m,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(62,232,255,${.5*(1-b*.7)})`,n.lineWidth=Math.max(1,i);let g=$=>{let x=!1;n.beginPath();for(let[I,E]of $){let H=Ap(I,E,u,p);if(!H){x=!1;continue}let A=k+H[0]*m,C=w-H[1]*m;x?n.lineTo(A,C):n.moveTo(A,C),x=!0}n.stroke()};if(b<.8){for(let $=-75;$<=75;$+=15)g(Array.from({length:73},(x,I)=>[$,I*5-180]));for(let $=-180;$<180;$+=15)g(Array.from({length:37},(x,I)=>[I*5-90,$]))}if(v){let $=k+v[0]*m,x=w-v[1]*m,I=.5+.5*Math.sin(e/140),E=n.createLinearGradient($,x,$,x-s*.35);E.addColorStop(0,`rgba(255,95,210,${.8*h})`),E.addColorStop(1,"rgba(255,95,210,0)"),n.fillStyle=E,n.fillRect($-2*i,x-s*.35,4*i,s*.35),n.fillStyle=`rgba(255,95,210,${.9*h})`,n.beginPath(),n.arc($,x,(4+3*I)*i,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(255,95,210,${.6*h*(1-I)})`,n.beginPath(),n.arc($,x,(8+16*I)*i,0,Math.PI*2),n.stroke()}n.globalAlpha=1}render(){return f`<canvas @pointerdown=${this.skip} aria-hidden="true"></canvas>`}static styles=se`
    :host {
      position: absolute;
      inset: 0;
      z-index: 30;
      cursor: pointer;
    }
    canvas {
      width: 100%;
      height: 100%;
      display: block;
    }
  `};customElements.get("hs3d-flyin")||customElements.define("hs3d-flyin",Da);function Fp(o,e){return String(e&&o.states[e]?.attributes.unit_of_measurement||"m\xB3")}function g_(o,e){return f`<svg class="hs3d-holo-spark" viewBox="0 0 120 22" preserveAspectRatio="none" aria-hidden="true">${st`<polyline points=${Qu(o,120,22)} style=${`stroke:${e}`} />`}</svg>`}function b_(o,e,t){return(t==="m\xB3"||t==="m3")&&e<10?`${re(o,e*1e3,0)} l`:`${re(o,e,e<10?2:0)} ${t}`}var __=12e4,v_=600*1e3,Hp={person:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6m-3 7h6a2 2 0 0 1 2 2v6h-2v6H9v-6H7v-6a2 2 0 0 1 2-2"/></svg>',car:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11a2 2 0 0 1 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5a2 2 0 0 1 2-2m1.1 0h11.8l-1-3H7.1zM6.5 13a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m11 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"/></svg>',pet:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8.3 3.5a2 1.6 0 1 1 0 3.2 2 1.6 0 0 1 0-3.2m7.4 0a2 1.6 0 1 1 0 3.2 2 1.6 0 0 1 0-3.2M4.5 8a1.8 1.5 0 1 1 0 3 1.8 1.5 0 0 1 0-3m15 0a1.8 1.5 0 1 1 0 3 1.8 1.5 0 0 1 0-3M12 10c2.5 0 4.6 1.9 5.3 4.3.6 2 .2 3.7-1.3 4.5-1.4.8-2.6-.2-4-.2s-2.6 1-4 .2c-1.5-.8-1.9-2.5-1.3-4.5C7.4 11.9 9.5 10 12 10"/></svg>',motion:'<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M13.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6z"/></svg>'},w_='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',y_='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/><path d="M3 3l18 18"/></svg>';function Po(o,e,t){return o.rooms.find(n=>n.points.length>=3&&K([e,t],n.points))?.id??null}function x_(o,e){let t=e.action==="more_info"?e.target:e.data?.entity_id;return typeof t=="string"&&Re(o.states[t])}function k_(o){try{return localStorage.getItem(o)==="1"}catch{return!1}}function $_(o,e){try{localStorage.setItem(o,e?"1":"0")}catch{}}function Cp(o,e){let t=s=>s&&s!=="none"?s:null,n=ct(o,{cover:t(e.cover),contact:t(e.contact),tilt:t(e.tilt)},"window"),i=t(e.window)?o.states[t(e.window)]:void 0,r=n.open;if(i&&!Q(i)){let s=i.attributes.current_position;r=typeof s=="number"?Math.min(1,Math.max(0,s/100)):i.state==="open"||i.state==="opening"?1:0}return{open:r,tilt:n.tilt,cover:n.cover??0}}function S_(o){let{card_templates:e,...t}=o;return JSON.stringify(t)}var Lp=new Set,Dp=new Set;async function M_(){let o=window.AudioContext??window.webkitAudioContext;if(!o)return;let e=new o;try{if(await Promise.race([e.resume(),new Promise(n=>setTimeout(n,300))]),e.state!=="running")return;let t=e.currentTime;for(let[n,i]of[[784,0],[523,.45]]){let r=e.createOscillator(),s=e.createGain();r.frequency.value=n,s.gain.setValueAtTime(1e-4,t+i),s.gain.exponentialRampToValueAtTime(.3,t+i+.02),s.gain.exponentialRampToValueAtTime(1e-4,t+i+.9),r.connect(s).connect(e.destination),r.start(t+i),r.stop(t+i+.95)}await new Promise(n=>setTimeout(n,1300))}finally{e.close().catch(()=>{})}}function I_(o){let e=o?.settings.label_scale;return typeof e=="number"&&Number.isFinite(e)?Math.min(2,Math.max(.5,e)):1}var Oa=18,Na=class extends ne{static properties={hass:{attribute:!1},building:{attribute:!1},planId:{attribute:!1},rooms:{attribute:!1,hasChanged:(e,t)=>(e??[]).join(",")!==(t??[]).join(",")},noSave:{attribute:!1},floorId:{attribute:!1},roomId:{attribute:!1},wallMode:{attribute:!1},explode:{type:Boolean},keepRoof:{attribute:!1},thermalMode:{attribute:!1},roofFadeStart:{attribute:!1},roofFadeRange:{attribute:!1},surroundings:{attribute:!1},plain:{attribute:!1},markerMode:{attribute:!1},pinSize:{attribute:!1},markerNames:{attribute:!1},deviceActions:{attribute:!1},heatMode:{attribute:!1},theme:{attribute:!1},themeEvening:{attribute:!1},themeNight:{attribute:!1},styleEntity:{attribute:!1},zoomStyle:{attribute:!1},zoomLate:{attribute:!1},zoomScope:{attribute:!1},_styleOverride:{state:!0},clock:{attribute:!1},_clockTick:{state:!0},accent:{attribute:!1},packs:{attribute:!1},showEnergy:{attribute:!1},flows:{attribute:!1},holograms:{attribute:!1},furnish:{type:Boolean},surfaceGrab:{attribute:!1},furnishTypes:{attribute:!1},trail:{type:Boolean},cameraWall:{attribute:!1},weather:{type:Boolean},sunFx:{attribute:!1},weatherEntityId:{attribute:!1},studioWeather:{attribute:!1},studioTransparent:{attribute:!1},studioStartFloor:{attribute:!1},_flash:{state:!0},_proHint:{state:!0},selectedFurniture:{attribute:!1},selectedSet:{attribute:!1},selectedDevice:{attribute:!1},_sky:{state:!0},quality:{attribute:!1},showStats:{type:Boolean},_stats:{state:!0},_error:{state:!0},_energy:{state:!0},_holos:{state:!0},_menuFresh:{state:!0},_rows:{state:!0},_meters:{state:!0},_holoOpen:{state:!0},_wallboxW:{state:!0},_plants:{state:!0},_holoOn:{state:!0},_flows:{state:!0},_holoShow:{state:!0},_swipe:{state:!0},_menu:{state:!0},_through:{state:!0},_camPop:{state:!0},_blend:{state:!0},_wallBig:{state:!0},_find:{state:!0},_walk:{state:!0},walkable:{attribute:!1},pivotMark:{attribute:!1},petsOn:{attribute:!1},ghostOn:{attribute:!1},_central:{state:!0},_sheet:{state:!0},_popup:{state:!0},popupValues:{state:!0},_settingsOpen:{state:!0},_note:{state:!0},_tourStop:{state:!0},_thumbsCompact:{state:!0},_armed:{state:!0},central:{attribute:!1},buttons:{attribute:!1},_thumbs:{state:!0},_cardsQuiet:{state:!0},floorThumbs:{attribute:!1},clean:{attribute:!1},cleanButton:{attribute:!1},roomLabels:{attribute:!1},floorStack:{attribute:!1},panelOpen:{attribute:!1},controlsRight:{attribute:!1},keepView:{attribute:!1},angleLock:{attribute:!1},alerts:{attribute:!1},alertJump:{attribute:!1},director:{attribute:!1},hideRoof:{attribute:!1},voice:{attribute:!1},screen:{attribute:!1},template:{attribute:!1},viewKind:{attribute:!1},voiceArea:{attribute:!1},_voice:{state:!0},_announce:{state:!0},scenes:{attribute:!1},dimmed:{attribute:!1},autoOrbit:{attribute:!1},startView:{attribute:!1},_low:{state:!0},_flyIn:{state:!0},_spotHint:{state:!0},_micProbe:{state:!0},_narrowStage:{state:!0},_alerts:{state:!0},_household:{state:!0},_hhFolded:{state:!0},_binInfo:{state:!0},_gangMenu:{state:!0},householdCard:{attribute:!1},_sceneFired:{state:!0},replay:{attribute:!1},_info:{state:!0},_hsHeatSelection:{state:!0},_hsHeatBusy:{state:!0},_hsHeatError:{state:!0}};infoTimer;seenSeek=0;seenT=0;replayTicked=!1;seenFocus=0;unlistenReplay=null;unwatchDiag=null;detecting=!1;syncMs=0;morph=0;clockTimer;flashTimer;cloud=0;sunPathKey="";sunPathCache=null;confirmSet=new Set;trailRows={};trailTimer;menuFreshTimer;holoTimer;holoFolded=new Set;mediaFolded=new Set;moduleFull=new Set(z_());cardPing=null;cardPingTimer;mediaGrace=new Map;mediaGraceTimer;mediaVolume=new Map;mediaIntent=new Map;scene=[];volumeSent=0;holoIds="";holoFetched=0;holoRefetch=null;shownStartView;popSeen=new Set;throughWall=!1;live=null;resizeObs=null;unsubAsk=null;voiceTimer;announceTimer;binInfoTimer;alertSrc=null;alertTimer;seenAlerts=new Set;roomFlash=null;findIndex=null;lastConsumers=[];tourToken=0;tourTimer;tintSig="";thumbTimer;thumbSig="";thumbsAt=0;popupTimer;noteTimer;lastPersons=[];armTimer;walker=null;pets=null;petsFor=null;petsLoading=!1;ghost=null;ghostLoading=!1;walkKeys=null;walkRoomPts=null;swipeSent=0;swipeFar=0;swipeTimer;viewer=null;starting=!1;shownStates=new Map;shownPacks=-1;openingLinks=null;linkedRegistry;furnitureLinks=new Map;pickups=new Map;dayEvents=[];pickupKey="";householdTimer;binHolos=[];finished=new yi;appliances=new Map;directing=new Eo;directorTimer;restTimer;directorSrc=null;directorBack=null;fridgeTimer;sensorTimer;winterTimer;moduleTimer;lastSync=0;heatValues=new Map;watched=[];pictureUrls=new Map;cameraTick=0;cameraTimer;cameraScreens=0;throughFloor=null;constructor(){super(),this.building=null,this.planId=null,this.rooms=null,this.noSave=!1,this.replay=null,this._info=null,this.floorId=null,this.roomId=null,this.wallMode="auto",this.explode=!0,this.keepRoof=!1,this.surroundings=!0,this.plain=!1,this.markerMode="important",this.pinSize="normal",this.heatMode="none",this.theme="neon",this.clock=null,this._clockTick=0,this.accent=null,this.furnish=!1,this.trail=!1,this.weather=!0,this.sunFx=!0,this.weatherEntityId=null,this._flash=!1,this._proHint=null,this.showEnergy=!0,this.flows=null,this.selectedFurniture=null,this.selectedSet=[],this.selectedDevice=null,this._sky=0,this.quality="auto",this.showStats=!1,this._stats=null,this._error=null,this._energy=null,this._holos=[],this._menuFresh=!1,this._rows=null,this._holoOpen=!0,this._wallboxW=null,this._plants=[],this._holoOn=!1,this._swipe=null,this._menu=null,this._through=null,this._wallBig=null,this._blend=.6,this._find=null,this._central=!1,this._sheet=null,this._settingsOpen=!1,this._note=null,this._tourStop=null,this._popup=null,this.popupValues={};try{this._thumbsCompact=localStorage.getItem("homestudio.thumbs_compact")==="1"}catch{this._thumbsCompact=!1}this._armed=null,this.central=!0,this.walkable=!0,this.pivotMark=!1,this.petsOn=!0,this.ghostOn=!0,this._walk=!1,this.buttons=null,this._thumbs=[],this._cardsQuiet=!1,this.floorThumbs=!0,this.clean=!1,this.cleanButton=!1,this.roomLabels=!0,this.floorStack="dim",this._low=!1,this.panelOpen=!1,this.controlsRight=!1,this.keepView=!1,this.angleLock=!1,this._narrowStage=!1,this.alerts=!0,this.alertJump=!1,this.director=!1,this.hideRoof=!1,this.voice=!1,this.screen=null,this.template=null,this.viewKind="panel",this.voiceArea=null,this._voice=null,this._micProbe=sr(),this._alerts=[],this._household=[],this._hhFolded=k_("homestudio.hhFolded"),this._binInfo=null,this._gangMenu=null,this.householdCard=!0,this.scenes=!0,this._sceneFired=null,this.dimmed=!1,this.autoOrbit=!1,this.startView=null,this.cameraWall=!1,this.holograms=null,this._flyIn=null,this._spotHint=null;try{this._flows=localStorage.getItem("homestudio.flows")==="1",this._holoShow=localStorage.getItem("homestudio.holos")!=="0"}catch{this._flows=!1,this._holoShow=!0}}connectedCallback(){super.connectedCallback(),this.listenReplay(),this.unwatchDiag=rd(e=>this.viewer?.setStats(this.showStats||e)),this.hasUpdated&&(this.observeStage(),this.viewer||this.start(),this.watchTrail()),document.addEventListener("visibilitychange",this.onVisible);try{let e=JSON.parse(localStorage.getItem(Wa)??"null");this._styleOverride=e&&(e.until===null||e.until>Date.now())&&Ht(e.style)?e:null}catch{this._styleOverride=null}this.watchAsk()}watchAsk(){let e=this.hass;this.unsubAsk||!e?.connection||!this.isConnected||(this.unsubAsk=Rr(e,t=>{this.onAsk(t)},t=>{this.onAnnounce(t)},t=>this.onReload(t),t=>this.onStyle(t),this.viewInfo()).catch(()=>Rr(e,t=>{this.onAsk(t)},t=>{this.onAnnounce(t)},t=>this.onReload(t),void 0,this.viewInfo())).catch(()=>(this.unsubAsk=null,async()=>{})))}viewInfo(){return{kind:this.viewKind,screen:this.screen,template:this.template,device:yp(),version:$t,...this.planId&&this.planId!==fe?{plan:this.planId}:{}}}unwatchAsk(){let e=this.unsubAsk;this.unsubAsk=null,e?.then(t=>t()).catch(()=>{})}keepTouch=e=>{e.stopPropagation()};onVisible=()=>{document.hidden||this.holoRefetch?.()};disconnectedCallback(){super.disconnectedCallback(),this.watchWinter(!1),document.removeEventListener("visibilitychange",this.onVisible),this.stopWalk(),this.pets?.dispose(),this.pets=null,this.petsFor=null,this.ghost?.dispose(),this.ghost=null,this.unlistenReplay?.(),this.unlistenReplay=null,this.unwatchDiag?.(),this.unwatchDiag=null,this.unwatchAsk(),clearInterval(this.clockTimer),this.clockTimer=void 0,this.resizeObs?.disconnect(),this.resizeObs=null,clearInterval(this.alertTimer),this.alertTimer=void 0,clearInterval(this.cameraTimer),this.cameraTimer=void 0,this.live=null,clearInterval(this.trailTimer),this.trailTimer=void 0,clearInterval(this.holoTimer),this.holoTimer=void 0,clearInterval(this.householdTimer),this.householdTimer=void 0,clearTimeout(this.fridgeTimer),clearTimeout(this.sensorTimer),this.sensorTimer=void 0,clearTimeout(this.directorTimer),clearTimeout(this.restTimer),clearTimeout(this.voiceTimer),this.directing.clear(),this.pickupKey="",this.holoIds="",this.tintSig="",clearTimeout(this.flashTimer),this.flashTimer=void 0,clearTimeout(this.infoTimer),this.viewer?.dispose(),this.viewer=null}firstUpdated(){this.observeStage(),this._micProbe&&gt().catch(()=>this._micProbe=!1);let e=()=>this.directing.touch(Date.now());this.addEventListener("pointerdown",e,{passive:!0}),this.addEventListener("wheel",e,{passive:!0}),this.renderRoot.addEventListener("wheel",t=>{let n=t;if(!n.target?.closest?.(".hs3d-holo"))return;let i=this.renderRoot.querySelector("canvas");i&&(n.preventDefault(),i.dispatchEvent(new WheelEvent("wheel",n)))},{passive:!1}),this.start()}observeStage(){let e=this.renderRoot.querySelector(".hs3d-stage");!e||this.resizeObs||typeof ResizeObserver!="function"||(this.resizeObs=new ResizeObserver(t=>{let n=(t[0]?.contentRect.width??1e3)<700;n!==this._narrowStage&&(this._narrowStage=n,this.scheduleThumbs())}),this.resizeObs.observe(e))}async start(){if(!(this.starting||this.viewer)){this.starting=!0;try{let e=await So();if(!this.isConnected)return;let t=this.renderRoot.querySelector(".hs3d-stage");t.addEventListener("pointerdown",i=>{this._central&&!i.target?.closest?.(".hs3d-central, .hs3d-central-btn")&&(this._central=!1),this._info&&(this._info=null)});let n=Date.now();this.viewer=e.createViewer(t,{quality:this.quality,explode:this.explode,safeFx:Ma(rr),onContextLost:()=>bp(rr,n,Date.now(),document.hidden),onThermalTap:hit=>{this._hsHeatSelection=hit;this._hsHeatError="";this._info=null;this._menu=null},onRoomTap:(i,r)=>{this._hsHeatSelection=null;this.fire("room-tap",{floorId:i,roomId:r})},onFloorTap:i=>{this._hsHeatSelection=null;this.fire("floor-tap",{floorId:i})},floorInfo:i=>i.rooms.length===1?P(this.hass,"floor_rooms_one"):P(this.hass,"floor_rooms",{n:i.rooms.length}),onBack:()=>this.fire("back",{}),onDeviceTap:(i,r,s)=>this.onDeviceTap(i,r,s),onDeviceHold:(i,r,s)=>this.onDeviceHold(i,r,s),onRoomDoubleTap:(i,r)=>this.onRoomDoubleTap(i,r),onDeviceSwipe:(i,r,s,a,l)=>this.onDeviceSwipe(i,r,s,a,l),onMorph:i=>{this.morph=i;let r=this.renderRoot.querySelector(".hs3d-zoom-bg");r&&(r.style.opacity=String(i))},onFurnitureSelect:i=>this.fire("furniture-select",{id:i}),onFurnitureMove:(i,r,s)=>this.fire("furniture-move",{id:i,x:r,z:s}),onDeviceSelect:i=>this.fire("device-select",{id:i}),onDeviceMove:(i,r,s)=>this.fire("device-move",{id:i,x:r,z:s}),onStats:i=>{this.showStats&&(this._stats=i),ad(i)},onLevel:low=>{this._low=low;this.replay?.setQuality(this.quality,low)}}),this.viewer.setStudioTransparent(this.studioTransparent===!0),this.viewer.setWallMode(this.wallMode),this.viewer.setKeepView(this.keepView),this.viewer.setAngleLock(this.angleLock),this.viewer.setStyle(this.effectiveStyle()),this.viewer.setZoomStyle(this.zoomDef()),this.viewer.setZoomLate((this.zoomLate??50)/100),this.viewer.setZoomScope(this.zoomScope==="room"?"room":"all"),this.viewer.setAccent(this.accent??null),this.viewer.setFurnishMode(this.furnish),this.viewer.setSurfaceGrab(this.surfaceGrab??null),this.viewer.setFurnishTypes(this.furnishTypes??null),this.viewer.setAnchorCallback((i,r,s,a,l,d)=>this.placeHolo(i,r,s,a,l,d)),this.viewer.setFloorStack(this.floorStack),this.viewer.setStats(this.showStats||Lr()),Ut("3d"),this.viewer.setAutoOrbit(this.autoOrbit?.06:0),this.viewer.setKeepRoof(this.keepRoof),this.viewer.setThermalMode(this.thermalMode??"normal"),this.viewer.setRoofFade(this.roofFadeStart,this.roofFadeRange),this.viewer.setHideRoof(this.roofHidden),this._low=this.viewer.low,this.viewer.setPacks([...xt()]),this.hass&&ua(this.hass,xt()).then(()=>this.syncDevices(!0)),this.shownPacks=pn(),this.building&&(this.shownStartView=JSON.stringify(this.startViewOf()),this.viewer.setStartView(this.startViewOf(),this.studioStartFloor??null),this.viewer.setBuilding(this.shownBuilding()),this.maybeFlyIn()),this.scheduleThumbs(),this.syncDevices(!0),this.syncPets(),this.syncGhost(),this.viewer.setFloor(this.floorId,!1),this.roomId&&this.viewer.selectRoom(this.roomId)}catch(e){this._error=/WebGL context/i.test(String(e))?P(this.hass,"error_webgl"):String(e)}finally{this.starting=!1}}}willUpdate(e){e.has("building")&&(Sd(this.building??null),Gh(this.building)),e.has("hass")&&this.hass&&dh(ch(this.hass))}updated(e){if(e.has("hass")&&this.live?.el&&(this.live.el.hass=this.hass),e.has("_menu")&&this._menu&&!e.get("_menu")&&(this._menuFresh=!0,clearTimeout(this.menuFreshTimer),this.menuFreshTimer=setTimeout(()=>this._menuFresh=!1,400)),e.has("_holos")){let l=this._holos.map(d=>d.kind).join(",");if(l!==this.holoShape){this.holoShape=l;for(let d of this.renderRoot.querySelectorAll(".hs3d-holo"))d.hidden=!0;for(let d of this.renderRoot.querySelectorAll(".hs3d-holo-link"))d.toggleAttribute("hidden",!0);this.viewer?.invalidate()}}(e.has("screen")||e.has("template")||e.has("viewKind")||e.has("planId"))&&this.unsubAsk&&this.hasUpdated?(this.unwatchAsk(),this.watchAsk()):e.has("hass")&&this.watchAsk(),this._central&&(e.has("roomId")&&e.get("roomId")!==void 0||e.has("floorId")&&e.get("floorId")!==void 0)&&(this._central=!1);let t=this.viewer;if(!t)return;this._through&&(e.has("roomId")||e.has("floorId"))&&(this.floorId===this.throughFloor?this.throughFloor=null:this._through=null),e.has("_through")&&!this._through&&e.get("_through")&&t.endLook(),this.shownPacks!==pn()&&(this.shownPacks=pn(),t.setPacks([...xt()]),this.hass&&ua(this.hass,xt()).then(()=>this.syncDevices(!0)),this.hass&&this.building&&t.setParked(ca(this.hass,this.building)),this.syncDevices(!0));let n=e.has("building")&&this.building?S_(this.building):this.drawnPlan,i=e.has("building")&&n===this.drawnPlan;if(this.drawnPlan=n,e.has("building")&&this.building&&!i){let l=JSON.stringify(this.startViewOf()),d=this.shownStartView!==void 0&&this.shownStartView!==l;this.shownStartView=l,t.setStartView(this.startViewOf(),this.studioStartFloor??null),t.setBuilding(this.shownBuilding()),d&&this.atStart()&&t.resetView(),this.maybeFlyIn()}else(e.has("plain")&&e.get("plain")!==void 0||e.has("rooms")&&e.get("rooms")!==void 0||e.has("surroundings")&&e.get("surroundings")!==void 0)&&this.building?(t.setBuilding(this.shownBuilding()),e.has("rooms")&&(this.syncDevices(!0),t.resetView())):e.has("hass")&&this.building&&da(this.hass,this.building)!==this.shownSig&&(t.setBuilding(this.shownBuilding()),this.syncDevices(!0));(e.has("building")||e.has("packs")||e.has("petsOn"))&&this.syncPets(),(e.has("building")||e.has("packs")||e.has("ghostOn"))&&this.syncGhost(),e.has("studioTransparent")&&t.setStudioTransparent(this.studioTransparent===!0),(e.has("startView")||e.has("studioStartFloor"))&&(t.setStartView(this.startViewOf(),this.studioStartFloor??null),(this.atStart()||this.studioStartFloor===this.floorId)&&t.resetView()),(e.has("building")||e.has("theme")||e.has("floorThumbs")||e.has("packs"))&&this.scheduleThumbs(),e.has("thermalMode")&&t.setThermalMode(this.thermalMode??"normal");let r=["building","markerMode","heatMode","flows","alerts","dimmed","thermalMode"].some(l=>e.has(l))||this.markerMode==="room"&&e.has("roomId"),s=this.replayTicked&&!!this.replay;this.replayTicked=!1,(r||e.has("hass")||s)&&this.syncDevices(r,s&&(this.trail||this.detecting)),(e.has("hass")||e.has("director"))&&this.direct(),e.has("autoOrbit")&&t.setAutoOrbit(this.autoOrbit?.06:0),(e.has("_thumbs")||e.has("_narrowStage"))&&t.setLabelInset(this._thumbs.length?this.narrowThumbs?136:184:0),(e.has("clean")||e.has("_narrowStage"))&&this.scheduleThumbs(),(e.has("floorId")||e.has("roomId"))&&(this._info=null,this._menu=null,this._swipe=null),e.has("floorId")&&t.setFloor(this.floorId),e.has("roomId")&&(this.roomId||e.get("roomId"))&&t.selectRoom(this.roomId),e.has("wallMode")&&t.setWallMode(this.wallMode),e.has("keepView")&&t.setKeepView(this.keepView),e.has("angleLock")&&t.setAngleLock(this.angleLock),e.has("explode")&&t.setExplode(this.explode),e.has("keepRoof")&&t.setKeepRoof(this.keepRoof),(e.has("roofFadeStart")||e.has("roofFadeRange"))&&t.setRoofFade(this.roofFadeStart,this.roofFadeRange),(e.has("hideRoof")||e.has("rooms"))&&t.setHideRoof(this.roofHidden),e.has("floorStack")&&t.setFloorStack(this.floorStack),["theme","themeEvening","themeNight"].some(l=>e.has(l)&&e.get(l)!==void 0)&&this._styleOverride&&this.setStyleOverride("reset",null),(e.has("theme")||e.has("themeEvening")||e.has("themeNight")||e.has("styleEntity")||e.has("_styleOverride")||e.has("building"))&&t.setStyle(this.effectiveStyle()),(e.has("zoomStyle")||e.has("building"))&&t.setZoomStyle(this.zoomDef()),e.has("zoomLate")&&t.setZoomLate((this.zoomLate??50)/100),e.has("zoomScope")&&t.setZoomScope(this.zoomScope==="room"?"room":"all"),e.has("accent")&&t.setAccent(this.accent??null),e.has("surfaceGrab")&&t.setSurfaceGrab(this.surfaceGrab??null),e.has("furnishTypes")&&t.setFurnishTypes(this.furnishTypes??null),e.has("furnish")&&(t.setFurnishMode(this.furnish),this.syncDevices(!0)),e.has("selectedFurniture")&&t.selectFurniture(this.selectedFurniture),e.has("selectedSet")&&t.selectFurnitureSet(this.selectedSet??[]),e.has("selectedDevice")&&t.setSelectedDevice(this.selectedDevice),(e.has("trail")||e.has("replay"))&&this.watchTrail(),e.has("replay")&&(this.listenReplay(),this.replay||(this._info=null)),(e.has("weather")||e.has("weatherEntityId")||e.has("studioWeather"))&&this.syncDevices(!0),e.has("quality")&&e.get("quality")!==void 0&&(t.setQuality(this.quality),this._low=t.low,this.replay?.setQuality(this.quality,t.low)),e.has("showStats")&&t.setStats(this.showStats||Lr()),e.has("building")&&(this.findIndex=null)}watchWinter(e){e&&!this.winterTimer?this.winterTimer=setInterval(()=>this.syncDevices(!1,!0),6e4):!e&&this.winterTimer&&(clearInterval(this.winterTimer),this.winterTimer=void 0)}syncDevices(e,t=!1){let n=this.viewer,i=this.conditioned();if(!n||!i||!this.hass)return;let r=this.hass;if(e||!this.openingLinks||this.linkedRegistry!==r.entities){this.openingLinks=so(r,i.floors),this.furnitureLinks=qt(r,i.floors),this.linkedRegistry=r.entities,this.findIndex=null,this.alertSrc=this.alerts?fo(r,i,this.weatherEntityId):null,this.watchHousehold(r,i),this.watched=Ia(r,i,{openings:this.openingLinks,furniture:this.furnitureLinks,heat:this.heatMode!=="none"||this.roomLabels,warnings:this.alertSrc?Us(this.alertSrc):[],weatherEntityId:this.weatherEntityId}),this.watched=[...new Set([...this.watched,...Object.values(i.settings.homestudio_heating?.entities??{}),...i.floors.flatMap(z=>z.rooms.flatMap(O=>[O.heating?.entity,...O.heating?.circuitEntities??[]].filter(J=>typeof J=="string"&&!!J)))])],this.watched=[...new Set([...this.watched,...i.floors.flatMap(z=>[...(z.thermal?.tanks??[]).flatMap(O=>[O.top,O.middle,O.bottom]),...(z.thermal?.pipes??[]).map(O=>O.entity)].filter(Boolean))])],rn()&&(this.watched=[...new Set([...this.watched,...ju(this.sceneHost(r,i))])]);let M=this.styleEntity||i.settings.style_entity;if(M&&!this.watched.includes(M)&&(this.watched=[...this.watched,M]),this.studioWeather){let z=[Ne(r,this.weatherEntityId??i.settings.weather_entity),i.settings.rain_entity,"sun.sun"].filter(O=>!!O);this.watched=[...new Set([...this.watched,...z])]}if(V("fun_winter")){let z=[Ct(i).roof_entity,Ne(r,this.weatherEntityId??i.settings.weather_entity),"sun.sun"].filter(O=>!!O);this.watched=[...new Set([...this.watched,...z])]}e=!0}let s=e||t,a=!s;if(!s){for(let M of this.watched)if(this.shownStates.get(M)!==r.states[M]&&(s=!0,!M.startsWith("sensor."))){a=!1;break}}let l=!!this.replay&&this.replay.seek!==this.seenSeek;if(this.seenSeek=this.replay?.seek??0,this.seenT=this.replay?.t??0,!s)return;if(!e&&!this.replay&&n.cameraBusy()){this.sensorTimer??=setTimeout(()=>{this.sensorTimer=void 0,this.syncDevices(!1)},mp);return}if(a&&this._low&&!this.replay){let M=pp(performance.now()-this.lastSync);if(M>0){this.sensorTimer??=setTimeout(()=>{this.sensorTimer=void 0,this.syncDevices(!1)},M);return}}this.lastSync=performance.now();let d=this.showStats?performance.now():0;this.shownStates=new Map(this.watched.map(M=>[M,r.states[M]])),this.scene=rn()?Vu(this.sceneHost(r,i)):[];let c=lu(r,i),h=Kh(r,i),p=this.furnitureMarkers(r,i,new Set(h.map(M=>M.id)),new Set(c.map(M=>M.powerEntity)));c.push(...p.consumers),this.lastConsumers=c;let u=du(r,i,c,An(i,M=>this.furnitureLinks?.get(M.id)?.power??null)),b=new Map(c.filter(M=>M.id!==M.powerEntity).map(M=>[M.id,M.power]));this.confirmSet=vn(r,i.floors);let _=this.trail?this.trailNow(r,i):[],m=V("camera_cockpit")&&!this.dimmed?this.detectionPins(r,h):[];this.detecting=m.length>0;let v=V("energy_pro"),k=new Set(V("auto_pro")?i.floors.flatMap(M=>M.furniture.filter(z=>z.type==="parking"&&z.car&&Hn(r,z)).map(z=>z.id)):[]);n.setDevices([...[...h,...p.markers,...this.lockMarkers(r,i)].map(M=>{let z=M.show==="no_power"||"energyDevice"in M&&M.energyDevice||"standby"in M&&M.standby?null:b.get(M.id)??null,O={...M,power:z,powerText:z===null?void 0:de(r,z),effect:this.dimmed?!1:M.effect},J=M.ownName&&(M.showName||this.markerNames)?M.ownName:"",D=this.cardsOn()&&(V("sound")&&this.mediaCardUp(r,M.id)||V("auto_pro")&&!!M.furnitureId&&k.has(M.furnitureId));return{...O,pin:this.showPin(O)&&!D,full:M.show==="always"||M.full===!0,caption:J}}),...(v&&(this.flows??this._flows)&&!this.dimmed&&u.grid!==null?[this.gridPin(r,i,u.grid)]:[]).filter(M=>!!M),...m,..._.map((M,z)=>({id:`trail:${z}`,floorId:M.floorId,roomId:null,x:M.x,z:M.z,y:.3+.4*_.slice(0,z).filter(O=>O.entity===M.entity).length,icon:Ou,name:U(r,M.entity),text:Qi(r,M.time),active:!1,unavailable:!1,glow:null,pin:!0})),...this.moduleMarkers(i)]);for(let M of this.scene)M.kind==="marker"&&M.card&&M.furnitureId&&!p.targets.has(M.furnitureId)&&p.targets.set(M.furnitureId,`module:${M.id}`);n.setTrail(_,this.replay?this.robotPaths(r,i):[]),n.setPickTargets(p.targets,this.openingTargets()),n.setScreens(p.screens),n.setFridgeDoors(ls(r,i.floors)),n.setAwnings(hc(r,i.floors,this.furnitureLinks)),n.setProjections(this.projectedCameras(r,i)),n.setRobots(this.robotInfos(r,i));let w=new Map;for(let M of i.settings.roof?.windows??[])w.set(M.id,Cp(r,M));n.setRoofWindows(w),n.setParked(ca(r,i));let g=new Map(i.floors.flatMap(M=>M.openings.map(z=>[z.id,z.type]))),$=new Map([...this.openingLinks].map(([M,z])=>[M,ct(r,z,g.get(M))]));n.setOpeningStates($,l);let x=this.alertSrc?$i(r,i,this.alertSrc,this.openingLinks):[],I=this.alerts&&rn()?Gu(this.sceneHost(r,i)).map(M=>({kind:M.kind,entity:M.entity,roomId:M.roomId,floorId:M.floorId,text:M.text,color:M.color,quiet:!M.roomId})):[];this.setAlerts([...x,...I]),clearTimeout(this.fridgeTimer);let E=V("household")&&!this.replay?Eh(i.floors.flatMap(M=>M.furniture),r):null;E!==null&&(this.fridgeTimer=setTimeout(()=>this.syncDevices(!0),E+500));let H=[...h,...p.markers].map(M=>`${M.id}:${M.glow?`${M.glow.level.toFixed(1)}/${M.glow.color.map(z=>z.toFixed(1)).join("/")}`:0}`).join(";")+"|"+[...$].map(([M,z])=>`${M}:${z.open}:${z.cover===null?"-":z.cover.toFixed(1)}`).join(";");if(H!==this.thumbSig){let M=this.thumbSig==="";this.thumbSig=H,M||this.scheduleThumbs(1500)}let A=i.floors.flatMap(M=>M.furniture.filter(z=>z.type==="home_battery").map(z=>({floorId:M.id,x:z.x,z:z.z})))[0]??(i.energy.battery?i.floors.flatMap(M=>M.placements.filter(z=>z.entity_id===i.energy.battery).map(z=>({floorId:M.id,x:z.x,z:z.z})))[0]:null),C=v?_u(r,i,u.solar):null,S=i.settings.roof.hologram??Qe,T=[...i.settings.roof.solar??[]].sort((M,z)=>z.rows*z.cols-M.rows*M.cols),L=i.settings.roof.strings??[],R=M=>(M.string?L.find(z=>z.id===M.string)?.inverter:null)??null,N=S.plant_floor?"all":"house",j=(M,z,O,J)=>{let D=Xt(i,M);if(!D)return null;let[Z,oe]=Jt(D,M),ce=M.u+Z/2+z,ie=M.v+oe/2+O,Me=[D.o[0]+D.eu[0]*ce+D.es[0]*ie,D.o[1]+D.eu[1]*ce+D.es[1]*ie,D.o[2]+D.eu[2]*ce+D.es[2]*ie],ue=D.wall?.floorId??(D.unbounded?i.floors.find(Ee=>Ee.elevation===Math.min(...i.floors.map(dn=>dn.elevation)))?.id??i.floors[0].id:[...i.floors].sort((Ee,dn)=>dn.elevation-Ee.elevation)[0].id);return{p:[Me[0]+D.n[0]*.05,Me[1]+D.n[1]*.05,Me[2]+D.n[2]*.05],n:[D.n[0],D.n[1],D.n[2]],floorId:ue,size:J,roof:!0,views:N}},F=[],q=[],W=u.grid!==null||u.battery!==null||u.solar!==null,ee=S.place==="free"&&Number.isFinite(S.x)&&Number.isFinite(S.z),X=v&&u.solar!==null&&!ee?T.find(M=>M.id===S.field)??T[0]:void 0,pe=X?R(X):null,ve=!!X&&!!pe&&!T.some(M=>M.id!==X.id&&R(M)===pe)&&S.right===0&&S.up===0,He=(()=>{if(!ve||!X)return 0;let M=Xt(i,X);return M?Jt(M,X)[0]/2+1.2:0})(),bt=X?j(X,S.right+He,S.up,S.size):null,Dn=this.devicePowers(r,i),_t=i.energy.solar?[i.energy.solar]:An(i,M=>this.furnitureLinks?.get(M.id)?.power??null).solar,Be=_t.map(M=>he(r.states[M])).filter(M=>M!==null),ln=(i.settings.roof.strings??[]).flatMap(M=>M.entity&&M.entity!=="none"?[M.entity]:[]),zo=Ni(Be.length?Be.reduce((M,z)=>M+z,0):null,Wi(r,i))!==(Be.length?Be.reduce((M,z)=>M+z,0):null),On=v&&u.solar!==null?zo?ln:_t:[];if(bt)F.push(bt),q.push({kind:"main",name:P(r,"holo_title"),w:null,dayIds:On,battery:null});else if(v&&W&&ee){let M=0,z=0,O=0,J=1/0,D=i.floors[0];for(let ie of i.floors){ie.rooms.length&&(J=Math.min(J,ie.elevation)),ie.rooms.length&&(!D.rooms.length||ie.elevation+ie.height>D.elevation+D.height)&&(D=ie);for(let Me of ie.rooms)for(let[ue,Ee]of Me.points)M+=ue,z+=Ee,O++}O&&(M/=O,z/=O);let Z=S.x-M,oe=S.z-z,ce=Math.hypot(Z,oe);F.push({p:[S.x,(Number.isFinite(J)?J:0)+(S.height??3),S.z],n:ce>.01?[Z/ce,0,oe/ce]:[1,0,0],floorId:D.id,size:S.size,roof:!0,views:N}),q.push({kind:"main",name:P(r,"holo_title"),w:null,dayIds:On,battery:null})}else if(v&&W&&i.floors.some(M=>M.rooms.length)){let M=-1/0,z=1/0,O=-1/0,J=0,D=i.floors[0];for(let Z of i.floors){for(let oe of Z.rooms)for(let[ce,ie]of oe.points)M=Math.max(M,ce),z=Math.min(z,ie),O=Math.max(O,ie);Z.rooms.length&&Z.elevation+Z.height>J&&(J=Z.elevation+Z.height,D=Z)}F.push({p:[M+.6,J+.4,(z+O)/2],n:[1,0,0],floorId:D.id,size:S.size,roof:!0,views:N}),q.push({kind:"main",name:P(r,"holo_title"),w:null,dayIds:On,battery:null})}if(v&&u.solar!==null){let M=new Set;for(let z of i.floors)for(let O of z.furniture.filter(J=>J.type==="inverter")){if(O.plant_card===!1||M.has(O.id))continue;M.add(O.id);let J=T.filter(ue=>R(ue)===O.id),D=(X&&O.id===pe?J.find(ue=>ue.id!==X.id):null)??J[0],Z=this.furnitureLinks?.get(O.id)?.power??null,oe=D?j(D,O.plant_right??0,O.plant_up??0,S.size*.85):null,ce=Wi(r,i,O.id);if(!oe||!Z&&ce===null)continue;let ie=z.furniture.filter(ue=>ue.type==="home_battery").sort((ue,Ee)=>Math.hypot(ue.x-O.x,ue.z-O.z)-Math.hypot(Ee.x-O.x,Ee.z-O.z))[0],Me=ie?.soc&&ie.soc!=="none"?Number(r.states[ie.soc]?.state):NaN;F.push(oe),q.push({kind:"plant",name:O.name||ke(r,O.type),w:Math.max(0,Ni(Z?he(r.states[Z]):null,ce)??0),dayIds:Z?[Z]:[],battery:ie?{soc:Number.isFinite(Me)?Me:null,w:Dn.get(ie.id)??null}:null})}}let Ao=S.device_house===!1?"floor":"all";if(v)for(let M of i.floors){for(let z of M.furniture){if(!z.holo)continue;let O=this.furnitureLinks?.get(z.id)?.power??null,J=c.find(Z=>Z.id===z.id);if(!O&&!J)continue;let D=M.elevation+ge(M,z)+z.h;F.push({p:[z.x,D+.1,z.z],n:[0,1,0],floorId:M.id,size:S.size*.7,roof:!1,views:Ao,room:Po(M,z.x,z.z)}),q.push({kind:"device",name:z.name||ke(r,z.type),w:J?.power??(O?he(r.states[O]):null),dayIds:O?[O]:[],battery:null})}for(let z of M.placements){if(!z.holo)continue;let O=yo(r,z.entity_id);if(!O)continue;let J=M.elevation+(z.y??.4)+.2;F.push({p:[z.x,J,z.z],n:[0,1,0],floorId:M.id,size:S.size*.7,roof:!1,views:Ao,room:Po(M,z.x,z.z)}),q.push({kind:"device",name:z.name||U(r,z.entity_id),w:he(r.states[O]),dayIds:[O],battery:null})}}let ze=[];if(V("sound")){let M=new Set,z=(i.settings.roof.hologram??Qe).size,O=(D,Z,oe,ce,ie,Me)=>{let ue=r.states[Z];if(!ue||B(Z)!=="media")return;if(M.has(Z)){let Ot=ze.find(wr=>wr.id===Z);Ot&&ze.push({...Ot,id:`${Z}#${ze.filter(wr=>wr.id.startsWith(`${Z}#`)).length+2}`,floorId:D.id,x:oe,z:ce,members:[Z]});return}M.add(Z);let Ee=this.ro?void 0:this.mediaGrace.get(Z),dn=[ue.attributes.media_title,ue.attributes.app_name,ue.attributes.source].find(Ot=>typeof Ot=="string"&&!!Ot.trim())??"";if(!(!Q(ue)&&(ue.state==="playing"||ue.state==="paused"&&!!dn&&this.pausedRecently(ue)||ue.state==="on"&&!!ue.attributes.source))){Ee&&Ee.until>Date.now()?(ze.push({...Ee.source,playing:!1,level:0}),F.push(Ee.anchor),q.push({...Ee.card,media:{...Ee.card.media,playing:!1}}),clearTimeout(this.mediaGraceTimer),this.mediaGraceTimer=setTimeout(()=>this.syncDevices(!0),Math.max(500,Ee.until-Date.now()+100))):Q(ue)||(this.mediaGrace.delete(Z),ze.push({id:Z,floorId:D.id,x:oe,z:ce,level:0,playing:!1,members:[]}));return}let vr=ue.state==="playing",Ye=ue.attributes,al=typeof Ye.volume_level=="number"?Math.min(1,Math.max(0,Ye.volume_level)):.5,bm=Array.isArray(Ye.group_members)?Ye.group_members.filter(Ot=>Ot!==Z):[];ze.push({id:Z,floorId:D.id,x:oe,z:ce,level:vr?.3+.7*al:0,playing:vr,members:bm});let _m=dn||P(r,"holo_media_playing"),ll={p:[oe,D.elevation+ie+.12,ce],n:[0,1,0],floorId:D.id,size:z*.7,roof:!1,views:"all",room:Po(D,oe,ce)},dl={kind:"media",name:Me,w:null,dayIds:[],battery:null,media:{id:Z,title:_m,artist:typeof Ye.media_artist=="string"?Ye.media_artist:typeof Ye.media_album_name=="string"?Ye.media_album_name:"",picture:typeof Ye.entity_picture=="string"?Ye.entity_picture:null,volume:Math.round(al*100),playing:vr}};F.push(ll),q.push(dl),this.ro||this.mediaGrace.set(Z,{until:Date.now()+45e3,card:dl,source:ze[ze.length-1],anchor:ll})},J=(D,Z)=>{for(let oe of D.furniture){if((oe.entity!=null&&oe.entity!=="none")!==Z)continue;let ce=this.furnitureLinks?.get(oe.id)?.entity;ce&&O(D,ce,oe.x,oe.z,ge(D,oe)+oe.h,oe.name||ke(r,oe.type))}};for(let D of i.floors)J(D,!0);for(let D of i.floors)for(let Z of D.placements)O(D,Z.entity_id,Z.x,Z.z,Z.y??1.1,Z.name||U(r,Z.entity_id));for(let D of i.floors)J(D,!1)}if(V("auto_pro")){let M=(i.settings.roof.hologram??Qe).size;for(let z of i.floors)for(let O of z.furniture){if(O.type!=="parking"||!O.car)continue;let J=Hn(r,O);if(!J)continue;let D=lo(r,O);if(D.soc===null&&D.range===null&&D.locked===null&&D.climateOn===null)continue;let Z=Hu(O,J),oe=ge(z,O)+(Z?.h??1.6);F.push({p:[O.x,z.elevation+oe+.25,O.z],n:[0,1,0],floorId:z.id,size:M*.7,roof:!1,views:"all"});let ce=D.entities;q.push({kind:"car",name:O.name||ke(r,J),w:null,dayIds:[],battery:null,car:{spot:O.id,soc:D.soc,range:D.range,rangeUnit:D.rangeUnit,chargingW:D.chargingW,charging:D.charging,locked:D.locked,climateOn:D.climateOn,lock:ce.lock,climate:ce.climate,charge:ce.charging&&/^(switch|input_boolean)\./.test(ce.charging)?ce.charging:null}})}}let G=this.scene.filter(M=>M.kind==="water").map(M=>({...M,level:this.dimmed?M.level*.4:M.level}));if(n.setPools(G),rn()){let M=(i.settings.roof.hologram??Qe).size;for(let z of Uu(this.sceneHost(r,i))){let O=i.floors.find(D=>D.id===z.anchor.floorId);if(!O)continue;let J=null;if(z.anchor.areaId){let D=O.outdoor.find(ie=>ie.id===z.anchor.areaId);if(!D||D.points.length<3)continue;let[Z,oe]=Ae(D.points),ce=D.type==="pool"?mn(O,D):lt(O,Z,oe);J=[Z,O.elevation+Math.max(ce,0)+(D.above?.6:1.1),oe]}else if(z.anchor.furnitureId){let D=O.furniture.find(Z=>Z.id===z.anchor.furnitureId);if(!D)continue;J=[D.x,O.elevation+ge(O,D)+D.h+.25,D.z]}J&&(F.push({p:J,n:[0,1,0],floorId:O.id,size:M*.7,roof:!1,views:"all"}),q.push({kind:"module",name:z.title,w:null,dayIds:[],battery:null,module:z}))}for(let z of this.scene){if(z.kind!=="tag")continue;let O=i.floors.find(J=>J.id===z.floorId);O&&(F.push({p:[z.at[0],O.elevation+z.at[1],z.at[2]],n:[0,1,0],floorId:O.id,size:M*.75,roof:!1,views:z.views??"all"}),q.push({kind:"bin",name:z.sub??"",w:null,dayIds:[],battery:null,bin:{lines:[{color:z.color??"#37e0ff",when:z.text,name:z.sub??"",soon:!0,out:!1}],soon:!0,icon:null},tag:!0}))}}if(V("household")){let M=(i.settings.roof.hologram??Qe).size;for(let z of _h(this.binHolos)){let O=i.floors.find(D=>D.id===z.floorId);if(!O)continue;F.push({p:[z.x,O.elevation+z.y+.04,z.z],n:[0,1,0],floorId:z.floorId,size:M*.75,roof:!1,views:"all",room:Po(O,z.x,z.z)});let J=z.lines.map(D=>({color:D.color,when:D.when,name:D.name,soon:!!D.soon&&!D.out,out:!!D.out}));q.push({kind:"bin",name:z.lines.map(D=>D.name).join(", "),w:null,dayIds:[],battery:null,bin:{lines:J,soon:J.some(D=>D.soon),icon:z.lines.length===1?z.lines[0].icon??null:null}})}}n.setSound(ze);let le=this._walk?this.walkRoomPts:null,me=F.map(M=>!this._walk||!!le&&K([M.p[0],M.p[2]],le)),Ze=q.filter((M,z)=>me[z]);n.setAnchors(F.filter((M,z)=>me[z])),JSON.stringify(Ze)!==JSON.stringify(this._holos)&&(this._holos=Ze),n.setSolarLevels(C&&!this.dimmed?bu(i,C):new Map);let nt=!v||!(this.flows??this._flows)||this.dimmed?[]:hu({building:i,consumers:c,summary:u,battery:A??null,fieldPower:C,devicePower:this.devicePowers(r,i)}).map(M=>({floorId:M.floorId,a:M.a,b:M.b,dist:M.dist,power:animatedPower(M.power,i.energy.flow_min_watts),color:vu(M.kind,u)})),Ro=this.poolPipes(i),Fo=this.scene.filter(M=>M.kind==="line"),vt=V("fun_winter")&&!this.replay;n.setRoofLights(vt&&Iu(r,i)?Ct(i).roof_color?"color":"warm":"off",Ct(i).roof_outline!==!1);let Ho=vt?Ne(r,this.weatherEntityId??i.settings.weather_entity):null,Wn=vt?zu(r,i,Ho):0;vt&&Ct(i).snow!==!1&&Tu(r,Ho).then(M=>{M&&this.viewer&&this.syncDevices(!0)}),n.setRoofSnow(Wn),n.setFirework(vt&&Ru(i)),this.watchWinter(vt),n.setFlows(this.dimmed?nt:[...nt,...Ro.flows,...Xu(Fo),...(i.energy.ventilation_flows?ventilationFlows(i.floors,r.states,this.roomId):[])]),n.setPipes(Ro.tubes),n.setThermalStates(r.states),n.setPatches([...this.scene.filter(M=>M.kind==="patch").map(M=>({floorId:M.floorId,points:M.points,y:M.y,color:M.color,opacity:this.dimmed?M.opacity*.4:M.opacity,...M.glow?{glow:!0}:{}})),...i.floors.flatMap(M=>M.rooms.flatMap(z=>{let O=i.settings.homestudio_heating,J=Bn(z.heating??{mode:O?.mode??"surface",entity:O?.entities[z.id]??null});if(J.mode==="off"||z.outdoor||this.thermalMode==="off")return[];let D=ie=>{if(!ie)return!1;let Me=r.states[ie];return ie.startsWith("climate.")?Me?.attributes.hvac_action==="heating":os(r,ie)===!0},Z=Array.from({length:J.circuitCount??1},(ie,Me)=>J.circuitEntities?.[Me]??J.entity),oe=this.thermalMode==="focus";return(J.mode==="loops"?oe&&Z.some(Boolean)||Z.some(D)?Oo(z.points,J).circuits.flatMap((ie,Me)=>oe&&Z[Me]||D(Z[Me])?ie.shapes:[]):[]:oe&&Z.some(Boolean)||Z.some(D)?[z.points]:[]).map(ie=>({floorId:M.id,points:ie,y:.025,color:bl(J.color),opacity:J.brightness*(this.dimmed?.3:J.mode==="loops"?1:.5),glow:!0}))})),...Au(i,Wn)]);let br=[],_r=ft("locate")&&Pi(i)?[...br,...Ti(r,i,new Set(br.map(M=>M.id)))]:br;n.setPersonLook(Ys(i)==="pin"?"pin":"figure"),n.setPersons([..._r,...this.moduleFigures(i)]),this.lastPersons=_r.map(M=>({id:M.id,floorId:M.floorId,roomId:M.roomId}));let fm=Bh(r,i,this.openingLinks,_r);n.setFloorInfo(new Map([...fm].map(([M,z])=>[M,this.clean&&this._narrowStage?"":Vh(r,z)]))),this.fire("status-change",{});let Co=r.states["sun.sun"]?.attributes,Lo=typeof Co?.elevation=="number"?Co.elevation:null;n.setSun(this.sunFx!==!1&&Lo!==null&&typeof Co?.azimuth=="number"?{elevation:Lo,azimuth:Co.azimuth}:null);let Do=M=>P(r,M).charAt(0).toUpperCase();n.setSunPath(this.sunFx===!1?null:this.sunPathToday(r),[Do("compass_n"),Do("compass_e"),Do("compass_s"),Do("compass_w")],Vn(r)),n.setStyle(this.effectiveStyle());let tl=this.weather&&!this.dimmed&&(this.studioWeather||V("weather")),nl=tl?Xc(r,Ne(r,this.weatherEntityId??i.settings.weather_entity),i.settings.rain_entity):null,Nn=nl?Jc(nl,this.studioWeather?["rain","snow","fog","clouds","lightning","sky"]:i.settings.weather_effects):null;this.cloud=Nn?.cloud??0,this._sky=(Lo===null?0:Math.min(1,Math.max(0,(Lo+4)/16)))*(1-.45*this.cloud);let gm=Nn?Nn.sky:(i.settings.weather_effects??["sky"]).includes("sky");n.setWeather(tl?{...Nn??{rain:0,snow:0,fog:0,cloud:0,wind:0},sky:this.skyColor(),disc:gm}:null),this.watchLightning(!!Nn?.lightning),this.applyTint();let ol=u.grid!==null||u.solar!==null||u.battery!==null||u.tariff!==null?u:null;JSON.stringify(ol)!==JSON.stringify(this._energy)&&(this._energy=ol);let il=c.some(M=>M.wallbox)?c.filter(M=>M.wallbox).reduce((M,z)=>M+z.power,0):null,rl=i.floors.flatMap(M=>M.furniture.filter(z=>z.type==="inverter")).map(M=>{let z=this.furnitureLinks?.get(M.id)?.power,O=z?he(r.states[z]):null;return O===null?null:{name:M.name||ke(r,M.type),w:Math.max(0,O)}}).filter(M=>!!M);JSON.stringify(rl)!==JSON.stringify(this._plants)&&(this._plants=rl),il!==this._wallboxW&&(this._wallboxW=il),this.watchSolarDay([...new Set(q.flatMap(M=>M.dayIds))]);let sl=V("energy_pro");this.watchMeters(sl?i.energy.gas??null:null,sl?i.energy.water??null:null),d&&(this.syncMs=this.syncMs*.8+(performance.now()-d)*.2)}listenReplay(){this.unlistenReplay?.(),this.unlistenReplay=null;let e=this.replay;!e||!this.isConnected||(this.seenT=e.t,this.seenFocus=e.focusSeq,this.unlistenReplay=e.listen(()=>{this.replay===e&&(e.focusSeq!==this.seenFocus&&(this.seenFocus=e.focusSeq,e.focus&&this.showEntity(e.focus)),!(e.t===this.seenT&&e.seek===this.seenSeek)&&(e.pulses.length&&this.viewer?.flashDevices(e.pulses),this.seenT=e.t,!(e.seek===this.seenSeek&&!this.trail&&!this.detecting&&!this._holos.length)&&(this.replayTicked=!0,this.requestUpdate())))}))}nowInput(){let e=this.hass,t=this.building;if(!e||!t||!this.openingLinks)return null;let n=new Map(this.lastPersons.map(a=>[a.id,a])),i=new Map(t.floors.flatMap(a=>ae(a).map(l=>[l.id,l.name]))),r=Object.values(e.states).filter(a=>a.entity_id.startsWith("person.")).map(a=>{let l=n.get(a.entity_id);return{name:U(e,a.entity_id),home:a.state==="home",room:l?i.get(l.roomId)??null:null,floorId:l?.floorId??null,roomId:l?.roomId??null}}),s=Object.values(e.states).find(a=>a.entity_id.startsWith("person.")&&!!e.user?.id&&a.attributes.user_id===e.user.id);return{alerts:this._alerts.map(a=>({text:At(e,t,a),entity:a.entity,floorId:a.floorId,roomId:a.roomId})),openings:this.spokenOpenings(e,t),unlocked:this.lockMarkers(e,t).filter(a=>a.active).map(a=>({name:U(e,a.id),entity:a.id,floorId:a.floorId,roomId:a.roomId})),people:r,household:this._household.map(a=>({text:a.text,entity:a.entity,hot:!!a.hot})),lights:Pt(e,t,null).map(a=>({room:a.name,count:a.lightsOn.length,on:a.lightsOn,floorId:a.floorId,roomId:a.roomId})),energy:this._energy?{consumption:this._energy.consumption,solar:this._energy.solar,grid:this._energy.grid,soc:this._energy.soc}:null,cars:this.spokenCars(e,t).map(a=>({name:a.name,present:a.present,charging:a.charging,soc:a.soc,floorId:a.floorId})),away:!!s&&s.state!=="home"}}quietCards(e){this._cardsQuiet=e}showNow(e){let t=this.building,n=e.opening&&t?this.openingSpot(t,e.opening):null;if(n){(this.floorId!==n.floorId||this.roomId)&&this.fire("floor-tap",{floorId:n.floorId}),setTimeout(()=>this.viewer?.focus(n.floorId,n.x,n.z,n.y,e.entity??null,{radius:4.6,phi:1,theta:n.theta}),120);return}if(e.entity){let i=this.floorId;if(this.showEntity(e.entity),this.findIndex?.some(r=>r.entity===e.entity)||this.floorId!==i)return}e.floorId&&this.jumpTo({kind:"now",entity:e.entity??"",floorId:e.floorId,roomId:e.roomId??null})}showEntity(e){let t=this.hass,n=this.building;if(!t||!n)return;let i=(this.findIndex??=Ji(t,n)).find(s=>s.entity===e);if(i){this.goTo(i);return}let r=Ce(t,e);for(let s of n.floors){let a=s.openings.find(h=>{let p=this.openingLinks?.get(h.id);return!!p&&[p.contact,p.tilt,p.contact2,p.tilt2,p.cover].includes(e)}),l=s.rooms.find(h=>h.points.length>=3&&(a?h.id===a.room_id:!!r&&h.area_id===r));if(!l)continue;let[d,c]=Ae(l.points);this.goTo({kind:"device",name:l.name,where:"",floorId:s.id,roomId:l.id,entity:e,icon:null,x:d,z:c,y:1});return}}now(){return this.replay?.t??Date.now()}get ro(){return!!this.replay}historyEntities(){let e=this.building,t=this.hass;if(!e||!t)return{entities:[],openings:[],furniture:[],low:this._low};let n=!this.openingLinks||this.linkedRegistry!==t.entities,i=n?so(t,e.floors):this.openingLinks,r=n?qt(t,e.floors):this.furnitureLinks,s=Us(fo(t,e,this.weatherEntityId)),a=Ia(t,e,{openings:i,furniture:r,heat:!0,warnings:s,weatherEntityId:this.weatherEntityId}),l=V("auto_pro")?e.floors.flatMap(d=>d.furniture.filter(c=>c.type==="parking").flatMap(c=>[typeof c.entity=="string"?c.entity:null,c.car?pi(t,c).tracker:null]).filter(c=>!!c&&c.startsWith("device_tracker."))):[];return{entities:a,openings:[...i],furniture:[...r],low:this._low,cars:l,energy:V("energy_pro"),auto:V("auto_pro")}}proHint(e){this._proHint=e}showInfo(e,t,n){this._menu=null,this._info={entity:e,x:t,y:n},clearTimeout(this.infoTimer),this.infoTimer=setTimeout(()=>this._info=null,4e3)}renderInfo(){let e=this._info;if(!e||!this.hass)return y;let t=this.hass,n=t.states[e.entity],i=_e(t,n),r=B(e.entity)==="light"&&n?.state==="on"&&i.endsWith("%")?`${P(t,"state_on")} \xB7 ${i}`:i,s=n?.last_changed?P(t,"tt_since",{time:Qi(t,Date.parse(n.last_changed))}):"",a=this.renderRoot.querySelector(".hs3d-stage"),l=a?.clientWidth??800,d=a?.clientHeight??600,c=Math.min(115,Math.max(0,l/2-8)),h=Math.max(c+8,Math.min(l-c-8,e.x)),p=Math.max(8,Math.min(d-8,e.y));return f`<div class="hs3d-swipe hs3d-info" style="left:${h}px;top:${p}px;${p<110?"transform:translate(-50%,12px)":""}">
      <span>${U(t,e.entity)}</span>
      <b>${s?`${r} \xB7 ${s}`:r}</b>
    </div>`}devicePowers(e,t){let n=new Map;for(let i of t.floors)for(let r of i.furniture){if(r.type!=="inverter"&&r.type!=="home_battery")continue;let s=this.furnitureLinks?.get(r.id)?.power,a=r.type==="home_battery"&&r.charge&&r.charge!=="none"?he(e.states[r.charge]):null,l=s?he(e.states[s],r.type==="home_battery"&&t.energy.battery_invert&&a===null):null;l!==null&&a!==null?l=Math.max(0,l)-Math.max(0,a):l===null&&a!==null&&(l=-Math.max(0,a)),l!==null&&n.set(r.id,l)}return n}detectionPins(e,t){let n=[],i=new Set(this.building?.floors.flatMap(s=>s.placements.filter(a=>a.detect_pins===!1).map(a=>a.entity_id))??[]),r=new Set(this.building?.floors.flatMap(s=>s.placements.filter(a=>a.detect_popup).map(a=>a.entity_id))??[]);for(let s of t){if(r.has(s.id)&&s.model?.startsWith("camera")&&this.popOnDetection(e,s.id),!s.model?.startsWith("camera")||i.has(s.id))continue;let a=this.now(),l=je(e,s.id).filter(b=>{let _=e.states[b];return _?_.state==="on"?!0:_.state==="off"&&!!_.last_changed&&a-Date.parse(_.last_changed)<__:!1}),d=new Map;for(let b of l){let _=go(e,b);d.has(_)||d.set(_,b)}d.size>1&&d.delete("motion");let c=(s.rotation??0)*Math.PI/180,h=[-Math.sin(c),Math.cos(c)],p=s.model==="camera_ceiling",u=0;for(let[b,_]of d){let m=e.states[_],v=m?.last_changed?Qi(e,Date.parse(m.last_changed)):"";n.push({id:`detect:${_}`,floorId:s.floorId,roomId:s.roomId,x:s.x+(p?0:h[0]*1.1),z:s.z+(p?0:h[1]*1.1),y:1.4+.4*u++,icon:Hp[b]??Hp.motion,name:U(e,_),text:`${P(e,`detect_${b}`)}${v?` \xB7 ${v}`:""}`,active:!0,unavailable:!1,glow:null,pin:!0})}}return n}gridPin(e,t,n){let i=Oi(t);if(!i)return null;let r=Math.abs(n)<5,s=t.settings.outage_entity;return s&&vi(e.states[s])?{id:"grid",floorId:i.floorId,roomId:null,x:i.end[0],z:i.end[1],y:.9+i.height,icon:y_,name:P(e,"holo_grid"),text:P(e,"power_outage"),active:!0,unavailable:!1,glow:null,pin:!0}:{id:"grid",floorId:i.floorId,roomId:null,x:i.end[0],z:i.end[1],y:.9+i.height,icon:w_,name:P(e,"holo_grid"),text:r?de(e,0):`${P(e,n<0?"energy_grid_export":"energy_grid_import")} ${de(e,Math.abs(n))}`,active:!r,unavailable:!1,glow:null,pin:!0}}meterKey="";meterTimer;watchMeters(e,t){let n=[e,t].filter(s=>!!s),i=this.replay?"":n.join(",");if(i===this.meterKey)return;if(this.meterKey=i,clearInterval(this.meterTimer),this.meterTimer=void 0,!i){this._meters=null;return}let r=async()=>{if(!this.hass||document.hidden)return;let s=await su(this.hass,n);this.meterKey===i&&s&&(this._meters={gas:e?s.get(e)??null:null,water:t?s.get(t)??null:null})};r(),this.meterTimer=setInterval(()=>{r()},3e5)}poolPipes(e){let t=[],n=[],i=new Map(this.scene.filter(r=>r.kind==="pipeflow").map(r=>[r.areaId,r.flows]));for(let{floor:r,area:s}of dp(e.floors)){let a=s.pool;if(!a.pipes?.length&&!a.joints?.length)continue;let l=a.ports??[],d=new Map(Object.entries(i.get(s.id)??{})),c=ir(e,r,s),h=(p,u)=>$a(p,u,s,r);t.push(...cp(a.pipes??[],d,c,h));for(let p of l){if(p.kind!=="inlet")continue;let u=c(`port:${p.id}`),b=u&&Sa(s,[u.x,u.z]);if(!u||!b)continue;let _=(a.pipes??[]).find(v=>v.to===`port:${p.id}`),m=_?d.get(_.id):void 0;n.push({floorId:r.id,points:[[u.x+b[0]*.03,u.y,u.z+b[1]*.03],[u.x-b[0]*.09,u.y,u.z-b[1]*.09]],radius:.035,water:m?.active?m.color:null,fittings:[]})}for(let p of a.joints??[]){if(p.kind!=="wall"&&p.kind!=="floor")continue;let u=c(`joint:${p.id}:inside`),b=c(`joint:${p.id}:outside`),_=p.kind==="floor"?.03:u.y;n.push({floorId:r.id,points:[[u.x,_,u.z],[b.x,b.y,b.z]],radius:.05,water:null,fittings:[]})}for(let p of a.pipes??[]){let u=$a(Mo(p,c),p,s,r);if(u.length<2)continue;let b=d.get(p.id),_=[],m=nr(u);for(let[v,k]of[[p.from,.04],[p.to,m-.04]]){let w=v.startsWith("dev:")||v.startsWith("joint:")?or(u,k):null;w&&_.push({kind:"sleeve",p:w.p,dir:w.dir})}for(let v of p.fittings??[]){let k=or(u,v.at);k&&_.push({kind:v.kind,p:k.p,dir:k.dir,open:v.open!==!1})}n.push({floorId:p.floor_id,points:u,radius:.025,water:b?.active?b.color??ka:null,fittings:_})}}return{flows:t,tubes:n}}watchSolarDay(e){let t=this.replay;if(t){clearInterval(this.holoTimer),this.holoTimer=void 0;let r=`tt|${e.join(",")}|${Math.floor(t.t/3e5)}`;if(r===this.holoIds)return;this.holoIds=r,this._rows=e.length?t.stats(e,new Date(t.t).setHours(0,0,0,0),t.t+1):null;return}let n=e.join(",");if(n===this.holoIds)return;if(this.holoIds=n,clearInterval(this.holoTimer),this.holoTimer=void 0,!e.length){this._rows=null;return}let i=async()=>{if(!this.hass||document.hidden)return;this.holoFetched=Date.now();let r=await fu(this.hass,e);this.holoIds===n&&(this._rows=r)};i(),this.holoTimer=setInterval(()=>{i()},3e5),this.holoRefetch=()=>{Date.now()-this.holoFetched>3e5&&i()}}holoShape="";holoBoxes=[];holoSizes=new Map;holoStage={w:0,h:0,at:0};placeHolo(e,t,n,i,r,s){(!this.holoBoxes.length||e<=this.holoBoxes[this.holoBoxes.length-1].i)&&(this.holoBoxes=[]);let a=this.renderRoot.querySelector(`.hs3d-holo[data-holo="${e}"]`),l=this.renderRoot.querySelector(`.hs3d-holo-link[data-holo="${e}"]`),d=this._holos[e]?.kind==="main";if(!a){d&&this._holoOn&&(this._holoOn=!1);return}d&&i!==this._holoOn&&(this._holoOn=i);let c=this._holos[e],h=(this.building?.settings.roof.hologram??Qe).device_min_w??0;c?.kind==="device"&&h>0&&(c.w??0)<h&&(i=!1);let p=!i;if(a.hidden!==p&&(a.hidden=p),l&&l.hasAttribute("hidden")!==p&&l.toggleAttribute("hidden",p),!i)return;if(c?.kind==="bin"){let R=Math.max(.6,r*.8),N=!!c.bin?.icon&&r*.8<.62;a.classList.contains("hs3d-holo-far")!==N&&(a.classList.toggle("hs3d-holo-far",N),this.holoSizes.delete(e)),N&&(R=1);let j=this.holoSizes.get(e),F=performance.now();(!j||F-j.at>2e3)&&(j={w:a.offsetWidth||90,h:a.offsetHeight||40,at:F},this.holoSizes.set(e,j));let q=j.w*R,W=j.h*R,ee=n;for(let X=0;X<6;X++){let pe=this.holoBoxes.find(ve=>t-q/2<ve.x1+3&&t+q/2>ve.x0-3&&ee-W<ve.y1+3&&ee>ve.y0-3);if(!pe)break;ee=pe.y0-4}this.holoBoxes.push({i:e,x0:t-q/2,x1:t+q/2,y0:ee-W,y1:ee}),a.style.transform=`translate(${t.toFixed(1)}px, ${ee.toFixed(1)}px) scale(${R.toFixed(3)}) translate(-50%, -100%)`,l&&!l.hasAttribute("hidden")&&l.toggleAttribute("hidden",!0);return}let u=r*.8,b=34*u,_=46*u,m=t+(s?b:-b),v=n-_,k=this.holoSizes.get(e),w=performance.now();(!k||w-k.at>2e3)&&(k={w:a.offsetWidth||184,h:a.offsetHeight||90,at:w},this.holoSizes.set(e,k));let g=k.w*u,$=k.h*u;if(w-this.holoStage.at>2e3){let R=a.parentElement;this.holoStage={w:R?.clientWidth||innerWidth,h:R?.clientHeight||innerHeight,at:w}}let x=8,I=this.holoStage.w,E=this.holoStage.h,H=s?m:m-g,A=I>g+2*x?Math.max(0,x-H)-Math.max(0,H+g-(I-x)):0;H+=A,m+=A;let C=H+g;for(let R=0;R<6;R++){let N=this.holoBoxes.find(j=>H<j.x1+4&&C>j.x0-4&&v-$<j.y1+4&&v>j.y0-4);if(!N)break;v=N.y0-6}let S=60,T=v-$<S;if(T){v=n+_+$;for(let R=0;R<6;R++){let N=this.holoBoxes.find(j=>H<j.x1+4&&C>j.x0-4&&v-$<j.y1+4&&v>j.y0-4);if(!N)break;v=N.y1+6+$}E>$+S+x&&(v=Math.min(v,E-x)),v=Math.max(v,S+$)}this.holoBoxes.push({i:e,x0:H,x1:C,y0:v-$,y1:v});let L=s||(this.building?.settings.roof.hologram??Qe).mirror!==!1;if(a.style.transform=L?`translate(${m.toFixed(1)}px, ${v.toFixed(1)}px) scale(${(s?u:-u).toFixed(3)}, ${u.toFixed(3)}) translate(0, -100%)`:`translate(${H.toFixed(1)}px, ${v.toFixed(1)}px) scale(${u.toFixed(3)}) translate(0, -100%)`,l){let R=l.firstElementChild,N=l.lastElementChild;R?.setAttribute("x1",t.toFixed(1)),R?.setAttribute("y1",n.toFixed(1)),R?.setAttribute("x2",m.toFixed(1)),R?.setAttribute("y2",(T?v-$:v).toFixed(1)),N?.setAttribute("cx",t.toFixed(1)),N?.setAttribute("cy",n.toFixed(1))}}renderHologram(){let e=this._energy,t=()=>this._holos.map((s,a)=>s.kind==="bin"?this.renderBinCard(s,a):y),n=this._holos.some(s=>s.kind==="module"||s.tag);if(!(n||V("energy_pro")||V("sound")||V("auto_pro")||V("pool")||V("household"))||!this.cardsOn())return V("household")||n?t():y;if(this.roomId&&!(this.building?.settings.roof.hologram??Qe).device_room)return this._holos.map((s,a)=>s.kind==="media"?this.renderMediaCard(s,a):s.kind==="bin"?this.renderBinCard(s,a):y);let i=this.floorId===null||(this.building?.floors.length??0)<=1,r=!!e&&(e.solar!==null||e.grid!==null||e.battery!==null)&&i;return this._holos.map((s,a)=>s.kind==="module"?this.renderModuleCard(s,a):s.kind==="bin"?this.renderBinCard(s,a):s.kind==="car"?this.renderCarCard(s,a):s.kind==="media"?this.renderMediaCard(s,a):s.kind==="device"?this.renderDeviceCard(s,a):r?this.renderHoloCard(s,a,e):y)}renderBinCard(e,t){let n=e.bin,i=n.lines.length===1?n.lines[0]:null,r=n.lines.map(s=>`${s.name}: ${s.when}`).join(", ");return f`<div class="hs3d-holo hs3d-holo-bin ${n.soon?"":"hs3d-holo-later"} ${i?.out?"hs3d-holo-out":""} ${i?"":"hs3d-holo-multi"} ${this._low?"hs3d-holo-plain":""}" data-holo=${t} hidden role="note" aria-label=${r} style="--bin:${n.lines[0].color}">
      ${n.icon?f`<span class="hs3d-holo-sym" aria-hidden="true"
            ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"
              ><path d=${n.icon==="mail"?"M3.5 6.5h17v11h-17z M3.5 7l8.5 6.5L20.5 7":"M12 21v-9 M12 12c0-4.5 3-7 8-7 0 4.5-3 7-8 7z M12 14.5c0-3.5-2.4-6-6.5-6 0 3.5 2.4 6 6.5 6z M8 21h8"} /></svg
          ></span>`:y}
      ${i?f`<div class="hs3d-holo-body"><b>${i.when}</b><span>${i.name}</span></div>`:f`<div class="hs3d-holo-body hs3d-holo-lines">
            ${n.lines.map(s=>f`<div class="hs3d-holo-line ${s.soon?"":"hs3d-holo-line-later"} ${s.out?"hs3d-holo-line-out":""}" style="--bin:${s.color}"><b>${s.when}</b><span>${s.name}</span></div>`)}
          </div>`}
    </div>`}renderCarCard(e,t){let n=this.hass,i=b=>P(n,b),r=e.car,s=!this.mediaFolded.has(r.spot),a=()=>{this.mediaFolded.has(r.spot)?this.mediaFolded.delete(r.spot):this.mediaFolded.add(r.spot),this.requestUpdate()},l=(b,_,m)=>{n.callService(b,_,{entity_id:m})},d=(b,_)=>b.startsWith("climate.")?l("climate",_?"turn_on":"turn_off",b):l("homeassistant",_?"turn_on":"turn_off",b),c=()=>{if(!r.lock)return;let b=r.lock.startsWith("lock.");if(r.locked){if(!confirm(i("car_unlock_confirm")))return;b?l("lock","unlock",r.lock):l("homeassistant","turn_off",r.lock)}else b?l("lock","lock",r.lock):l("homeassistant","turn_on",r.lock)},h=r.soc===null?"#37e0ff":r.soc>=50?"#4dff80":r.soc>=20?"#ffcc40":"#ff4d40",p=!!r.lock&&/^(lock|input_boolean|switch)\./.test(r.lock),u=!!r.climate&&/^(climate|switch|input_boolean)\./.test(r.climate);return f`<svg class="hs3d-holo-link" data-holo=${t} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo hs3d-holo-dev hs3d-holo-car ${s?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${t} hidden role="group" aria-label=${e.name}>
        <div class="hs3d-holo-sheen"></div>
        <div class="hs3d-holo-scan"></div>
        <div class="hs3d-holo-body">
          <div class="hs3d-holo-head" role="button" tabindex="0" @click=${a}>
            <span>🚗 ${e.name}</span><span class="hs3d-holo-live">${r.charging?`\u26A1 ${i("car_charging_short")}`:r.locked===null?"":r.locked?"\u{1F512}":"\u{1F513}"}</span>
          </div>
          <div class="hs3d-holo-car-main">
            <b style="color:${h}">${r.soc!==null?`${Math.round(r.soc)} %`:"\u2013"}</b>
            <span>${r.range!==null?`${re(n,r.range,0)} ${r.rangeUnit}`:""}${r.charging&&r.chargingW?` \xB7 ${de(n,r.chargingW)}`:""}</span>
          </div>
          ${r.soc!==null?f`<div class="hs3d-holo-car-bar"><i style="width:${Math.max(2,Math.min(100,r.soc))}%;background:${h}"></i></div>`:y}
          ${s&&!this.ro&&(p||u||r.charge)?f`<div class="hs3d-holo-media-controls hs3d-holo-car-controls">
                ${p?f`<button title=${r.locked?i("car_unlock_btn"):i("car_lock_btn")} @click=${c}>${r.locked?"\u{1F512}":"\u{1F513}"}</button>`:y}
                ${u?f`<button class=${r.climateOn?"hs3d-holo-on":""} title=${i("car_climate")} @click=${()=>d(r.climate,!r.climateOn)}>❄</button>`:y}
                ${r.charge?f`<button class=${r.charging?"hs3d-holo-on":""} title=${i("car_charging")} @click=${()=>d(r.charge,!r.charging)}>⚡</button>`:y}
              </div>`:y}
        </div>
      </div>`}renderModuleCard(e,t){let n=e.module,i=!this.mediaFolded.has(n.id),r=()=>{this.mediaFolded.has(n.id)?this.mediaFolded.delete(n.id):this.mediaFolded.add(n.id),this.requestUpdate()},s=m=>m?`color:${m}`:"",a=this._low||this.clientWidth<600,l=a&&!this.moduleFull.has(n.id),d=a&&[...n.rows??[],...n.cells??[],...n.chain?.items??[],...n.spark?[n.spark]:[]].some(m=>m.minor),c=()=>{this.moduleFull.has(n.id)?this.moduleFull.delete(n.id):this.moduleFull.add(n.id);try{localStorage.setItem(Wp,JSON.stringify([...this.moduleFull]))}catch{}this.requestUpdate()},h=er(n.rows,l),p=er(n.cells,l),u=n.chain?er(n.chain.items,l):[],b=n.spark&&n.spark.values.length>1&&!(l&&n.spark.minor)?n.spark:null,_=!!(n.chain||n.cells?.length||n.status);return f`<svg class="hs3d-holo-link" data-holo=${t} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo hs3d-holo-dev hs3d-holo-mod ${_?"hs3d-holo-mod-wide":""} ${this.cardPing===n.id?"hs3d-holo-ping":""} ${i?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${t} hidden role="group" aria-label=${n.title}>
        <div class="hs3d-holo-sheen"></div>
        <div class="hs3d-holo-scan"></div>
        <div class="hs3d-holo-body">
          <div class="hs3d-holo-head" role="button" tabindex="0" @click=${r}><span>${n.icon} ${n.title}</span><span class="hs3d-holo-live" style=${s(n.liveColor)}>${n.live??""}</span></div>
          ${n.status?f`<div class="hs3d-holo-status" style=${n.status.color?`--st:${n.status.color}`:""}>
                ${n.status.icon?f`<i>${n.status.icon}</i>`:y}<b>${n.status.text}</b>${n.status.since?f`<span>${n.status.since}</span>`:y}
              </div>`:y}
          ${n.main?f`<div class="hs3d-holo-car-main hs3d-holo-mod-main">
                <b style=${s(n.main.color)}>${n.main.text}</b><span>${n.main.sub??""}</span>
                ${n.main.side?f`<em style=${s(n.main.side.color)}><b>${n.main.side.text}</b>${n.main.side.sub?f`<small>${n.main.side.sub}</small>`:y}</em>`:y}
              </div>`:y}
          ${i&&u.length?f`<div class="hs3d-holo-chain">
                  ${u.map((m,v)=>f`${v?f`<s>→</s>`:y}<div><small>${m.label}</small><b style=${s(m.color)}>${m.value}</b></div>`)}
                </div>
                ${n.chain.note?f`<div class="hs3d-holo-chain-note" style=${s(n.chain.noteColor)}>${n.chain.note}</div>`:y}`:y}
          ${i?h.map(m=>f`<div class="hs3d-holo-mrow"><span>${m.label}</span><b style=${s(m.color)}>${m.value}</b>${m.at!==void 0?m.fill?f`<i class="hs3d-holo-mrow-fill"><s style="width:${m.at}%;background:${m.color??"#37e0ff"}"></s></i>`:f`<i><em style="left:${m.at}%;background:${m.color??"#37e0ff"};color:${m.color??"#37e0ff"}"></em></i>`:f`<i class="hs3d-holo-mrow-none"></i>`}</div>`):y}
          ${i&&p.length?f`<div class="hs3d-holo-cells">${p.map(m=>f`<div><small>${m.label}</small><b style=${s(m.color)}>${m.value}</b></div>`)}</div>`:y}
          ${i&&n.hint?f`<div class="hs3d-holo-hint" style=${n.hint.color?`--hint:${n.hint.color}`:""}>${n.hint.text}</div>`:y}
          ${i?(n.lines??[]).map(m=>f`<div class="hs3d-holo-mline">${m}</div>`):y}
          ${i&&b?f`${b.label?f`<div class="hs3d-holo-spark-label">${b.label}</div>`:y}${g_(b.values,b.color??"#ffb347")}`:y}
          ${i&&n.chips?.length?f`<div class="hs3d-holo-chips">
                ${n.chips.map(m=>f`<div class="hs3d-holo-mline">${m.title}</div>
                    <div class="hs3d-holo-chip-row">${m.items.map(v=>f`<button class=${v.on?"hs3d-holo-on":""} title=${v.title??""} @click=${()=>v.onTap()}>${v.label}</button>`)}</div>`)}
              </div>`:y}
          ${i&&d?f`<button class="hs3d-holo-more" @click=${c}>${P(this.hass,l?"holo_more":"holo_less")}</button>`:y}
          ${i&&!this.ro&&n.buttons?.length?f`<div class="hs3d-holo-media-controls hs3d-holo-car-controls">${n.buttons.map(m=>f`<button class=${m.on?"hs3d-holo-on":""} title=${m.title??""} @click=${()=>m.onTap()}>${m.label}</button>`)}</div>`:y}
        </div>
      </div>`}serviceFailed(e,t){let n=t&&typeof t=="object"&&"message"in t?String(t.message):String(t);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:`${e}: ${n}`},bubbles:!0,composed:!0}))}renderMediaCard(e,t){let n=this.hass,i=w=>P(n,w),r=e.media,s=!this.mediaFolded.has(r.id),a=()=>{this.mediaFolded.has(r.id)?this.mediaFolded.delete(r.id):this.mediaFolded.add(r.id),this.requestUpdate()},l=(w,g={})=>{Promise.resolve(n.callService("media_player",w,{entity_id:r.id,...g})).catch($=>this.serviceFailed(`media_player.${w}`,$))},d={down:w=>w.currentTarget.dataset.pressed=String(w.pointerId),up:w=>g=>{let $=g.currentTarget;$.dataset.pressed===String(g.pointerId)&&(delete $.dataset.pressed,g.stopPropagation(),$.dataset.acted=String(Date.now()),w())},key:w=>g=>{let $=g.currentTarget;Date.now()-Number($.dataset.acted??0)<700||($.dataset.acted=String(Date.now()),w())}},c=n.states[r.id]?.attributes.supported_features,h=w=>typeof c!="number"||(c&w)!==0,p=this.mediaIntent.get(r.id);p&&(p.playing===r.playing||Date.now()-p.at>3e4)&&this.mediaIntent.delete(r.id);let u=this.mediaIntent.get(r.id)?.playing??r.playing,b=h(16384)||h(1),_=()=>{this.mediaIntent.set(r.id,{playing:!u,at:Date.now()}),this.requestUpdate(),l(u?"media_pause":h(16384)?"media_play":"media_play_pause")},m=this.mediaVolume.get(r.id);m&&(Math.abs(m.v-r.volume)<=2||Date.now()-m.at>3e4)&&this.mediaVolume.delete(r.id);let v=this.mediaVolume.get(r.id)?.v??r.volume,k=(w,g)=>{this.mediaVolume.set(r.id,{v:w,at:Date.now()}),this.requestUpdate(),(g||Date.now()-this.volumeSent>350)&&(this.volumeSent=Date.now(),l("volume_set",{volume_level:w/100}))};return f`<svg class="hs3d-holo-link" data-holo=${t} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo hs3d-holo-dev hs3d-holo-media ${s?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${t} hidden role="group" aria-label=${e.name}>
      <div class="hs3d-holo-sheen"></div>
      <div class="hs3d-holo-scan"></div>
      <div class="hs3d-holo-body">
        <div class="hs3d-holo-head" role="button" tabindex="0" @click=${a}><span>♪ ${e.name}</span><span class="hs3d-holo-live">${u?`\u25CF ${i("holo_media_playing")}`:i("holo_media_paused")}</span></div>
        <div class="hs3d-holo-track">
          ${r.picture?f`<img class="hs3d-holo-cover" src=${r.picture} alt="" />`:f`<span class="hs3d-holo-cover hs3d-holo-cover-none">♪</span>`}
          <div class="hs3d-holo-titles"><b>${r.title}</b>${r.artist?f`<span>${r.artist}</span>`:y}</div>
        </div>
        ${s&&!this.ro?f`<div class="hs3d-holo-media-controls">
                <button aria-label=${i("previous")} ?disabled=${!h(16)} @pointerdown=${d.down} @pointerup=${d.up(()=>l("media_previous_track"))} @click=${d.key(()=>l("media_previous_track"))}>⏮</button>
                <button aria-label=${i("play_pause")} ?disabled=${u?!h(1):!b} @pointerdown=${d.down} @pointerup=${d.up(_)} @click=${d.key(_)}>${u?"\u23F8":"\u25B6"}</button>
                <button aria-label=${i("next")} ?disabled=${!h(32)} @pointerdown=${d.down} @pointerup=${d.up(()=>l("media_next_track"))} @click=${d.key(()=>l("media_next_track"))}>⏭</button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  .value=${String(v)}
                  aria-label=${i("volume")}
                  @input=${w=>k(Number(w.target.value),!1)}
                  @change=${w=>k(Number(w.target.value),!0)}
                />
                <span class="hs3d-holo-vol">${v} %</span>
              </div>`:y}
      </div>
    </div>`}renderDeviceCard(e,t){let n=this.hass,i=d=>P(n,d),r=!this.holoFolded.has(t),s=this.dayOf(e),a=s&&s.curve.length>1?oa(s.curve,s.peak):null,l=()=>{this.holoFolded.has(t)?this.holoFolded.delete(t):this.holoFolded.add(t),this.requestUpdate()};return f`<svg class="hs3d-holo-link" data-holo=${t} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo hs3d-holo-dev ${r?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${t} hidden role="button" tabindex="0" aria-label=${e.name} @click=${l}>
      <div class="hs3d-holo-sheen"></div>
      <div class="hs3d-holo-scan"></div>
      <div class="hs3d-holo-body">
        <div class="hs3d-holo-head"><span>⚡ ${e.name}</span><span class="hs3d-holo-live">${this.replay?"\u23EA":`\u25CF ${i("holo_live")}`}</span></div>
        <div class="hs3d-holo-big"><b>${de(n,e.w??0)}</b><span>${i("holo_dev_now")}</span></div>
        ${r&&s?f`<div class="hs3d-holo-sub">${i("holo_today")} <b>${re(n,s.kwh,1)} kWh</b> · ${i("holo_peak")} <b>${de(n,s.peak)}</b></div>`:y}
        ${r&&a?st`<svg class="hs3d-holo-curve" viewBox="0 0 220 44" width="156" height="30">
              <defs><linearGradient id="hs3dHoloG${t}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7fe8ff" stop-opacity=".5"/><stop offset="1" stop-color="#7fe8ff" stop-opacity="0"/></linearGradient></defs>
              <path d="${a.area}" fill="url(#hs3dHoloG${t})"/>
              <path d="${a.line}" fill="none" stroke="#a8f0ff" stroke-width="2"/>
              <circle cx="${a.endX}" cy="${a.endY}" r="3.5" fill="#fff" stroke="#7fe8ff" stroke-width="2"/>
              <line x1="0" y1="43.5" x2="220" y2="43.5" stroke="rgba(160,240,255,.35)"/>
            </svg>`:y}
      </div>
    </div>`}dayOf(e){if(!this._rows||!e.dayIds.length)return null;let t=Object.fromEntries(e.dayIds.filter(n=>this._rows[n]).map(n=>[n,this._rows[n]]));return Object.keys(t).length?mu(t,new Date(this.now())):null}renderHoloCard(e,t,n){let i=this.hass,r=m=>P(i,m),s=!this.holoFolded.has(t),a=this.dayOf(e),l=e.kind==="main",d=l&&n.grid!==null&&n.consumption!==null&&n.consumption>0?Math.round(Math.min(100,Math.max(0,(1-Math.max(0,n.grid)/n.consumption)*100))):null,c=a&&a.curve.length>1?oa(a.curve,a.peak):null,h=new Date(this.now()),p=(h.getHours()+h.getMinutes()/60)/24*220,u=()=>{this.holoFolded.has(t)?this.holoFolded.delete(t):this.holoFolded.add(t),this.requestUpdate()},b=l?n.solar??n.consumption??0:e.w??0,_=l?n.battery!==null||n.soc!==null?{soc:n.soc,w:n.battery}:null:e.battery;return f`<svg class="hs3d-holo-link" data-holo=${t} hidden aria-hidden="true"><line x1="0" y1="0" x2="0" y2="0" /><circle cx="0" cy="0" r="3" /></svg>
      <div class="hs3d-holo ${s?"":"hs3d-holo-min"} ${this._low?"hs3d-holo-plain":""}" data-holo=${t} hidden role="button" tabindex="0" aria-label=${e.name} @click=${u}>
      <div class="hs3d-holo-sheen"></div>
      <div class="hs3d-holo-scan"></div>
      <div class="hs3d-holo-body">
        <div class="hs3d-holo-head"><span>☀ ${e.name}</span><span class="hs3d-holo-live">${this.replay?"\u23EA":`\u25CF ${r("holo_live")}`}</span></div>
        <div class="hs3d-holo-big"><b>${de(i,b)}</b><span>${r(l&&n.solar===null?"holo_house_now":"holo_pv_now")}</span></div>
        ${s?f`${l&&this._plants.length>1?f`<div class="hs3d-holo-plants">${this._plants.map(m=>f`<span>${m.name}</span><b>${de(i,m.w)}</b>`)}</div>`:y}
              ${a?f`<div class="hs3d-holo-sub">${r("holo_today")} <b>${re(i,a.kwh,1)} kWh</b> · ${r("holo_peak")} <b>${de(i,a.peak)}</b></div>`:y}
              ${c?st`<svg class="hs3d-holo-curve" viewBox="0 0 220 44" width="208" height="38">
                    <defs><linearGradient id="hs3dHoloG${t}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd75a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd75a" stop-opacity="0"/></linearGradient></defs>
                    <path d="${c.area}" fill="url(#hs3dHoloG${t})"/>
                    <path d="${c.line}" fill="none" stroke="#ffe27a" stroke-width="2"/>
                    <circle cx="${c.endX}" cy="${c.endY}" r="3.5" fill="#fff" stroke="#ffd75a" stroke-width="2"/>
                    <line x1="0" y1="43.5" x2="220" y2="43.5" stroke="rgba(160,240,255,.35)"/>
                    <line x1="${p}" y1="2" x2="${p}" y2="43" stroke="rgba(160,240,255,.18)" stroke-dasharray="2 3"/>
                  </svg>`:y}
              <div class="hs3d-holo-grid">
                ${_?f`<div class="hs3d-holo-cell hs3d-holo-bat">
                      ${r("holo_battery")}<br /><b>${_.soc!==null?`${Math.round(_.soc)} %`:de(i,Math.abs(_.w??0))}</b>
                      ${_.w!==null&&Math.abs(_.w)>=5?f`<span>${_.w<0?"\u25B2":"\u25BC"} ${de(i,Math.abs(_.w))}</span>`:y}
                    </div>`:y}
                ${l&&n.grid!==null?f`<div class="hs3d-holo-cell ${n.grid<-5?"hs3d-holo-exp":"hs3d-holo-imp"}">
                      ${r("holo_grid")}<br /><b>${de(i,Math.abs(n.grid))}</b> <span>${Math.abs(n.grid)<5?"":r(n.grid<0?"energy_grid_export":"energy_grid_import")}</span>
                    </div>`:y}
                ${l&&n.consumption!==null?f`<div class="hs3d-holo-cell hs3d-holo-house">${r("holo_house")}<br /><b>${de(i,n.consumption)}</b></div>`:y}
                ${l&&this._wallboxW!==null?f`<div class="hs3d-holo-cell hs3d-holo-wb">${r("holo_wallbox")}<br /><b>${de(i,this._wallboxW)}</b></div>`:y}
              </div>
              ${l&&this._meters&&(this._meters.gas!==null||this._meters.water!==null)?f`<div class="hs3d-holo-sub hs3d-holo-meters">
                    ${this._meters.gas!==null?f`<span>🔥 ${r("holo_gas")} <b>${re(i,this._meters.gas,this._meters.gas<10?2:1)} ${Fp(i,this.building?.energy.gas)}</b></span>`:y}
                    ${this._meters.water!==null?f`<span>💧 ${r("holo_water")} <b>${b_(i,this._meters.water,Fp(i,this.building?.energy.water))}</b></span>`:y}
                    <span>${r("holo_today_short")}</span>
                  </div>`:y}
              ${d!==null?f`<div class="hs3d-holo-bar"><div style="width:${d}%"></div></div>
                    <div class="hs3d-holo-foot"><span>${r("holo_autarky")}</span><b>${d} %</b></div>`:y}`:y}
      </div>
    </div>`}setAlerts(e){let t=e.map(s=>`${s.kind}:${s.entity}`),n=this.ro?[]:e.filter((s,a)=>!this.seenAlerts.has(t[a]));this.ro||(this.seenAlerts=new Set(t)),t.join()!==this._alerts.map(s=>`${s.kind}:${s.entity}`).join()&&(this._alerts=e);let i=e.some(s=>!s.quiet);if(i&&!this.alertTimer&&!this.ro&&(this.alertTimer=setInterval(()=>!document.hidden&&this.applyTint(),this._low?200:100)),(!i||this.ro)&&this.alertTimer&&(clearInterval(this.alertTimer),this.alertTimer=void 0),!n.length)return;let r=this.directorSettings();if(r?.alerts){let s=n[0];if(this.directing.offer({kind:"alert",key:`alert:${s.kind}:${s.entity}`,entity:s.entity},Date.now(),r.hold??lr)){this.directorShow(()=>this.jumpTo(s));return}}this.alertJump&&this.jumpTo(n[0])}directorSettings(){let e=this.building?.settings.director;return this.director&&!this.ro&&V("camera_cockpit")&&Ip(e)?e:null}direct(){let e=this.directorSettings(),t=this.hass,n=this.building;if(!e||!t||!n){this.directorSrc&&(this.directing=new Eo,this.directorSrc=null,clearTimeout(this.directorTimer),clearTimeout(this.restTimer),this.directorBack=null);return}let i=Date.now(),r=e.hold??lr,s=`${JSON.stringify(e)}|${n.floors.map(d=>d.placements.length).join()}`;if(!this.directorSrc||this.directorSrc.registry!==t.entities||this.directorSrc.building!==n||this.directorSrc.sig!==s){let d=[...new Set(n.floors.flatMap(h=>h.placements.map(p=>p.entity_id)))],c=e.motion??"off";this.directorSrc={registry:t.entities,building:n,sig:s,bells:(e.doorbell?Ep(t,e.doorbell_entity):[]).map(h=>({id:h,camera:Tp(t,h,d,e.doorbell_camera)})),motion:c==="off"?[]:d.filter(h=>h.startsWith("camera.")).flatMap(h=>je(t,h).filter(p=>c==="all"||go(t,p)==="person").map(p=>({sensor:p,cam:h})))}}let a=[];for(let d of this.directorSrc.bells)this.directing.edge(d.id,t.states[d.id],(c,h)=>Ca(c,h,i))&&a.push({kind:"doorbell",key:`bell:${d.id}`,entity:d.id,camera:d.camera});for(let d of e.triggers??[])d.entity&&this.directing.edge(`trigger:${d.entity}`,t.states[d.entity],(c,h)=>Pp(c,h,i))&&a.push({kind:"trigger",key:`trigger:${d.entity}`,entity:d.entity,camera:d.camera});for(let d of this.directorSrc.motion)this.directing.edge(d.sensor,t.states[d.sensor],(c,h)=>c?.state==="off"&&h?.state==="on")&&a.push({kind:"motion",key:`cam:${d.cam}`,entity:d.sensor,camera:d.cam});if(e.appliances){for(let[d,c]of this.appliances)this.directing.stopped(`app:${d}`,c.running,i)&&a.push({kind:"appliance",key:`app:${d}`,entity:d});clearTimeout(this.restTimer),this.directing.resting()&&(this.restTimer=setTimeout(()=>this.direct(),6e4))}let l=["doorbell","trigger","motion","appliance"];a.sort((d,c)=>l.indexOf(d.kind)-l.indexOf(c.kind));for(let d of a)if(this.directing.offer(d,i,r)){this.directorShow(()=>this.directorGo(d));break}}directorShow(e){let t=this.viewer;if(!t)return;this.directorBack||(this.directorBack={floorId:this.floorId,roomId:this.roomId,view:this._through?.back??t.getView()}),t.setAutoOrbit(0),e(),clearTimeout(this.directorTimer);let n=this.directing.current;n&&(this.directorTimer=setTimeout(()=>this.directorDue(),Math.max(0,n.until-Date.now())+50))}directorGo(e){let t=this.building;if(t){if(e.camera&&t.floors.some(n=>n.placements.some(i=>i.entity_id===e.camera))){let n=e.camera;this.roomId?(this.fire("room-tap",{floorId:this.floorId,roomId:this.roomId}),setTimeout(()=>this.lookThrough(n),250)):this.lookThrough(n);return}if(e.kind==="appliance"){let n=this.appliances.get(e.key.slice(4));n&&this.goTo({kind:"device",name:"",where:"",floorId:n.floorId,roomId:null,entity:n.entity,icon:null,x:n.x,z:n.z,y:1});return}this.showEntity(e.entity)}}directorDue(){let e=this.directing.due(Date.now()),t=this.directorBack;if(e){if(!e.back||!t){this.directorBack=null;return}this._through&&(this._through=null),this.floorId!==t.floorId&&this.fire("floor-tap",{floorId:t.floorId}),t.roomId?setTimeout(()=>this.fire("room-tap",{floorId:t.floorId,roomId:t.roomId}),60):this.roomId&&t.floorId&&setTimeout(()=>this.fire("room-tap",{floorId:t.floorId,roomId:null}),60),setTimeout(()=>{this.directing.current||(this.viewer?.flyTo(t.view),this.viewer?.setAutoOrbit(this.autoOrbit?.06:0))},400),setTimeout(()=>{!this.directing.current&&this.directorBack===t&&(this.directorBack=null)},1400)}}jumpTo(e){if(!e.floorId){this.fire("floor-tap",{floorId:null});return}this.floorId!==e.floorId&&this.fire("floor-tap",{floorId:e.floorId}),e.roomId&&setTimeout(()=>this.fire("room-tap",{floorId:e.floorId,roomId:e.roomId}),60)}onRoomDoubleTap(e,t){let n=this.building,i=this.hass,r=n?.floors.find(c=>c.id===e),s=r?ae(r).find(c=>c.id===t):void 0;if(!n||!i||!r||!s||this.ro)return;let a=new Set(ye(i,s.area_id).filter(c=>B(c)==="light"));for(let c of r.placements)B(c.entity_id)==="light"&&K([c.x,c.z],s.points)&&a.add(c.entity_id);for(let c of r.furniture){let h=this.furnitureLinks.get(c.id)?.entity;h&&Jn(c.type)&&K([c.x,c.z],s.points)&&a.add(h)}let l=[...a].filter(c=>!this.confirmSet.has(c));if(!l.length)return;let d=l.some(c=>i.states[c]?.state==="on");i.callService("homeassistant",d?"turn_off":"turn_on",{entity_id:l}),this.roomFlash={roomId:t,until:performance.now()+350},this.applyTint(),setTimeout(()=>{this.roomFlash=null,this.applyTint()},380)}runScene(e){this.ro||(this.hass.callService(e.split(".")[0],"turn_on",{entity_id:e}),this._sceneFired=e,setTimeout(()=>this._sceneFired=null,600))}applyTint(){let e=this.viewer,t=this.building,n=this.hass;if(!e||!t||!n)return;let i=null;if(this.heatMode!=="none"&&this.heatMode!=="values"){let a=this.heatMode,l=xu(n,t,a);!l.size!=!this.heatValues.size&&this.requestUpdate(),this.heatValues=l,i=new Map([...l].map(([d,c])=>[d,yu(a,c)]))}let r=new Map;if(this.heatMode==="values")for(let a of t.floors)for(let l of ae(a)){let d=Ke(n,a,l,"temperature"),c=Ke(n,a,l,"humidity"),h=Ke(n,a,l,"co2"),p=[d!==null?`${re(n,St(n,d),1)} ${Ve(n)}`:null,c!==null?`${re(n,c,0)} %`:null,h!==null?`${re(n,h,0)} ppm`:null].filter(u=>!!u);p.length&&r.set(l.id,p.join(" \xB7 "))}if(e.setRoomInfo(r),this._alerts.length){i??=new Map;let a=this.ro?1:.55+.45*Math.sin(performance.now()/160);for(let l of this._alerts){if(l.quiet)continue;let d=Th(l).map(c=>c*a);if(l.roomId)i.set(l.roomId,d);else for(let c of t.floors)if(!l.floorId||c.id===l.floorId)for(let h of c.rooms)i.set(h.id,d)}}this.roomFlash&&performance.now()<this.roomFlash.until&&(i??=new Map,i.set(this.roomFlash.roomId,[.9,.95,1]));let s=i?[...i].map(([a,l])=>`${a}:${l.map(d=>d.toFixed(2)).join(",")}`).join(";"):"";s!==this.tintSig&&(this.tintSig=s,e.setRoomTint(i))}furnitureMarkers(e,t,n,i){let r=[],s=[],a=new Map,l=new Map,d=new Set(n),c=V("household"),h=[];this.binHolos=[];let p=new Map(this.scene.filter(w=>w.kind==="glow").map(w=>[w.furnitureId,w]));for(let w of t.floors)for(let g of w.furniture){let $=this.furnitureLinks.get(g.id),x=this.stateFaces(e,g);if(x.length&&a.set(g.id,{color:x[0].color,level:x[0].level,faces:x}),Jn(g.type)){let G=this.lampMarker(e,w,g,$?.entity??null);r.push(G);let le=(g.type==="lamp_fan"||Br(we(g.type)))&&g.fan&&g.fan!=="none"?g.fan:null;if(le&&!n.has(le)){n.add(le);let me=e.states[le],Ze=g.rotation*Math.PI/180,nt=Math.min(.45,g.w*.3);r.push({id:le,floorId:w.id,roomId:G.roomId,x:g.x+Math.cos(Ze)*nt,z:g.z+Math.sin(Ze)*nt,y:G.y,icon:g.icon?Je(g.icon):tn("fan"),name:U(e,le),text:me&&ui(me)>0&&typeof me.attributes.percentage=="number"?`${Math.round(me.attributes.percentage)} %`:me?_e(e,me):"",active:me?Re(me):!1,unavailable:me?Q(me):!1,glow:null,furnitureId:g.id,show:g.marker??"always",fromFurniture:!0})}continue}if(Hd.has(g.type)){let G=this.techItem(e,w,g,a,n);G&&(r.push(G),l.set(g.id,G.id));continue}if(Fd.has(g.type)){let G=this.gangItem(e,w,g,s,a,i);G&&(r.push(G),l.set(g.id,G.id));continue}let I=p.get(g.id);I&&a.set(g.id,{color:I.color,level:I.level});let E=(g.type==="plant"||Ls(g.type))&&!!g.moisture&&g.moisture!=="none";if(g.type==="waste_bin"||g.type==="mailbox"||E){let G=c?this.householdState(e,w,g):null;G?.screen&&a.set(g.id,G.screen),G?.marker&&r.push(G.marker);let le=g.type==="waste_bin"?g.bin_source:g.type==="mailbox"?g.entity:g.moisture;if(c&&typeof le=="string"&&le!=="none"&&l.set(g.id,`hh:${le}#${g.id}`),G?.item&&h.push(G.item),!E)continue}if(c){let G=Mh(g,e);G.length&&!a.has(g.id)&&a.set(g.id,{color:[1,.8,.2],level:.8,faces:[{part:"top",color:[1,.8,.2],level:.8}]});for(let le of G){let me=g.name||ke(e,g.type);h.push({icon:"wrench-outline",text:le===g.service?P(e,"hh_service",{name:me}):P(e,"hh_service2",{name:me,what:U(e,le)}),entity:le})}(g.type==="fridge"||g.type==="fridge_smart")&&ki(g,e)&&(a.set(g.id,{color:[.45,.85,1],level:1,faces:[{part:"band",color:[.45,.85,1],level:1}]}),h.push({icon:"fridge-alert-outline",text:P(e,"hh_fridge_open",{name:g.name||ke(e,g.type)}),entity:zt(g)[0]??null}))}let A=g.type==="parking"&&V("auto_pro")&&!!g.car?lo(e,g):null,C=kh(g.type),S=!!C,T=g.type==="home_battery"?g.soc:g.type==="wallbox"?g.status:g.type==="parking"&&A?g.car?.device??A.entities.soc:c&&S?g.remaining??null:null,L=T&&T!=="none"?T:null,R=g.extra&&g.extra!=="none"&&e.states[g.extra]?g.extra:null,N=R?_e(e,e.states[R]):"",j=G=>N?G?`${G} \xB7 ${N}`:N:G,F=$??(L||R?{entity:null,power:null}:void 0);if(!F)continue;let q=g.type==="home_battery"?L??F.entity??F.power:F.entity??F.power??L??R;l.set(g.id,q);let W=F.entity?e.states[F.entity]:void 0,ee=g.type==="meter"?t.energy.grid_invert&&!g.export:g.type==="home_battery"?t.energy.battery_invert&&!g.charge:!1,X=F.power?he(e.states[F.power],ee):null,pe=g.type==="home_battery"&&g.charge&&g.charge!=="none"?g.charge:g.type==="meter"&&g.export&&g.export!=="none"?g.export:null,ve=pe?he(e.states[pe]):null;ve!==null&&(X=Math.max(0,X??0)-Math.max(0,ve)),F.power&&X!==null&&!i.has(F.power)&&(i.add(F.power),s.push({id:q,powerEntity:F.power,floorId:w.id,x:g.x,z:g.z,power:Math.max(0,X),wallbox:g.type==="wallbox"||void 0}));let He=typeof g.run_w=="number"&&g.run_w>0?g.run_w:10,bt=typeof g.run_w=="number"&&g.run_w>0&&X!==null&&X<=g.run_w,Dn=!!F.entity&&/^(switch|input_boolean)\./.test(F.entity)&&X!==null,_t=(X??0)>He||!Dn&&(W?.state==="on"||W?.state==="running"||is(W)&&Re(W));S&&this.appliances.set(g.id,{floorId:w.id,x:g.x,z:g.z,entity:F.entity??F.power??g.id,running:_t});let Be=null;if(c&&S){let G=g.remaining&&g.remaining!=="none"?e.states[g.remaining]:void 0,le=Bs(G),me=_t||!F.power&&!F.entity&&(le??0)>0,Ze=zt(g),nt=vt=>Ze.some(Ho=>{let Wn=e.states[Ho];return!!Wn?.last_changed&&Date.parse(Wn.last_changed)>vt}),Ro=this.finished.update(g.id,me,nt),Fo=g.name||(F.entity?U(e,F.entity):ke(e,g.type));me?(_t||a.set(g.id,Op(C)),le!==null&&!Ks(W,F.power?X:null,He)&&(Be=P(e,"hh_left",{t:Sh(le)}),h.push({icon:"timer-outline",text:`${Fo}: ${Be}`,entity:g.remaining??F.entity}))):(Vs(W)||Vs(G)||Ro)&&(Be=P(e,"hh_done"),a.set(g.id,{color:[.35,1,.55],level:.9,faces:[{part:"top",color:[.35,1,.55],level:.9}]}),h.push({icon:"check-circle-outline",text:P(e,"hh_finished",{name:Fo}),entity:F.entity??F.power}))}if(A&&Hn(e,g)){let G=[];if(A.soc!==null){let le=A.soc>=50?[.3,1,.5]:A.soc>=20?[1,.8,.25]:[1,.3,.25];G.push({part:"band",color:le,level:A.charging?1:.6})}if(A.locked===!1&&G.push({part:"lights",color:[1,.42,.02],level:1}),A.climateOn){let le=A.entities.climate?e.states[A.entities.climate]:void 0,me=!!le&&(le.attributes.hvac_action==="cooling"||le.state==="cool");G.push({part:"cabin",color:me?[.45,.8,1]:[1,.55,.22],level:.35})}G.length&&a.set(`${g.id}:vehicle`,{color:G[0].color,level:G[0].level,faces:G})}if(g.type==="radiator"&&(W&&B(W.entity_id)==="climate"||g.heat_sensor)){let G=W&&B(W.entity_id)==="climate"?W.attributes:null;if(os(e,g.heat_sensor)??G?.hvac_action==="heating"){let me=G&&typeof G.temperature=="number"&&typeof G.current_temperature=="number"?G.temperature-G.current_temperature:1;a.set(g.id,{color:[1,.42,.1],level:Math.min(1,.45+.25*Math.max(0,me))})}else p.has(g.id)&&a.delete(g.id)}else if(g.type==="ac_unit"&&W&&B(W.entity_id)==="climate"){let G=nc(W);G&&a.set(g.id,G)}else if(C&&_t)a.set(g.id,Op(C));else if(g.type==="stove"||Nr(g.type)){let G=tc(W,_t);G>0&&a.set(g.id,{color:[1,.05,.01],level:G,faces:[{part:"burners",color:[1,.05,.01],level:G}]})}let ln=we(g.type),zo=!!ln&&!ln.light&&ln.parts.some(G=>G.glow);if(W&&zo&&V("sound")&&B(W.entity_id)==="media"&&W.state==="playing"&&!hi(g.type)){let G=typeof W.attributes.volume_level=="number"?W.attributes.volume_level:.5;a.set(g.id,{color:us(W)??[.22,.88,1],level:.5+.5*G,ring:!0,plain:!0})}if(W&&hi(g.type)&&!Nr(g.type)&&!(Qo(g.type)&&B(W.entity_id)==="cover")){let G=V("screens"),le=B(W.entity_id)==="light"?dt(W):null,me=B(W.entity_id)==="media"&&["playing","on","paused","idle"].includes(W.state),Ze=G&&B(W.entity_id)==="media"?us(W):le?le.color:Re(W)||me?[.22,.88,1]:null,nt=G&&B(W.entity_id)==="media"?W.attributes.entity_picture??null:null;Ze&&a.set(g.id,{color:Ze,level:W.state==="playing"?1:.6,picture:nt,ring:zo&&V("sound")&&W.state==="playing"})}if(W&&!x.length&&ln?.family==="towel_radiator"&&Re(W)&&a.set(g.id,{color:[1,.55,.25],level:.85,faces:[{part:"all",color:[1,.55,.25],level:.85}]}),d.has(q))continue;n.add(q);let On=F.entity?B(F.entity):null,Ao=w.rooms.find(G=>G.points.length>=3&&K([g.x,g.z],G.points)),ze=W&&fd(g.type)&&W.entity_id.startsWith("water_heater.")?E_(e,W):null;r.push({id:q,floorId:w.id,roomId:Ao?.id??null,x:g.x,z:g.z,y:T_(g)+ge(w,g),icon:g.icon?Je(g.icon):ze?Je("water-boiler"):tn(On??"switch"),name:g.name||(F.entity?U(e,F.entity):ke(e,g.type)),ownName:g.name||void 0,showName:!!g.show_name,text:j(Be??(A?this.carText(e,A,!!W&&!Yi.has(W.state.toLowerCase())):g.type==="home_battery"?this.batteryText(e,L,X):g.type==="wallbox"?this.wallboxText(e,L,X):g.type==="meter"?this.meterText(e,X):ze?ze.text:W&&!Dn?_e(e,W):bt?P(e,"pin_standby"):X!==null?de(e,Math.max(0,X)):"")),active:Be?!0:A?A.charging:ze?ze.on:W&&!Dn?Re(W):(X??0)>(typeof g.run_w=="number"&&g.run_w>0?g.run_w:5),unavailable:W?Q(W):!1,glow:null,furnitureId:g.id,energyDevice:g.type==="inverter"||g.type==="home_battery"||g.type==="wallbox"||g.type==="meter"||!!A||!!R,...bt?{standby:bt}:{},show:g.marker??(A||Be?"always":void 0),fromFurniture:!0})}let u=t.settings.household;if(u?.bin_next_only||typeof u?.bin_days=="number"){let w=vh(this.binHolos.filter(g=>!g.icon),{nextOnly:u.bin_next_only,ahead:u.bin_days});this.binHolos=this.binHolos.filter(g=>g.icon||w.has(g.id))}let b=t.settings.household?.notes,_=b&&b!=="none"?e.states[b]:void 0;if(c&&_&&!Q(_)&&_.state.trim()){let w=_.state.split(/\s*(?:\||\n|;)\s*/).map(g=>g.trim()).filter(Boolean).slice(0,8);h.unshift(...w.map(g=>({icon:"pin-outline",text:g,entity:b})))}if(c&&this.dayEvents.length){let w=h.findIndex(g=>g.icon!=="pin-outline");h.splice(w<0?h.length:w,0,...fh(this.dayEvents,new Date,e.language))}this._household=h.filter((w,g)=>h.findIndex($=>$.text===w.text)===g),this.cameraScreens=0;let m=ls(e,t.floors),v=V("screens");for(let w of t.floors)for(let g of w.furniture){if(!v||!g.pictures?.length||!hi(g.type)||g.type==="fridge_smart"&&m.get(g.id)?.right)continue;let $=g.pictures.find(E=>dc(e,E));if(!$)continue;let x=this.pictureUrl($.image),I=g.screen_bg==="white"?[.92,.94,1]:[.08,.08,.1];x&&a.set(g.id,{color:I,level:1,picture:x,plain:!0})}for(let w of t.floors)for(let g of w.furniture){if(g.type!=="neon_sign")continue;let $=this.furnitureLinks.get(g.id)?.entity??null,x=Xh(g,$?e.states[$]:void 0,!!$),I=Jh(Qh(g.sign_text),x.color,x.on,x.level,Math.max(.05,g.w)/Math.max(.05,g.h));a.set(g.id,{color:[.015,.015,.03],level:1,picture:I,plain:!0})}let k=new Map;for(let w of t.floors)for(let g of w.furniture){if(!Br(we(g.type)))continue;let $=g.fan&&g.fan!=="none"?g.fan:this.furnitureLinks.get(g.id)?.entity??null,x=$?e.states[$]:void 0,I=$?.split(".")[0];k.set(g.id,I==="fan"?ui(x):I!=="light"&&x&&Re(x)?.6:0)}this.viewer?.setSpinSpeeds(k),this.viewer?.setLiveStates(e.states,w=>this.furnitureLinks.get(w)?.entity??null);for(let w of p.values())w.top?a.set(w.furnitureId,{color:w.color,level:w.level,faces:[{part:"strata",color:w.color,top:w.top,level:w.level}]}):w.plate?a.set(w.furnitureId,{color:w.color,level:w.level,faces:[{part:"plate",color:w.color,level:w.level}]}):w.band&&a.set(w.furnitureId,{color:w.color,level:w.level,faces:[{part:"band",color:w.color,level:w.level}]});for(let w of this.scene)w.kind==="screen"&&(a.set(w.furnitureId,{color:w.color??[.06,.08,.14],level:w.level??1,picture:w.picture,plain:!0}),w.popup&&l.set(w.furnitureId,`popup:${w.popup}`));return this.watchCameras(this.cameraScreens>0||!!this._through||this.cameraWall||this.projecting),{markers:r,consumers:s,screens:a,targets:l}}watchHousehold(e,t){let n=t.floors.flatMap(d=>d.furniture).filter(d=>d.type==="waste_bin"||d.type==="mailbox"),i=(t.settings.household?.calendars??[]).filter(d=>typeof d=="string"&&d.startsWith("calendar.")),r=V("household")&&(n.length>0||i.length>0)&&!this.replay,s=r?uh(t.floors):[],a=`${s.join(",")}|${i.join(",")}`;if(!r){clearInterval(this.householdTimer),this.householdTimer=void 0,this.pickupKey="",this.dayEvents=[];return}let l=async d=>{let[c,h]=await Promise.all([s.length?ph(d,s):null,i.length?mh(d,i):null]);c&&(this.pickups=c),this.dayEvents=h??[],this.syncDevices(!0)};(a!==this.pickupKey||!this.householdTimer)&&(this.pickupKey=a,clearInterval(this.householdTimer),this.householdTimer=setInterval(()=>!document.hidden&&void l(this.hass??e),6e5),s.length||i.length?l(e):this.dayEvents=[])}gangItem(e,t,n,i,r,s){let a=eo(n),l=n.type==="wall_socket",d=[],c=0,h=0,p=null,u=!1;if(a.forEach((g,$)=>{let x=g.entity&&g.entity!=="none"?g.entity:null,I=g.power&&g.power!=="none"?g.power:null;if(!x&&!I)return;h++;let E=x?e.states[x]:void 0,H=I?he(e.states[I]):null;if(I&&H!==null&&(p=(p??0)+Math.max(0,H),s.has(I)||(s.add(I),i.push({id:x??I,powerEntity:I,floorId:t.id,x:n.x,z:n.z,power:Math.max(0,H)}))),E&&!Q(E)&&(u=!0),!(E?Re(E):(H??0)>5))return;c++;let C=E&&B(E.entity_id)==="light"?dt(E):null;if(!l){d.push({part:"gang",index:$,of:a.length,color:C?C.color:[.22,.88,1],level:.5,accent:!C});return}let S=C?C.color:[.35,1,.55];d.push({part:"gang",index:$,of:a.length,color:S,level:H!==null?Math.min(1,.55+H/1500):.8})}),d.length&&r.set(n.id,{color:d[0].color,level:d[0].level,faces:d}),!h)return null;let b=oi(n),_=b[0]??null,m=_?e.states[_]:void 0,v=t.rooms.find(g=>g.points.length>=3&&K([n.x,n.z],g.points)),k=p,w=wc(this.floorWalls(t),n,t.height,ge(t,n));return{id:`gangs:${n.id}`,floorId:t.id,roomId:v?.id??null,x:w.x,z:w.z,y:n.h+.2+w.y,icon:Je(n.icon||(l?"power-socket-de":"light-switch")),name:n.name||(b.length===1&&_?U(e,_):ke(e,n.type)),ownName:n.name||void 0,showName:!!n.show_name,text:h>1?`${c}/${h}${k!==null?` \xB7 ${de(e,k)}`:""}`:k!==null?de(e,k):m?_e(e,m):"",active:c>0,unavailable:!!_&&!u,glow:null,power:k??void 0,furnitureId:n.id,show:n.marker??void 0,fromFurniture:!0}}techItem(e,t,n,i,r){let s=x=>typeof x=="string"&&x!=="none"?x:null,a=s(n.entity),l=a?e.states[a]:void 0,d=t.rooms.find(x=>x.points.length>=3&&K([n.x,n.z],x.points)),c={floorId:t.id,roomId:d?.id??null,x:n.x,z:n.z,ownName:n.name||void 0,showName:!!n.show_name,glow:null,furnitureId:n.id,fromFurniture:!0};if(n.type==="wifi_ap"){let x=s(n.clients),I=x?e.states[x]:void 0,E=I&&Number.isFinite(Number(I.state))?Math.round(Number(I.state)):null,H=a?hs(l):I?hs(I):null;if(H!==null){let C=H?[.25,.6,1]:[1,.25,.2];i.set(n.id,{color:C,level:.85,faces:[{part:"apring",color:C,level:.85}]})}let A=a??x;return!A||r.has(A)?null:(r.add(A),{...c,id:A,y:ge(t,n)-(n.variant==="wall"?-n.h-.2:.3),icon:Je(n.icon||"access-point"),name:n.name||U(e,A),text:H===!1?P(e,"ap_offline"):E!==null?P(e,"ap_clients",{n:E}):l?_e(e,l):"",active:H===!0,unavailable:H===!1,show:n.marker??(H===!1?"always":void 0),energyDevice:E!==null})}let h=l?B(l.entity_id):null,p=s(n.power),u=p?he(e.states[p]):null,b=typeof n.run_w=="number"&&n.run_w>0?n.run_w:30,_=l?.attributes.hvac_action==="heating"||h==="switch"&&l?.state==="on"||(u??0)>b;(_||l&&!["off","unavailable","unknown"].includes(l.state))&&i.set(n.id,{color:[1,.45,.15],level:_?.9:.3,faces:[{part:"band",color:[1,.45,.15],level:_?.9:.3}]});let v=s(n.water_temp),k=v?e.states[v]:void 0,w=k&&Number.isFinite(Number(k.state))?Number(k.state):typeof l?.attributes.current_temperature=="number"?l.attributes.current_temperature:null,g=k?.attributes.unit_of_measurement??"\xB0C",$=a??v??p;return!$||r.has($)?null:(r.add($),{...c,id:$,y:ge(t,n)+n.h+.25,icon:Je(n.icon||"water-boiler"),name:n.name||(a?U(e,a):ke(e,n.type)),text:w!==null?`${re(e,Math.round(w))} ${g}${_?" \xB7 \u{1F525}":""}`:l?_e(e,l):"",active:_,unavailable:l?Q(l):!1,power:u??void 0,show:n.marker??void 0,energyDevice:w!==null})}floorWalls(e){let t=this.wallCache.get(e);if(!t){let n=this.building?.settings;t=Mt(e.rooms,{exterior:n?.wall_exterior??.24,interior:n?.wall_interior??.12},e.walls??[]).walls,this.wallCache.set(e,t)}return t}wallCache=new WeakMap;renderGangMenu(){let e=this._gangMenu,t=this.hass,n=e&&this.building?.floors.flatMap(s=>s.furniture).find(s=>s.id===e.furnitureId);if(!e||!t||!n)return y;let i=n.type==="wall_socket";return f`<div class="hs3d-menu-backdrop" @click=${()=>this._gangMenu=null}></div>
      <div class="hs3d-swipe hs3d-info hs3d-gang-menu" style="left:${e.x}px;top:${e.y}px">
        <span>${n.name||ke(t,n.type)}</span>
        ${eo(n).map((s,a)=>{let l=s.entity&&s.entity!=="none"?s.entity:null,d=l?t.states[l]:void 0,c=s.power&&s.power!=="none"?he(t.states[s.power]):null,h=`${i?"\u{1F50C}":"\u25AD"} ${a+1} \xB7 ${l?U(t,l):"\u2013"}`;return f`<button class="hs3d-chip ${d&&Re(d)?"hs3d-gang-on":""}" ?disabled=${!l||(d?Q(d):!0)}
            @click=${()=>{l&&(this.confirmSet.has(l)&&!confirm(P(t,"confirm_switch",{name:U(t,l)}))||Ai(t,l))}}>${h}${d?f` <small>${_e(t,d)}${c!==null?` \xB7 ${de(t,Math.max(0,c))}`:""}</small>`:y}</button>`})}
      </div>`}householdState(e,t,n){let i=l=>{let d=parseInt(l.slice(1),16);return[(d>>16&255)/255,(d>>8&255)/255,(d&255)/255]};if(n.type==="waste_bin"){let l=typeof n.bin_source=="string"&&n.bin_source!=="none"?n.bin_source:null;if(!l)return null;let d=Os(n,e,this.pickups,new Date,{from:this.building?.settings.household?.bin_from,until:this.building?.settings.household?.bin_until});if(!d)return null;let c=d.days===0?P(e,"bin_today"):d.days===1?P(e,"bin_tomorrow"):P(e,"bin_in_days",{n:d.days}),h=i(hh(n)[1]),p=Math.max(...h),b=p-Math.min(...h)<.12?[.92,.95,1]:h.map(w=>Math.min(1,w/Math.max(.001,p)*1.05)),_=n.name||P(e,`bin_kind_${n.bin_kind??"rest"}`),m=Ws(n,e),v=`#${b.map(w=>Math.round(w*255).toString(16).padStart(2,"0")).join("")}`,k=m?P(e,"bin_out_done"):c;return this.binHolos.push({id:n.id,floorId:t.id,x:n.x,z:n.z,y:ge(t,n)+n.h,r:Math.max(n.w,n.d)/2,name:_,color:v,when:k,soon:d.days<=1&&!m,days:d.days,out:m}),{item:d.days<=1?{icon:m?"check-circle-outline":"trash-can-outline",text:`${_}: ${k}`,entity:l,hot:d.glow&&!m}:void 0}}if(n.type!=="mailbox"){let l=Ns(n,e),d=[1,.55,.12],c=n.name||ke(e,n.type);return l?(this.binHolos.push({id:n.id,floorId:t.id,x:n.x,z:n.z,y:ge(t,n)+n.h,r:Math.max(n.w,n.d)/2,name:c,color:"#ff8c1f",when:P(e,"hh_thirsty"),soon:!0,days:-1,icon:"plant"}),{screen:{color:d,level:.9,faces:[{part:"band",color:d,level:.9}]},item:{icon:"watering-can-outline",text:P(e,"hh_plant",{name:c}),entity:n.moisture??null,hot:!0}}):null}let r=typeof n.entity=="string"&&n.entity!=="none"?n.entity:null;if(!r)return null;let s=yh(n,e),a=[1,.62,.15];return s&&this.binHolos.push({id:n.id,floorId:t.id,x:n.x,z:n.z,y:ge(t,n)+n.h,r:Math.max(n.w,n.d)/2,name:n.name||ke(e,n.type),color:"#ffb547",when:P(e,"mailbox_post"),soon:!0,days:-1,icon:"mail"}),{screen:s?{color:a,level:1,faces:[{part:"top",color:a,level:1},{part:"band",color:a,level:.8}]}:void 0,item:s?{icon:"email-alert-outline",text:n.name?`${n.name}: ${P(e,"mailbox_post")}`:P(e,"mailbox_post"),entity:r,hot:!0}:void 0}}robotPaths(e,t){let n=this.replay;if(!n)return[];let i=[];for(let r of t.floors){let s=r.rooms.filter(a=>a.points.length>=3);for(let a of r.furniture){if(!Gt(a.type))continue;let l=this.furnitureLinks?.get(a.id)?.entity??null;if(!l)continue;let d=n.robotRooms(l,co(e,l,a.room_sensor)),c=[];for(let h of d){let p=ps(e,s,h),u=p?Ae(p.points):null,b=c[c.length-1];u&&(!b||b[0]!==u[0]||b[1]!==u[1])&&c.push([u[0],u[1]])}c.length&&i.push({floorId:r.id,points:c})}}return i}trailNow(e,t){let n=this.now(),i=$o(e,t),r=this.replay?this.replay.rows(i.map(a=>a.entity),n-ko,n):this.trailRows,s=i.map(a=>{let l=e.states[a.entity];return{entity:a.entity,state:l?.state,lastChanged:l?.last_changed?Date.parse(l.last_changed):void 0}});return Du(i,Lu(r,s,n),n)}watchTrail(){if(clearInterval(this.trailTimer),this.trailTimer=void 0,this.trail&&!V("camera_cockpit")&&(this._proHint="camera_cockpit"),!this.trail||!V("camera_cockpit")||this.replay){this.trailRows={},this.syncDevices(!0);return}let e=async()=>{let t=this.hass,n=this.building;if(!t||!n||document.hidden)return;let i=$o(t,n).map(r=>r.entity);if(i.length){try{let r=await t.callWS({type:"history/history_during_period",start_time:new Date(Date.now()-ko).toISOString(),entity_ids:i,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});this.trailRows=r??{}}catch{this.trailRows={}}this.syncDevices(!0)}};e(),this.trailTimer=setInterval(()=>{e()},6e4)}projecting=!1;projectedCameras(e,t){let n=[];if(eh()){let i=new Set(t.floors.flatMap(r=>r.placements.map(s=>s.entity_id)).filter(r=>B(r)==="camera"));for(let r of i){let s=e.states[r],a=s?.attributes.entity_picture;!a||Q(s)||n.push({id:r,url:a.startsWith("data:")?a:`${a}${a.includes("?")?"&":"?"}hs3d=${this.cameraTick}`})}}return this.projecting=n.length>0,n}watchCameras(e){e&&!this.cameraTimer?this.cameraTimer=setInterval(()=>{document.hidden||(this.cameraTick++,this.syncDevices(!0),(this._through||this.cameraWall)&&this.requestUpdate())},this._low?1e4:5e3):!e&&this.cameraTimer&&(clearInterval(this.cameraTimer),this.cameraTimer=void 0)}pictureUrl(e){if(/^https?:\/\//.test(e))return e;if(e.startsWith("camera:")){let t=this.hass.states[e.slice(7)],n=t?.attributes.entity_picture;return!n||Q(t)?null:(this.cameraScreens++,n.startsWith("data:")?n:`${n}${n.includes("?")?"&":"?"}hs3d=${this.cameraTick}`)}return this.pictureUrls.has(e)?this.pictureUrls.get(e)??null:(this.pictureUrls.set(e,null),Ul(this.hass,e).then(t=>{this.pictureUrls.set(e,t),this.syncDevices(!0)},()=>{}),null)}robotObstacles(e,t){let n=new Set(["rug","worktop","table","table_round","coffee_table","chair","office_chair","stool","bar_stool","bench","desk","robot_vacuum","parking","stairwell","radiator","ac_unit","tv_wall","kitchen_wall","led_strip"]);return e.furniture.filter(i=>{if(n.has(i.type)||i.type.startsWith("lamp_")&&i.type!=="lamp_floor"&&i.type!=="lamp_uplight"||i.h<.04||ge(e,i)>.12)return!1;let r=we(i.type);return r&&(r.hole||/table|desk|chair|stool|bench|rug|carpet|mat$/.test(i.type))?!1:K([i.x,i.z],t)||jt(i).some(s=>K(s,t))}).map(i=>jt(i))}robotInfos(e,t){let n=[];for(let i of t.floors)for(let r of i.furniture){if(!Gt(r.type))continue;let s=this.furnitureLinks.get(r.id)?.entity??null,a=s?e.states[s]?.state:void 0,l=rs(a)?"cleaning":a==="returning"?"returning":a==="error"?"error":a==="docked"||!a?"docked":"idle",d=r.rotation*Math.PI/180,c=kt(r.type),h=r.d*(c?md(we(r.type)):.14),p=[r.x-Math.sin(d)*h,r.z+Math.cos(d)*h],u=g=>({id:g.id,rooms:g.rooms.filter($=>$.points.length>=3)}),b=u(i).rooms,_=new Set(t.floors.filter(g=>g!==i&&g.furniture.some($=>Gt($.type)&&(this.furnitureLinks.get($.id)?.entity??null)===s)).map(g=>g.id)),m=l==="cleaning"&&s?pc(e,t.floors.map(u),i.id,s,co(e,s,r.room_sensor),_):null,v=m&&t.floors.find(g=>g.id===m.floor.id)||i,k=m?.room??b.find(g=>K(p,g.points)),w=l==="cleaning"&&k?this.robotObstacles(v,k.points):[];n.push({id:r.id,floorId:v.id,rest:p,restHeading:-d,mode:l,room:k?.points??null,roomId:k?.id??null,obstacles:w,...c?{model:{type:r.type,w:r.w,d:r.d,h:r.h}}:{}})}return n}batteryText(e,t,n){let i=t?Number(e.states[t]?.state):Number.NaN,r=[];return Number.isFinite(i)&&r.push(`${re(e,i,0)} %`),n!==null&&Math.abs(n)>=10&&r.push(`${n<0?"\u25B2":"\u25BC"} ${de(e,Math.abs(n))}`),r.join(" \xB7 ")}meterText(e,t){return t===null?"":Math.abs(t)<5?de(e,0):`${P(e,t<0?"energy_grid_export":"energy_grid_import")} ${de(e,Math.abs(t))}`}wallboxText(e,t,n){let i=t?e.states[t]:void 0,r=String(i?.state??"").toLowerCase(),s=ec(r),a=(n??0)>50||s.charging,l=i?.entity_id.startsWith("binary_sensor.")?r==="on":s.plugged,d=a?P(e,"wallbox_charging"):l?P(e,"wallbox_plugged"):i&&!Q(i)&&!i.entity_id.startsWith("binary_sensor.")?_e(e,i):"",c=n!==null&&n>50?de(e,n):"";return[d,c].filter(Boolean).join(" \xB7 ")}stateFaces(e,t){let n=[],i=t.state_entity&&t.state_entity!=="none"&&t.state_entity2&&t.state_entity2!=="none"?[[t.state_entity,t.state_split==="top_bottom"?"bottom":"left"],[t.state_entity2,t.state_split==="top_bottom"?"top":"right"]]:[[t.state_entity,"all"]];for(let[r,s]of i){if(!r||r==="none")continue;let a=e.states[r];if(!a||Q(a)||!(Re(a)||a.state==="home"||a.state==="occupied"||a.state==="on"))continue;let d=B(r)==="light"?dt(a):null;n.push({part:s,color:d?d.color:[1,.71,.28],level:d?d.level:.85})}return n}carText(e,t,n){let i=s=>P(e,s);if(n||t.away!==null){let s=t.away?` \xB7 ${t.away}`:"";return`${i("car_away")}${s}`}let r=[];return t.soc!==null&&r.push(`${re(e,t.soc,0)} %`),t.range!==null&&r.push(`${re(e,t.range,0)} ${t.rangeUnit}`),t.charging?r.push(t.chargingW!==null?`\u26A1 ${de(e,t.chargingW)}`:`\u26A1 ${i("car_charging_short")}`):t.plugged&&r.push("\u{1F50C}"),t.locked!==null&&r.push(t.locked?"\u{1F512}":"\u{1F513}"),r.join(" \xB7 ")}ceilingAt(e,t,n){let r=e.rooms.find(l=>l.ceiling_height&&l.points.length>=3&&K([t,n],l.points))?.ceiling_height||e.height,s=this.building;if(!s||!bs(s).some(l=>kc(l,e.elevation+r)&&_s(l,e.elevation)))return r;let a=$c(s,t,n,e.elevation);return a===null?r:Math.max(.5,Math.min(r,a-e.elevation))}lampMarker(e,t,n,i){let r=i?e.states[i]:void 0,s=we(n.type),a=Dd[n.type]??s?.light??"floor",l=t.rooms.some(k=>k.points.length>=3&&K([n.x,n.z],k.points)),d=a==="strip"&&!l?lt(t,n.x,n.z)+(n.mount_y??0):n.mount_y!=null&&!s?n.mount_y:s||a==="wall"||a==="strip"?ge(t,n):a==="table"?ei(t,n.x,n.z,n.h):a==="bollard"||a==="garden"?lt(t,n.x,n.z):0,c=t.rooms.find(k=>k.points.length>=3&&K([n.x,n.z],k.points)),h=this.ceilingAt(t,n.x,n.z),p=(s?s.mount==="ceiling":["ceiling","downlight","spot","panel","pendant","fan"].includes(a))&&n.mount_y==null,u=p?t.height-h:0,b=s&&p?Math.max(0,d-u):d,_=Xo.has(n.type)&&n.mount_y!=null?Math.min(t.height,n.mount_y+Jo(n.type,n.h)):Math.abs(u)>.01?h:void 0,m=_??t.height,v=s?s.mount==="ceiling"?Math.max(.5,b-.15):b+n.h+.2:{ceiling:m-.3,downlight:m-.25,spot:m-.35,panel:m-.25,pendant:Math.max(.6,m-n.h-.25),fan:Math.max(.6,m-n.h-.25),floor:b+n.h+.25,uplight:b+n.h+.25,table:b+n.h+.2,wall:b+n.h+.2,strip:n.upright?b+n.w+.15:Math.max(.3,b-.2),bollard:b+n.h+.25,garden:b+n.h+.25}[a];return{id:i??`lamp:${n.id}`,floorId:t.id,roomId:c?.id??null,x:n.x,z:n.z,y:v,icon:n.icon?Je(n.icon):tn("light"),name:n.name||(i?U(e,i):ke(e,n.type)),text:r?_e(e,r):"",active:r?Re(r):!1,unavailable:r?Q(r):!1,glow:r?Qs(ic(oc(dt(r,n.color_entity&&n.color_entity!=="none"?e.states[n.color_entity]:void 0),n.only_color),n.glow_color),n.glow_scale):null,lamp:a,rotation:n.rotation,mirror:!!n.mirror,roll:n.tilt??0,upright:!!n.upright,rise:n.rise??0,fanSpeed:a==="fan"?ui(n.fan&&n.fan!=="none"?e.states[n.fan]:void 0):void 0,size:[n.w,n.d,n.h],base:b,top:_,pickable:!!i,furnitureId:n.id,pack:s?n.type:null,finish:s?n.finish??null:null,lightY:s?s.mount==="ceiling"?b:b+n.h*.85:void 0,effect:!!r&&r.state==="on"&&!n.glow_color&&rc(r)&&typeof r.attributes.effect=="string"&&!/^(none|off|solid|static|normal|white|colou?r|rgb|manual|default|-|)$/i.test(r.attributes.effect.trim()),variant:n.variant,show:n.marker??void 0,fromFurniture:!0}}inOpenRoom(e){if(!this.roomId)return!1;if(e.roomId)return e.roomId===this.roomId;let t=this.building?.floors.find(i=>i.id===e.floorId),n=t?ae(t).find(i=>i.id===this.roomId):void 0;return!!n&&K([e.x,e.z],n.points)}showPin(e){if(e.id.startsWith("lamp:"))return!1;if(this.furnish&&!e.fromFurniture)return!0;if(e.show==="never"||this.markerMode==="none")return!1;if(e.show==="active")return e.active;if(e.show==="always"||this.markerMode==="all")return!0;if(this.markerMode==="room")return this.inOpenRoom(e);if(e.lamp||e.model)return!1;let t=B(e.id);return t==="light"?!1:e.fromFurniture?(e.power??0)>=1||t==="media"&&e.active||!!e.energyDevice&&!!e.text:!0}openingTargets(){let e=new Map;for(let[t,n]of this.openingLinks??[]){if(n.lock&&!n.cover||ss(n.cover)){e.set(t,`opening:${t}`);continue}let i=n.cover??n.contact??n.tilt;i&&e.set(t,i)}return e}scheduleThumbs(e=600){clearTimeout(this.thumbTimer);let t=this.building?.floors.filter(i=>i.rooms.length).length??0;if(!this.floorThumbs||t<2||this.clean&&this._narrowStage){this._thumbs=[];return}let n=Math.max(e,this.thumbsAt+(this._low?8e3:4e3)-Date.now());this.thumbTimer=setTimeout(()=>{if(!(!this.viewer||this.dimmed&&this._thumbs.length)){if(document.hidden){this.scheduleThumbs(3e3);return}this.thumbsAt=Date.now(),this._thumbs=this.viewer.floorThumbnails(this.narrowThumbs?104:150,this.narrowThumbs?78:112)}},n)}get narrowThumbs(){return this._narrowStage}renderThumbs(){if(!this._thumbs.length||!this.building)return y;let e=new Map(this.building.floors.map(r=>[r.id,r.name])),t=[...this._thumbs].sort((r,s)=>(this.building.floors.find(a=>a.id===s.floorId)?.elevation??0)-(this.building.floors.find(a=>a.id===r.floorId)?.elevation??0)),n=this._thumbsCompact,i=()=>{this._thumbsCompact=!n;try{localStorage.setItem("homestudio.thumbs_compact",this._thumbsCompact?"1":"0")}catch{}};return f`<nav class="hs3d-thumbs ${this.narrowThumbs?"hs3d-thumbs-small":""} ${n?"hs3d-thumbs-compact":""}" aria-label=${P(this.hass,"floors")}>
      <button class="hs3d-thumbs-fold" title=${P(this.hass,n?"thumbs_show":"thumbs_fold")} aria-label=${P(this.hass,n?"thumbs_show":"thumbs_fold")} @click=${i}>${n?"\u25B8":"\u25C2"}</button>
      <button class="hs3d-thumb hs3d-thumb-house" aria-pressed=${this.floorId===null} @click=${()=>this.fire("floor-tap",{floorId:null})}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 11l9-7 9 7M5 10v10h14V10" /></svg>
        <span>${P(this.hass,"all_floors")}</span>
      </button>
      ${t.map(r=>f`<button class="hs3d-thumb" aria-pressed=${this.floorId===r.floorId} @click=${()=>this.fire("floor-tap",{floorId:r.floorId})}>
          ${n?y:f`<img src=${r.url} alt="" />`}
          <span>${e.get(r.floorId)??""}</span>
        </button>`)}
    </nav>`}runDeviceAction(id,hold){const action=configuredAction(this.deviceActions,id,hold,this.ro);if(!action)return false;if(action.action==="more-info")Ie(this,action.entity??id);if(action.action==="navigate"){history.pushState({from:location.pathname},"",action.navigation_path);window.dispatchEvent(new CustomEvent("location-changed",{bubbles:true,composed:true,detail:{replace:false}}))}return true}onDeviceHold(e,t,n){if(this.runDeviceAction(e,true))return;if(e.startsWith("opening:"))return this.onOpeningTap(e.slice(8),t,n,!0);if(/^(module|popup|trail|lamp):/.test(e))return this.onDeviceTap(e,t,n);if(e.startsWith("gangs:")){let r=this.building?.floors.flatMap(a=>a.furniture).find(a=>a.id===e.slice(6)),s=r?oi(r):[];s.length===1?this.onDeviceHold(s[0],t,n):this.onDeviceTap(e,t,n);return}if(this.ro){this.onDeviceTap(e,t,n);return}if(V("auto_pro")&&this.hass&&this.building)for(let r of this.building.floors)for(let s of r.furniture){if(s.type!=="parking"||!s.car)continue;let a=lo(this.hass,s);if([s.entity,s.car.device,...Object.values(a.entities)].filter(d=>!!d&&d!=="none").includes(e)){this._menu={entity:e,x:t,y:n,car:a};return}}let i=B(e);i==="light"||i==="cover"||i==="switch"||i==="fan"||i==="lock"||i==="camera"?this._menu={entity:e,x:t,y:n}:Ie(this,e)}onDeviceSwipe(e,t,n,i,r){let s=this.hass?.states[e];if(this.ro)return!1;if(t==="start"){if(!s||Q(s)||this.confirmSet.has(e))return!1;let l=B(e);if(l==="light"&&ba(s).dim){let d=s.state==="on"?typeof s.attributes.brightness=="number"?Math.round(s.attributes.brightness/2.55):100:0;return this._swipe={entity:e,kind:"light",start:d,value:d,x:i,y:r},this.swipeFar=0,!0}if(l==="cover"&&_a(s)){let d=s.attributes.current_position;return this._swipe={entity:e,kind:"cover",start:d,value:d,x:i,y:r},this.swipeFar=0,!0}return!1}let a=this._swipe;if(!a||a.entity!==e)return!1;if(t==="move"){this.swipeFar=Math.max(this.swipeFar,Math.abs(n));let l=Math.abs(n)<=Oa?0:n-Math.sign(n)*Oa,d=Math.round(Math.min(100,Math.max(0,a.start-l/220*100)));d!==a.value&&(this._swipe={...a,value:d});let c=performance.now();a.kind==="light"&&d!==a.start&&c-this.swipeSent>350&&(this.swipeSent=c,this.applySwipe())}else{if(clearTimeout(this.swipeTimer),this.swipeFar<=Oa)return this._swipe=null,this.onDeviceTap(e,i,r),!0;a.value!==a.start&&this.applySwipe(),this.swipeTimer=setTimeout(()=>this._swipe=null,700)}return!0}applySwipe(){let e=this._swipe;!e||!this.hass||(e.kind==="light"?e.value<=0?this.hass.callService("light","turn_off",{entity_id:e.entity}):this.hass.callService("light","turn_on",{entity_id:e.entity,brightness_pct:e.value}):this.hass.callService("cover","set_cover_position",{entity_id:e.entity,position:e.value}))}goTo(e){if(this._find=null,e.kind==="room"){this.fire("room-tap",{floorId:e.floorId,roomId:e.roomId});return}this.floorId!==e.floorId&&this.fire("floor-tap",{floorId:e.floorId}),setTimeout(()=>this.viewer?.focus(e.floorId,e.x,e.z,e.y,e.entity),120)}renderBinInfo(){let e=this._binInfo,t=this.hass,n=e&&this.building?.floors.flatMap(c=>c.furniture).find(c=>c.id===e.furnitureId);if(!e||!t||!n)return y;let i=gh(n,t,this.pickups),r=new Date;r.setHours(0,0,0,0);let s=c=>{let h=Math.round((c.getTime()-r.getTime())/864e5);return h===0?P(t,"bin_today"):h===1?P(t,"bin_tomorrow"):c.toLocaleDateString(t.language||void 0,{weekday:"short",day:"numeric",month:"numeric"})},a=n.name||P(t,`bin_kind_${n.bin_kind??"rest"}`),l=Ws(n,t),d=c=>{c.stopPropagation(),typeof n.bin_out=="string"&&Ai(t,n.bin_out),clearTimeout(this.binInfoTimer),this.binInfoTimer=setTimeout(()=>this._binInfo=null,6e3)};return f`<div class="hs3d-swipe hs3d-info hs3d-bin-info" style="left:${e.x}px;top:${e.y}px" @click=${()=>this._binInfo=null}>
      <span>🗑 ${a}</span>
      ${i.length?i.map(c=>f`<b>${s(c.day)}${c.summary&&c.summary!==a?f` <small>· ${c.summary}</small>`:y}</b>`):f`<b>${P(t,"bin_none")}</b>`}
      ${bh(n)&&!this.ro?f`<button class="hs3d-bin-out ${l?"hs3d-bin-out-on":""}" aria-pressed=${l} @click=${d}>${l?P(t,"bin_out_done"):P(t,"bin_out_mark")}</button>`:l?f`<small>${P(t,"bin_out_done")}</small>`:y}
    </div>`}renderHousehold(){if(!this._household.length||!this.householdCard||!V("household")||this.panelOpen)return y;let e=()=>{this._hhFolded=!this._hhFolded,$_("homestudio.hhFolded",this._hhFolded)};return f`<div class="hs3d-hh ${this._hhFolded?"hs3d-hh-folded":""}">
      <button class="hs3d-hh-head" aria-expanded=${!this._hhFolded} @click=${e}>🏠 ${P(this.hass,"hh_title")} <b>${this._household.length}</b></button>
      ${this._hhFolded?y:this._household.map(t=>f`<button class="hs3d-hh-row ${t.hot?"hs3d-hh-hot":""}" ?disabled=${!t.entity} @click=${()=>t.entity&&(this.ro?this.showInfo(t.entity,0,0):Ie(this,t.entity))}>
              <span class="hs3d-hh-icon"><ha-icon icon=${`mdi:${t.icon}`} style="--mdc-icon-size:18px"></ha-icon></span><span>${t.text}</span>
            </button>`)}
    </div>`}renderClock(){let e=this.clock;if(!e||e==="off"||!this.hass)return this.clockTimer&&(clearInterval(this.clockTimer),this.clockTimer=void 0),y;this.clockTimer??=setInterval(()=>this._clockTick=Date.now(),3e4);let t=new Date(this.now()),n=(this.hass.language||"en").replace("_","-"),i=this.hass.config?.time_zone,r=s=>{try{return t.toLocaleString(n,i?{...s,timeZone:i}:s)}catch{return t.toLocaleString(n,s)}};return f`<div class="hs3d-clock hs3d-clock-${e}" aria-hidden="true"><b>${r({hour:"2-digit",minute:"2-digit",...Vn(this.hass)})}</b><span>${r({weekday:"short",day:"numeric",month:"short"})}</span></div>`}renderAlerts(){let e=this.building;if(!this._alerts.length||!e)return y;let t=this._alerts.slice(0,3);return f`<div class="hs3d-alert-banner" role="alert">
      ${t.map(n=>f`<button class="hs3d-alert hs3d-alert-${n.kind}" title=${At(this.hass,e,n)} @click=${()=>this.jumpTo(n)}>${At(this.hass,e,n)}</button>`)}
      ${this._alerts.length>3?f`<span class="hs3d-alert-more">+${this._alerts.length-3}</span>`:y}
    </div>`}renderScenes(){let e=this.building;if(!this.scenes||!this.roomId||this.panelOpen||!e||!this.hass||this.ro)return y;let t=e.floors.flatMap(r=>ae(r)).find(r=>r.id===this.roomId),n=t?ye(this.hass,t.area_id).filter(r=>B(r)==="scene"||B(r)==="script").slice(0,6):[];if(!n.length)return y;let i=t?.area_id?this.hass.areas?.[t.area_id]?.name:void 0;return f`<div class="hs3d-scenes">
      ${n.map(r=>f`<button class="hs3d-chip" aria-pressed=${this._sceneFired===r} @click=${()=>this.runScene(r)}>${U(this.hass,r,i)}</button>`)}
    </div>`}async syncPets(){let e=this.building,t=this.viewer,n=e?.settings.pets?.on!==!1&&this.petsOn!==!1,i=n?e?.settings.pets?.list??[]:[],r=n&&!!e?.floors.some(s=>s.furniture.some(a=>/:aquarium(_large)?$/.test(a.type)));if(!t||!e||!V("fun_pets")||!i.length&&!r){this.pets?.dispose(),this.pets=null,this.petsFor=null;return}if(this.pets){this.petsFor!==e&&(this.petsFor=e,this.pets.update(e,i));return}if(!this.petsLoading){this.petsLoading=!0;try{let[s,a]=await Promise.all([wa(),So()]);if(!this.viewer||this.pets)return;this.petsFor=this.building,this.pets=s.startPets({lib:a.funLib,FloorMap:a.FloorMap,viewer:this.viewer,building:this.building,pets:this.building?.settings.pets?.on!==!1&&this.petsOn!==!1?this.building?.settings.pets?.list??[]:[],night:()=>this.hass?.states["sun.sun"]?.state==="below_horizon",base:(l,d)=>ge(l,d),closedDoors:()=>{let l=new Set,d=this.hass?.states??{};for(let c of this.building?.floors??[])for(let h of c.openings)h.type==="door"&&h.contact&&d[h.contact]?.state==="off"&&l.add(h.id);return l}})}catch(s){console.error("HomeStudio: the pets failed to load",s)}finally{this.petsLoading=!1}}}async syncGhost(){let e=this.building,t=!!e&&V("fun_halloween")&&e.settings.halloween?.ghost!==!1&&this.ghostOn!==!1;if(!this.viewer||!t){this.ghost?.dispose(),this.ghost=null;return}if(this.ghost){this.ghost.update(e);return}if(!this.ghostLoading){this.ghostLoading=!0;try{let[n,i]=await Promise.all([wa(),So()]);if(!this.viewer||this.ghost||!this.building)return;this.ghost=n.startGhost({lib:i.funLib,viewer:this.viewer,building:this.building,night:()=>this.hass?.states["sun.sun"]?.state==="below_horizon"})}catch(n){console.error("HomeStudio: the ghost failed to load",n)}finally{this.ghostLoading=!1}}}walkHere(){this.startWalk()}async startWalk(){Ut("walk");let e=this.building,t=this.viewer;if(!e||!t||this._walk)return;let n=this.roomId,i=e.floors.filter(p=>p.rooms.some(u=>u.points.length>=3)),s=(n?i.find(p=>p.rooms.some(u=>u.id===n)):void 0)??i.find(p=>p.id===this.floorId)??[...i].sort((p,u)=>Math.abs(p.elevation)-Math.abs(u.elevation))[0];if(!s)return;let a=await So();this._walk={room:null,hint:!0},this.walkChanged(!0),await this.updateComplete;let l=this.renderRoot.querySelector(".hs3d-walk-surface");if(!l)return;t.setFloor(s.id,!1),t.setWallMode("auto");let d=new a.FloorMap(e,s),c=n?s.rooms.find(p=>p.id===n):void 0,h;if(c){let p=d.freeNear(Ae(c.points));h={x:p[0],z:p[1],yaw:d.openYaw(p),pitch:-.05}}this.walker=new a.WalkCamera(t,d,l,{start:h,onRoom:p=>{this.walkRoomPts=p?.points??null,this._walk&&(this._walk={...this._walk,room:p?.name??null}),this.syncDevices(!0)}}),this.walkKeys=p=>{p.key==="Escape"&&this.stopWalk()},window.addEventListener("keydown",this.walkKeys),setTimeout(()=>{this._walk&&(this._walk={...this._walk,hint:!1})},9e3)}walkChanged(e){this.dispatchEvent(new CustomEvent("walk-change",{detail:{walking:e},bubbles:!0,composed:!0}))}stopWalk(){if(!this.walker&&!this._walk)return;this.walker?.dispose(),this.walker=null,this.walkKeys&&window.removeEventListener("keydown",this.walkKeys),this.walkKeys=null,this._walk=!1,this.walkRoomPts=null,this.walkChanged(!1);let e=this.viewer;e&&(e.setWallMode(this.wallMode),e.setFloor(this.floorId,!0)),this.syncDevices(!0)}renderWalk(){if(!this.walkable||this.ro||!this.building||!this.hass)return y;let e=r=>P(this.hass,r);if(!this._walk&&this.panelOpen)return y;if(!this._walk)return f`<button class="hs3d-walk-btn" title=${e("walk_start")} aria-label=${e("walk_start")} @click=${()=>{this.startWalk()}}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.5" r="1.8" /><path d="m9 20 2.5-6 2.5 2.5V21M7.5 11l3-3.5 3.5 1.5 2 3.5M11.5 14l1-5" /></svg>
        <span>${e("walk_title")}</span>
      </button>`;let t=this._walk,n=null,i=(r,s)=>{if(!n)return;let a=44,l=r.clientX-n.cx,d=r.clientY-n.cy,c=Math.hypot(l,d);c>a&&([l,d]=[l/c*a,d/c*a]),s.firstElementChild.style.transform=`translate(${l}px, ${d}px)`,this.walker?.setStick({x:l/a,y:d/a})};return f`<div class="hs3d-walk-surface"></div>
      <div class="hs3d-walk-top">
        <span class="hs3d-walk-room">🚶 ${t.room??e("walk_title")}</span>
        <button class="hs3d-walk-exit" @click=${()=>this.stopWalk()}>✕ ${e("walk_end")}</button>
      </div>
      ${t.hint?f`<div class="hs3d-walk-hint">${e("walk_hint")}</div>`:y}
      <div
        class="hs3d-walk-stick"
        @pointerdown=${r=>{let s=r.currentTarget,a=s.getBoundingClientRect();n={id:r.pointerId,cx:a.left+a.width/2,cy:a.top+a.height/2},s.setPointerCapture(r.pointerId),i(r,s)}}
        @pointermove=${r=>i(r,r.currentTarget)}
        @pointerup=${r=>{n=null,r.currentTarget.firstElementChild.style.transform="",this.walker?.setStick(null)}}
        @pointercancel=${r=>{n=null,r.currentTarget.firstElementChild.style.transform="",this.walker?.setStick(null)}}
      >
        <span></span>
      </div>`}openFind(){this._find=""}renderFind(){let e=this.building;if(!e||!this.hass)return y;if(this._find===null)return f`<button class="hs3d-find-btn" title=${P(this.hass,"find")} aria-label=${P(this.hass,"find")} @click=${()=>this._find=""}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
      </button>`;let t=Wu(this.findIndex??=Ji(this.hass,e),this._find);return f`<div class="hs3d-find ${this.clean?"hs3d-find-up":""}">
      <input
        type="search"
        placeholder=${P(this.hass,"find_placeholder")}
        .value=${this._find}
        @input=${n=>this._find=n.target.value}
        @keydown=${n=>{n.key==="Escape"&&(this._find=null),n.key==="Enter"&&t[0]&&this.goTo(t[0])}}
      />
      <button class="hs3d-find-close" aria-label=${P(this.hass,"close")} @click=${()=>this._find=null}>✕</button>
      ${this._find.trim()?f`<div class="hs3d-find-list">
            ${t.length?t.map(n=>f`<button @click=${()=>this.goTo(n)}>
                    <span class="hs3d-find-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d=${n.icon?Pn(n.icon):"M4 10l8-6 8 6v10H4z"} /></svg></span>
                    <span><b>${n.name}</b>${n.where?f`<small>${n.where}</small>`:y}</span>
                  </button>`):f`<p>${P(this.hass,"find_none")}</p>`}
          </div>`:y}
    </div>`}renderCentral(){let e=this.building,t=this.hass;if(!e||!t||!this.central||this._find!==null||this.ro)return y;let n=(m,v)=>P(t,m,v),i=f`<button
      class="hs3d-central-btn ${this._central?"hs3d-central-on":""}"
      title=${n("central")}
      aria-label=${n("central")}
      aria-expanded=${this._central}
      @click=${()=>{this._central=!this._central,this._armed=null}}
    >
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" /></svg>
    </button>`;if(!this._central)return i;let r=this.floorId?e.floors.find(m=>m.id===this.floorId):void 0,s=r?[r]:e.floors,a=s.flatMap(m=>yn(t,m).lights),l=s.flatMap(m=>yn(t,m).covers),d=a.filter(m=>t.states[m]?.state==="on").length,c=!r,h=(m,v,k,w)=>{if(w.length){if(c&&this._armed!==m){this._armed=m,clearTimeout(this.armTimer),this.armTimer=setTimeout(()=>this._armed=null,3500);return}if(this._armed=null,v==="cover"&&(k==="open_cover"||k==="close_cover")){for(let g of li(t,w,k==="open_cover"?"open":"close"))t.callService("cover",g.service,g.data);return}t.callService(v,k,{entity_id:w})}},p=(m,v,k,w,g)=>f`<button class="hs3d-btn ${this._armed===m?"hs3d-central-armed":""}" ?disabled=${!g.length} @click=${()=>h(m,k,w,g)}>
        ${this._armed===m?n("central_sure"):n(v)}
      </button>`,u=(e.settings.favorites??[]).filter(m=>t.states[m]),b=this.buttons??e.settings.buttons??[],_=rn()?ma(this.sceneHost(t,e)):[];return f`${i}
      <div class="hs3d-central" role="dialog" aria-label=${n("central")}>
        <div class="hs3d-central-top">
          <b>${r?r.name:n("central_house")}</b>
          <button class="hs3d-btn hs3d-central-gear" title=${n("view_settings")} aria-label=${n("view_settings")} @click=${()=>{this._central=!1,this._settingsOpen=!0}}>⚙ ${n("view_settings")}</button>
        </div>
        ${_.length?f`<div class="hs3d-central-favs">
              ${_.map(m=>f`<button class="hs3d-chip" @click=${()=>{this._central=!1,this._sheet={id:m.id,floorId:null,roomId:null}}}><span aria-hidden="true">${m.icon}</span> ${m.title}</button>`)}
            </div>`:y}
        <div class="hs3d-central-row">
          <span>${n("central_lights")}${a.length?f` <small>${d}/${a.length}</small>`:y}</span>
          ${p("lights_on","central_on","light","turn_on",a.filter(m=>t.states[m]?.state==="off"))}
          ${p("lights_off","central_off","light","turn_off",a.filter(m=>t.states[m]?.state==="on"))}
        </div>
        ${l.length?f`<div class="hs3d-central-row">
              <span>${n("central_covers")} <small>${l.length}</small></span>
              ${p("covers_open","central_open","cover","open_cover",l)}
              ${p("covers_close","central_close","cover","close_cover",l)}
            </div>`:y}
        <b>${n("central_favorites")}</b>
        ${u.length?f`<div class="hs3d-central-favs">
              ${u.map(m=>{let[v,k]=ht(m),w=t.states[m],g=v==="homeassistant"&&w?.state==="on";return f`<button
                  class="hs3d-chip"
                  aria-pressed=${g||this._sceneFired===m}
                  ?disabled=${Q(w)}
                  @click=${()=>{t.callService(v,k,{entity_id:m}),this._sceneFired=m,setTimeout(()=>this._sceneFired=null,600)}}
                >
                  ${U(t,m)}
                </button>`})}
            </div>`:b.length?y:f`<p class="hs3d-central-hint">${n("central_no_favorites")}</p>`}
        ${b.length?f`<div class="hs3d-central-favs">
              ${b.map(m=>f`<button
                  class="hs3d-chip hs3d-own-btn"
                  aria-pressed=${x_(t,m)}
                  @click=${v=>{gc(t,v.currentTarget,m),m.action!=="service"&&(this._central=!1)}}
                >
                  ${m.icon?f`<ha-icon .icon=${m.icon.startsWith("mdi:")?m.icon:`mdi:${m.icon}`}></ha-icon>`:y}${m.label}
                </button>`)}
            </div>`:y}
      </div>`}maybeFlyIn(e=!1){let t=this.viewer,n=this.hass?.config?.latitude,i=this.hass?.config?.longitude;!t||!e&&(this.flownIn||!this.building?.settings.flyin)||this.walkable===!1||this.ro||this._low||typeof n!="number"||typeof i!="number"||matchMedia("(prefers-reduced-motion: reduce)").matches||(this.flownIn=!0,t.flyInStart(),this._flyIn={lat:n,lon:i})}flownIn=!1;renderFlyIn(){let e=this._flyIn;return e?f`<hs3d-flyin
      .lat=${e.lat}
      .lon=${e.lon}
      @flyin-dive=${t=>this.viewer?.flyInLand(t.detail.fast)}
      @flyin-done=${()=>this._flyIn=null}
    ></hs3d-flyin>`:y}mediaCardUp(e,t){let n=e.states[t];if(!n||B(t)!=="media")return!1;if(!this.ro&&(this.mediaGrace.get(t)?.until??0)>Date.now()&&Q(n))return!0;let i=[n.attributes.media_title,n.attributes.app_name,n.attributes.source].some(r=>typeof r=="string"&&!!r.trim());return!Q(n)&&(n.state==="playing"||n.state==="paused"&&i&&this.pausedRecently(n))}pausedRecently(e){let t=Date.parse(e.last_changed??"");if(!Number.isFinite(t))return!0;let n=t+v_-Date.now();if(n<=0)return!1;let i=Date.now()+n+500;return(!this.pausedTimer||i<this.pausedDue)&&(clearTimeout(this.pausedTimer),this.pausedDue=i,this.pausedTimer=setTimeout(()=>{this.pausedTimer=void 0,this.syncDevices(!0)},n+500)),!0}pausedTimer;pausedDue=0;renderEye(){if(!this.cleanButton||!this.hass||this._find!==null&&!this.clean)return y;let e=P(this.hass,this.clean?"controls_show":"controls_hide");return f`<button
      class="hs3d-eye ${this.clean?"hs3d-eye-clean":""}"
      title=${e}
      aria-label=${e}
      aria-pressed=${this.clean}
      @click=${()=>this.dispatchEvent(new CustomEvent("clean-toggle",{bubbles:!0,composed:!0}))}
    >
      ${this.clean?st`<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 6a9.8 9.8 0 0 1 9 6 9.8 9.8 0 0 1-9 6 9.8 9.8 0 0 1-9-6 9.8 9.8 0 0 1 9-6m0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8m0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4" /></svg>`:st`<svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M2.4 3.8 3.8 2.4l17.8 17.8-1.4 1.4-3.3-3.3A10.5 10.5 0 0 1 12 19a9.8 9.8 0 0 1-9-6 10.3 10.3 0 0 1 3.6-4.3L2.4 3.8M12 7a4 4 0 0 1 4 4c0 .5-.1 1-.3 1.5l-5.2-5.2c.5-.2 1-.3 1.5-.3m-4 4a4 4 0 0 0 5.5 3.7l-5.2-5.2c-.2.5-.3 1-.3 1.5m4-7a9.8 9.8 0 0 1 9 6 10 10 0 0 1-2.6 3.6l-1.4-1.4A8 8 0 0 0 18.8 12 8 8 0 0 0 9.6 7.2L8 5.6A10.3 10.3 0 0 1 12 4" /></svg>`}
    </button>`}renderMic(){let e=this.hass;if(!this.voice||!e||this.ro||this._walk)return y;let t=this._voice,n=t?.phase==="wait"||t?.phase==="listen",i=P(e,"voice_button"),r=this.cleanButton&&!(this._find!==null&&!this.clean)?this.clean?56:100:56;return f`<button class="hs3d-mic ${t?.phase==="listen"?"hs3d-mic-on":""}" style="left:${r}px" title=${i} aria-label=${i} ?disabled=${n} @click=${()=>{this.onMic()}}>
        ${st`<svg viewBox="0 0 24 24" width="28" height="28"><path fill="currentColor" d="M12 2a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3m7 9c0 3.5-2.6 6.4-6 6.9V21h-2v-3.1c-3.4-.5-6-3.4-6-6.9h2a5 5 0 0 0 10 0h2Z" /></svg>`}
      </button>
      ${t?f`<div class="hs3d-mic-say ${t.phase==="error"?"hs3d-mic-err":""}" style="left:${r}px">${t.text}</div>`:y}`}sayVoice(e,t){this._voice={phase:e,text:t},clearTimeout(this.voiceTimer),(e==="done"||e==="error")&&(this.voiceTimer=setTimeout(()=>this._voice=null,e==="error"?9e3:6e3))}async onAsk(e){let t=this.hass,n=this.building;if(!t||!n)return;let i=(this.screen??"").trim().toLowerCase();if(e.screen&&e.screen.trim().toLowerCase()!==i)return;if(e.show_rooms){(!e.admins_only||t.user?.is_admin)&&this.showRooms(n,e.show_rooms);return}let r=null;try{let s=await gt();r=await this.handleSentence(t,n,s,e.text,e.speak),r===null&&this.sayVoice("error",P(t,"voice_none"))}catch(s){this.sayVoice("error",P(t,"voice_error",{msg:String(s?.message??s)}))}try{await Kl(t,e.ask_id,r??"",r!==null)}catch{}}async onAnnounce(e){let t=this.hass;if(!t)return;let n=(this.screen??"").trim().toLowerCase();if(!(e.screens.length&&!e.screens.some(i=>i.trim().toLowerCase()===n))&&!Lp.has(e.id)){Lp.add(e.id),this._announce=e.message,clearTimeout(this.announceTimer),this.announceTimer=setTimeout(()=>this._announce=null,12e3);try{await M_(),await(await gt()).speak(t,e.message,tt())}catch{}}}onReload(e){e.plan&&e.plan!==(this.planId??fe)||e.templates.length&&!(this.template&&e.templates.includes(this.template))||Dp.has(e.id)||(Dp.add(e.id),!(Date.now()-(window.hs3dReloadSent??0)<15e3)&&(this._announce=P(this.hass,"screen_reloading"),setTimeout(()=>location.reload(),500+Math.random()*4e3)))}openRoom(e){if(!this.roomId)return null;for(let t of e.floors){let n=ae(t).find(i=>i.id===this.roomId);if(n)return{floor:t,room:n}}return null}async roomAction(e,t,n){let i=()=>qh(t.floors,this.voiceArea??za()),r=c=>{let h=t.floors.find(u=>u.id===c.floorId),p=h&&ae(h).find(u=>u.id===c.roomId);return h&&p?{floor:h,room:p}:null},s=n.room==="there"?this.openRoom(t):n.room==="here"?i():n.room?r(n.room):i()??this.openRoom(t);if(!s)return P(e,n.room==="there"?"voice_noroom_open":"voice_noroom");let a=s.room.name,l=async c=>{await Promise.all(c.map(h=>e.callService(h.domain,h.service,h.data)))};if(n.action==="clean"){let c=Hi(e,s.room);return c?(await l([c]),P(e,"voice_clean_started",{room:a})):P(e,"voice_clean_none",{room:a})}let d=Ri(e,s.floor,s.room);return d.length?(await l(d),P(e,"voice_off_done",{room:a,n:Fi(d)})):P(e,"voice_off_nothing",{room:a})}async onMic(){let e=this.hass,t=this.building;if(!e||!t||this._voice?.phase==="wait"||this._voice?.phase==="listen")return;clearTimeout(this.voiceTimer);let n=(r,s)=>this.sayVoice(r,s);n("wait","\u2026"),this.tourToken++;let i;try{let r=window.AudioContext??window.webkitAudioContext;i=new r,i.resume().catch(()=>{})}catch{i=void 0}try{let r=await gt(),s=await r.listenOnce(e,()=>n("listen",P(e,"voice_listen")),tt(),i);if(!s){n("error",P(e,"voice_none"));return}if(await this.handleSentence(e,t,r,s,!0)!==null)return;n("wait",`\u201C${s}\u201D \u2026`);let a=this.voiceArea??za(),l=s,d=this.openRoom(t);d?.room.area_id&&r.saysThere(s,e.language)&&(a=d.room.area_id,l=r.withoutThere(s,e.language));let c=await r.converse(e,l,a);n("done",c?`\u201C${s}\u201D \u2013 ${c}`:`\u201C${s}\u201D`)}catch(r){let s=r,a=s?.message==="no_pipeline"?"voice_no_pipeline":s?.message==="silent"?"voice_silent":s?.name==="NotAllowedError"||s?.name==="SecurityError"||!window.isSecureContext?"voice_denied":null;n("error",a?P(e,a):P(e,"voice_error",{msg:String(s?.message??s?.name??r)}))}}async handleSentence(e,t,n,i,r){let s=(h,p)=>this.sayVoice(h,p),a=this.replay?null:this.styleSentence(i);if(a)return s("done",`\u201C${i}\u201D \u2013 ${a}`),r&&n.speak(e,a,tt()),a;let{devices:l,items:d}=this.spokenDevices(e,t,n.SYNONYMS),c=this.replay?null:n.roomIntent(i,t,e.language,h=>h.area_id?e.areas?.[h.area_id]?.name:null);if(c){let h=await this.roomAction(e,t,c);return s("done",`\u201C${i}\u201D \u2013 ${h}`),r&&n.speak(e,h,tt()),h}{let h=n.showTarget(i,t,l,_=>_.area_id?e.areas?.[_.area_id]?.name:null);if(h){let _=h.kind==="house"?P(e,"all_floors"):h.kind==="cameras"?P(e,"camera_wall_title"):h.name;if(s("done",`\u201C${i}\u201D \u2192 ${_}`),this.directing.touch(Date.now()),h.kind==="cameras")V("camera_cockpit")?this.dispatchEvent(new CustomEvent("camera-wall-open",{bubbles:!0,composed:!0})):this._proHint="camera_cockpit";else if(h.kind==="device"){let m=d.get(h.id);h.camera&&h.entity&&V("camera_cockpit")?this.lookThrough(h.entity):m&&this.goTo(m)}else h.kind==="house"?this.fire("floor-tap",{floorId:null}):h.kind==="floor"?this.fire("floor-tap",{floorId:h.floorId}):(this.floorId!==h.floorId&&this.fire("floor-tap",{floorId:h.floorId}),setTimeout(()=>this.fire("room-tap",{floorId:h.floorId,roomId:h.roomId}),60));return P(e,"voice_showing",{name:_})}let p=await e.callWS({type:"homestudio/locate/ask",text:i,language:e.language}).catch(()=>null);if(p)return s("done",`\u201C${i}\u201D \u2013 ${p.text}`),p.rooms.length&&(!p.admins_only||e.user?.is_admin)&&this.showRooms(t,p.rooms),r&&n.speak(e,p.text,tt()),p.text;let u=this.moduleHost(e,t,n.SYNONYMS,_=>n.showTarget(_,t,l,m=>m.area_id?e.areas?.[m.area_id]?.name:null)),b=await Bu(i,u);if(b){s("done",b.text?`\u201C${i}\u201D \u2013 ${b.text}`:`\u201C${i}\u201D`),this.directing.touch(Date.now()),b.highlight?.length&&this.viewer?.flashDevices(b.highlight);let _=b.focus,m=b.spoken??b.text??"";if(b.tour?.length){let v=r&&b.speak!==!1?w=>n.speak(e,w,tt()):null,k=b.spoken??b.text;return k&&v&&await v(k),this.runTour(b.tour,t,d,v),m}if(_?.roomId&&_.floorId)this.floorId!==_.floorId&&this.fire("floor-tap",{floorId:_.floorId}),setTimeout(()=>this.fire("room-tap",{floorId:_.floorId,roomId:_.roomId}),60);else if(_?.floorId&&!_.entity&&!_.furnitureId)this.fire("floor-tap",{floorId:_.floorId});else if(_?.entity||_?.furnitureId){let v=d.get(_.entity??`furniture:${_.furnitureId}`);v&&this.goTo(v)}return b.text&&b.speak!==!1&&r&&n.speak(e,b.text,tt()),m}}return null}spokenDevices(e,t,n){let i=this.findIndex??=Ji(e,t),r=new Map(t.floors.flatMap(h=>ae(h).map(p=>[p.id,p.name]))),s=[],a=[],l=new Map;for(let h of i)h.kind==="device"&&h.entity&&l.set(h.entity,h);let d=new Set;for(let h of t.floors){let p=ae(h);for(let u of h.furniture){if(P_.has(u.type))continue;let b=this.furnitureLinks.get(u.id),_=b?.entity??b?.power??null,m=_??`furniture:${u.id}`,v=p.find(E=>E.points.length>=3&&K([u.x,u.z],E.points)),k=ke(e,u.type),w=[u.name,...u.aliases??[],k,_?U(e,_):null,...n[u.type]??[]].filter(E=>!!E),g=u.name||(_?U(e,_):k);s.push({id:m,entity:_,name:g,names:w,room:v?.name??"",camera:!!_&&B(_)==="camera"});let $=(u.type==="plant"||Ls(u.type))&&!!u.moisture&&u.moisture!=="none",x=Ks(b?.entity?e.states[b.entity]:void 0,b?.power?he(e.states[b.power]):null,typeof u.run_w=="number"&&u.run_w>0?u.run_w:10),I=V("household")&&typeof u.remaining=="string"&&u.remaining!=="none"&&!x?Bs(e.states[u.remaining]):null;a.push({id:m,entity:_,name:g,names:w,room:v?.name??"",floorId:h.id,roomId:v?.id??null,power:b?.power??null,type:u.type,remaining:I,thirsty:$&&V("household")?Ns(u,e):null}),_?d.add(_):l.set(m,{kind:"device",name:g,where:"",floorId:h.id,roomId:v?.id??null,entity:null,icon:null,x:u.x,z:u.z,y:Math.min(h.height-.3,Math.max(.5,u.h))})}}let c=new Map(t.floors.flatMap(h=>h.placements.map(p=>[p.entity_id,p])));for(let[h,p]of l){if(d.has(h)||h.startsWith("furniture:"))continue;let u=p.roomId&&r.get(p.roomId)||"",b=c.get(h),_=[b?.name,...b?.aliases??[],p.name].filter(m=>!!m);s.push({id:h,entity:h,name:p.name,names:_,room:u,camera:B(h)==="camera"}),a.push({id:h,entity:h,name:p.name,names:_,room:u,floorId:p.floorId,roomId:p.roomId,power:null,type:"device"})}return{devices:s,items:l,spoken:a}}lockMarkers(e,t){let n=[];for(let i of t.floors)for(let r of i.openings){let s=this.openingLinks?.get(r.id)?.lock;if(!s)continue;let a=this.openingSpot(t,r.id,!0);if(!a)continue;let l=e.states[s];n.push({id:s,floorId:i.id,roomId:r.room_id,x:a.x,z:a.z,y:Math.min(a.y+.35,1.5),icon:tn("lock"),name:U(e,s),text:l?_e(e,l):"",active:!!l&&(l.state==="unlocked"||l.state==="open"||l.state==="unlocking"),unavailable:!l||Q(l),glow:null,full:!0,fromFurniture:!1})}return n}openingSpot(e,t,n=!1){for(let i of e.floors){let r=i.openings.find(k=>k.id===t);if(!r)continue;let s=vc(r,i.rooms,i.walls??[]);if(!s)return null;let a=s.room.points,l=a[s.edge],d=a[(s.edge+1)%a.length],c=Math.hypot(d[0]-l[0],d[1]-l[1])||1,h=[(d[0]-l[0])/c,(d[1]-l[1])/c],u=Oe(a)>0!==_c(r,i.rooms,i.walls??[],e.settings.wall_interior)?[-h[1],h[0]]:[h[1],-h[0]],b=r.offset;if(n){let k=h[0]*u[1]-h[1]*u[0]>0;b=r.offset-r.width/2+Cd(r,r.hinge==="left"===k)}let[_,m]=mi(s.room,s.edge,b),v=1/0;for(let k=0;k<a.length;k++){if(k===s.edge)continue;let w=a[k],g=[a[(k+1)%a.length][0]-w[0],a[(k+1)%a.length][1]-w[1]],$=g[0]*u[1]-g[1]*u[0];if(Math.abs($)<1e-9)continue;let x=(g[0]*(w[1]-m)-g[1]*(w[0]-_))/$,I=(u[0]*(w[1]-m)-u[1]*(w[0]-_))/$;x>.05&&I>=0&&I<=1&&(v=Math.min(v,x))}return{floorId:i.id,x:_+u[0]*.2,z:m+u[1]*.2,y:Math.max(.5,r.sill+r.height/2),theta:Math.atan2(u[0],u[1]),depth:v}}return null}async showRooms(e,t){let n=t.map(l=>({roomId:l,floorId:e.floors.find(d=>d.rooms.some(c=>c.id===l))?.id})).filter(l=>!!l.floorId).slice(0,8);if(!n.length)return;let i=++this.tourToken;clearTimeout(this.tourTimer),this.directing.touch(Date.now());let r=this.renderRoot.querySelector(".hs3d-stage"),s=()=>{this.tourToken++,clearTimeout(this.tourTimer)};r?.addEventListener("pointerdown",s,{once:!0});let a=l=>new Promise(d=>this.tourTimer=setTimeout(d,l));for(let[l,d]of n.entries()){if(i!==this.tourToken||(this.floorId!==d.floorId&&(this.fire("floor-tap",{floorId:d.floorId}),await a(150)),i!==this.tourToken))break;this.roomId!==d.roomId&&this.fire("room-tap",{floorId:d.floorId,roomId:d.roomId}),this.directing.touch(Date.now()),l<n.length-1&&await a(4e3)}r?.removeEventListener("pointerdown",s)}async runTour(e,t,n,i){let r=++this.tourToken;clearTimeout(this.tourTimer);let s=e.map(c=>{if(c.openingId){let p=this.openingSpot(t,c.openingId);return p?{...p,entity:null,say:c.say,inside:!0}:null}let h=n.get(c.entity??`furniture:${c.furnitureId}`);return h?{floorId:h.floorId,x:h.x,z:h.z,y:h.y,theta:void 0,depth:1/0,entity:h.entity,say:c.say,inside:!1}:null}).filter(c=>!!c).slice(0,8);if(!s.length)return;let a=this.renderRoot.querySelector(".hs3d-stage"),l=()=>{this.tourToken++,clearTimeout(this.tourTimer),this._tourStop=null};a?.addEventListener("pointerdown",l,{once:!0});let d=c=>new Promise(h=>this.tourTimer=setTimeout(h,c));for(let[c,h]of s.entries()){if(r!==this.tourToken||(this._tourStop=h.say?{text:h.say,step:s.length>1?`${c+1} / ${s.length}`:""}:null,this.floorId!==h.floorId&&(this.fire("floor-tap",{floorId:h.floorId}),await d(150)),r!==this.tourToken))break;let p=Math.min(1,Math.max(.3,(h.depth-.4)/6.5));if(this.viewer?.focus(h.floorId,h.x,h.z,h.y,h.entity,h.inside?{radius:6.5,phi:Math.min(.72,Math.asin(p)),theta:h.theta}:void 0),await d(900),r!==this.tourToken)break;let u=h.say&&i?await i(h.say):!1;if(r!==this.tourToken)break;await d(u?1200:2600)}r===this.tourToken&&(this._tourStop=null),a?.removeEventListener("pointerdown",l)}spokenOpenings(e,t){let n=[],i=a=>P(e,a);for(let a of t.floors){let l=new Map(ae(a).map(d=>[d.id,d.name]));for(let d of a.openings){let c=this.openingLinks?.get(d.id);if(!c)continue;let h=d.type==="garage"?"garage":d.type==="door"?"door":"window",p=ct(e,c,d.type),u=sc(p,d.type),b=!u&&(p.tilt>.02||p.tilt2>.02);for(let _ of[c.contact,c.contact2,c.cover,c.tilt,c.tilt2])_&&_!=="none"&&n.push({id:d.id,entity:_,kind:h,name:i(`opening_${d.type}`),room:l.get(d.room_id)??"",floorId:a.id,roomId:d.room_id,open:u,tilted:b})}}let r=t.settings.roof?.windows??[],s=r.length?new Map(Et(t).map(a=>[a.key,a])):null;for(let a of r){let l=Cp(e,a),d=l.open>.02,c=!d&&l.tilt>.02,h=[a.window,a.contact,a.cover,a.tilt].filter(m=>!!m&&m!=="none"),p=h.map(m=>Ce(e,m)).filter(m=>!!m).map(m=>t.floors.flatMap(v=>v.rooms.filter(k=>k.area_id===m).map(k=>({floor:v,room:k})))).find(m=>m.length===1)?.[0],u=p?null:Ss(t,s?.get(a.face),a),b=p?.floor??u?.floor??t.floors[t.floors.length-1],_=p?.room??(u?b?.rooms.find(m=>m.id===u.roomId):void 0);for(let m of h)n.push({id:a.id,entity:m,kind:"roof_window",name:a.name||i("roof_window"),room:_?.name??"",floorId:b?.id??"",roomId:_?.id??null,open:d,tilted:c})}return n}sceneHost(e,t){return this.moduleHost(e,t,{},()=>null)}moduleHost(e,t,n,i){let r=null,s=()=>r??=this.spokenDevices(e,t,n).spoken,a={api:1,stage:2,hass:()=>this.hass,building:()=>this.building,language:()=>e.language||"en",devices:()=>s(),findDevice:l=>{let d=i(l);return d?.kind==="device"&&d.id?s().find(c=>c.id===d.id)??null:null},dimmed:()=>this.dimmed,canEdit:()=>!!this.hass?.user?.is_admin&&!this.ro&&!this.noSave,updateBuilding:l=>{let d=this.building;if(!d||!this.hass||this.ro||this.noSave||!this.hass.user?.is_admin)return;let c=structuredClone(d);l(c),this.building=c,Yn(this.hass,c,this.planId??void 0).catch(h=>this.serviceFailed("homestudio/building/save",h))},callService:(l,d,c)=>this.hass?this.hass.callService(l,d,c):Promise.resolve(),newId:l=>Ld(l),waterLevel:(l,d)=>{let c=this.building?.floors.find(p=>p.id===l),h=c?.outdoor.find(p=>p.id===d);return!c||!h||h.type!=="pool"?null:{y:mn(c,h),floorY:Xn(c,h)}},groundAt:(l,d,c)=>{let h=this.building?.floors.find(p=>p.id===l);return h?lt(h,d,c):0},openPopup:(l,d)=>this.openModulePopup(l,d),closePopup:()=>this.closeModulePopup(),imageUrl:l=>this.pictureUrl(l),people:()=>this.lastPersons.flatMap(l=>{let d=this.building?.floors.find(c=>c.id===l.floorId)?.rooms.find(c=>c.id===l.roomId);return d?[{id:l.id,floorId:l.floorId,roomId:l.roomId,roomName:d.name}]:[]}),look:()=>this.effectiveTheme()==="day"?"light":"dark",lowPower:()=>this._low,refresh:()=>{this.requestUpdate(),this.moduleTimer??=setTimeout(()=>{this.moduleTimer=void 0,this.syncDevices(!1,!0)},50)},plan:Ra,openings:()=>this.spokenOpenings(e,t),energy:()=>this._energy?{consumption:this._energy.consumption,solar:this._energy.solar,grid:this._energy.grid,battery:this._energy.battery,soc:this._energy.soc}:null,consumers:()=>[...this.lastConsumers].map(l=>({id:l.id,entity:l.powerEntity,name:s().find(d=>d.entity===l.id||d.power===l.powerEntity)?.name??U(e,l.id),watts:l.power})).sort((l,d)=>d.watts-l.watts),household:()=>this._household.map(l=>({text:l.text,entity:l.entity,hot:!!l.hot})),alerts:()=>this.spokenAlerts(e,t),cars:()=>this.spokenCars(e,t),pools:()=>Zu(a),weather:()=>Ne(e,this.weatherEntityId??t.settings.weather_entity),listen:async l=>{try{return(await(await gt()).listenOnce(e,l,tt())).trim()||null}catch{return null}},notify:l=>this.showNote(l),tour:(l,d)=>{let c=this.spokenDevices(e,t,n).items,h=d?p=>gt().then(u=>u.speak(e,p,tt())):null;this.runTour(l,t,c,h)},occupied:()=>this.occupiedRooms(e,t),speakers:()=>this.planSpeakers(e,t),cameras:()=>this.planCameras(e,t),pickSpot:l=>this.pickSpot(l)};return a}pickSpot(e){return new Promise(t=>{let n=this.viewer;if(!n)return t(null);clearTimeout(this.spotTimer);let i=r=>{clearTimeout(this.spotTimer),this._spotHint=null,t(r)};n.pickSpot(i),this._spotHint=e,this.spotTimer=setTimeout(()=>n.pickSpot(null),6e4)})}spotTimer;planCameras(e,t){return t.floors.flatMap(n=>n.placements.filter(i=>i.entity_id.startsWith("camera.")).map(i=>{let r=i.mount==="ceiling";return{entity:i.entity_id,floorId:n.id,x:i.x,z:i.z,height:r?n.height-.1:i.y??2.2,heading:i.rotation??0,tilt:i.tilt??(r?65:20),fov:i.fov??(r?120:90),reach:i.reach??(r?3:4.5),dome:r,detections:je(e,i.entity_id).map(s=>({sensor:s,kind:go(e,s),on:e.states[s]?.state==="on"}))}}))}moduleFigures(e){let t=[];for(let n of this.scene){if(n.kind!=="figure")continue;let i=e.floors.find(s=>s.id===n.floorId);if(!i)continue;let r=n.look==="person";t.push({id:`module:${n.id}`,name:n.name,initials:r?"":n.look==="car"?"\u{1F697}":"\u{1F43E}",picture:null,floorId:n.floorId,roomId:Po(i,n.at[0],n.at[1])??"",x:n.at[0],z:n.at[1],color:n.color??(r?"#ff5fd2":"#3ee8ff"),...n.entity?{entity:n.entity}:{},...r?{}:{thing:!0}})}return t}showNote(e){this._note=e,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this._note=null,3500)}occupiedRooms(e,t){let n=new Map;for(let i of this.lastPersons)i.roomId&&n.set(i.roomId,i);for(let i of t.floors)for(let r of i.rooms){if(n.has(r.id)||!r.area_id)continue;ye(e,r.area_id).some(a=>{let l=e.states[a];return a.startsWith("binary_sensor.")&&l?.state==="on"&&["presence","occupancy","motion"].includes(String(l.attributes.device_class))})&&n.set(r.id,{floorId:i.id,roomId:r.id})}return[...n.values()]}planSpeakers(e,t){let n=[],i=new Set;for(let r of t.floors){let s=(a,l)=>ae(r).find(d=>d.points.length>=3&&K([a,l],d.points))?.id??null;for(let a of r.placements)!a.entity_id.startsWith("media_player.")||i.has(a.entity_id)||!e.states[a.entity_id]||(i.add(a.entity_id),n.push({entity:a.entity_id,name:U(e,a.entity_id),floorId:r.id,roomId:s(a.x,a.z),at:[a.x,a.z],top:a.y??1.1}));for(let a of r.furniture){let l=a.entity;!l||!l.startsWith("media_player.")||i.has(l)||!e.states[l]||(i.add(l),n.push({entity:l,name:U(e,l),floorId:r.id,roomId:s(a.x,a.z),furnitureId:a.id,at:[a.x,a.z],top:ge(r,a)+a.h}))}}return n}roomSheets(e){let t=this.hass,n=this.building;if(!t||!n||this.ro||!rn())return[];let i=n.floors.find(r=>ae(r).some(s=>s.id===e));return i?pa(this.sceneHost(t,n),{floorId:i.id,roomId:e}).map(r=>({id:r.id,icon:r.icon,title:r.title})):[]}plainOf=null;drawnPlan="";condOf=null;shownSig="";conditioned(){let e=this.building,t=da(this.hass,e);this.shownSig=t;let n=Gi(e,this.rooms),i=!this.surroundings&&!!e?.settings.surroundings,r=`${t}|${n.join(",")}|${i}`;if(!e||!t&&!n.length&&!i)return e;if(this.condOf?.from===e&&this.condOf.sig===r)return this.condOf.to;let s=t?{...e,floors:e.floors.map(a=>({...a,furniture:a.furniture.filter(l=>la(this.hass,l))}))}:e;return n.length&&(s=ji(s,n)),i&&s.settings.surroundings&&(s={...s,settings:{...s.settings,surroundings:null}}),this.condOf={from:e,sig:r,to:s},s}shownBuilding(){let e=this.conditioned();if(!e||!this.plain)return e;if(this.plainOf?.from===e)return this.plainOf.to;let t=i=>Zr.has(i.type)||i.type==="stairwell"||!!we(i.type)?.hole,n={...e,floors:e.floors.map(i=>({...i,furniture:i.furniture.filter(t)}))};return this.plainOf={from:e,to:n},n}openRoomSheet(e,t){let n=this.building?.floors.find(i=>i.rooms.some(r=>r.id===e));this._sheet={id:t,floorId:n?.id??null,roomId:e}}currentSheet(e,t){let n=this._sheet;if(!n)return null;let i=this.sceneHost(e,t);return(n.roomId&&n.floorId?pa(i,{floorId:n.floorId,roomId:n.roomId}):ma(i)).find(s=>s.id===n.id)??null}openModulePopup(e,t=6e4){clearTimeout(this.popupTimer),this._popup={id:e},this.popupValues={},this.popupTimer=setTimeout(()=>this._popup=null,t)}closeModulePopup(){clearTimeout(this.popupTimer),this._popup=null,this.popupValues={}}renderModulePopup(){let e=this.hass,t=this.building,n=this._popup;if(!e||!t||!n)return y;let i=Ku(this.sceneHost(e,t)).find(l=>l.id===n.id);if(!i)return y;let r=()=>this.closeModulePopup(),s=l=>P(e,l),a=l=>{switch(l.kind){case"image":{let d=l.live&&V("camera_cockpit")&&t.settings.director?.live?this.liveFor(l.live):null;return d?f`<div class="hs3d-pop-big hs3d-pop-live">${d}</div>`:f`<img class="hs3d-pop-big" src=${l.src} alt="" />`}case"text":return f`<p class=${l.muted?"hs3d-sub":"hs3d-pop-text"}>${l.text}</p>`;case"heading":return f`<h4 class="hs3d-pop-h">${l.text}</h4>`;case"line":return f`<div class="hs3d-pop-line"><span>${l.text}</span>${l.sub?f`<span>${l.sub}</span>`:y}${l.note?f`<em>${l.note}</em>`:y}</div>`;case"groups":return l.groups.length?f`<div class="hs3d-pop-groups">
                ${l.groups.map(d=>f`<section class=${d.strong?"hs3d-pop-strong":""}>
                    <h4 role=${d.onToggle?"button":y} tabindex=${d.onToggle?0:y} @click=${()=>d.onToggle?.()}>${d.title} ${d.onToggle?f`<small>${d.open?"\u25BE":"\u25B8"}</small>`:y}</h4>
                    ${d.rows.map(c=>f`<div class="hs3d-pop-row ${c.leadStrong?"hs3d-pop-rowlive":""}" style=${c.color?`--cal:${c.color}`:""}>
                        <span class="hs3d-pop-lead">${c.lead}</span>
                        <span class="hs3d-pop-sum">${c.text}${c.sub?f`<small> · ${c.sub}</small>`:y}${d.open&&c.detail?f`<em>${c.detail}</em>`:y}</span>
                      </div>`)}
                  </section>`)}
              </div>`:f`<p class="hs3d-sub">${l.empty??""}</p>`;case"checklist":return f`<div class="hs3d-pop-todo">
            ${l.items.length?l.items.map(d=>f`<label class="hs3d-pop-todoitem ${d.done?"hs3d-pop-done":""}">
                    <input type="checkbox" .checked=${d.done} ?disabled=${this.ro} @change=${()=>{d.onToggle()}} />
                    <span>${d.text}</span>
                  </label>`):f`<p class="hs3d-sub">${l.empty??""}</p>`}
          </div>`;case"people":return f`<div class="hs3d-pop-people">
            ${l.items.map(d=>f`<div class="hs3d-pop-personrow ${d.bright?"hs3d-pop-bright":""}">
                ${d.picture?f`<img src=${d.picture} alt="" />`:f`<span class="hs3d-pop-initial">${d.name.slice(0,1)}</span>`}
                <div><b>${d.name}</b><span>${d.sub}</span></div>
              </div>`)}
          </div>`;case"tiles":return f`<div class="hs3d-pop-tiles">${l.items.map(d=>f`<div><small>${d.label}</small><span>${d.symbol}</span><b>${d.main}</b>${d.sub?f`<small>${d.sub}</small>`:y}</div>`)}</div>`;case"media":return f`<div class="hs3d-pop-media">
            ${l.picture?f`<img class="hs3d-pop-cover" src=${l.picture} alt="" />`:y}
            <div class="hs3d-pop-mediatext">
              <b>${l.title}</b>
              ${l.sub?f`<span>${l.sub}</span>`:y}
              ${l.buttons?.length?f`<div class="hs3d-pop-ctl">${l.buttons.map(d=>f`<button class="hs3d-chip" @click=${()=>{d.onTap()}}>${d.label}</button>`)}</div>`:y}
            </div>
          </div>`;case"form":{if(this.ro)return y;if(!l.open)return f`<button class="hs3d-btn hs3d-pop-addbtn" @click=${()=>l.onOpen()}>${l.button}</button>`;let d=h=>this.popupValues[`${l.id}:${h.id}`]??h.value,c=(h,p)=>this.popupValues={...this.popupValues,[`${l.id}:${h.id}`]:p};return f`<form class="hs3d-pop-form" @submit=${h=>{h.preventDefault(),l.onSubmit(Object.fromEntries(l.fields.map(p=>[p.id,d(p)])))}}>
            ${l.fields.map(h=>h.kind==="select"?f`<select class="hs3d-pop-in" @change=${p=>c(h,p.target.value)}>
                    ${(h.options??[]).map(p=>f`<option value=${p.id} ?selected=${p.id===d(h)}>${p.label}</option>`)}
                  </select>`:f`<input class="hs3d-pop-in" type=${h.kind} placeholder=${h.placeholder??""} .value=${d(h)} @input=${p=>c(h,p.target.value)} />`)}
            <div class="hs3d-pop-ctl"><button class="hs3d-btn hs3d-primary" type="submit">${l.submit}</button><button class="hs3d-btn" type="button" @click=${()=>l.onCancel()}>${s("cancel")}</button></div>
          </form>`}case"input":return this.ro?y:f`<form class="hs3d-pop-form" @submit=${d=>{d.preventDefault();let c=d.target.querySelector("input");l.onSubmit(c.value),c.value=""}}>
                <input class="hs3d-pop-in" placeholder=${l.placeholder} />
                <button class="hs3d-btn hs3d-primary" type="submit">${l.button}</button>
              </form>`;default:return y}};return f`<div class="hs3d-sheet-backdrop" @click=${r}></div>
      <div class="hs3d-sheet hs3d-pop ${i.wide?"hs3d-pop-wide":""}" role="dialog" aria-label=${i.title}>
        <header><span>${i.icon?`${i.icon} `:""}${i.title}</span><button class="hs3d-sheet-x" aria-label=${s("close")} @click=${r}>✕</button></header>
        ${i.sections.map(a)}
      </div>`}renderSheet(){let e=this.hass,t=this.building;if(!e||!t||!this._sheet)return y;let n=this.currentSheet(e,t);if(!n)return y;let i=c=>P(e,c),r=this._sheet.roomId?t.floors.flatMap(c=>c.rooms).find(c=>c.id===this._sheet.roomId):void 0,s=()=>this._sheet=null,a=async c=>{s();try{await c()}catch(h){console.warn("HomeStudio: module sheet failed",h)}},l=()=>{let h=this.renderRoot.querySelector(".hs3d-sheet-input")?.value.trim();h&&n.input&&a(()=>n.input.onSubmit(h))},d=async()=>{let c=this.renderRoot.querySelector(".hs3d-sheet-input");if(!c)return;c.placeholder=i("sheet_listening");let p=await this.sceneHost(e,t).listen?.(()=>c.placeholder=i("sheet_listening"));c.placeholder=n.input?.placeholder??"",p?c.value=p:this.showNote(i("sheet_mic_failed"))};return f`<div class="hs3d-sheet-backdrop" @click=${s}></div>
      <div class="hs3d-sheet" role="dialog" aria-label=${n.title}>
        <header>
          <b><span aria-hidden="true">${n.icon}</span> ${n.title}${r?` \xB7 ${r.name}`:""}</b>
          <button class="hs3d-sheet-x" aria-label=${i("close")} @click=${s}>✕</button>
        </header>
        ${n.choice?f`<div class="hs3d-sheet-choice">
              ${n.choice.options.map(c=>f`<button class="hs3d-chip" aria-pressed=${c.id===n.choice.value} @click=${()=>{n.choice.set(c.id),this.requestUpdate()}}>${c.label}</button>`)}
            </div>`:y}
        ${n.chips?.length?f`<div class="hs3d-sheet-chips">${n.chips.map(c=>f`<button class="hs3d-sheet-chip" @click=${()=>{a(()=>c.onTap())}}>${c.label}</button>`)}</div>`:y}
        ${n.input?f`<div class="hs3d-sheet-row">
              <input class="hs3d-sheet-input" placeholder=${n.input.placeholder} @keydown=${c=>c.key==="Enter"&&l()} />
              ${n.input.mic?f`<button class="hs3d-btn hs3d-sheet-mic" title=${i("sheet_mic")} aria-label=${i("sheet_mic")} @click=${()=>{d()}}>
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></svg>
                  </button>`:y}
              <button class="hs3d-btn hs3d-primary" @click=${l}>${n.input.button}</button>
            </div>`:y}
        ${n.lines?.length?f`<div class="hs3d-sheet-lines">${n.lines.map(c=>f`<p>${c}</p>`)}</div>`:y}
        ${e.user?.is_admin&&!this.ro&&fa().length?f`<button class="hs3d-sheet-gear" @click=${()=>{s(),this._settingsOpen=!0,this.updateComplete.then(()=>this.renderRoot.querySelector(".hs3d-set-module")?.scrollIntoView({block:"start"}))}}>⚙ ${i("view_settings")}</button>`:y}
      </div>`}setPlanSettings(e){let t=this.building;if(!t||!this.hass?.user?.is_admin||this.ro||this.noSave)return;let n=structuredClone(t);Object.assign(n.settings,e),this.building=n,Yn(this.hass,n,this.planId??void 0).catch(i=>this.serviceFailed("homestudio/building/save",i))}renderSettings(){let e=this.hass,t=this.building;if(!e||!t||!this._settingsOpen)return y;let n=c=>P(e,c),i=!!e.user?.is_admin&&!this.ro&&!this.noSave,r=t.settings,s=(c,h,p,u)=>f`<label class="hs3d-set-check" title=${u?n(u):""}
        ><input type="checkbox" .checked=${h} ?disabled=${!i} @change=${b=>this.setPlanSettings(p(b.target.checked))} /> ${n(c)}</label
      >`,a=this.sceneHost(e,t),l=xt(),d=fa().map(c=>{let h=qu(c,a);if(!h.length||h[0].kind==="heading")return h;let p=l.find(b=>b.id===c);return[{kind:"heading",text:p?_d(p,e.language??"en").replace(/^(Modul|Module):\s*/i,""):c},...h]}).filter(c=>c.length);return f`<div class="hs3d-sheet-backdrop" @click=${()=>this._settingsOpen=!1}></div>
      <div class="hs3d-sheet hs3d-settings" role="dialog" aria-label=${n("view_settings")}>
        <header>
          <b>⚙ ${n("view_settings")}</b>
          <button class="hs3d-sheet-x" aria-label=${n("close")} @click=${()=>this._settingsOpen=!1}>✕</button>
        </header>
        ${i?y:f`<p class="hs3d-set-note">${n("view_settings_admin")}</p>`}
        <h4>${n("view_settings_look")}</h4>
        ${s("sky",r.sky!==!1,c=>({sky:c}),"sky_hint")}
        ${s("flyin",!!r.flyin,c=>(c&&setTimeout(()=>this.maybeFlyIn(!0),300),{flyin:c||void 0}),"flyin_hint")}
        ${s("sun_shadow",r.sun_shadow!==!1,c=>({sun_shadow:c}),"sun_shadow_hint")}
        ${r.sun_shadow!==!1?f`<label class="hs3d-set-field" title=${n("sun_arc_hint")}
              >${n("sun_arc")}
              <select ?disabled=${!i} @change=${c=>this.setPlanSettings({sun_arc:c.target.value==="plot"?"plot":null})}>
                <option value="house" ?selected=${r.sun_arc!=="plot"}>${n("sun_arc_house")}</option>
                <option value="plot" ?selected=${r.sun_arc==="plot"}>${n("sun_arc_plot")}</option>
              </select></label
            >`:y}
        ${s("window_glow",r.window_glow!==!1,c=>({window_glow:c}),"window_glow_hint")}
        ${Ma(rr)?f`<p class="hs3d-set-note">${n("gpu_safe_note")}</p>`:y}
        ${s("sun_patches",r.sun_patches!==!1,c=>({sun_patches:c}))}
        ${this.renderGlassSize(n,i,r)}
        <h4>HomeStudio · Fußbodenheizung</h4>
        <p class="hs3d-set-note">Heizungsentitäten, Schleifen und Vorschau findest du im Editor unter den Eigenschaften des jeweiligen Raums. Bisherige Zuordnungen bleiben erhalten.</p>
        <h4>${n("view_settings_control")}</h4>
        ${s("tap_in_room",!!r.tap_in_room,c=>({tap_in_room:c}),"tap_in_room_hint")}
        ${s("right_click_back",!!r.right_click_back,c=>({right_click_back:c}),"right_click_back_hint")}
        <h4>${n("view_settings_alerts")}</h4>
        ${s("rain_warning",r.rain_warning!==!1,c=>({rain_warning:c}))}
        ${s("alert_unavailable",!!r.alert_unavailable,c=>({alert_unavailable:c}))}
        ${s("alert_names",r.alert_names!==!1,c=>({alert_names:c}))}
        ${d.map(c=>f`<div class="hs3d-set-module">${c.map(h=>this.renderViewField(e,h,i))}</div>`)}
        <p class="hs3d-set-note">${n("view_settings_more")}</p>
      </div>`}renderGlassSize(e,t,n){let i=n.roof.hologram??Qe,r=[.75,1,1.25,1.5,2],s=r.includes(i.size)?r:[...r,i.size].sort((a,l)=>a-l);return f`<label class="hs3d-set-field" title=${e("glass_size_hint")}
      >${e("glass_size")}
      <select ?disabled=${!t} @change=${a=>this.setPlanSettings({roof:{...n.roof,hologram:{...i,size:Number(a.target.value)}}})}>
        ${s.map(a=>f`<option value=${a} ?selected=${a===i.size}>${Math.round(a*100)} %</option>`)}
      </select></label
    >`}renderViewField(e,t,n){switch(t.kind){case"heading":return f`<h4>${t.text}</h4>`;case"text":return f`<p class="hs3d-set-note">${t.text}</p>`;case"check":return f`<label class="hs3d-set-check"><input type="checkbox" .checked=${t.value} ?disabled=${!n} @change=${i=>t.set(i.target.checked)} /> ${t.label}</label>`;case"select":return f`<label class="hs3d-set-field"
          >${t.label}
          <select ?disabled=${!n} @change=${i=>t.set(i.target.value)}>
            ${t.options.map(i=>f`<option value=${i.id} ?selected=${i.id===t.value}>${i.label}</option>`)}
          </select></label
        >`;case"entity":{let i=Object.keys(e.states).filter(r=>t.filter(r)).sort((r,s)=>U(e,r).localeCompare(U(e,s)));return f`<label class="hs3d-set-field"
          >${t.label}
          <select ?disabled=${!n} @change=${r=>{let s=r.target.value;t.set(s===""?null:s)}}>
            <option value="" ?selected=${!t.value}>${t.auto?P(e,"entity_auto",{name:U(e,t.auto)}):"\u2014"}</option>
            ${i.map(r=>f`<option value=${r} ?selected=${r===t.value}>${U(e,r)}</option>`)}
          </select></label
        >`}case"lines":return Zh(t.value,!n,{label:t.label,placeholder:t.placeholder??P(e,"lines_new"),add:P(e,"lines_add"),remove:P(e,"delete")},i=>t.set(i));case"button":return f`<button class="hs3d-btn ${t.primary?"hs3d-primary":""}" ?disabled=${!n} title=${t.title??""} @click=${()=>t.onTap()}>${t.label}</button>`}}renderNote(){return this._note?f`<div class="hs3d-note" role="status">${this._note}</div>`:y}renderTourStop(){let e=this._tourStop;return e?f`<div class="hs3d-tour-stop" role="status">${e.step?f`<span class="hs3d-tour-step">${e.step}</span>`:y}${e.text}</div>`:y}spokenAlerts(e,t){let n=new Map(t.floors.flatMap(i=>ae(i).map(r=>[r.id,r.name])));return this._alerts.map(i=>({kind:i.kind,entity:i.entity,name:U(e,i.entity),...i.text?{text:i.text}:{},room:i.roomId?n.get(i.roomId)??null:null,floorId:i.floorId,roomId:i.roomId}))}spokenCars(e,t){if(!V("auto_pro"))return[];let n=[];for(let i of t.floors)for(let r of i.furniture){if(r.type!=="parking"||!r.car)continue;let s=Hn(e,r),a=lo(e,r),l=a.entities.tracker?e.states[a.entities.tracker]:void 0,d=!!s&&!(l&&!Yi.has(l.state.toLowerCase()));n.push({name:r.name||(s?ke(e,s):ke(e,"car")),spot:r.id,floorId:i.id,present:d,away:a.away,soc:a.soc,range:a.range,rangeUnit:a.rangeUnit,charging:a.charging,chargingW:a.chargingW,plugged:a.plugged,locked:a.locked})}return n}renderSwipe(){let e=this._swipe;if(!e||!this.hass)return y;let t=e.kind==="light"&&e.value<=0;return f`<div class="hs3d-swipe" style="left:${e.x}px;top:${e.y}px">
      <span>${U(this.hass,e.entity)}</span>
      <b>${t?P(this.hass,"swipe_off"):`${e.value} %`}</b>
      <i><em style="height:${e.value}%"></em></i>
    </div>`}lookThrough(e){let t=this.viewer,n=this.building;if(!t||!n||this.ro)return;if(!V("camera_cockpit")){this._menu=null,this._proHint="camera_cockpit";return}let i=n.floors.find(s=>s.placements.some(a=>a.entity_id===e))?.id;if(!i)return;this._menu=null,this._through?this._through={...this._through,entity:e,ready:!1}:this._through={entity:e,back:t.getView(),ready:!1},this.watchCameras(!0);let r=this.floorId===i?0:300;r&&(this.throughFloor=i,this.fire("floor-tap",{floorId:i})),setTimeout(()=>{this._through?.entity===e&&!this.viewer?.lookThrough(e)&&(this._through=null)},r),setTimeout(()=>{this._through?.entity===e&&(this._through={...this._through,ready:!0})},r+950)}endThrough(){let e=this._through;e&&(this._through=null,this.live?.id===e.entity&&(this.live=null),this.viewer?.endLook(),this.viewer?.flyTo(e.back),this.throughWall&&(this.throughWall=!1,this.dispatchEvent(new CustomEvent("camera-wall-open",{bubbles:!0,composed:!0}))))}renderProHint(){return Le?!this._proHint||!this.hass?y:f`<div class="hs3d-pro" role="dialog">
      <b>${P(this.hass,"pro_title")}</b>
      <span>${P(this.hass,`pro_feature_${this._proHint}`)}</span>
      <span class="hs3d-sub">${P(this.hass,"pro_locked")}</span>
      <div>
        <a class="hs3d-chip hs3d-chip-on" href=${nh(this.hass.language)} target="_blank" rel="noopener">${P(this.hass,"pro_shop")}</a>
        <a class="hs3d-chip" href=${oh(this.hass.language,this._proHint)} target="_blank" rel="noopener">${P(this.hass,"manual_more")}</a>
        <button class="hs3d-chip" @click=${()=>(this._proHint=null,this.fire("open-extensions",null))}>${P(this.hass,"ext_tab")}</button>
        <button class="hs3d-chip" @click=${()=>this._proHint=null}>${P(this.hass,"close")}</button>
      </div>
    </div>`:y}renderCameraWall(){if(!this.cameraWall||!this.hass||!this.building||this.ro)return y;let e=this.hass,t=()=>{this._wallBig=null,this.live=null,this.dispatchEvent(new CustomEvent("camera-wall-close",{bubbles:!0,composed:!0}))};if(!V("camera_cockpit"))return f`<div class="hs3d-wall">
        <div class="hs3d-wall-head"><span>${P(e,"camera_wall_title")}</span><button class="hs3d-chip" @click=${t}>✕</button></div>
        <p class="hs3d-wall-pro">🔒 ${P(e,"pro_feature_camera_cockpit")}</p>
      </div>`;let n=[...new Set(this.building.floors.flatMap(c=>c.placements.map(h=>h.entity_id)).filter(c=>B(c)==="camera"))];this.watchCameras(!0);let i=c=>{let h=e.states[c],p=h?.attributes.entity_picture;return p&&h&&!Q(h)?p.startsWith("data:")?p:`${p}${p.includes("?")?"&":"?"}hs3d=${this.cameraTick}`:null},r=c=>{let h=e.states[c];return f`${U(e,c)}${h?.state==="recording"?f` <b>● ${P(e,"state_recording")}</b>`:y}`},s=this._wallBig&&n.includes(this._wallBig)?this._wallBig:null;if(s){let c=i(s),h=this.liveFor(s),p=()=>{this.throughWall=!0,t(),this.lookThrough(s)};return f`<div class="hs3d-wall">
        <div class="hs3d-wall-head">
          <button
            class="hs3d-chip"
            @click=${()=>{this._wallBig=null,this.live=null}}
          >
            ‹ ${P(e,"camera_wall_all")}
          </button>
          <span class="hs3d-wall-title">${r(s)}</span>
          <span class="hs3d-wall-tools"><button class="hs3d-chip" @click=${p}>${P(e,"through_camera")}</button><button class="hs3d-chip" aria-label="✕" @click=${t}>✕</button></span>
        </div>
        <div class="hs3d-wall-big">${h??(c?f`<img src=${c} alt="" />`:f`<div class="hs3d-wall-none">${P(e,"state_unavailable")}</div>`)}</div>
      </div>`}let a=this.renderRoot.querySelector(".hs3d-wall-grid");a||requestAnimationFrame(()=>this.requestUpdate());let{cols:l,tile:d}=_p(n.length,a?.clientWidth??this.clientWidth-48,a?.clientHeight??this.clientHeight-160);return f`<div class="hs3d-wall">
      <div class="hs3d-wall-head">
        <span>${P(e,"camera_wall_title")} · ${n.length} <span class="hs3d-still">${P(e,"camera_still",{s:this._low?10:5})}</span></span>
        <button class="hs3d-chip" aria-label="✕" @click=${t}>✕</button>
      </div>
      <div class="hs3d-wall-grid" style="grid-template-columns: repeat(${l}, ${d}px); grid-auto-rows: ${Math.round(d*9/16)}px">
        ${n.map(c=>{let h=i(c),p=je(e,c).some(u=>e.states[u]?.state==="on");return f`<button class="hs3d-wall-cam ${p?"hs3d-wall-seen":""}" title=${P(e,"camera_wall_big")} @click=${()=>this._wallBig=c}>
            ${h?f`<img src=${h} alt="" />`:f`<div class="hs3d-wall-none">${P(e,"state_unavailable")}</div>`}
            <span class="hs3d-wall-name">${r(c)}</span>
          </button>`})}
      </div>
    </div>`}liveFor(e){if(this.live?.id!==e){let t={id:e,el:null,failed:!1};this.live=t;let n=window;n.loadCardHelpers?n.loadCardHelpers().then(i=>{if(this.live!==t)return;let r=i.createCardElement({type:"picture-entity",entity:e,camera_view:"live",show_name:!1,show_state:!1,tap_action:{action:"none"},hold_action:{action:"none"}});r.hass=this.hass,t.el=r,this.requestUpdate()}).catch(()=>{t.failed=!0,this.requestUpdate()}):t.failed=!0}return this.live.el}popOnDetection(e,t){let n=this.now();for(let i of je(e,t)){let r=e.states[i];if(r?.state!=="on"||!r.last_changed)continue;let s=Date.parse(r.last_changed),a=`${i}@${r.last_changed}`;if(this.popSeen.has(a)||n-s>3e4)continue;this.popSeen.add(a),this.popSeen.size>200&&(this.popSeen=new Set([...this.popSeen].slice(-50)));let l=e.states[t],d=l?.attributes.entity_picture,c=d&&!Q(l)?d.startsWith("data:")?d:`${d}${d.includes("?")?"&":"?"}hs3d=${Date.now()}`:null;this._camPop={entity:t,text:`${P(e,`detect_${go(e,i)}`)} \xB7 ${U(e,t)}`,until:n+2e4,src:c},clearTimeout(this.camPopTimer),this.camPopTimer=setTimeout(()=>this._camPop=null,2e4);return}}camPopTimer;renderCamPop(){let e=this._camPop;return!e||!this.hass||this._through?y:f`<div class="hs3d-campop" role="status">
      <button class="hs3d-campop-img" title=${P(this.hass,"camera_popup_open")} @click=${()=>(this._camPop=null,this.lookThrough(e.entity))}>
        ${e.src?f`<img src=${e.src} alt="" />`:y}
      </button>
      <div class="hs3d-campop-bar"><span>${e.text}</span><button class="hs3d-chip" aria-label=${P(this.hass,"close")} @click=${()=>this._camPop=null}>✕</button></div>
    </div>`}get roofHidden(){return this.hideRoof||!!this.rooms?.length}zoomDef(){return Fn(this.building?.settings.styles_custom),this.zoomStyle?Ht(this.zoomStyle)??null:null}renderZoomBackground(){if(this.studioTransparent)return y;let e=this.morph,t=this.zoomDef()?.bg;return t?f`<div class="hs3d-zoom-bg" style="opacity:${e};background:linear-gradient(180deg, ${t[0]}, ${t[1]})"></div>`:y}renderThrough(){let e=this._through;if(!e||!this.hass)return y;let t=this.hass.states[e.entity],n=t?.attributes.entity_picture,i=n&&!Q(t)?n.startsWith("data:")?n:`${n}${n.includes("?")?"&":"?"}hs3d=${this.cameraTick}`:null,r=this.building?.settings.director?.live?this.liveFor(e.entity):null;return f`<div class="hs3d-through" style="--hs3d-blend:${this._blend}">
      ${e.ready?r?f`<div class="hs3d-through-img hs3d-through-live">${r}</div>`:i?f`<img class="hs3d-through-img" src=${i} alt="" />`:y:y}
      <div class="hs3d-through-bar">
        <span class="hs3d-through-name">${U(this.hass,e.entity)}</span>
        <span class="hs3d-still">${r?"\u25CF Live":P(this.hass,"camera_still",{s:this._low?10:5})}</span>
        <input
          type="range"
          min="0"
          max="100"
          .value=${String(Math.round(this._blend*100))}
          aria-label=${P(this.hass,"through_blend")}
          @input=${s=>this._blend=Number(s.target.value)/100}
        />
        <button class="hs3d-chip" title=${P(this.hass,"through_full_hint")} @click=${()=>this.throughFull(e.entity)}>⛶ ${P(this.hass,"through_full")}</button>
        <button class="hs3d-chip" @click=${()=>this.endThrough()}>${P(this.hass,"through_back")}</button>
      </div>
    </div>`}throughFull(e){let t=this.renderRoot.querySelector(".hs3d-through-img");t&&typeof t.requestFullscreen=="function"?t.requestFullscreen().catch(()=>Ie(this,e)):Ie(this,e)}renderMenu(){let e=this._menu;if(!e||!this.hass||this.ro)return y;let t=this.renderRoot.querySelector(".hs3d-stage"),n=t?.clientWidth??800,i=t?.clientHeight??600,r=Math.max(8,Math.min(n-240,e.x-116)),s=Math.max(8,Math.min(i-360,e.y-170));return f`<div class="hs3d-menu-backdrop" @click=${()=>!this._menuFresh&&(this._menu=null)}></div>
      <hs3d-quick-menu
        style="left:${r}px;top:${s}px;${this._menuFresh?"pointer-events:none":""}"
        ?low=${this._low}
        .hass=${this.hass}
        .entity=${e.entity}
        .car=${e.car??null}
        ?doorLock=${!!e.doorLock}
        ?slatInvert=${ao(this.building,e.entity)}
        .presets=${V("sound")?this.building?.settings.media_presets??[]:[]}
        ?confirmSwitch=${this.confirmSet.has(e.entity)}
        ?pro=${V("camera_cockpit")}
        @close=${()=>this._menu=null}
        @camera-look=${a=>this.lookThrough(a.detail.entity)}
      ></hs3d-quick-menu>`}moduleMarkers(e){let t=[];for(let n of this.scene){if(n.kind!=="marker")continue;let i=e.floors.find(c=>c.id===n.floorId),r=n.furnitureId?i?.furniture.find(c=>c.id===n.furnitureId):void 0;if(!i||!r&&!n.at)continue;let[s,a]=r?[r.x,r.z]:n.at,l=ep(n.path),d=Ju(n.emoji);t.push({id:`module:${n.id}`,floorId:i.id,roomId:i.rooms.find(c=>c.points.length>=3&&K([s,a],c.points))?.id??null,x:s,z:a,y:n.y??(r?ge(i,r)+r.h*.6:1.2),icon:d?`<span style="font-size:18px;line-height:1" aria-hidden="true">${d}</span>`:l?`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${l}"/></svg>`:"",name:n.name,text:n.text??"",active:!!n.active&&!this.dimmed,unavailable:!1,glow:n.color&&n.active&&!this.dimmed?{color:n.color,level:1}:null,pin:!0,full:!0,...r?{furnitureId:r.id}:{}})}return t}openModuleCard(e){let t=this.scene.find(r=>r.kind==="marker"&&r.id===e);if(!t)return;if(t.sheet){this.openRoomSheet(t.sheet.roomId,t.sheet.id);return}t.card&&(this.mediaFolded.delete(t.card),this.cardPing=t.card,clearTimeout(this.cardPingTimer),this.cardPingTimer=setTimeout(()=>{this.cardPing=null,this.requestUpdate()},2600),this.requestUpdate());let n=this.building?.floors.find(r=>r.id===t.floorId),i=n?.furniture.find(r=>r.id===t.furnitureId);n&&i&&this.viewer?.focus(n.id,i.x,i.z,ge(n,i)+i.h*.6,`module:${t.id}`)}onDeviceTap(e,t=0,n=0){if(this.runDeviceAction(e,false))return;if(e.startsWith("trail:")||e.startsWith("lamp:"))return;if(e.startsWith("module:"))return this.openModuleCard(e.slice(7));if(e.startsWith("popup:"))return this.openModulePopup(e.slice(6));if(e.startsWith("opening:"))return this.onOpeningTap(e.slice(8),t,n,!1);if(e.startsWith("gangs:")){let r=e.slice(6),s=this.building?.floors.flatMap(d=>d.furniture).find(d=>d.id===r);if(!s)return;let a=oi(s);if(a.length===1)return this.onDeviceTap(a[0],t,n);if(a.length>1){this._gangMenu={furnitureId:r,x:t,y:n};return}let l=eo(s).find(d=>d.power&&d.power!=="none")?.power;l&&(this.ro?this.showInfo(l,t,n):Ie(this,l));return}if(e.startsWith("hh:")){let[r,s]=e.slice(3).split("#");this.building?.floors.flatMap(l=>l.furniture).find(l=>l.id===s&&l.type==="waste_bin")?(this._binInfo={furnitureId:s,x:t,y:n},clearTimeout(this.binInfoTimer),this.binInfoTimer=setTimeout(()=>this._binInfo=null,6e3)):this.ro?this.showInfo(r,t,n):Ie(this,r);return}if(this.ro){let r=this.building,s=r?r.energy.grid??An(r,l=>this.furnitureLinks?.get(l.id)?.power??null).grid:null,a=e==="grid"?s:e.startsWith("detect:")?e.slice(7):e;a&&this.showInfo(a,t,n);return}if(e==="grid"){let r=this.building,s=r?r.energy.grid??An(r,a=>this.furnitureLinks?.get(a.id)?.power??null).grid:null;s&&Ie(this,s);return}if(e.startsWith("detect:")){Ie(this,e.slice(7));return}let i=B(e);if(i==="cover"||i==="camera"){this._menu={entity:e,x:t,y:n};return}if(i&&Qd.has(i)){if(this.confirmSet.has(e)&&!confirm(P(this.hass,"confirm_switch",{name:U(this.hass,e)})))return;Ai(this.hass,e)}else Ie(this,e)}onOpeningTap(e,t,n,i){let r=this.openingLinks?.get(e);if(!r||!this.hass)return;if(r.lock&&!r.cover){this.ro?this.showInfo(r.lock,t,n):this._menu={entity:r.lock,x:t,y:n,doorLock:!0};return}let s=r.cover;if(!s)return;if(this.ro){this.showInfo(r.contact??s,t,n);return}if(i){Ie(this,s);return}let a=this.hass.states[s];if(!a||Q(a)){Ie(this,s);return}if(this.confirmSet.has(s)&&!confirm(P(this.hass,"confirm_switch",{name:U(this.hass,s)})))return;let[l]=s.split(".");this.hass.callService(l,l==="switch"?"turn_on":"press",{entity_id:s})}effectiveTheme(){return this.effectiveStyle().base}effectiveStyle(){let e=this.hass,t=this.building?.settings,n=this._styleOverride,i=n&&(n.until===null||n.until>Date.now())?n.style:null,r=this.styleEntity||t?.style_entity||null;Fn(t?.styles_custom);let s={};for(let d of on())s[d.id]=[d.name??P(e,`style_${d.id}`)];let a=e?.states["sun.sun"]?.state,l=wu({choice:this.theme,evening:this.themeEvening,night:this.themeNight,plan:t,entityState:r?e?.states[r]?.state??null:null,override:i,now:new Date,sunUp:a==="above_horizon"?!0:a==="below_horizon"?!1:null,names:s});return Ht(l)??Ht("neon")}setStyleOverride(e,t){let n=e===""||e==="reset"||e==="auto_reset"?null:Ht(e)?e:Ki(e);this._styleOverride=n?{style:n,until:t?Date.now()+t*6e4:null}:null;try{this._styleOverride?localStorage.setItem(Wa,JSON.stringify(this._styleOverride)):localStorage.removeItem(Wa)}catch{}return this.viewer?.setStyle(this.effectiveStyle()),n}onStyle(e){let t=(this.screen??"").trim().toLowerCase();e.screens.length&&!e.screens.some(n=>n.trim().toLowerCase()===t)||this.setStyleOverride(e.style,e.minutes??null)}styleSentence(e){let t=this.hass,n=e.toLowerCase().trim(),i=/\b(stil|style|look|design|farbstil|ansicht|optik)\b/.test(n),r=n.replace(/\b(neon ?plan|haus|house|bitte|please|stelle?|schalte?|mach|setze?|set|switch|change|to|auf|zu|um|in|den|die|das|the|an|on|ein|als|modus|mode|stil|style|look|design|farbstil|ansicht|optik)\b/g," ").replace(/\s+/g," ").trim();if(i&&/^(zurück|zurueck|normal|reset|back|standard|automatisch|auto)$/.test(r))return this.setStyleOverride("reset",null),P(t,"style_reset");Fn(this.building?.settings.styles_custom);let s={};for(let l of on())s[l.id]=[l.name??P(t,`style_${l.id}`)];let a=Ki(r,s);return a?(this.setStyleOverride(a,null),P(t,"style_set",{name:Ht(a)?.name??P(t,`style_${a}`)})):null}atStart(){return this.floorId===null||this.building?.floors.length===1&&!this.roomId}startViewOf(){return this.startView??this.building?.settings.start_view??null}currentView(){return this.viewer?.currentView()??null}resetView(){this._through=null,this.viewer?.resetView()}fire(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}toggleHolos(){this._holoShow=!this._holoShow;try{localStorage.setItem("homestudio.holos",this._holoShow?"1":"0")}catch{}}holoVisible(){return this.holograms??this._holoShow}cardsOn(){return(this.showEnergy||!!this.holograms)&&this.holoVisible()&&!this._cardsQuiet}toggleFlows(){this._flows=!this._flows;try{localStorage.setItem("homestudio.flows",this._flows?"1":"0")}catch{}this.syncDevices(!0)}renderEnergy(){let e=this._energy;if(!V("energy_pro")||!e||this.roomId||!this.showEnergy)return y;let t=i=>P(this.hass,i),n=[];if(e.consumption!==null&&n.push({cls:"total",label:t("energy_consumption"),value:de(this.hass,e.consumption)}),e.grid!==null){let i=e.grid<0;n.push({cls:i?"export":"grid",label:t(i?"energy_grid_export":"energy_grid_import"),value:de(this.hass,Math.abs(e.grid))})}if(e.solar!==null&&n.push({cls:"solar",label:t("energy_solar"),value:de(this.hass,e.solar)}),e.battery!==null||e.soc!==null){let i=[e.battery!==null?de(this.hass,Math.abs(e.battery)):null,e.soc!==null?`${Math.round(e.soc)} %`:null].filter(Boolean);n.push({cls:"battery",label:t("energy_battery"),value:i.join(" \xB7 ")})}return e.tariff&&n.push({cls:"tariff",label:t("energy_tariff"),value:`${re(this.hass,e.tariff.value,3)} ${e.tariff.unit}`.trim()}),f`<div class="hs3d-energy" aria-live="off">
      ${this._holoOn?y:n.map(i=>f`<div class="hs3d-energy-item hs3d-energy-${i.cls}"><span>${i.label}</span><b>${i.value}</b></div>`)}
      ${this.flows!==null?y:f`<button class="hs3d-energy-item hs3d-flow-toggle" aria-pressed=${this._flows} title=${`${t("flows_hint")} (${t(this._flows?"flow_on":"flow_off")})`} aria-label=${t("flows")} @click=${()=>this.toggleFlows()}>
        <span>${t("flows")}</span><b>⚡</b>
      </button>`}
      ${this.holograms!==null||!this._holos.length?y:f`<button class="hs3d-energy-item hs3d-flow-toggle" aria-pressed=${this._holoShow} title=${t("holos_hint")} aria-label=${t("holos")} @click=${()=>this.toggleHolos()}>
        <span>${t("holos")}</span><b>◫</b>
      </button>`}
    </div>`}renderLegend(){if(this.heatMode==="none"||this.heatMode==="values")return y;let e=Ui[this.heatMode],t=this.heatMode==="temperature",n=t?St(this.hass,e.stops[0][0]):e.stops[0][0],i=t?St(this.hass,e.stops[e.stops.length-1][0]):e.stops[e.stops.length-1][0],r=t?Ve(this.hass):e.unit,s=a=>P(this.hass,a);return f`<div class="hs3d-legend">
      <b>${s(`heat_${this.heatMode}`)}</b>
      <span class="hs3d-legend-bar" style="background:${ku(this.heatMode)}"></span>
      <span class="hs3d-legend-range"><span>${re(this.hass,n,0)} ${r}</span><span>${re(this.hass,i,0)} ${r}</span></span>
      ${this.heatValues.size?y:f`<span class="hs3d-legend-none">${s("heat_none_found")}</span>`}
    </div>`}sunPathToday(e){let t=e.config?.latitude,n=e.config?.longitude;if(typeof t!="number"||typeof n!="number")return null;let i=`${new Date().toDateString()},${t},${n}`;return this.sunPathKey!==i&&(this.sunPathKey=i,this.sunPathCache=zp(Date.now(),t,n)),this.sunPathCache}skyColor(){let e=xo[this.effectiveTheme()]??xo.neon,t=this._sky;return e.night[0].map((n,i)=>Math.round(n+(e.day[0][i]-n)*t))}watchLightning(e){if(!e){clearTimeout(this.flashTimer),this.flashTimer=void 0;return}if(this.flashTimer)return;let t=()=>{this.flashTimer=setTimeout(()=>{document.hidden||(this._flash=!0,setTimeout(()=>this._flash=!1,140)),t()},5e3+Math.random()*9e3)};t()}
hsHeatSwitchable(id){return /^(switch|input_boolean|fan)\.[a-z0-9_]+$/.test(id??"")&&["on","off"].includes(this.hass?.states?.[id]?.state)&&!this.replay}
async hsHeatToggle(id,label){if(this._hsHeatBusy||!this.hsHeatSwitchable(id))return;const state=this.hass.states[id].state,service=state==="on"?"turn_off":"turn_on";if(!confirm(label+" wirklich "+(state==="on"?"ausschalten":"einschalten")+"?"))return;this._hsHeatBusy=id;this._hsHeatError="";try{await this.hass.callService(id.split(".")[0],service,{entity_id:id})}catch(err){this._hsHeatError=String(err?.message??err)}finally{this._hsHeatBusy=null}}
hsRenderHeatPanel(){const selected=this._hsHeatSelection,b=this.shownBuilding();if(!selected||!b||this.thermalMode==="off"||this._walk)return y;const floor=b.floors.find(q=>q.id===selected.floorId),thermal=floor?.thermal,tank=selected.kind==="tank"?thermal?.tanks?.find(q=>q.id===selected.id):null,pipe=selected.kind==="pipe"?(selected.floorId==="site"?b.siteThermalPipes:thermal?.pipes)?.find(q=>q.id===selected.id):null;if(!tank&&!pipe)return y;
const states=this.hass?.states??{},items=[],ids=new Set,add=(label,id,control=false)=>{if(!id||ids.has(id))return;ids.add(id);items.push({label,id,control})},value=id=>{const s=states[id];return !s||["unknown","unavailable",""].includes(s.state)?"–":s.state==="on"?"An":s.state==="off"?"Aus":s.state+(s.attributes?.unit_of_measurement?" "+s.attributes.unit_of_measurement:"")},numeric=id=>{const s=states[id];return s&&s.state.trim()!==""&&Number.isFinite(Number(s.state))?Number(s.state):null},related=p=>{add(p.name||"Leitung",p.entity,true);for(const att of p.attachments??[])add(att.name,att.entity,att.kind==="pump")};
if(tank){const c=tank.infoCard??{};add("Temperatur oben",tank.top);add("Temperatur Mitte",tank.middle);add("Temperatur unten",tank.bottom);add("Vorlauf",c.supply);add("Rücklauf",c.return);add("Durchfluss",c.rate);add("Pumpe / Fluss",c.status,true);add(c.extraLabel||"Zusatzwert",c.extra);for(const [i,rod] of (tank.heaters??[]).entries())add("Heizstab "+(i+1),rod.entity,true);for(const p of thermal?.pipes??[])if(p.points?.some(q=>q.port?.startsWith(tank.id+":")))related(p);for(const p of b.siteThermalPipes??[])if(p.hsEndpoints?.some(q=>q.tank===tank.id||tank.id.endsWith(":"+q.tank)))related(p)}else related(pipe);
const hot=numeric(tank?.top),mid=numeric(tank?.middle),cold=numeric(tank?.bottom),flow=numeric(tank?.infoCard?.supply),ret=numeric(tank?.infoCard?.return),unit=id=>states[id]?.attributes?.unit_of_measurement,delta=flow!==null&&ret!==null&&unit(tank?.infoCard?.supply)===unit(tank?.infoCard?.return)&&["°C","C","K",undefined].includes(unit(tank?.infoCard?.supply))?(flow-ret).toFixed(1)+" K":"–",name=tank?.name??pipe?.name??"Wärme";
return f`<section aria-label="Wärme-Details" @pointerdown=${ev=>ev.stopPropagation()} @pointerup=${ev=>ev.stopPropagation()} @click=${ev=>ev.stopPropagation()} @wheel=${ev=>ev.stopPropagation()} style="position:absolute;z-index:90;top:12px;right:12px;bottom:12px;width:min(330px,calc(100% - 24px));overflow:auto;box-sizing:border-box;padding:16px;border:1px solid #71869b77;border-radius:20px;background:linear-gradient(145deg,#223344f5,#111b29f5);backdrop-filter:blur(18px);color:#eaf2f8;box-shadow:0 12px 35px #0006;pointer-events:auto;font:14px system-ui">
<div style="display:flex;align-items:center;gap:10px"><ha-icon icon=${tank?"mdi:water-boiler":"mdi:pipe"}></ha-icon><div style="flex:1;min-width:0"><small style="color:#9cb4c9">WÄRMESTUDIO</small><h3 style="margin:3px 0 0;overflow-wrap:anywhere">${name}</h3></div><button aria-label="Schließen" style="border:0;background:#ffffff16;color:inherit;border-radius:10px;padding:8px;cursor:pointer" @click=${()=>this._hsHeatSelection=null}>✕</button></div>
${tank?f`<div style="display:flex;gap:16px;align-items:center;justify-content:center;padding:18px 0"><div style="height:132px;width:76px;border-radius:22px;border:2px solid #a2b3c5;background:linear-gradient(180deg,${hot===null?"#536575":"#c95a42"} 0%,${mid===null?"#536575":"#bf9c64"} 50%,${cold===null?"#536575":"#3779b9"} 100%);box-shadow:inset 10px 0 18px #ffffff18;position:relative">${(tank.heaters??[]).map((rod,i)=>f`<div title=${"Heizstab "+(i+1)} style=${"position:absolute;left:8px;right:8px;height:7px;border-radius:4px;bottom:calc("+Math.max(3,Math.min(93,rod.height))+"%);background:"+(states[rod.entity]?.state==="on"?"#ff9b43;box-shadow:0 0 10px #ff8c28":"#94a3b8")}></div>`)}</div><div style="display:grid;gap:13px;font-size:13px"><span>Oben <b>${value(tank.top)}</b></span><span>Mitte <b>${value(tank.middle)}</b></span><span>Unten <b>${value(tank.bottom)}</b></span><span>ΔT <b>${delta}</b></span></div></div>`:y}
<div style="display:grid;gap:8px">${items.map(row=>f`<div style="display:flex;align-items:center;gap:8px;padding:10px;border-radius:12px;background:#ffffff0b;border:1px solid #ffffff15"><div style="flex:1;min-width:0;overflow-wrap:anywhere"><small style="color:#a7bdcf">${row.label}</small><div style="font-weight:600">${value(row.id)}</div></div>${row.control&&this.hsHeatSwitchable(row.id)?f`<button style="cursor:pointer;border:1px solid #7790a8;border-radius:9px;padding:8px;background:#243a4e;color:#fff" ?disabled=${!!this._hsHeatBusy} @click=${()=>this.hsHeatToggle(row.id,row.label)}>${states[row.id].state==="on"?"Ausschalten":"Einschalten"}</button>`:y}</div>`)}</div>${!items.length?f`<p>Keine Entitäten zugeordnet.</p>`:y}${this._hsHeatError?f`<p role="alert" style="color:#ffb5a4">${this._hsHeatError}</p>`:y}<p style="font-size:11px;color:#a7bdcf">Schaltbefehle nur über zugeordnete HA-Schalter. Sensoren sind reine Messwerte.</p></section>` }
render(){let e=this._sky,t=(p,u)=>`rgb(${p.map((b,_)=>Math.round(b+(u[_]-b)*e)).join(",")})`,n=xo[this.effectiveTheme()]??xo.neon,i=this.effectiveStyle().bg,r=wp(this.building?.settings.backdrop)??(i?`linear-gradient(180deg, ${i[0]}, ${i[1]})`:null),s=this.pinSize==="small"?.8:this.pinSize==="large"?1.25:1,a=this.building?.settings.floor_label_scale,l=typeof a=="number"&&Number.isFinite(a)?Math.min(1.5,Math.max(.3,a)):1,d=.35+.65*l,c=this.building?.settings.floor_label_info===!1?"none":"block",h=`--hs3d-floor-scale:${l};--hs3d-floor-text-scale:${d};--hs3d-floor-info-display:${c};--hs3d-pin-k:${s};--hs3d-room-scale:${I_(this.building)};--hs3d-sky:${t(n.night[0],n.day[0])};--hs3d-ground:${t(n.night[1],n.day[1])}${this.studioTransparent?";background:transparent":r?`;background:${r}`:""}`;return f`<div
      @touchstart=${this.keepTouch}
      @touchmove=${this.keepTouch}
      @touchend=${this.keepTouch}
      class="hs3d-stage ${this.effectiveTheme()==="day"?"hs3d-bright":""} ${this.roomLabels?"":"hs3d-no-room-names"} ${this._low?"hs3d-low":""} ${this.panelOpen?"hs3d-panel-open":""} ${this.controlsRight?"hs3d-side-right":""} ${this._alerts.length?"hs3d-has-alerts":""} ${this._through?"hs3d-through-on":""} ${this._flash?"hs3d-flash":""} ${this.replay?"hs3d-replay":""} ${this._spotHint?"hs3d-picking":""}"
      style=${h}
    >
      ${this.renderZoomBackground()}
      ${this._error?f`<p class="hs3d-error">${this._error}</p>`:y} ${this.clean?y:this.renderEnergy()} ${this.renderHologram()} ${this.clean?y:this.renderLegend()}
      ${this.clean&&this._find!==null&&!this._walk?this.renderFind():y}
      ${this.renderClock()} ${this.renderAlerts()} ${this.clean||this._walk?y:f`${this.renderHousehold()} ${this.renderThumbs()} ${this.renderScenes()} ${this.renderFind()} ${this.renderCentral()}`} ${this.clean?y:this.renderWalk()} ${this.renderSwipe()} ${this.renderInfo()} ${this.renderBinInfo()} ${this.hsRenderHeatPanel()} ${this.renderGangMenu()} ${this.renderThrough()} ${this.renderCamPop()} ${this.renderCameraWall()} ${this.renderSheet()} ${this.renderModulePopup()} ${this.renderSettings()} ${this.renderNote()} ${this.renderTourStop()}
       ${this.clean?y:this.renderProHint()} ${this.renderMenu()} ${this.renderEye()} ${this.building?.settings.surroundings?.on&&this.surroundings?f`<a class="hs3d-osm-credit" href=${tp} target="_blank" rel="noopener">© OpenStreetMap</a>`:y}
      ${this.renderMic()} ${this.renderFlyIn()}
      ${this._spotHint?f`<button class="hs3d-spot-hint" @click=${()=>this.viewer?.pickSpot(null)}>📍 ${this._spotHint} <span aria-hidden="true">✕</span></button>`:y}
      ${this._announce?f`<div class="hs3d-announce" role="status" @click=${()=>this._announce=null}>📢 ${this._announce}</div>`:y}
      ${this.pivotMark&&!this._walk?f`<span class="hs3d-pivot" aria-hidden="true"></span>`:y}
      ${this._micProbe&&this.hass?f`<hs3d-mic-probe .hass=${this.hass} .building=${this.building} @close=${()=>(this._micProbe=!1,ar())}></hs3d-mic-probe>`:y}
      ${this.showStats&&this._stats?f`<span class="hs3d-stats"
            ><b>${this._stats.fps?P(this.hass,"stats_fps",{fps:this._stats.fps,ms:this._stats.worstMs}):P(this.hass,"stats_idle")}</b>
            ${this._stats.busy.length?f`(${this._stats.busy.map(p=>P(this.hass,`stats_busy_${p}`)).join(", ")})`:y} ·
            ${P(this.hass,"stats",{calls:this._stats.calls,tris:this._stats.triangles.toLocaleString()})} ·
            ${P(this.hass,this._stats.low?"stats_low":"stats_full",{r:re(this.hass,this._stats.pixelRatio,2)})}${this.syncMs?` \xB7 sync ${re(this.hass,this.syncMs,1)} ms`:""}</span
          >`:y}
    </div>`}static styles=[Te,Fe,se`
      :host {
        display: block;
        position: relative;
        min-height: 200px;
      }
      /* a tag: light text on a solid dark plate, the bin's colour as its edge and a soft glow (coloured text – a
         blue paper bin's – was hard to read) */
      .hs3d-holo.hs3d-holo-bin {
        min-width: 0;
        width: auto;
        padding: 0;
        border-radius: 8px;
        pointer-events: none;
        border: 1.5px solid color-mix(in srgb, var(--bin) 85%, white);
        border-left-width: calc(6px * var(--hs3d-pin-k, 1));
        background: rgba(9, 13, 22, 0.94);
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        box-shadow: 0 0 16px color-mix(in srgb, var(--bin) 50%, transparent), 0 2px 6px rgba(0, 0, 0, 0.5);
        color: #f5f8ff;
        text-shadow: none;
      }
      /* the tags of bins, mailboxes and plants follow the symbol size like the pins' labels (#645) */
      .hs3d-holo-bin .hs3d-holo-body {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0;
        padding: calc(4px * var(--hs3d-pin-k, 1)) calc(10px * var(--hs3d-pin-k, 1));
        white-space: nowrap;
      }
      .hs3d-holo.hs3d-holo-later {
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
        border-color: color-mix(in srgb, var(--bin) 60%, #3a4252);
      }
      .hs3d-holo-bin b {
        font-size: calc(19px * var(--hs3d-pin-k, 1));
        font-weight: 700;
        line-height: 1.15;
        color: #ffffff;
      }
      .hs3d-holo-later b {
        font-weight: 600;
        color: #dfe5f0;
      }
      .hs3d-holo-bin span {
        font-size: calc(13px * var(--hs3d-pin-k, 1));
        line-height: 1.2;
        color: #cfd7e6;
      }
      /* put out already: a calm green edge, no glow */
      .hs3d-holo.hs3d-holo-out {
        border-color: #4ddf7a;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
      }
      .hs3d-holo-out b,
      .hs3d-holo-line-out b {
        color: #a8ffc2;
      }
      /* bins standing together: one plate, one line each in pickup order with its own colour edge */
      .hs3d-holo.hs3d-holo-bin.hs3d-holo-multi {
        border-color: rgba(190, 205, 230, 0.55);
        border-left-width: 1.5px;
      }
      .hs3d-holo-bin .hs3d-holo-lines {
        align-items: stretch;
        gap: calc(3px * var(--hs3d-pin-k, 1));
        padding: calc(5px * var(--hs3d-pin-k, 1)) calc(9px * var(--hs3d-pin-k, 1)) calc(5px * var(--hs3d-pin-k, 1)) calc(6px * var(--hs3d-pin-k, 1));
      }
      .hs3d-holo-line {
        display: flex;
        align-items: baseline;
        gap: calc(7px * var(--hs3d-pin-k, 1));
        border-left: calc(5px * var(--hs3d-pin-k, 1)) solid var(--bin);
        padding-left: calc(6px * var(--hs3d-pin-k, 1));
      }
      .hs3d-holo-line b {
        font-size: calc(16px * var(--hs3d-pin-k, 1));
      }
      .hs3d-holo-line-later b {
        font-weight: 600;
        color: #dfe5f0;
      }
      .hs3d-holo-line-later {
        border-left-color: color-mix(in srgb, var(--bin) 65%, #3a4252);
      }
      /* a mailbox's or a plant's tag from afar: a round symbol (the text comes back close up) */
      .hs3d-holo-sym {
        display: none;
      }
      .hs3d-holo.hs3d-holo-bin.hs3d-holo-far {
        border-radius: 50%;
        border-width: 2px;
      }
      .hs3d-holo-far .hs3d-holo-body {
        display: none;
      }
      .hs3d-holo-far .hs3d-holo-sym {
        display: flex;
        align-items: center;
        justify-content: center;
        width: calc(34px * var(--hs3d-pin-k, 1));
        height: calc(34px * var(--hs3d-pin-k, 1));
        color: #ffffff;
      }
      .hs3d-holo-far .hs3d-holo-sym svg {
        width: 62%;
        height: 62%;
      }
      .hs3d-holo-link[style*="--bin"] line,
      .hs3d-holo-link[style*="--bin"] circle {
        stroke: var(--bin);
      }
      /* two classes, like the bin bubble: the info bubbles' rule (.hs3d-swipe) lets taps through – its buttons must
         take them (#868) */
      .hs3d-swipe.hs3d-gang-menu {
        display: flex;
        flex-direction: column;
        gap: 6px;
        z-index: 6;
        pointer-events: auto;
      }
      .hs3d-gang-menu .hs3d-chip {
        text-align: left;
      }
      .hs3d-gang-menu .hs3d-gang-on {
        border-color: var(--hs3d-accent, #37e0ff);
        box-shadow: 0 0 10px rgba(55, 224, 255, 0.35);
      }
      .hs3d-gang-menu small {
        opacity: 0.7;
      }
      .hs3d-pivot {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 22px;
        height: 22px;
        margin: -11px 0 0 -11px;
        border: 1.5px solid color-mix(in srgb, var(--hs3d-accent, #37e0ff) 75%, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 2;
      }
      .hs3d-pivot::before,
      .hs3d-pivot::after {
        content: "";
        position: absolute;
        background: color-mix(in srgb, var(--hs3d-accent, #37e0ff) 75%, transparent);
      }
      .hs3d-pivot::before {
        left: 50%;
        top: -6px;
        bottom: -6px;
        width: 1.5px;
        margin-left: -0.75px;
      }
      .hs3d-pivot::after {
        top: 50%;
        left: -6px;
        right: -6px;
        height: 1.5px;
        margin-top: -0.75px;
      }
      /* two classes: the info bubbles' own rule (.hs3d-swipe, further down) lets taps through to the house and
         would win over a single class – this bubble has a button (#793) */
      .hs3d-swipe.hs3d-bin-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
        cursor: pointer;
        pointer-events: auto;
      }
      .hs3d-swipe.hs3d-bin-info .hs3d-bin-out {
        pointer-events: auto;
      }
      .hs3d-bin-info small {
        opacity: 0.7;
        font-weight: 400;
      }
      .hs3d-bin-info .hs3d-bin-out {
        margin-top: 6px;
        padding: 7px 12px;
        border-radius: 999px;
        border: 1px solid rgba(190, 205, 230, 0.55);
        background: rgba(255, 255, 255, 0.08);
        color: #f5f8ff;
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }
      .hs3d-bin-info .hs3d-bin-out-on {
        border-color: #4ddf7a;
        background: rgba(77, 223, 122, 0.16);
        color: #a8ffc2;
      }
      .hs3d-hh {
        position: absolute;
        right: 12px;
        top: 58px;
        z-index: 3;
        width: min(250px, calc(100% - 24px));
        display: flex;
        flex-direction: column;
        gap: 2px;
        padding: 6px;
        border-radius: 14px;
        background: rgba(10, 18, 34, 0.72);
        border: 1px solid rgba(110, 220, 255, 0.28);
        backdrop-filter: blur(8px);
        box-shadow: 0 6px 22px rgba(0, 0, 0, 0.35);
      }
      .hs3d-hh-folded {
        width: auto;
      }
      .hs3d-hh button {
        font: inherit;
        color: inherit;
        background: none;
        border: 0;
        text-align: left;
        cursor: pointer;
        border-radius: 9px;
      }
      .hs3d-hh-head {
        font-size: 12px;
        font-weight: 600;
        padding: 3px 6px;
        opacity: 0.9;
      }
      .hs3d-hh-head b {
        margin-left: 4px;
        color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-hh-row {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        padding: 5px 6px;
      }
      .hs3d-hh-row:hover:not(:disabled) {
        background: rgba(255, 255, 255, 0.06);
      }
      .hs3d-hh-row:disabled {
        cursor: default;
      }
      .hs3d-hh-hot .hs3d-hh-icon {
        color: #ffb547;
      }
      .hs3d-hh-icon {
        flex: none;
        display: inline-flex;
        color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-alert-banner {
        position: absolute;
        left: 50%;
        top: 10px;
        transform: translateX(-50%);
        display: flex;
        justify-content: center;
        gap: 6px;
        max-width: calc(100% - 24px);
        z-index: 4;
      }
      .hs3d-alert {
        flex: 0 1 auto;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: 7px 14px 7px 12px;
        border: 0;
        border-left: 4px solid #ff3b4f;
        border-radius: 12px;
        background: var(--hs3d-chrome-solid);
        color: var(--hs3d-text);
        font: 600 13.5px var(--hs3d-font);
        box-shadow: 0 0 18px rgba(255, 59, 79, 0.35);
        cursor: pointer;
        animation: hs3d-alert-pulse 1.2s ease-in-out infinite;
      }
      .hs3d-alert-water,
      .hs3d-alert-window_rain {
        border-left-color: #4fb3ff;
        box-shadow: 0 0 18px rgba(79, 179, 255, 0.35);
      }
      .hs3d-alert-alarm_pending {
        border-left-color: #ffb547;
        box-shadow: 0 0 18px rgba(255, 181, 71, 0.35);
      }
      .hs3d-alert-more {
        align-self: center;
        color: var(--hs3d-muted);
        font-size: 13px;
      }
      @keyframes hs3d-alert-pulse {
        50% {
          box-shadow: 0 0 4px transparent;
        }
      }
      .hs3d-has-alerts .hs3d-energy {
        top: 58px;
      }
      .hs3d-scenes {
        position: absolute;
        left: 60px;
        right: 60px;
        bottom: calc(10px + var(--hs3d-bottom-inset, 0px));
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
        z-index: 2;
        pointer-events: none;
      }
      .hs3d-scenes .hs3d-chip {
        pointer-events: auto;
      }
      @media (prefers-reduced-motion: reduce) {
        .hs3d-alert,
        .hs3d-dev-found {
          animation: none;
        }
      }
      .hs3d-stage {
        position: absolute;
        inset: 0;
        overflow: hidden;
        container-type: size;
        container-name: hs3d;
        background: radial-gradient(ellipse at 50% 35%, var(--hs3d-sky, var(--hs3d-bg2)), var(--hs3d-ground, var(--hs3d-bg)) 72%);
        transition: background 2s ease;
        isolation: isolate;
      }
      /* under everything on the stage, above the stage's own background (the stage isolates its layers) */
      .hs3d-zoom-bg {
        position: absolute;
        inset: 0;
        z-index: -1;
        pointer-events: none;
      }
      /* while a spot is picked, names and pins on the view let the tap through to the plan */
      .hs3d-picking .hs3d-labels,
      .hs3d-picking .hs3d-labels * {
        pointer-events: none !important;
      }
      .hs3d-picking .hs3d-canvas {
        cursor: crosshair;
      }
      /* a module asks for a spot: the hint stands at the top until the tap (a tap on it cancels) */
      .hs3d-spot-hint {
        position: absolute;
        top: calc(12px + env(safe-area-inset-top, 0px));
        left: 50%;
        transform: translateX(-50%);
        z-index: 25;
        padding: 8px 14px;
        border-radius: 999px;
        border: 1px solid rgba(62, 232, 255, 0.6);
        background: rgba(6, 12, 24, 0.85);
        color: #e6ecff;
        font: inherit;
        font-size: 14px;
        cursor: pointer;
        box-shadow: 0 0 18px rgba(62, 232, 255, 0.25);
      }
      /* the real sky (drawn by the 3D view): first on the stage, so the zoom style's background lies over it */
      .hs3d-sky {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        z-index: -1;
        pointer-events: none;
      }
      .hs3d-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        touch-action: none;
        cursor: grab;
      }
      .hs3d-canvas:active {
        cursor: grabbing;
      }
      .hs3d-labels {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .hs3d-pin-info {
        display: grid;
        gap: 1px;
        text-align: center;
      }
      .hs3d-pin-info small {
        font-size: calc(11px * var(--hs3d-room-scale, 1));
        font-weight: 500;
        opacity: 0.9;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-pin {
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: auto;
        font: 600 12.5px var(--hs3d-title-font);
        color: var(--hs3d-text);
        background: var(--hs3d-chrome);
        border: 1px solid var(--hs3d-line);
        border-radius: 10px;
        padding: 5px 10px;
        cursor: pointer;
        white-space: nowrap;
        backdrop-filter: blur(6px);
        box-shadow: var(--hs3d-shadow);
      }
      /* the house's size of the room names (idea: Banhammer1919) */
      .hs3d-pin[data-room] {
        font-size: calc(12.5px * var(--hs3d-room-scale, 1));
        padding: calc(5px * var(--hs3d-room-scale, 1)) calc(10px * var(--hs3d-room-scale, 1));
        border-radius: calc(10px * var(--hs3d-room-scale, 1));
      }
      .hs3d-pin-floor {
        display: grid;
        justify-items: start;
        gap: calc(1px * var(--hs3d-floor-scale, 1));
        padding: calc(8px * var(--hs3d-floor-scale, 1)) calc(14px * var(--hs3d-floor-scale, 1));
        border-radius: calc(12px * var(--hs3d-floor-scale, 1));
        background: var(--hs3d-accent);
        color: var(--hs3d-accent-text);
        border-color: transparent;
        box-shadow: 0 0 calc(22px * var(--hs3d-floor-scale, 1)) rgba(55, 224, 255, 0.28);
      }
      .hs3d-pin-floor b {
        font: 700 15px var(--hs3d-title-font);
        font-size: calc(15px * var(--hs3d-floor-text-scale, 1));
        letter-spacing: -0.01em;
      }
      .hs3d-pin-floor span {
        display: var(--hs3d-floor-info-display, block);
        font: 500 12px var(--hs3d-font);
        font-size: calc(12px * var(--hs3d-floor-text-scale, 1));
        opacity: 0.78;
      }
      .hs3d-pin-floor span:empty { display: none; }
      .hs3d-dev {
        position: absolute;
        left: 0;
        top: 0;
        pointer-events: auto;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px;
        border-radius: 999px;
        border: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome);
        color: var(--hs3d-muted);
        /* the symbol size (small 0.8, normal 1, large 1.25) scales the pin from inside, not its position */
        font: 600 calc(12px * var(--hs3d-pin-k, 1)) var(--hs3d-font);
        cursor: pointer;
        white-space: nowrap;
        backdrop-filter: blur(6px);
        touch-action: manipulation;
        -webkit-user-select: none;
        user-select: none;
        transition: opacity 0.2s ease;
      }
      .hs3d-dev-icon {
        display: grid;
        place-items: center;
        width: calc(24px * var(--hs3d-pin-k, 1));
        height: calc(24px * var(--hs3d-pin-k, 1));
        border-radius: 50%;
        background: rgba(91, 124, 255, 0.14);
      }
      .hs3d-dev-icon svg {
        width: calc(18px * var(--hs3d-pin-k, 1));
        height: calc(18px * var(--hs3d-pin-k, 1));
      }
      .hs3d-dev[data-entity^="trail:"] {
        padding: 2px 4px 2px 2px;
        font-size: 11px;
        border-color: rgba(55, 224, 255, 0.5);
      }
      .hs3d-dev[data-entity^="trail:"] .hs3d-dev-icon {
        color: #37e0ff;
      }
      .hs3d-dev[data-entity^="trail:"] .hs3d-dev-text {
        display: inline;
      }
      .hs3d-dev-text {
        display: none;
        padding-right: 6px;
        color: var(--hs3d-text);
        font-variant-numeric: tabular-nums;
        max-width: 160px;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .hs3d-dev-watt:empty {
        display: none;
      }
      .hs3d-dev-watt {
        padding: 1px 6px 1px 0;
        color: #37e0ff;
        font-variant-numeric: tabular-nums;
        font-weight: 700;
      }
      .hs3d-dev-on .hs3d-dev-watt {
        color: #2a1a00;
      }
      .hs3d-person {
        position: absolute;
        left: 0;
        top: 0;
        width: 30px;
        height: 30px;
        pointer-events: auto;
      }
      .hs3d-person-tap {
        cursor: pointer;
      }
      .hs3d-person-face {
        display: grid;
        place-items: center;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        overflow: hidden;
        background: var(--hs3d-pc, #ff5fd2);
        color: #fff;
        font: 700 12px var(--hs3d-font);
        box-shadow:
          0 0 0 2px color-mix(in srgb, var(--hs3d-pc, #ff5fd2) 55%, transparent),
          0 0 18px var(--hs3d-pc, #ff5fd2);
      }
      .hs3d-person img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .hs3d-person-figure {
        width: auto;
        height: auto;
      }
      .hs3d-person-figure .hs3d-person-face {
        display: none;
      }
      .hs3d-person-figure .hs3d-person-tag {
        position: static;
        display: block;
        transform: none;
      }
      .hs3d-person-tag {
        position: absolute;
        left: 50%;
        top: calc(100% + 4px);
        transform: translateX(-50%);
        padding: 1px 7px;
        border-radius: 8px;
        background: rgba(8, 14, 28, 0.82);
        border: 1px solid color-mix(in srgb, var(--hs3d-pc, #ff5fd2) 60%, transparent);
        color: #fff;
        font: 600 11px var(--hs3d-font);
        white-space: nowrap;
      }
      .hs3d-person[hidden] {
        display: none;
      }
      /* room names off: the pins go, but the "values" stay (without the name) */
      .hs3d-no-room-names .hs3d-pin:not(.hs3d-pin-info),
      .hs3d-no-room-names .hs3d-pin-info .hs3d-pin-name {
        display: none !important;
      }
      /* tablet level: blur over the canvas and glowing shadows are expensive on weak GPUs */
      .hs3d-stage.hs3d-low {
        transition: none;
      }
      .hs3d-low * { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
      .hs3d-low .hs3d-pin,
      .hs3d-low .hs3d-dev,
      .hs3d-low .hs3d-dev-on,
      .hs3d-low .hs3d-energy-item,
      .hs3d-low .hs3d-find input,
      .hs3d-low .hs3d-find-list,
      .hs3d-low .hs3d-find-btn,
      .hs3d-low .hs3d-swipe,
      .hs3d-low .hs3d-thumb {
        backdrop-filter: none;
        box-shadow: none;
        transition: none;
      }
      /* a shadow that pulses repaints the warning every frame: it glows steadily on the tablet level */
      .hs3d-low .hs3d-alert {
        animation: none;
      }
      .hs3d-low .hs3d-holo-link line,
      .hs3d-low .hs3d-holo-link circle,
      .hs3d-low .hs3d-holo-curve {
        filter: none;
      }
      .hs3d-thumbs {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: calc(100% - 140px);
        overflow-y: auto;
        scrollbar-width: none;
        z-index: 2;
      }
      .hs3d-thumb {
        position: relative;
        display: grid;
        padding: 0;
        width: 150px;
        border: 1px solid var(--hs3d-line);
        border-radius: 14px;
        background: color-mix(in srgb, var(--hs3d-chrome) 70%, transparent);
        color: var(--hs3d-text);
        cursor: pointer;
        overflow: hidden;
        font: inherit;
        box-shadow: var(--hs3d-shadow);
        opacity: 0.72;
        transition: opacity 0.15s, border-color 0.15s;
      }
      .hs3d-thumb:hover,
      .hs3d-thumb[aria-pressed="true"] {
        opacity: 1;
      }
      .hs3d-thumb[aria-pressed="true"] {
        border-color: var(--hs3d-accent);
        box-shadow: var(--hs3d-shadow), 0 0 0 1px var(--hs3d-accent), 0 0 18px rgba(55, 224, 255, 0.25);
      }
      .hs3d-thumb img {
        display: block;
        width: 100%;
        aspect-ratio: 4 / 3;
      }
      .hs3d-thumb span {
        position: absolute;
        left: 8px;
        bottom: 6px;
        font-size: 12px;
        font-weight: 600;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
      }
      .hs3d-thumbs-fold {
        align-self: flex-start;
        width: 26px;
        height: 22px;
        padding: 0;
        border: 1px solid var(--hs3d-line);
        border-radius: 8px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        font-size: 11px;
        cursor: pointer;
      }
      /* folded: plain floor buttons with their names, no pictures (D177) */
      .hs3d-thumbs-compact .hs3d-thumb {
        padding: 6px 10px;
        min-width: 0;
      }
      .hs3d-thumbs-compact .hs3d-thumb span {
        position: static;
        background: none;
        padding: 0;
      }
      .hs3d-thumb-house {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 10px;
      }
      .hs3d-thumb-house span {
        position: static;
        text-shadow: none;
      }
      .hs3d-thumbs-small .hs3d-thumb {
        width: 104px;
      }
      /* at the top right, clear of the floor pictures and the switch rows (a card moves it beside its own buttons) */
      .hs3d-walk-btn {
        position: absolute;
        z-index: 3;
        top: 12px;
        right: var(--hs3d-walk-right, 12px);
        height: 38px;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 14px 0 10px;
        font: inherit;
        font-weight: 700;
        font-size: 14px;
        border: 1px solid rgba(55, 224, 255, 0.45);
        border-radius: 13px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        cursor: pointer;
      }
      .hs3d-walk-surface {
        position: absolute;
        inset: 0;
        z-index: 4;
        touch-action: none;
        cursor: grab;
      }
      .hs3d-walk-top {
        position: absolute;
        z-index: 5;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: none;
        white-space: nowrap;
      }
      .hs3d-walk-room,
      .hs3d-walk-exit,
      .hs3d-walk-hint {
        padding: 8px 14px;
        border-radius: 14px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        font: inherit;
        font-weight: 700;
      }
      .hs3d-walk-exit {
        border: 0;
        cursor: pointer;
        pointer-events: auto;
      }
      .hs3d-walk-hint {
        position: absolute;
        z-index: 5;
        left: 50%;
        top: 62px;
        transform: translateX(-50%);
        max-width: min(560px, calc(100% - 32px));
        font-weight: 500;
        font-size: 13px;
        text-align: center;
        pointer-events: none;
      }
      .hs3d-walk-stick {
        position: absolute;
        z-index: 5;
        right: 18px;
        bottom: calc(18px + var(--hs3d-bottom-inset, 0px));
        width: 112px;
        height: 112px;
        border-radius: 50%;
        background: rgba(14, 21, 38, 0.55);
        border: 1px solid var(--hs3d-line);
        display: grid;
        place-items: center;
        touch-action: none;
      }
      .hs3d-walk-stick span {
        width: 46px;
        height: 46px;
        border-radius: 50%;
        background: var(--hs3d-accent);
        box-shadow: 0 0 16px rgba(55, 224, 255, 0.5);
        pointer-events: none;
      }
      /* with a mouse the stick is not needed */
      @media (pointer: fine) {
        .hs3d-walk-stick {
          display: none;
        }
      }
      :host([studio-overview]) .hs3d-alert-banner {top:64px;max-width:calc(100% - 26px);overflow:auto;scrollbar-width:thin}
      :host([studio-overview]) .hs3d-alert {min-width:min(190px,42cqw)}
      :host([studio-overview]) .hs3d-find-btn,:host([studio-overview]) .hs3d-pin-floor {display:none!important}
      :host([studio-overview]) .hs3d-pin[data-room]{background:#162836e8;color:#f3fafa;border-color:#c7f6f32b;border-radius:12px;box-shadow:0 4px 10px #0002}
      :host([studio-overview]) .hs3d-pin.hs3d-pin-active{background:#214b41;border-color:#a4e8d9;color:#c5fbec}
      .hs3d-find-btn {
        position: absolute;
        left: 12px;
        bottom: calc(10px + var(--hs3d-bottom-inset, 0px));
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 13px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        cursor: pointer;
      }
      /* the star sits above the search button, its menu opens above it */
      .hs3d-central-btn {
        position: absolute;
        left: 12px;
        bottom: calc(56px + var(--hs3d-bottom-inset, 0px));
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 13px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        cursor: pointer;
        z-index: 3;
      }
      .hs3d-central-on {
        color: var(--hs3d-accent);
      }
      .hs3d-central {
        position: absolute;
        left: 12px;
        bottom: calc(104px + var(--hs3d-bottom-inset, 0px));
        width: min(320px, calc(100% - 24px));
        max-height: calc(100% - 140px);
        overflow-y: auto;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 12px 14px;
        border: 1px solid var(--hs3d-line);
        border-radius: 16px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(10px);
        z-index: 4;
      }
      .hs3d-central > b {
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        opacity: 0.7;
      }
      .hs3d-central-row {
        display: grid;
        grid-template-columns: 1fr auto auto;
        gap: 6px;
        align-items: center;
      }
      .hs3d-central-row small {
        opacity: 0.6;
      }
      .hs3d-central .hs3d-btn {
        min-width: 64px;
      }
      .hs3d-central-armed {
        background: #ff8a3d !important;
        color: #1a0d00 !important;
      }
      .hs3d-central-favs {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .hs3d-own-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .hs3d-own-btn ha-icon {
        --mdc-icon-size: 18px;
      }
      .hs3d-central-hint {
        margin: 0;
        font-size: 13px;
        opacity: 0.7;
      }
      .hs3d-low .hs3d-central {
        backdrop-filter: none;
      }
      /* the eye sits beside the search button; alone in the corner once the view is clean */
      .hs3d-osm-credit {
        position: absolute;
        right: 8px;
        bottom: 4px;
        z-index: 3;
        font-size: 10px;
        color: var(--hs3d-muted, rgba(200, 210, 230, 0.7));
        opacity: 0.75;
        text-decoration: none;
      }
      .hs3d-eye {
        position: absolute;
        left: 56px;
        bottom: calc(10px + var(--hs3d-bottom-inset, 0px));
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--hs3d-text);
        cursor: pointer;
        z-index: 4;
      }
      /* the clock in a corner of the view (view settings / card option clock) */
      .hs3d-clock {
        position: absolute;
        z-index: 4;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        padding: 8px 14px;
        border-radius: 14px;
        background: rgba(4, 16, 24, 0.55);
        color: var(--hs3d-text);
        line-height: 1.1;
        pointer-events: none;
        backdrop-filter: blur(6px);
      }
      .hs3d-clock b {
        font-size: 30px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        letter-spacing: 0.02em;
      }
      .hs3d-clock span {
        font-size: 13px;
        color: var(--hs3d-muted);
      }
      /* at the top it sits under the energy strip and the walk button */
      .hs3d-clock-tl {
        top: 64px;
        left: 12px;
      }
      .hs3d-clock-tr {
        top: 64px;
        right: 12px;
      }
      .hs3d-clock-bl {
        bottom: calc(66px + var(--hs3d-bottom-inset, 0px));
        left: 12px;
      }
      .hs3d-clock-br {
        bottom: calc(66px + var(--hs3d-bottom-inset, 0px));
        right: 12px;
      }
      .hs3d-mic {
        position: absolute;
        bottom: calc(6px + var(--hs3d-bottom-inset, 0px));
        /* a big target: it is tapped from across the room, often with a thumb */
        width: 52px;
        height: 52px;
        touch-action: manipulation;
        display: grid;
        place-items: center;
        padding: 0;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.35);
        background: rgba(8, 16, 34, 0.7);
        color: var(--hs3d-text);
        cursor: pointer;
        z-index: 4;
      }
      .hs3d-mic-on {
        color: #ff5a6a;
        border-color: #ff5a6a;
        box-shadow: 0 0 12px rgba(255, 90, 106, 0.7);
      }
      .hs3d-mic-say {
        position: absolute;
        bottom: calc(66px + var(--hs3d-bottom-inset, 0px));
        max-width: min(420px, calc(100% - 80px));
        padding: 6px 12px;
        border-radius: 14px;
        background: rgba(8, 16, 34, 0.85);
        border: 1px solid rgba(160, 240, 255, 0.35);
        color: var(--hs3d-text);
        font-size: 14px;
        z-index: 4;
      }
      .hs3d-announce {
        position: absolute;
        left: 50%;
        top: 18%;
        transform: translateX(-50%);
        max-width: min(640px, calc(100% - 32px));
        padding: 16px 26px;
        border-radius: 18px;
        background: rgba(8, 16, 34, 0.9);
        border: 1px solid rgba(160, 240, 255, 0.6);
        box-shadow: 0 0 24px rgba(0, 229, 255, 0.35);
        color: var(--hs3d-text);
        font-size: clamp(20px, 4vw, 34px);
        text-align: center;
        z-index: 6;
      }
      .hs3d-mic-err {
        border-color: rgba(255, 90, 106, 0.7);
      }
      .hs3d-eye-clean {
        left: 12px;
        opacity: 0.55;
      }
      .hs3d-eye:hover,
      .hs3d-eye-clean:hover {
        opacity: 1;
      }
      .hs3d-find {
        position: absolute;
        left: 12px;
        bottom: calc(10px + var(--hs3d-bottom-inset, 0px));
        width: min(340px, calc(100% - 24px));
        display: flex;
        flex-direction: column-reverse;
        gap: 6px;
        z-index: 3;
      }
      /* opened from the phone view's "More": above the line that says what needs a look */
      .hs3d-find-up {
        bottom: calc(66px + var(--hs3d-bottom-inset, 0px));
      }
      .hs3d-find input {
        box-sizing: border-box;
        width: 100%;
        height: 42px;
        padding: 0 42px 0 14px;
        border: 1px solid var(--hs3d-line);
        border-radius: 14px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        font: inherit;
        font-size: 15px;
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(8px);
      }
      .hs3d-find-close {
        position: absolute;
        right: 6px;
        bottom: 6px;
        width: 30px;
        height: 30px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--hs3d-muted);
        cursor: pointer;
      }
      .hs3d-find-list {
        display: grid;
        padding: 6px;
        border-radius: 14px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(8px);
      }
      .hs3d-find-list button {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 10px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--hs3d-text);
        text-align: left;
        font: inherit;
        cursor: pointer;
      }
      .hs3d-find-list button:hover,
      .hs3d-find-list button:focus-visible {
        background: rgba(127, 127, 127, 0.14);
      }
      .hs3d-find-list b {
        display: block;
        font-weight: 600;
      }
      .hs3d-find-list small,
      .hs3d-find-list p {
        color: var(--hs3d-muted);
        font-size: 12px;
        margin: 0;
      }
      .hs3d-find-list p {
        padding: 8px 10px;
      }
      .hs3d-find-icon {
        display: grid;
        place-items: center;
        width: 30px;
        height: 30px;
        border-radius: 10px;
        background: rgba(127, 127, 127, 0.15);
        flex: none;
      }
      .hs3d-find-icon svg {
        width: 16px;
        height: 16px;
      }
      .hs3d-swipe {
        position: absolute;
        transform: translate(-50%, calc(-100% - 28px));
        display: grid;
        grid-template-columns: auto auto;
        align-items: center;
        gap: 2px 12px;
        padding: 8px 12px;
        border-radius: 14px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow);
        pointer-events: none;
        white-space: nowrap;
        z-index: 4;
      }
      /* time travel: the clock sits at the top centre, the warnings below it */
      .hs3d-replay .hs3d-alert-banner {
        top: 74px;
      }
      /* the time bar takes the bottom: the heat legend moves up under the energy values */
      .hs3d-replay .hs3d-legend,
      .hs3d-replay.hs3d-has-alerts .hs3d-legend {
        bottom: auto;
        top: 62px;
      }
      .hs3d-replay .hs3d-energy {
        max-width: calc(50% - 96px);
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        pointer-events: auto;
      }
      .hs3d-replay .hs3d-energy > * {
        flex: none;
      }
      /* the warnings sit below the clock, so the energy values stay at the top */
      .hs3d-replay.hs3d-has-alerts .hs3d-energy {
        top: 10px;
      }
      @container hs3d (max-width: 700px) {
        .hs3d-replay .hs3d-energy,
        .hs3d-replay.hs3d-has-alerts .hs3d-energy {
          top: 68px;
          max-width: calc(100% - 24px);
        }
        .hs3d-replay .hs3d-alert-banner,
        .hs3d-replay .hs3d-legend {
          top: 116px;
        }
        .hs3d-replay.hs3d-has-alerts .hs3d-legend {
          top: 164px;
        }
      }
      .hs3d-info {
        max-width: min(230px, calc(100% - 16px));
        overflow-wrap: anywhere;
        grid-template-columns: auto;
        z-index: 5;
      }
      .hs3d-swipe.hs3d-info b {
        font-size: 15px;
      }
      .hs3d-swipe span {
        font-size: 12px;
        color: var(--hs3d-muted);
      }
      .hs3d-swipe b {
        grid-row: 2;
        font: 700 22px var(--hs3d-title-font);
      }
      .hs3d-swipe i {
        grid-row: 1 / 3;
        grid-column: 2;
        position: relative;
        width: 10px;
        height: 44px;
        border-radius: 5px;
        background: rgba(127, 127, 127, 0.25);
        overflow: hidden;
      }
      .hs3d-swipe em {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        background: var(--hs3d-warm);
      }
      .hs3d-menu-backdrop {
        position: absolute;
        inset: 0;
        z-index: 5;
      }
      .hs3d-central-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .hs3d-central-top > b {
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hs3d-muted);
      }
      .hs3d-central-gear {
        padding: 4px 10px;
        font-size: 12px;
      }
      /* a module's sheet and the ⚙ settings: a glass box in the middle, over a dim backdrop */
      .hs3d-sheet-backdrop {
        position: absolute;
        inset: 0;
        z-index: 7;
        background: rgba(4, 8, 16, 0.35);
      }
      .hs3d-pop {
        width: min(560px, calc(100% - 24px));
      }
      .hs3d-pop.hs3d-pop-wide {
        width: min(960px, calc(100% - 24px));
      }
      .hs3d-pop-big {
        display: block;
        width: 100%;
        max-height: calc(100vh - 160px);
        object-fit: contain;
        border-radius: 12px;
        background: #000;
      }
      .hs3d-pop-groups {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .hs3d-pop-groups h4 {
        margin: 0 0 6px;
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-strong h4 {
        color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-pop-row {
        display: grid;
        grid-template-columns: 96px 1fr;
        gap: 10px;
        align-items: baseline;
        padding: 6px 0 6px 12px;
        border-left: 3px solid var(--cal, #37e0ff);
        margin-bottom: 4px;
      }
      .hs3d-pop-lead {
        font-variant-numeric: tabular-nums;
        color: var(--hs3d-muted, #8fa0c0);
        font-size: 13px;
      }
      .hs3d-pop-sum {
        font-size: 15px;
      }
      .hs3d-pop-sum small {
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-media,
      .hs3d-pop-person {
        display: flex;
        gap: 16px;
        align-items: center;
      }
      .hs3d-pop-cover {
        width: 160px;
        height: 160px;
        object-fit: cover;
        border-radius: 12px;
        background: #000;
        flex: none;
      }
      .hs3d-pop-sym {
        font-size: 72px;
        line-height: 1;
        flex: none;
      }
      .hs3d-pop-mediatext {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
      }
      .hs3d-pop-mediatext b {
        font-size: 18px;
      }
      .hs3d-pop-mediatext span {
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-ctl {
        display: flex;
        gap: 8px;
        margin-top: 6px;
      }
      .hs3d-pop-rowlive .hs3d-pop-lead {
        color: var(--hs3d-accent, #37e0ff);
        font-weight: 700;
      }
      .hs3d-pop-groups h4 {
        cursor: pointer;
      }
      .hs3d-pop-sum em {
        display: block;
        font-style: normal;
        font-size: 13px;
        color: var(--hs3d-muted, #8fa0c0);
        margin-top: 2px;
      }
      .hs3d-pop-form {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        margin-top: 6px;
      }
      .hs3d-pop-in {
        flex: 1 1 140px;
        min-width: 0;
        padding: 8px 10px;
        border-radius: 10px;
        border: 1px solid var(--hs3d-line);
        background: rgba(255, 255, 255, 0.06);
        color: inherit;
        font: inherit;
      }
      .hs3d-pop-addbtn {
        align-self: flex-start;
        margin-top: 4px;
      }
      .hs3d-pop-todo {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .hs3d-pop-todoitem {
        display: flex;
        gap: 12px;
        align-items: center;
        padding: 8px 6px;
        border-radius: 10px;
        font-size: 16px;
        cursor: pointer;
      }
      .hs3d-pop-todoitem:hover {
        background: rgba(255, 255, 255, 0.05);
      }
      .hs3d-pop-todoitem input {
        width: 22px;
        height: 22px;
        accent-color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-pop-done span {
        text-decoration: line-through;
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-people {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .hs3d-pop-personrow {
        display: flex;
        gap: 12px;
        align-items: center;
        opacity: 0.6;
      }
      .hs3d-pop-personrow.hs3d-pop-bright {
        opacity: 1;
      }
      .hs3d-pop-personrow img,
      .hs3d-pop-initial {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        object-fit: cover;
        background: rgba(255, 255, 255, 0.1);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        flex: none;
      }
      .hs3d-pop-personrow div {
        display: flex;
        flex-direction: column;
      }
      .hs3d-pop-personrow span {
        color: var(--hs3d-muted, #8fa0c0);
        font-size: 13px;
      }
      .hs3d-pop-h {
        margin: 10px 0 4px;
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-line {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 12px;
        align-items: baseline;
        font-size: 18px;
      }
      .hs3d-pop-line span + span {
        color: var(--hs3d-muted, #8fa0c0);
        font-size: 14px;
      }
      .hs3d-pop-line em,
      .hs3d-pop-mediatext em {
        font-style: normal;
        color: var(--hs3d-accent, #37e0ff);
        font-size: 14px;
      }
      .hs3d-pop-waste {
        margin: 0;
      }
      .hs3d-pop-tiles {
        display: flex;
        gap: 10px;
        margin-top: 12px;
      }
      .hs3d-pop-tiles div {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 8px 4px;
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.05);
      }
      .hs3d-pop-tiles span {
        font-size: 26px;
      }
      .hs3d-pop-tiles small {
        color: var(--hs3d-muted, #8fa0c0);
      }
      .hs3d-pop-live {
        aspect-ratio: 16 / 9;
        overflow: hidden;
      }
      .hs3d-sheet {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        width: min(440px, calc(100% - 24px));
        max-height: calc(100% - 40px);
        overflow-y: auto;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 14px 16px 16px;
        border: 1px solid var(--hs3d-line);
        border-radius: 18px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(12px);
        z-index: 8;
      }
      .hs3d-sheet header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 16px;
      }
      .hs3d-sheet-x {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 1px solid var(--hs3d-line);
        background: transparent;
        color: inherit;
        cursor: pointer;
      }
      .hs3d-sheet-choice,
      .hs3d-sheet-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .hs3d-sheet-chip {
        min-height: 40px;
        padding: 0 14px;
        border-radius: 12px;
        border: 1px solid var(--hs3d-line);
        background: color-mix(in srgb, var(--hs3d-accent, #37e0ff) 10%, transparent);
        color: inherit;
        font: inherit;
        font-size: 14px;
        cursor: pointer;
      }
      .hs3d-sheet-chip:hover {
        border-color: var(--hs3d-accent, #37e0ff);
      }
      .hs3d-sheet-row {
        display: flex;
        gap: 6px;
      }
      .hs3d-sheet-input {
        flex: 1;
        min-width: 0;
        min-height: 38px;
        padding: 0 10px;
        border-radius: 10px;
        border: 1px solid var(--hs3d-line);
        background: rgba(0, 0, 0, 0.18);
        color: inherit;
        font: inherit;
      }
      .hs3d-sheet-lines p,
      .hs3d-set-note {
        margin: 0;
        color: var(--hs3d-muted);
        font-size: 12px;
      }
      .hs3d-settings h4 {
        margin: 6px 0 0;
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hs3d-muted);
      }
      .hs3d-set-check {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
      }
      .hs3d-set-field {
        display: grid;
        gap: 4px;
        font-size: 13px;
        color: var(--hs3d-muted);
      }
      .hs3d-set-field select,
      .hs3d-set-field textarea {
        font: inherit;
        font-size: 14px;
        color: var(--hs3d-text);
        background: rgba(0, 0, 0, 0.18);
        border: 1px solid var(--hs3d-line);
        border-radius: 8px;
        padding: 6px 8px;
      }
      .hs3d-sheet-gear {
        align-self: flex-start;
        border: 0;
        background: none;
        color: var(--hs3d-muted);
        font: inherit;
        font-size: 13px;
        padding: 4px 0;
        cursor: pointer;
      }
      .hs3d-sheet-gear:hover {
        color: var(--hs3d-accent);
      }
      .hs3d-set-module {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding-top: 4px;
        border-top: 1px solid var(--hs3d-line);
      }
      .hs3d-note {
        position: absolute;
        left: 50%;
        bottom: calc(80px + var(--hs3d-bottom-inset, 0px));
        transform: translateX(-50%);
        max-width: calc(100% - 32px);
        padding: 8px 14px;
        border-radius: 999px;
        background: var(--hs3d-chrome);
        border: 1px solid var(--hs3d-line);
        color: var(--hs3d-text);
        font-size: 13px;
        box-shadow: var(--hs3d-shadow);
        z-index: 9;
        pointer-events: none;
      }
      /* a tour's stop: what the view is looking at, large enough to read from across the room */
      .hs3d-tour-stop {
        position: absolute;
        left: 50%;
        top: calc(64px + env(safe-area-inset-top, 0px));
        transform: translateX(-50%);
        max-width: calc(100% - 32px);
        padding: 10px 18px;
        border-radius: 14px;
        background: rgba(6, 12, 24, 0.82);
        border: 1px solid rgba(62, 232, 255, 0.6);
        box-shadow: 0 0 22px rgba(62, 232, 255, 0.25);
        color: #e6ecff;
        font-size: 18px;
        font-weight: 600;
        text-align: center;
        z-index: 9;
        pointer-events: none;
      }
      .hs3d-tour-step {
        margin-right: 10px;
        font-size: 13px;
        font-weight: 400;
        opacity: 0.7;
      }
      /* a camera's new detection as a small picture (#442) */
      .hs3d-campop {
        position: absolute;
        right: 12px;
        bottom: calc(var(--hs3d-bottom-inset, 0px) + 64px);
        z-index: 5;
        width: min(360px, 70vw);
        border-radius: 14px;
        overflow: hidden;
        background: rgba(8, 16, 34, 0.9);
        border: 1px solid rgba(255, 120, 120, 0.6);
        box-shadow: 0 0 26px rgba(255, 80, 80, 0.35);
      }
      .hs3d-campop-img {
        display: block;
        width: 100%;
        aspect-ratio: 16 / 9;
        padding: 0;
        border: 0;
        background: #000;
        cursor: pointer;
      }
      .hs3d-campop-img img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .hs3d-campop-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 6px 10px;
        font-size: 13px;
        color: #ffd6d6;
      }
      .hs3d-through {
        position: absolute;
        inset: 0;
        z-index: 4;
        pointer-events: none;
      }
      /* the camera wall: a glass sheet over the scene with every camera's picture */
      .hs3d-wall {
        position: absolute;
        inset: 56px 12px calc(var(--hs3d-bottom-inset, 0px) + 12px);
        z-index: 5;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 16px;
        background: rgba(8, 16, 34, 0.86);
        border: 1px solid rgba(160, 240, 255, 0.4);
        box-shadow: 0 0 28px rgba(55, 224, 255, 0.25);
        overflow: auto;
      }
      .hs3d-wall-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-weight: 600;
        color: #e6fbff;
      }
      .hs3d-wall-pro {
        margin: 0;
        color: #ffd75a;
      }
      .hs3d-wall-head .hs3d-wall-title {
        flex: 1;
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 0 8px;
      }
      .hs3d-wall-title b {
        color: #ff6b6b;
        font-weight: 600;
      }
      .hs3d-wall-tools {
        display: flex;
        gap: 6px;
      }
      .hs3d-wall-big {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        overflow: hidden;
        background: #0a1426;
      }
      .hs3d-wall-big img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      /* the stream player: a bare card, as wide as the sheet allows for a 16:9 picture */
      .hs3d-wall-big > hui-picture-entity-card,
      .hs3d-wall-big > hui-error-card {
        width: min(100%, calc((100vh - 200px) * 16 / 9));
        --ha-card-background: transparent;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
      .hs3d-wall-grid {
        flex: 1;
        display: grid;
        align-content: safe center;
        justify-content: center;
        gap: 12px;
        min-height: 0;
        overflow-y: auto;
      }
      .hs3d-wall-cam {
        position: relative;
        padding: 0;
        border: 1px solid rgba(160, 240, 255, 0.3);
        border-radius: 12px;
        overflow: hidden;
        background: #0a1426;
        cursor: pointer;
        width: 100%;
        height: 100%;
      }
      .hs3d-wall-cam img,
      .hs3d-wall-none {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #8aa;
      }
      .hs3d-wall-seen {
        border-color: rgba(255, 80, 90, 0.9);
        box-shadow: 0 0 14px rgba(255, 60, 70, 0.5);
      }
      .hs3d-wall-name {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 4px 8px;
        font-size: 12px;
        text-align: left;
        color: #e6fbff;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
      }
      .hs3d-wall-name b {
        color: #ff6b6b;
        font-weight: 600;
      }
      .hs3d-pro {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 6;
        display: flex;
        flex-direction: column;
        gap: 8px;
        /* left: 50% leaves only half the width to shrink into: a width of its own keeps the buttons inside */
        width: min(320px, calc(100% - 60px));
        padding: 16px 18px;
        border-radius: 14px;
        background: var(--hs3d-chrome-solid);
        border: 1px solid var(--hs3d-accent);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
      }
      .hs3d-pro div {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .hs3d-pro a {
        text-decoration: none;
      }
      .hs3d-flash::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 3;
        background: rgba(225, 238, 255, 0.4);
        pointer-events: none;
      }
      .hs3d-through-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: var(--hs3d-blend);
      }
      .hs3d-through-live {
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
      .hs3d-through-live > * {
        width: 100%;
        --ha-card-background: transparent;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
      .hs3d-through-img:fullscreen {
        opacity: 1;
        object-fit: contain;
        background: #000;
      }
      .hs3d-through-bar {
        position: absolute;
        left: 50%;
        bottom: calc(var(--hs3d-bottom-inset, 0px) + 14px);
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: calc(100% - 32px);
        padding: 8px 10px 8px 16px;
        border-radius: 999px;
        background: var(--hs3d-chrome);
        backdrop-filter: blur(12px);
        border: 1px solid var(--hs3d-line);
        pointer-events: auto;
      }
      .hs3d-through-name {
        font-weight: 600;
        white-space: nowrap;
      }
      /* a small note that the picture is a still, so nobody wonders why it does not move */
      .hs3d-still {
        font-size: 11px;
        font-weight: 400;
        opacity: 0.65;
        white-space: nowrap;
        margin-left: 6px;
      }
      .hs3d-through-bar input[type="range"] {
        width: 140px;
        accent-color: var(--hs3d-accent);
      }
      .hs3d-through-on :is(.hs3d-pin, .hs3d-dev, .hs3d-energy, .hs3d-legend, .hs3d-thumbs, .hs3d-scenes, .hs3d-find-btn, .hs3d-stats) {
        display: none;
      }
      hs3d-quick-menu {
        position: absolute;
        z-index: 6;
      }
      .hs3d-dev-found {
        animation: hs3d-found 0.6s ease-in-out 4;
      }
      @keyframes hs3d-found {
        50% {
          scale: 1.35;
          filter: drop-shadow(0 0 12px var(--hs3d-accent));
        }
      }
      .hs3d-legend {
        position: absolute;
        left: 12px;
        /* above the star button */
        bottom: calc(104px + var(--hs3d-bottom-inset, 0px));
        display: grid;
        gap: 4px;
        min-width: 180px;
        padding: 8px 11px;
        border-radius: 12px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow);
        font-size: 12px;
        pointer-events: none;
      }
      .hs3d-legend-bar {
        height: 8px;
        border-radius: 4px;
      }
      .hs3d-legend-range {
        display: flex;
        justify-content: space-between;
        color: var(--hs3d-muted);
        font-variant-numeric: tabular-nums;
      }
      .hs3d-legend-none {
        color: var(--hs3d-warm);
      }
      /* Energie Pro: the glass hologram beside the house */
      .hs3d-holo {
        position: absolute;
        left: 0;
        top: 0;
        z-index: 4;
        width: 236px;
        padding: 12px 14px 11px;
        border-radius: 16px;
        overflow: hidden;
        cursor: pointer;
        background: linear-gradient(140deg, rgba(150, 235, 255, 0.2) 0%, rgba(70, 140, 230, 0.08) 45%, rgba(20, 60, 140, 0.05) 100%);
        backdrop-filter: blur(7px) saturate(150%);
        -webkit-backdrop-filter: blur(7px) saturate(150%);
        border: 1px solid rgba(160, 240, 255, 0.55);
        box-shadow:
          0 0 28px rgba(55, 224, 255, 0.35),
          0 0 2px rgba(200, 250, 255, 0.9),
          inset 0 1px 0 rgba(255, 255, 255, 0.45),
          inset 0 0 36px rgba(55, 224, 255, 0.14);
        color: #e6fbff;
        font-size: 12px;
        line-height: 1.35;
        text-shadow: 0 0 6px rgba(80, 220, 255, 0.55);
        will-change: transform;
        transform-origin: 0 0;
      }
      .hs3d-holo[hidden],
      .hs3d-holo-link[hidden] {
        display: none;
      }
      /* a device's card: smaller than the plant's */
      /* the now-playing card: cover, titles, transport and volume */
      .hs3d-holo-media .hs3d-holo-head {
        cursor: pointer;
      }
      .hs3d-holo-track {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 6px;
      }
      .hs3d-holo-cover {
        width: 46px;
        height: 46px;
        border-radius: 8px;
        object-fit: cover;
        flex: none;
        box-shadow: 0 0 12px rgba(55, 224, 255, 0.35);
      }
      .hs3d-holo-cover-none {
        display: grid;
        place-items: center;
        font-size: 22px;
        background: rgba(55, 224, 255, 0.15);
        color: #a8f0ff;
      }
      .hs3d-holo-titles {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .hs3d-holo-titles b {
        font-size: 14px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 170px;
      }
      .hs3d-holo-titles span {
        font-size: 12px;
        opacity: 0.8;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 170px;
      }
      .hs3d-holo-media-controls {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
      }
      .hs3d-holo-media-controls button {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        border: 1px solid rgba(160, 240, 255, 0.4);
        background: rgba(8, 16, 34, 0.6);
        color: var(--hs3d-text);
        cursor: pointer;
        font-size: 12px;
      }
      .hs3d-holo-media-controls button:disabled {
        opacity: 0.3;
        cursor: default;
      }
      .hs3d-holo-media-controls input[type="range"] {
        width: 70px;
        accent-color: var(--hs3d-accent);
      }
      .hs3d-holo-car-main {
        display: flex;
        align-items: baseline;
        gap: 8px;
        margin-top: 4px;
      }
      .hs3d-holo-car-main b {
        font-size: 22px;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-car-main span {
        font-size: 12px;
        opacity: 0.85;
      }
      .hs3d-holo-car-bar {
        height: 5px;
        margin-top: 6px;
        border-radius: 3px;
        background: rgba(160, 240, 255, 0.15);
        overflow: hidden;
      }
      .hs3d-holo-car-bar i {
        display: block;
        height: 100%;
        border-radius: 3px;
        box-shadow: 0 0 8px currentColor;
      }
      .hs3d-holo-meters {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 10px;
      }
      .hs3d-holo-mrow {
        display: grid;
        grid-template-columns: 50px 64px 1fr;
        align-items: center;
        gap: 6px;
        margin-top: 5px;
        font-size: 12px;
      }
      .hs3d-holo-mrow span {
        opacity: 0.8;
      }
      .hs3d-holo-mrow b {
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .hs3d-holo-mrow i {
        position: relative;
        height: 4px;
        border-radius: 2px;
        /* red – yellow – green (the ideal range in the middle) – yellow – red */
        background: linear-gradient(90deg, rgba(255, 77, 64, 0.35), rgba(255, 204, 64, 0.35) 25%, rgba(77, 255, 128, 0.45) 40%, rgba(77, 255, 128, 0.45) 60%, rgba(255, 204, 64, 0.35) 75%, rgba(255, 77, 64, 0.35));
      }
      .hs3d-holo-mrow-none {
        visibility: hidden;
      }
      .hs3d-holo-mrow em {
        position: absolute;
        top: -2px;
        width: 8px;
        height: 8px;
        margin-left: -4px;
        border-radius: 50%;
        box-shadow: 0 0 6px currentColor;
      }
      .hs3d-holo-more {
        display: block;
        margin: 6px 0 0 auto;
        padding: 2px 9px;
        border: 1px solid color-mix(in srgb, var(--hs3d-accent, #37e0ff) 45%, transparent);
        border-radius: 9px;
        background: transparent;
        color: var(--hs3d-accent, #37e0ff);
        font: 600 11px var(--hs3d-font);
        cursor: pointer;
        pointer-events: auto;
      }
      .hs3d-holo-mline {
        margin-top: 5px;
        font-size: 12px;
        opacity: 0.85;
      }
      /* a bright style (Day, Homely, Architect's model, Pastel, Wood & paper): the darker glass of the module cards,
         so the light text stays readable over a light house and sky (#1126) */
      .hs3d-bright .hs3d-holo:not(.hs3d-holo-plain) {
        background: linear-gradient(140deg, rgba(40, 80, 130, 0.62) 0%, rgba(12, 28, 58, 0.78) 55%, rgba(8, 18, 40, 0.82) 100%);
      }
      /* a module's richer card: a state line, a second big value, a chain, cells, a hint */
      .hs3d-holo.hs3d-holo-mod-wide {
        width: 236px;
        /* a denser card: darker glass, so its many small values stay readable over a bright room */
        background: linear-gradient(140deg, rgba(40, 80, 130, 0.62) 0%, rgba(12, 28, 58, 0.78) 55%, rgba(8, 18, 40, 0.82) 100%);
      }
      .hs3d-holo-mod-wide .hs3d-holo-mrow {
        grid-template-columns: 74px 78px 1fr;
      }
      .hs3d-holo-ping {
        box-shadow:
          0 0 0 2px var(--hs3d-accent, #37e0ff),
          0 0 26px rgba(55, 224, 255, 0.55);
      }
      .hs3d-holo-status {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 6px;
        padding: 4px 8px;
        border-radius: 9px;
        font-size: 13.5px;
        color: var(--st, #37e0ff);
        background: color-mix(in srgb, var(--st, #37e0ff) 14%, transparent);
        border: 1px solid color-mix(in srgb, var(--st, #37e0ff) 45%, transparent);
      }
      .hs3d-holo-status i {
        font-style: normal;
      }
      .hs3d-holo-status span {
        margin-left: auto;
        font-size: 11px;
        color: inherit;
        opacity: 0.8;
        white-space: nowrap;
      }
      .hs3d-holo-mod-main em {
        margin-left: auto;
        display: grid;
        justify-items: end;
        font-style: normal;
        line-height: 1.1;
      }
      .hs3d-holo-mod-main em b {
        font-size: 18px;
      }
      .hs3d-holo-mod-main em small {
        font-size: 10.5px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .hs3d-holo-chain {
        display: flex;
        align-items: stretch;
        gap: 3px;
        margin-top: 7px;
      }
      .hs3d-holo-chain > div,
      .hs3d-holo-cells > div {
        flex: 1;
        min-width: 0;
        display: grid;
        padding: 3px 5px;
        border-radius: 7px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(160, 240, 255, 0.16);
      }
      .hs3d-holo-chain small,
      .hs3d-holo-cells small {
        font-size: 10px;
        opacity: 0.75;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .hs3d-holo-chain b,
      .hs3d-holo-cells b {
        font-size: 12.5px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }
      .hs3d-holo-chain s {
        align-self: center;
        text-decoration: none;
        opacity: 0.6;
        font-size: 11px;
      }
      .hs3d-holo-chain-note {
        margin-top: 3px;
        font-size: 11px;
        text-align: right;
        opacity: 0.9;
      }
      .hs3d-holo-cells {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
        margin-top: 7px;
      }
      .hs3d-holo-hint {
        margin-top: 6px;
        padding: 4px 7px;
        border-radius: 7px;
        font-size: 11.5px;
        color: var(--hint, #ffc04d);
        background: color-mix(in srgb, var(--hint, #ffc04d) 13%, transparent);
        border-left: 3px solid var(--hint, #ffc04d);
      }
      .hs3d-holo-mrow-fill {
        background: rgba(160, 240, 255, 0.14) !important;
        overflow: hidden;
      }
      .hs3d-holo-mrow-fill s {
        display: block;
        height: 100%;
        border-radius: 2px;
        box-shadow: 0 0 6px currentColor;
      }
      .hs3d-holo-spark-label {
        margin-top: 6px;
        font-size: 10.5px;
        opacity: 0.7;
      }
      .hs3d-holo-spark-label + .hs3d-holo-spark {
        margin-top: 1px;
      }
      .hs3d-holo-spark {
        display: block;
        width: 100%;
        height: 22px;
        margin-top: 6px;
      }
      .hs3d-holo-spark polyline {
        fill: none;
        stroke-width: 1.6;
        vector-effect: non-scaling-stroke;
        stroke-linejoin: round;
      }
      /* a module's chips (Pool Pro: ball valves and the six-way valve, set by hand) */
      .hs3d-holo-chips {
        display: grid;
        gap: 4px;
        margin-top: 4px;
        max-height: 220px;
        overflow-y: auto;
        pointer-events: auto;
      }
      .hs3d-holo-chip,
      .hs3d-holo-chip-row button {
        font: inherit;
        font-size: 11.5px;
        color: inherit;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(91, 124, 255, 0.35);
        border-radius: 8px;
        padding: 4px 8px;
        cursor: pointer;
        text-align: left;
      }
      .hs3d-holo-chip {
        display: grid;
        grid-template-columns: 14px 1fr auto;
        gap: 6px;
        align-items: center;
      }
      .hs3d-holo-chip i {
        font-style: normal;
        color: #ff6b5a;
      }
      .hs3d-holo-chip.hs3d-holo-on i {
        color: #4dff9a;
      }
      .hs3d-holo-chip small {
        opacity: 0.75;
      }
      .hs3d-holo-valve-pos {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .hs3d-holo-on {
        border-color: var(--hs3d-accent) !important;
        color: var(--hs3d-accent) !important;
      }
      .hs3d-holo-vol {
        font-size: 11px;
        opacity: 0.8;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-dev {
        width: 184px;
        padding: 10px 12px 9px;
      }
      /* tablet level: no blur and no sheen, the glass is painted */
      .hs3d-holo-plain {
        backdrop-filter: none;
        -webkit-backdrop-filter: none;
        background: rgba(12, 26, 50, 0.9);
      }
      .hs3d-holo-plain .hs3d-holo-sheen,
      .hs3d-holo-plain .hs3d-holo-scan {
        display: none;
      }
      /* the thin line from the solar field up to the card, with a dot on the field */
      .hs3d-holo-link {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 3;
        pointer-events: none;
        overflow: visible;
      }
      .hs3d-holo-link line {
        stroke: rgba(160, 240, 255, 0.75);
        stroke-width: 1.2;
        filter: drop-shadow(0 0 3px rgba(55, 224, 255, 0.8));
      }
      .hs3d-holo-link circle {
        fill: #cffaff;
        stroke: rgba(55, 224, 255, 0.8);
        stroke-width: 2;
        filter: drop-shadow(0 0 4px rgba(55, 224, 255, 0.9));
      }
      .hs3d-holo-min {
        width: 150px;
      }
      .hs3d-holo-sheen {
        position: absolute;
        inset: 0;
        background: linear-gradient(115deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0) 32%, rgba(255, 255, 255, 0) 68%, rgba(255, 255, 255, 0.07) 100%);
        pointer-events: none;
      }
      .hs3d-holo-scan {
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(0deg, rgba(160, 240, 255, 0.06) 0 1px, transparent 1px 4px);
        pointer-events: none;
      }
      .hs3d-holo-body {
        position: relative;
      }
      .hs3d-holo-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 10px;
        letter-spacing: 0.14em;
        color: #8ff0ff;
        text-transform: uppercase;
      }
      .hs3d-holo-live {
        color: #5dffb0;
      }
      .hs3d-holo-big {
        display: flex;
        align-items: baseline;
        gap: 9px;
        margin: 6px 0 1px;
      }
      .hs3d-holo-big b {
        font-size: 26px;
        color: #ffe27a;
        text-shadow: 0 0 12px rgba(255, 210, 80, 0.85);
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-big span,
      .hs3d-holo-sub {
        color: #aee9ff;
      }
      .hs3d-holo-sub {
        margin-bottom: 6px;
      }
      .hs3d-holo-plants {
        display: grid;
        grid-template-columns: auto auto;
        justify-content: space-between;
        column-gap: 10px;
        margin: 0 0 5px;
        font-size: 11px;
        color: #aee9ff;
      }
      .hs3d-holo-plants b {
        color: #ffe27a;
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-sub b,
      .hs3d-holo-cell b,
      .hs3d-holo-foot b {
        color: #fff;
        font-variant-numeric: tabular-nums;
      }
      .hs3d-holo-curve {
        display: block;
        margin-bottom: 7px;
        filter: drop-shadow(0 0 4px rgba(255, 215, 90, 0.7));
      }
      .hs3d-holo-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px;
      }
      .hs3d-holo-cell {
        border-left: 2px solid #aee9ff;
        padding-left: 6px;
      }
      .hs3d-holo-cell span {
        font-size: 11px;
      }
      .hs3d-holo-bat {
        border-left-color: #5dffb0;
      }
      .hs3d-holo-bat span {
        color: #5dffb0;
      }
      .hs3d-holo-exp {
        border-left-color: #4ff6ff;
      }
      .hs3d-holo-exp span {
        color: #4ff6ff;
      }
      .hs3d-holo-imp {
        border-left-color: #ff6fb0;
      }
      .hs3d-holo-imp span {
        color: #ff8fc4;
      }
      .hs3d-holo-house {
        border-left-color: #a9c0ff;
      }
      .hs3d-holo-wb {
        border-left-color: #63c9ff;
      }
      .hs3d-holo-bar {
        margin-top: 8px;
        height: 5px;
        border-radius: 3px;
        background: rgba(160, 240, 255, 0.16);
        overflow: hidden;
      }
      .hs3d-holo-bar div {
        height: 100%;
        background: linear-gradient(90deg, #5dffb0, #4ff6ff);
        box-shadow: 0 0 8px rgba(80, 240, 255, 0.8);
      }
      .hs3d-holo-foot {
        display: flex;
        justify-content: space-between;
        margin-top: 3px;
        font-size: 10px;
        color: #aee9ff;
      }
      .hs3d-energy {
        position: absolute;
        left: 12px;
        top: 10px;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        max-width: calc(100% - 24px);
        pointer-events: none;
      }
      .hs3d-energy-item {
        display: grid;
        padding: 5px 11px 6px;
        border-radius: 12px;
        background: var(--hs3d-chrome);
        border-left: 3px solid var(--hs3d-line);
        box-shadow: var(--hs3d-shadow);
        backdrop-filter: blur(6px);
        font-variant-numeric: tabular-nums;
      }
      .hs3d-energy-item span {
        font-size: 11px;
        color: var(--hs3d-muted);
      }
      .hs3d-energy-item b {
        font: 700 15px var(--hs3d-title-font);
      }
      .hs3d-energy-total {
        border-left-color: #6fd8ff;
      }
      .hs3d-energy-grid {
        border-left-color: #37e0ff;
      }
      .hs3d-energy-export,
      .hs3d-energy-solar {
        border-left-color: #ffc633;
      }
      .hs3d-energy-battery {
        border-left-color: #59ff8c;
      }
      .hs3d-flow-toggle {
        pointer-events: auto;
        cursor: pointer;
        border: 0;
        border-left: 3px solid var(--hs3d-line);
        color: inherit;
        text-align: left;
        font: inherit;
      }
      .hs3d-flow-toggle[aria-pressed="true"] {
        border-left-color: var(--hs3d-accent);
      }
      .hs3d-flow-toggle span {
        display: none;
      }
      .hs3d-flow-toggle b {
        opacity: 0.4;
        filter: grayscale(1);
      }
      .hs3d-flow-toggle[aria-pressed="true"] b {
        opacity: 1;
        filter: none;
      }
      .hs3d-energy-tariff {
        border-left-color: #b98cff;
      }
      /* narrow stages (portrait tablets, phones): the energy values scroll in one row */
      @container hs3d (max-width: 900px) {
        .hs3d-energy {
          flex-wrap: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
          pointer-events: auto;
        }
        .hs3d-legend {
          bottom: auto;
          top: 62px;
        }
        .hs3d-has-alerts .hs3d-legend {
          top: 110px;
        }
      }
      /* the view's own controls on the right (#285); the room panel opens there, so they make way for it */
      .hs3d-side-right :is(.hs3d-thumbs, .hs3d-find-btn, .hs3d-central-btn, .hs3d-central, .hs3d-eye-clean, .hs3d-find, .hs3d-legend) {
        left: auto;
        right: 12px;
      }
      .hs3d-side-right .hs3d-eye {
        left: auto;
        right: 56px;
      }
      .hs3d-side-right.hs3d-panel-open :is(.hs3d-thumbs, .hs3d-find-btn, .hs3d-central-btn, .hs3d-central, .hs3d-eye-clean, .hs3d-find, .hs3d-legend) {
        display: none;
      }
      /* a room sheet covers the lower half: the view's own controls step aside */
      @container hs3d ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .hs3d-panel-open :is(.hs3d-find-btn, .hs3d-find, .hs3d-thumbs, .hs3d-legend, .hs3d-stats, .hs3d-scenes) {
          display: none;
        }
      }
      @media (pointer: coarse) {
        .hs3d-find-close {
          width: 40px;
          height: 40px;
          right: 1px;
          bottom: 1px;
        }
        .hs3d-dev {
          padding: 6px;
        }
        .hs3d-pin {
          padding: 8px 12px;
        }
      }
      .hs3d-dev-full .hs3d-dev-text {
        display: inline;
      }
      .hs3d-dev-name:empty {
        display: none;
      }
      .hs3d-dev-name {
        position: absolute;
        top: calc(100% + 3px);
        left: 50%;
        transform: translateX(-50%);
        max-width: 140px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 1px 6px;
        border-radius: 6px;
        font-size: 10.5px;
        font-weight: 600;
        line-height: 1.35;
        color: var(--hs3d-text);
        background: rgba(10, 16, 32, 0.72);
        pointer-events: none;
      }
      .hs3d-dev-sel {
        outline: 2px solid var(--hs3d-accent);
        outline-offset: 2px;
      }
      .hs3d-dev-on {
        color: #2a1a00;
        border-color: transparent;
        background: var(--hs3d-glow, var(--hs3d-warm));
        box-shadow: 0 0 16px var(--hs3d-glow, var(--hs3d-warm));
      }
      .hs3d-dev-on .hs3d-dev-icon {
        background: rgba(255, 255, 255, 0.28);
      }
      .hs3d-dev-on .hs3d-dev-text {
        color: #2a1a00;
      }
      .hs3d-dev-na {
        opacity: 0.45;
      }
      .hs3d-dev-dim {
        opacity: 0.35;
      }
      .hs3d-dev[hidden],
      .hs3d-pin[hidden] {
        display: none;
      }
      .hs3d-pin-active {
        background: var(--hs3d-accent);
        color: var(--hs3d-accent-text);
        border-color: transparent;
        box-shadow: 0 0 18px rgba(55, 224, 255, 0.45);
      }
      .hs3d-stats b {
        color: var(--hs3d-accent);
        font-weight: 700;
      }
      .hs3d-stats {
        padding: 4px 9px;
        border-radius: 8px;
        background: var(--hs3d-chrome);
        position: absolute;
        right: 10px;
        bottom: calc(8px + var(--hs3d-bottom-inset, 0px));
        font-size: 11.5px;
        color: var(--hs3d-muted);
        font-variant-numeric: tabular-nums;
        pointer-events: none;
      }
      .hs3d-error {
        position: absolute;
        inset: auto 16px 16px;
        color: var(--hs3d-danger);
      }
    `]};customElements.get("hs3d-view3d")||customElements.define("hs3d-view3d",Na);function E_(o,e){let t=e.attributes.current_temperature,n=typeof t=="number"&&Number.isFinite(t)?`${re(o,Math.round(t))} \xB0C`:"",i=!["off","unavailable","unknown"].includes(e.state);return{text:[_e(o,e),n].filter(Boolean).join(" \xB7 "),on:i}}function de(o,e){return Math.abs(e)>=1e3?`${re(o,e/1e3,1)} kW`:`${Math.round(e)} W`}function Op(o){let e=[.3,.85,1];return o==="washer"||o==="dryer"?{color:e,level:.8,faces:[{part:"drum",color:e,level:.8}]}:{color:e,level:.8}}var P_=new Set(["rug","stairwell","grid_point","worktop"]);function T_(o){return o.type==="tv_board"?o.h+.9:o.type==="tv_wall"||o.type==="kitchen_wall"?o.h+.25:o.h+.35}var Wa="homestudio.style_override",Wp="homestudio.module_full";function z_(){try{let o=JSON.parse(localStorage.getItem(Wp)??"[]");return Array.isArray(o)?o.filter(e=>typeof e=="string"):[]}catch{return[]}}function Ba(o,e,t={}){let n=["neon","homely","designed","custom"],i=on();return f`${t.none?f`<option value="" ?selected=${!e}>${o("style_none")}</option>`:y}
    ${t.auto||t.house?f`<optgroup label=${o("style_group_auto")}>
          ${t.house?f`<option value="house" ?selected=${e==="house"}>${o("style_house")}</option>`:y}
          ${t.auto?f`<option value="auto" ?selected=${e==="auto"}>${o("theme_auto")}</option>`:y}
        </optgroup>`:y}
    ${n.filter(r=>i.some(s=>s.group===r)).map(r=>f`<optgroup label=${o(`style_group_${r}`)}>
            ${i.filter(s=>s.group===r).map(s=>f`<option value=${s.id} ?selected=${e===s.id}>${s.name??o(`style_${s.id}`)}</option>`)}
          </optgroup>`)}`}function Np(o){return typeof o=="string"&&(o==="auto"||o==="house"||o.startsWith("my_")||on().some(e=>e.id===o))}var Va;function Bp(){let o=new URL("./homestudio-locate.js?v=8495b49c7b11",new URL(import.meta.url)).href;return Va??=import(o).catch(e=>{throw Va=void 0,e}),Va}var A_=`
.hs3d-loclab{position:fixed;right:8px;bottom:8px;z-index:9999;max-width:min(360px,calc(100vw - 16px));max-height:70vh;overflow:auto;
background:#0b1120f2;color:#e6f7ff;border:1px solid #37e0ff66;border-radius:12px;padding:10px;font:13px system-ui,sans-serif;box-shadow:0 6px 30px #0008}
.hs3d-loclab h4{margin:0 0 6px;font-size:13px;display:flex;justify-content:space-between;gap:8px;cursor:pointer}
.hs3d-loclab button{font:inherit;color:#e6f7ff;background:#16233d;border:1px solid #37e0ff55;border-radius:8px;padding:7px 9px;margin:2px;cursor:pointer}
.hs3d-loclab button.on{background:#37e0ff;color:#04121c;font-weight:700}
.hs3d-loclab .rec{background:#d6336c;border-color:#d6336c}
.hs3d-loclab small{opacity:.75}
.hs3d-loclab .fl{margin:6px 0 2px;opacity:.7;font-size:11px;text-transform:uppercase}`;function Vp(o){let e=document.createElement("style");e.textContent=A_;let t=document.createElement("div");t.className="hs3d-loclab",document.body.append(e,t);let n=null,i="",r=!0,s=async(d,c={})=>{let h=o().hass;if(h){try{n=await h.callWS({type:"homestudio/locate/rec",action:d,...c}),i=""}catch(p){i=p.message??String(p)}a()}},a=()=>{let d=o().building,c=n,h=c?.mark?.room??null,p=`<h4 data-a="toggle"><span>\u{1F4E1} Ortung \xB7 Aufnahme (Labor)</span><span>${r?"\u25BE":"\u25B8"}</span></h4>`;if(!r){t.innerHTML=p;return}let u=(c?.devices??[]).map(_=>{let m=_.t?Math.round(Date.now()/1e3-_.t):null;return`<div>\u231A ${Lt(_.title)}: ${m===null?"<small>noch nicht geh\xF6rt</small>":`${_.rssi} dBm \xB7 ${Lt(_.scanner??"")} <small>vor ${m} s</small>`}</div>`}).join(""),b=(d?.floors??[]).map(_=>`<div class="fl">${Lt(_.name)}</div>`+_.rooms.map(m=>`<button data-room="${Lt(m.id)}" data-name="${Lt(m.name)}" class="${h===m.id?"on":""}">${Lt(m.name)}</button>`).join("")).join("");t.innerHTML=`${p}
      <div><button data-a="setup">\u2699 Ortung einrichten</button></div>
      <div>${c?.running?`<button class="rec" data-a="stop">\u25A0 Stopp</button> <small>${Math.floor(c.seconds/60)}:${String(c.seconds%60).padStart(2,"0")} \xB7 ${c.lines} Zeilen</small>`:'<button data-a="start">\u25CF Aufnahme starten</button>'}</div>
      ${i?`<div style="color:#ff8fa3">${Lt(i)}</div>`:""}
      ${u||(c?"<div><small>Keine iPhone/Watch-Schl\xFCssel (Private BLE Device) in HA \u2013 alles wird trotzdem aufgezeichnet.</small></div>":"")}
      ${c?.mark?`<div style="margin-top:6px">\u23F1 seit <b>${R_(Date.now()/1e3-c.mark.t)}</b> in <b>${Lt(c.mark.name)}</b> ${Date.now()/1e3-c.mark.t>=120?"\u2713 2 Min. geschafft":""}</div>`:""}
      <div class="fl">Ich bin jetzt in \u2026</div>
      <button data-room="" class="${h?"":"on"}">\u{1F6B6} unterwegs / nirgends</button>
      ${b}`};t.addEventListener("click",d=>{let c=d.target.closest("button,h4");if(!c)return;let h=c.dataset.a;if(h==="toggle")r=!r,a();else if(h==="start")s("start",{note:"lab walk"});else if(h==="stop")s("stop");else if(h==="setup"){let{hass:p,building:u}=o();p&&u&&Bp().then(b=>b.openLocateSetup(p,u,()=>o().hass))}else c.dataset.room!==void 0&&s("mark",c.dataset.room?{room:c.dataset.room,name:c.dataset.name}:{room:null})}),s("status");let l=window.setInterval(()=>{s("status")},1e3);return()=>{window.clearInterval(l),t.remove(),e.remove()}}function R_(o){let e=Math.max(0,Math.round(o));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function Lt(o){return o.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e])}var Kp="homestudio.print_seen";function Up(o,e){return o&&!e}function Gp(){try{return localStorage.getItem(Kp)==="1"}catch{return!0}}function jp(){try{localStorage.setItem(Kp,"1")}catch{}}var Ka;function F_(){let o=new URL("./homestudio-timetravel.js?v=23fcbb621671",new URL(import.meta.url)).href;return Ka??=import(o).catch(e=>{throw Ka=void 0,e}),Ka}var Cn=class{session=null;starting=!1;host;constructor(e){this.host=e}get active(){return this.starting||!!this.session}start(e){this.active||(this.starting=!0,this.host.requestUpdate(),F_().then(t=>{this.starting&&(this.starting=!1,this.session=t.startTimeTravel({...e,onChange:()=>this.host.requestUpdate(),onExit:()=>this.stop()}),this.host.requestUpdate())},t=>{this.starting=!1,console.error("HomeStudio: time travel failed to load",t),this.host.requestUpdate()}))}stop(){this.active&&(this.starting=!1,this.session?.dispose(),this.session=null,this.host.requestUpdate())}hass(e){return this.session?.hass??e}};var H_={tl:"\u2196",tr:"\u2197",bl:"\u2199",br:"\u2198"},Y={get(o){try{return localStorage.getItem(`homestudio.${o}`)}catch{return null}},set(o,e){try{localStorage.setItem(`homestudio.${o}`,e)}catch{}}},Ua=class extends ne{static properties={hass:{attribute:!1},narrow:{type:Boolean},route:{attribute:!1},panel:{attribute:!1},_mode:{state:!0},_heatLocal:{state:!0},_newOffers:{state:!0},_printDot:{state:!0},_readyPacks:{state:!0},_shopConnected:{state:!0},_giftLater:{state:!0},_showOpen:{state:!0},_editorReady:{state:!0},_floorId:{state:!0},_roomId:{state:!0},_walking:{state:!0},_overview:{state:!0},_site:{state:!0},_wallMode:{state:!0},_explode:{state:!0},_keepRoof:{state:!0},_thermalMode:{state:!0},_plain:{state:!0},_roomBar:{state:!0},_quality:{state:!0},_stats:{state:!0},_markers:{state:!0},_pinSize:{state:!0},_heat:{state:!0},_theme:{state:!0},_zoomStyle:{state:!0},_zoomLate:{state:!0},_zoomScope:{state:!0},_clock:{state:!0},_furnish:{state:!0},_selFurniture:{state:!0},_selDevice:{state:!0},_floorStack:{state:!0},_roomNames:{state:!0},_controlsRight:{state:!0},_keepView:{state:!0},_angleLock:{state:!0},_trail:{state:!0},_cameraWall:{state:!0},_clean:{state:!0},_phone:{state:!0},_phoneAsk:{state:!0},_nowMode:{state:!0},_solo:{state:!0},_navWrap:{state:!0},_optsOpen:{state:!0},_pinHover:{state:!0},_accent:{state:!0},_weather:{state:!0},_director:{state:!0},_micProbe:{state:!0},_voiceHere:{state:!0},_screen:{state:!0}};offersChecked=!1;watch=new En(this);otherAlerts={at:0,list:[]};pendingRoom=null;nowLinked=!1;nowLinkOpen=!1;pendingLink=null;data=new fn(this);locateLab=null;tt=new Cn(this);ttLinked=!1;constructor(){super(),this.narrow=!1,this._mode="view",this._heatLocal=false,this._newOffers=0,this._printDot=!1,this._readyPacks=0,this._shopConnected=null,this._giftLater=!1,this._showOpen=!1,this._editorReady=!!customElements.get("hs3d-editor"),this._floorId=null,this._roomId=null,this._walking=!1,this._overview=!1,this._site=new URLSearchParams(location.search).get("plan")==="site",this.data.switchPlan(new URLSearchParams(location.search).get("plan")??Y.get("plan")),this._wallMode=Y.get("walls")==="cut"?"cut":"auto",this._explode=Y.get("explode")!=="0",this._keepRoof=Y.get("roof")==="1",this._thermalMode="normal",this._plain=Y.get("plain")==="1";let e=Y.get("roombar");this._roomBar=e==="rooms"||e==="all"?e:"off";let t=Y.get("quality");this._quality=t==="low"||t==="high"?t:"auto",this._stats=Y.get("stats")==="1"||new URLSearchParams(location.search).has("hs3d_stats");let n=Y.get("markers");this._markers=n==="none"||n==="all"||n==="room"?n:"important";let i=Y.get("pinSize");this._pinSize=i==="small"||i==="large"?i:"normal";let r=Y.get("heat");this._heat=r==="temperature"||r==="humidity"||r==="co2"||r==="values"?r:"none";let s=Y.get("theme");if(Y.get("studio_arch_v1")!=="1"){s="studio_dusk";Y.set("theme",s);Y.set("studio_arch_v1","1")}this._theme=Np(s)?s:"studio_dusk",this._zoomStyle=Y.get("zoom_style")??"";let a=Number(Y.get("zoom_late"));this._zoomLate=Number.isFinite(a)&&Y.get("zoom_late")!==null?Math.min(100,Math.max(0,a)):50,this._zoomScope=Y.get("zoom_scope")==="room"?"room":"all";let l=Y.get("clock");this._clock=l==="tl"||l==="tr"||l==="bl"||l==="br"?l:"off";let d=Y.get("accent");this._accent=d&&/^#[0-9a-f]{6}$/i.test(d)?d:null,this._furnish=!1,this._selFurniture=null,this._selDevice=null;let c=Y.get("floor_stack");this._floorStack=c==="stacked"||c==="single"?c:"dim",this._roomNames=Y.get("room_names")!=="0",this._controlsRight=Y.get("controls")==="right",this._keepView=Y.get("keep_view")==="1",this._angleLock=Y.get("angle_lock")==="1",this._trail=Y.get("trail")==="1",this._cameraWall=!1,this._clean=Y.get("clean")==="1",this._phone=Y.get("phone")==="1",this._nowMode="bar",this._solo=Y.get("phone_solo")==="1";let h=new URLSearchParams(location.search);h.get("view")==="now"&&(this.nowLinked=!0,this.nowLinkOpen=!0),(h.get("room")||h.get("show"))&&(this.pendingLink={room:h.get("room"),show:h.get("show")}),this._phoneAsk=Y.get("phone")===null&&Cr(navigator.userAgent,Math.min(screen.width,screen.height),navigator.maxTouchPoints)==="phone",this._navWrap=Y.get("nav_wrap")==="1",this._optsOpen=!1,this._pinHover=!1,this._weather=Y.get("weather")!=="0",this._director=Ha(),this._micProbe=!1,this._voiceHere=Pa(),this._screen=Ta()}t(e,t){return P(this.hass,e,t)}willUpdate(e){e.has("hass")&&this.hass&&(this.data.setHass(this.hass),this.tt.session?.setLive(this.hass)),e.has("hass")&&this.hass&&!gn(this.hass.language)&&ri(this.hass.language).then(()=>this.requestUpdate());let t=this.data.building;t&&this._floorId&&!t.floors.some(n=>n.id===this._floorId)&&(this._floorId=null,this._roomId=null)}get isAdmin(){return this.hass?.user?.is_admin??!1}setMode(e){!Le&&e==="extensions"&&(e="view"),e!==this._mode&&(this._mode==="dashboard"&&this.renderRoot.querySelector("homestudio-dashboard-editor")?.hasUnsavedChanges&&!confirm("Ungespeicherte Dashboard-\xC4nderungen verwerfen?")||(this.tt.stop(),e==="view"&&this.data.flush(),this._mode=e,e==="extensions"&&this.printOpened(),Ut(e)))}onRoomTap(e){let{floorId:t,roomId:n}=e.detail;if(this._site){if(!n)return;let i=Rh(n,fe);this.pendingRoom={plan:i.plan,floorId:null,roomId:i.id},this._site=!1,i.plan===this.data.planId?this.requestUpdate():this.pickPlan(i.plan);return}if((this.data.building?.floors.length??0)>1&&t&&this._floorId!==t){this._floorId=t,this._roomId=null;return}n&&(this._roomId=n===this._roomId?null:n)}setWallMode(e){this._wallMode=e,Y.set("walls",e)}setRoomBar(e){this._roomBar=e,Y.set("roombar",e)}setPlain(e){this._plain=e,Y.set("plain",e?"1":"0")}setKeepRoof(e){this._keepRoof=e,Y.set("roof",e?"1":"0")}setExplode(e){this._explode=e,Y.set("explode",e?"1":"0")}followLink(){let e=this.pendingLink,t=this.data.building;if(!(!e||!t||!this.view3d())){if(this.pendingLink=null,e.room){let n=e.room.trim().toLowerCase();for(let i of t.floors){let r=ae(i).find(s=>s.id===e.room||s.name.trim().toLowerCase()===n);if(r){this._floorId=i.id,this._roomId=r.id;break}}}e.show&&setTimeout(()=>this.view3d()?.showNow({entity:e.show}),1200)}}get phoneOn(){return this._phone||this.nowLinked}phoneShell(){return this.renderRoot.querySelector("hs3d-phone-shell")}phoneExtras(){return[{id:"show",icon:"\u{1F441}",label:this.t("show_menu")},{id:"tt",icon:"\u23EA",label:this.t("tt_chip")},{id:"menu",icon:"\u2630",label:"Home Assistant"},{id:"off",icon:"\u{1F4F1}",label:this.t("nav_off")}]}phoneMore(e){e==="show"?this._showOpen=!0:e==="tt"?this.toggleTimeTravel():e==="menu"?this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0})):e==="off"&&this.setPhone(!1)}setPhone(e){this._phone=e,this._phoneAsk=!1,e||(this.nowLinked=!1),Y.set("phone",e?"1":"0")}setQuality(e){this._quality=e,Y.set("quality",e)}editFurniture(e,t){let n=this.data.building;if(!n)return;let i=structuredClone(n);for(let r of i.floors){let s=r.furniture.find(a=>a.id===e);s&&t(s,r)}this.data.edit(i)}editDevice(e,t){let n=this.data.building;if(!n)return;let i=structuredClone(n);for(let r of i.floors){let s=r.placements.find(a=>a.entity_id===e);s&&t(s,r)}this.data.edit(i)}moveDevice(e){let{id:t,x:n,z:i}=e.detail;this.editDevice(t,(r,s)=>{let[a,l]=Aa(s,r.x,r.z,n,i);Object.assign(r,{x:a,z:l})})}turnStep(){return B(this._selDevice??"")==="camera"?15:45}turnDevice(e){this._selDevice&&this.editDevice(this._selDevice,t=>t.rotation=(((t.rotation??0)+e)%360+360)%360)}deleteDevice(){let e=this._selDevice,t=this.data.building;if(!e||!t)return;let n=structuredClone(t);for(let i of n.floors)i.placements=i.placements.filter(r=>r.entity_id!==e);this.data.edit(n),this._selDevice=null}renderDeviceFields(e){let n=this.data.building?.floors.find(h=>h.placements.some(p=>p.entity_id===e)),i=n?.placements.find(h=>h.entity_id===e);if(!n||!i)return y;let r=B(e),s=r==="light",a=r==="camera",l=i.mount==="ceiling",d=r?bn(r,n.height,s||a?i.mount??(a?"wall":"ceiling"):null):1,c=(h,p,u,b,_,m)=>f`<label class="hs3d-size" title=${h}
        >${h}
        <input
          type="number"
          inputmode="decimal"
          step=${u}
          min=${b}
          max=${_}
          .value=${String(Math.round(p*100)/100)}
          @change=${v=>{let k=parseFloat(v.target.value.replace(",","."));Number.isFinite(k)&&m(Math.min(_,Math.max(b,k)))}}
        />
      </label>`;return f`${s?f`<select class="hs3d-size-select" title=${this.t("lamp_mount")} @change=${h=>this.editDevice(e,p=>Object.assign(p,{mount:h.target.value,y:null}))}>
            ${["ceiling","floor","table","wall"].map(h=>f`<option value=${h} ?selected=${h===(i.mount??"ceiling")}>${this.t(`lamp_${h}`)}</option>`)}
          </select>`:y}
      ${a?f`<select class="hs3d-size-select" title=${this.t("camera_mount")} @change=${h=>this.editDevice(e,p=>Object.assign(p,{mount:h.target.value,y:null}))}>
              <option value="wall" ?selected=${!l}>${this.t("camera_mount_wall")}</option>
              <option value="ceiling" ?selected=${l}>${this.t("camera_mount_ceiling")}</option>
            </select>
            ${c(this.t("camera_fov_short"),i.fov??(l?360:90),5,10,360,h=>this.editDevice(e,p=>p.fov=h))}
            ${c(this.t("camera_reach_short"),i.reach??(l?3:4.5),.5,.5,50,h=>this.editDevice(e,p=>p.reach=h))}
            ${c(this.t("camera_tilt_short"),i.tilt??(l?65:20),5,0,90,h=>this.editDevice(e,p=>p.tilt=h))}`:y}
      <label class="hs3d-size" title=${this.t("marker_height")}
        >${this.t("size_short_h")}
        <input
          type="number"
          inputmode="decimal"
          step="0.05"
          min="0"
          .value=${String(Math.round((i.y??d)*100)/100)}
          @change=${h=>{let p=parseFloat(h.target.value.replace(",","."));Number.isFinite(p)&&p>=0&&this.editDevice(e,u=>u.y=Math.round(p*1e3)/1e3)}}
        />
      </label>
      ${i.y!==null?f`<button class="hs3d-chip" @click=${()=>this.editDevice(e,h=>h.y=null)}>${this.t("height_auto")}</button>`:y}`}furnitureName(e){let t=this.data.building?.floors.flatMap(n=>n.furniture).find(n=>n.id===e);return t?ke(this.hass,t.type):""}moveFurniture(e){let{id:t,x:n,z:i}=e.detail,r=this.data.building?.settings.wall_interior??.12;this.editFurniture(t,(s,a)=>{let[l,d]=Aa(a,s.x,s.z,n,i);Object.assign(s,{x:l,z:d});let c=$p(a,s,r);c&&Object.assign(s,c)})}renderSizeFields(e){let t=this.data.building?.floors.flatMap(l=>l.furniture).find(l=>l.id===e);if(!t)return y;let n=_l(this.hass,this.data.building?.settings.units)==="imperial",i=l=>n?vl(l):String(Math.round(l*100)/100),r=l=>n?wl(l,"imperial"):parseFloat(l.replace(",",".")),s=(l,d)=>f`<label class="hs3d-size" title=${this.t(`size_${l}`)}
      >${d}
      <input
        type=${n?"text":"number"}
        inputmode="decimal"
        step="0.05"
        min="0.05"
        .value=${i(t[l])}
        @change=${c=>{let h=r(c.target.value)??NaN;Number.isFinite(h)&&h>0&&this.editFurniture(e,p=>p[l]=Math.round(h*1e3)/1e3)}}
    /></label>`,a=this.data.building?.floors.find(l=>l.furniture.some(d=>d.id===e));return f`${s("w",this.t("size_short_w"))}${s("d",this.t("size_short_d"))}${s("h",this.t("size_short_h"))}
    ${a&&Rd(t)?f`<label class="hs3d-size" title=${this.t("mount_height")}
            >↕
            <input
              type=${n?"text":"number"}
              inputmode="decimal"
              step="0.05"
              min="0"
              .value=${i(t.mount_y??ge(a,t))}
              @change=${l=>{let d=r(l.target.value)??NaN;Number.isFinite(d)&&d>=0&&this.editFurniture(e,c=>c.mount_y=Math.round(d*1e3)/1e3)}}
          /></label>
          ${t.mount_y!=null?f`<button class="hs3d-chip" @click=${()=>this.editFurniture(e,l=>l.mount_y=null)}>${this.t("height_auto")}</button>`:y}`:y}`}turnFurniture(e){this._selFurniture&&this.editFurniture(this._selFurniture,t=>t.rotation=((t.rotation+e)%360+360)%360)}deleteFurniture(){let e=this._selFurniture,t=this.data.building;if(!e||!t)return;let n=structuredClone(t);for(let i of n.floors)i.furniture=i.furniture.filter(r=>r.id!==e);this.data.edit(n),this._selFurniture=null}rememberStartView(e=!1){let t=this.data.building;if(!t)return;let n=e?null:this.view3d()?.currentView();!e&&!n||this.data.edit({...t,settings:{...t.settings,start_view:n??null}})}openFunSettings(e="fun",t=null){this.setMode("editor");let n=0,i=()=>{let r=this.renderRoot.querySelector("hs3d-editor");r?.openSettings?r.openSettings(e,t):n++<60&&setTimeout(i,100)};this.updateComplete.then(i)}siteBuilding(){return this.watch.site(this.data)}siteNetworkView(building){const site=this.siteBuilding(),pipes=site?.siteThermalPipes;if(!pipes?.length)return building;const id=this.data.planId,placement=id===fe?{on:true,x:0,y:0,rot:0}:this.data.plans.find(p=>p.id===id)?.site;if(!placement?.on)return building;const key=[building,pipes,placement.x,placement.y,placement.rot];if(this._heatViewCache?.key.every((v,i)=>v===key[i]))return this._heatViewCache.value;const a=placement.rot*Math.PI/180,c=Math.cos(a),q=Math.sin(a),value={...building,siteThermalPipes:pipes.map(p=>({...p,points:p.points.map(pt=>{const x=pt.x-placement.x,z=pt.z-placement.y;return {...pt,x:x*c+z*q,z:-x*q+z*c}})}))};this._heatViewCache={key,value};return value}showSite(){this.tt.active&&this.tt.stop(),this._site=!0,this._floorId=null,this._roomId=null,this._mode="view"}planBuildings(){return this.watch.all(this.data)}alertsElsewhere(){if(!this.hass||this.data.plans.length<2)return[];let e=Date.now();if(e-this.otherAlerts.at<2e3)return this.otherAlerts.list;let t=[];for(let[n,i]of this.watch.others)if(n!==this.data.planId)for(let r of Si(this.hass,i).alerts)t.push({plan:n,alert:r});return this.otherAlerts={at:e,list:t},t}alertCounts(){let e=new Map;for(let{plan:t}of this.alertsElsewhere())e.set(t,(e.get(t)??0)+1);return e}pickPlan(e){this._site&&(this._site=!1,this._floorId=null,this._roomId=null),e!==this.data.planId&&(this.tt.active&&this.tt.stop(),Y.set("plan",e),this._floorId=null,this._roomId=null,this.data.switchPlan(e))}showElsewhere(e,t){this.pendingRoom={plan:e,floorId:t.floorId,roomId:t.roomId},this.pickPlan(e)}view3d(){return this.renderRoot.querySelector("hs3d-view3d")}toggleTimeTravel(e=null){if(this.tt.active){this.tt.stop();return}let t=this.view3d(),n=this.data.building;if(!(!t||!n||!this.hass)){if(!V("time_travel")){t.proHint("time_travel");return}this._furnish=!1,this._cameraWall=!1,this.tt.start({live:this.hass,building:n,spec:t.historyEntities(),quality:this._quality,at:e,t:(i,r)=>P(this.hass,i,r)})}}updated(){this.data.plans.length>1&&this.watch.watch(this.hass,this.data),this.followLink(),this.nowLinkOpen&&this.phoneShell()&&(this.nowLinkOpen=!1,this.phoneShell().openList());let e=this.pendingRoom;if(e&&this.data.planId===e.plan&&this.data.building&&(this.pendingRoom=null,this._floorId=e.floorId??this.data.building.floors.find(n=>ae(n).some(i=>i.id===e.roomId))?.id??null,this._roomId=e.roomId),!this.locateLab&&this.hass?.user?.is_admin&&this.data.building&&Rs()&&(this.locateLab=Vp(()=>({hass:this.hass,building:this.data.building}))),this.pendingTemplate!==null&&this.hass?.user&&this.data.building){let n=this.pendingTemplate;this.pendingTemplate=null,this.hass.user.is_admin&&this.openFunSettings("cards",n||null)}if(this.ttLinked||!this.data.building||!pn()||this._mode!=="view"||!this.view3d())return;this.ttLinked=!0;let t=new URLSearchParams(location.search).get("tt");t!==null&&V("time_travel")&&this.toggleTimeTravel(t)}back(){this._roomId?this._roomId=null:this._floorId&&(this.data.building?.floors.length??0)>1?this._floorId=null:this.view3d()?.resetView()}onKey=e=>{e.key!=="Escape"||this._mode!=="view"||(this.tt.active?this.tt.stop():this.back())};connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this.onKey);let e=new URLSearchParams(location.search);Le&&e.get("tab")==="extensions"&&(this._mode="extensions"),e.get("settings")==="cards"&&(this.pendingTemplate=e.get("template")??"")}pendingTemplate=null;checkOffers(){Le&&(this.offersChecked||!this.hass?.user?.is_admin||(this.offersChecked=!0,Zl(this.hass).then(e=>{this._shopConnected=!!e.active;let t=(e.packs??[]).some(n=>!/^(mastershort\.)?fun_|_sample$/.test(n.id));this._newOffers=e.active&&t?jl(e.offers??[]).length:0,this._printDot=Up(!!(e.active&&e.supporter),Gp()),this._mode==="extensions"&&this.printOpened(),this._readyPacks=e.active?ql(e.updates??[]).length+(e.packs??[]).filter(n=>n.installed===null).length:0}).catch(()=>{})))}printOpened(){this._printDot&&(this._printDot=!1,jp())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onKey),this.tt.stop(),this.locateLab?.(),this.locateLab=null}render(){if(this.hass&&!gn(this.hass.language))return y;this.checkOffers();let e=this.data.building;Fn(e?.settings.styles_custom);let t=this.data.saveState;return f`
      <div class="hs3d-app ${(this._clean||this.phoneOn)&&this._mode==="view"?"hs3d-clean":""}" style=${this._accent?`--hs3d-accent:${this._accent}`:""}>
        ${this._micProbe&&this.hass?f`<hs3d-mic-probe .hass=${this.hass} .building=${e} @close=${()=>(this._micProbe=!1,ar())}></hs3d-mic-probe>`:y}
        ${(this._clean||this.phoneOn)&&this._mode==="view"?y:f`<header class="hs3d-header">
          <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
          <h1 style="display:flex;align-items:center;gap:9px"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" style="flex:none">
            <rect x="1" y="1" width="30" height="30" rx="8" fill="#102b3c" stroke="#38d9ef" stroke-opacity=".5"/>
            <path d="M6 15 16 6l10 9M9 13v13h14V13" fill="none" stroke="#38d9ef" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 22v-5l4-3 4 3v5" fill="none" stroke="#ffb05b" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="22" r="1.8" fill="#ffb05b"/><circle cx="20" cy="22" r="1.8" fill="#ffb05b"/><circle cx="16" cy="14" r="1.8" fill="#ffb05b"/>
          </svg>HomeStudio</h1>
          ${this.data.plans.length>1||this.isAdmin&&this.data.plans.length>0?f`<hs3d-plan-picker
                .hass=${this.hass}
                .plans=${this.data.plans}
                .current=${this.data.planId}
                ?admin=${this.isAdmin}
                @plan-pick=${n=>this.pickPlan(n.detail.plan)}
                .alerts=${this.alertCounts()}
                @plan-new=${()=>this.openFunSettings("plans")}
                @plan-manage=${()=>this.openFunSettings("plans")}
                @plan-overview=${()=>this._overview=!0}
                @plan-site=${()=>this.showSite()}
                .site=${this._site}
                .hasSite=${this.data.plans.some(n=>n.site?.on)}
              ></hs3d-plan-picker>`:y}
          ${this._overview?f`<hs3d-plan-overview
                .hass=${this.hass}
                .plans=${this.data.plans}
                .buildings=${this.planBuildings()}
                .current=${this.data.planId}
                @plan-pick=${n=>{this._overview=!1,this.pickPlan(n.detail.plan)}}
                @close=${()=>this._overview=!1}
              ></hs3d-plan-overview>`:y}
          ${this.isAdmin?f`<div class="hs3d-seg" role="tablist">
                <button role="tab" aria-pressed=${this._mode==="view"} @click=${()=>this.setMode("view")}>${this.t("view")}</button>
                <button role="tab" aria-pressed=${this._mode==="editor"} @click=${()=>this.setMode("editor")}>${this.t("editor")}</button>
                <button role="tab" aria-pressed=${this._mode==="heat"} @click=${()=>{this._heatLocal=false;this.setMode("heat")}}>Wärme</button>
                <button role="tab" aria-pressed=${this._mode==="energy"} @click=${()=>this.setMode("energy")}>Energie</button>
                <button role="tab" aria-pressed=${this._mode==="dashboard"} @click=${()=>this.setMode("dashboard")}>Dashboard</button>
                <button @click=${()=>this.openFunSettings("house")}>Einstellungen</button>
                ${Le?f`                <button role="tab" class="hs3d-tab-ext" aria-pressed=${this._mode==="extensions"} @click=${()=>this.setMode("extensions")}>
                  ✦ ${this.t("ext_tab")}${this._readyPacks?f`<span class="hs3d-badge" title=${this.t("ext_badge_ready_hint")}>⬇ ${this.t("ext_badge_ready",{n:this._readyPacks})}</span>`:this._newOffers?f`<span class="hs3d-badge" title=${this.t("offers_dot")}>${this.t("ext_badge_new",{n:this._newOffers})}</span>`:this._printDot?f`<span class="hs3d-badge" title=${this.t("print_dot_hint")}>${this.t("print_dot")}</span>`:y}
                </button>`:y}
              </div>`:y}
          <span class="hs3d-grow"></span>
          ${this._mode==="view"&&e?.floors.some(n=>n.rooms.length)?f`<button
                  class="hs3d-opts-btn"
                  aria-expanded=${this._optsOpen}
                  title=${this.t("view_options")}
                  aria-label=${this.t("view_options")}
                  @click=${()=>this._optsOpen=!this._optsOpen}
                >
                  ⚙
                </button>
                <div class="hs3d-view-opts ${this._optsOpen?"hs3d-opts-open":""}">
                <button class="hs3d-chip" aria-pressed=${this._phone} title=${this.t("now_setting_hint")} @click=${()=>this.setPhone(!this._phone)}>📱 ${this.t("now_setting")}</button>
                <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("quality")}>
                ${["auto","low","high"].map(n=>f`<button aria-pressed=${this._quality===n} @click=${()=>this.setQuality(n)}>${this.t(`quality_${n}`)}</button>`)}
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("style")}>
                <label class="hs3d-style-pick" title=${this.t("style")}>
                  <span aria-hidden="true">🎨</span>
                  <select
                    aria-label=${this.t("style")}
                    @change=${n=>{this._theme=n.target.value,Y.set("theme",this._theme)}}
                  >
                    ${Ba(n=>this.t(n),this._theme,{auto:!0,house:!0})}
                  </select>
                </label>
                <label class="hs3d-style-pick" title=${this.t("zoom_style_hint")}>
                  <span aria-hidden="true">🔍</span>
                  <select
                    aria-label=${this.t("zoom_style")}
                    @change=${n=>{this._zoomStyle=n.target.value,Y.set("zoom_style",this._zoomStyle)}}
                  >
                    <option value="" ?selected=${!this._zoomStyle}>${this.t("zoom_style_off")}</option>
                    ${Ba(n=>this.t(n),this._zoomStyle,{})}
                  </select>
                </label>
                ${this._zoomStyle?f`<label class="hs3d-style-pick hs3d-zoom-late" title=${this.t("zoom_late_hint")}>
                      <span>${this.t("zoom_late_early")}</span>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        aria-label=${this.t("zoom_late_hint")}
                        .value=${String(this._zoomLate)}
                        @input=${n=>{this._zoomLate=Number(n.target.value),Y.set("zoom_late",String(this._zoomLate))}}
                      />
                      <span>${this.t("zoom_late_late")}</span>
                    </label>
                    <label class="hs3d-style-pick" title=${this.t("zoom_scope_hint")}>
                      <select
                        aria-label=${this.t("zoom_scope_hint")}
                        @change=${n=>{this._zoomScope=n.target.value,Y.set("zoom_scope",this._zoomScope)}}
                      >
                        <option value="all" ?selected=${this._zoomScope!=="room"}>${this.t("zoom_scope_all")}</option>
                        <option value="room" ?selected=${this._zoomScope==="room"}>${this.t("zoom_scope_room")}</option>
                      </select>
                    </label>`:y}
                <label class="hs3d-accent-pick" title=${this.t("accent_hint")}>
                  <input
                    type="color"
                    .value=${this._accent??"#37e0ff"}
                    aria-label=${this.t("accent")}
                    @input=${n=>{this._accent=n.target.value,Y.set("accent",this._accent)}}
                  />
                  ${this._accent?f`<button
                        class="hs3d-accent-reset"
                        title=${this.t("accent_reset")}
                        aria-label=${this.t("accent_reset")}
                        @click=${()=>{this._accent=null,Y.set("accent","")}}
                      >
                        ↺
                      </button>`:y}
                </label>
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("clock")} title=${this.t("clock")}>
                <span class="hs3d-seg-label" aria-hidden="true">🕐</span>
                ${["off","tl","tr","bl","br"].map(n=>f`<button aria-pressed=${this._clock===n} title=${this.t(`clock_${n}`)} aria-label=${this.t(`clock_${n}`)} @click=${()=>{this._clock=n,Y.set("clock",n)}}>
                      ${n==="off"?this.t("clock_off"):H_[n]}
                    </button>`)}
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("markers")}>
                ${["none","room","important","all"].map(n=>f`<button
                      aria-pressed=${this._markers===n}
                      title=${this.t("markers")}
                      @click=${()=>{this._markers=n,Y.set("markers",n)}}
                    >
                      ${this.t(`markers_${n}`)}
                    </button>`)}
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("pin_size")} title=${this.t("pin_size")}>
                ${["small","normal","large"].map(n=>f`<button
                      aria-pressed=${this._pinSize===n}
                      @click=${()=>{this._pinSize=n,Y.set("pinSize",n)}}
                    >
                      ${this.t(`pin_size_${n}`)}
                    </button>`)}
              </div>
              <div class="hs3d-seg hs3d-quality" role="group" aria-label=${this.t("controls_side")} title=${this.t("controls_side")}>
                ${[!1,!0].map(n=>f`<button
                      aria-pressed=${this._controlsRight===n}
                      title=${this.t(n?"controls_right":"controls_left")}
                      aria-label=${this.t(n?"controls_right":"controls_left")}
                      @click=${()=>{this._controlsRight=n,Y.set("controls",n?"right":"left")}}
                    >
                      ${n?"\u25E8":"\u25E7"}
                    </button>`)}
                ${this.isAdmin?f`<button
                        title=${`${this.t("start_view")}: ${this.t("start_view_set")}`}
                        aria-label=${this.t("start_view_set")}
                        @click=${()=>this.rememberStartView()}
                        @mouseenter=${()=>this._pinHover=!0}
                        @mouseleave=${()=>this._pinHover=!1}
                        @focus=${()=>this._pinHover=!0}
                        @blur=${()=>this._pinHover=!1}
                      >
                        📌
                      </button>
                      ${this.data.building?.settings.start_view?f`<button title=${`${this.t("start_view")}: ${this.t("start_view_reset")}`} aria-label=${this.t("start_view_reset")} @click=${()=>this.rememberStartView(!0)}>📌✕</button>`:y}`:y}
                <button
                  aria-pressed=${this._keepView}
                  title=${`${this.t("keep_view")}: ${this.t("keep_view_hint")}`}
                  aria-label=${this.t("keep_view")}
                  @click=${()=>{this._keepView=!this._keepView,Y.set("keep_view",this._keepView?"1":"0")}}
                >
                  ⌖
                </button>
                <button
                  aria-pressed=${this._angleLock}
                  title=${`${this.t("angle_lock")}: ${this.t("angle_lock_hint")}`}
                  aria-label=${this.t("angle_lock")}
                  @click=${()=>{this._angleLock=!this._angleLock,Y.set("angle_lock",this._angleLock?"1":"0")}}
                >
                  🔒
                </button>
                <button
                  aria-pressed=${this._stats}
                  title=${this.t("fps_title")}
                  @click=${()=>{this._stats=!this._stats,Y.set("stats",this._stats?"1":"0")}}
                >
                  ${this.t("fps")}
                </button>
              </div>
              </div>`:y}
          ${this._mode==="editor"&&t!=="idle"?f`<span class="hs3d-save hs3d-save-${t}">${this.t(t==="saving"?"saving":t==="saved"?"saved":"save_error")}</span>`:y}
          <span class="hs3d-version" title=${this.t("version_hint",{backend:this.data.backendVersion??"?"})}>v${this.data.frontendVersion}</span>
        </header>`}
        ${this._clean&&this._mode==="view"?y:this.renderNotices()}
        ${this.data.error&&!e?f`<p class="hs3d-message">${this.t("load_error")}: ${this.data.error}</p>`:y}
        ${!e&&!this.data.error?f`<p class="hs3d-message">${this.t("loading")}</p>`:y}
        ${e?this._mode==="heat"&&this.isAdmin?this.renderHeat(e):this._mode==="editor"&&this.isAdmin?this.renderEditor(e):this._mode==="dashboard"&&this.isAdmin?f`<homestudio-dashboard-editor class="hs3d-body" .hass=${this.hass} .editing=${!0}></homestudio-dashboard-editor>`:this._mode==="heat"||this._mode==="energy"?this.renderStudio(e,this._mode):this._mode==="extensions"&&this.isAdmin?this.renderExtensions():this.renderView(this._site?this.siteBuilding()??e:this.siteNetworkView(e)):y}
        ${this.renderGift()}
      </div>
    `}renderGift(){if(!Le)return y;let e="fun_gifts_winter_2026";if(!this.isAdmin||this._giftLater||this._shopConnected===null||!this.data.packsLoaded||As.includes("fun_winter")||V("fun_winter")&&V("fun_pets"))return y;try{if(localStorage.getItem(`homestudio.news.${e}`)==="never")return y}catch{}let t=()=>{try{localStorage.setItem(`homestudio.news.${e}`,"never")}catch{}this._giftLater=!0},n=this._shopConnected;return f`<div class="hs3d-gift-veil" @click=${i=>i.target===i.currentTarget&&(this._giftLater=!0)}>
      <div class="hs3d-gift" role="dialog" aria-label=${this.t(n?"gift_title":"gift_title_free")}>
        <div class="hs3d-gift-pic">🎄 ❄️ 🐱 🐶</div>
        <h3>${this.t(n?"gift_title":"gift_title_free")}</h3>
        <p>${this.t(n?"gift_text":"gift_text_free")}</p>
        <div class="hs3d-gift-actions">
          ${n?f`<button class="hs3d-btn hs3d-primary" @click=${()=>(this._giftLater=!0,this.setMode("extensions"))}>⬇ ${this.t("gift_install")}</button>`:f`<a class="hs3d-btn hs3d-primary" href=${th(this.hass?.language)} target="_blank" rel="noopener" @click=${()=>this._giftLater=!0}>🎁 ${this.t("gift_register")}</a>`}
          <button class="hs3d-btn" @click=${()=>this._giftLater=!0}>${this.t("news_later")}</button>
          <button class="hs3d-btn" @click=${t}>${this.t("news_never")}</button>
        </div>
      </div>
    </div>`}renderNotices(){let e=this.data,t=[];for(let{plan:n,alert:i}of this.alertsElsewhere()){let r=this.watch.others.get(n);r&&t.push(f`<div class="hs3d-notice hs3d-notice-error">
          <span>⚠ ${this.t("plan_alert",{plan:In(this.hass,e.plans,n),text:At(this.hass,r,i)})}</span>
          <button class="hs3d-btn" @click=${()=>this.showElsewhere(n,i)}>${this.t("plan_alert_go")}</button>
        </div>`)}if(e.needsRestart&&(e.versionGap==="frontend"?t.push(f`<div class="hs3d-notice hs3d-notice-warn">
            ${this.t("needs_reload",{frontend:e.frontendVersion,backend:e.backendVersion??"?"})}
            <button class="hs3d-btn" @click=${()=>location.reload()}>${this.t("reload_page")}</button>
          </div>`):t.push(f`<div class="hs3d-notice hs3d-notice-warn">${e.backendVersion?this.t("needs_restart",{version:e.backendVersion,frontend:e.frontendVersion}):this.t("needs_restart_old")}</div>`)),e.saveState==="error"&&e.saveError&&t.push(f`<div class="hs3d-notice hs3d-notice-error">${this.t("save_failed_detail",{error:e.saveError})}</div>`),e.draft&&this.isAdmin){let n=new Date(e.draft.savedAt).toLocaleString(this.hass?.language);t.push(f`<div class="hs3d-notice">
          <span>${this.t(e.draft.conflict?"draft_conflict":"draft_found",{time:n})}</span>
          <button class="hs3d-btn hs3d-primary" @click=${()=>e.restoreDraft()}>${this.t("draft_restore")}</button>
          <button class="hs3d-btn" @click=${()=>e.discardDraft()}>${this.t("draft_discard")}</button>
        </div>`)}return t.length?f`<div class="hs3d-notices">${t}</div>`:y}renderExtensions(){return Le?this._editorReady?f`<hs3d-extensions
      class="hs3d-body"
      .hass=${this.hass}
      .packs=${this.data.packs}
      .building=${this.data.building}
      @building-edit=${e=>this.data.edit(e.detail)}
      @open-fun-settings=${()=>this.openFunSettings()}
      @packs-changed=${()=>{this.data.reloadPacks()}}
      @offers-seen=${()=>this._newOffers=0}
      @packs-ready=${e=>this._readyPacks=e.detail}
    ></hs3d-extensions>`:(Ts().then(()=>this._editorReady=!0,e=>this.data.error=String(e)),f`<div class="hs3d-empty"><p>${this.t("loading")}</p></div>`):y}renderStudio(e,t){let n=e.settings.homestudio_heating,i=e.floors.flatMap(s=>s.rooms.map(a=>({floor:s.name,room:a,cfg:Bn(a.heating??{mode:n?.mode??"surface",entity:n?.entities[a.id]??null})}))).filter(s=>!s.room.outdoor&&s.cfg.mode!=="off"&&(s.cfg.entity||s.cfg.circuitEntities?.some(Boolean))),r=[...new Set(e.floors.flatMap(s=>s.placements.map(a=>a.entity_id)))].filter(s=>{let a=this.hass?.states[s];return["power","energy","battery"].includes(String(a?.attributes.device_class))});return f`<section class="hs3d-body" style="overflow:auto;padding:20px;box-sizing:border-box">
      <h2 style="margin-top:0">${t==="heat"?"W\xE4rme":"Energie"}</h2>
      <p>Aktueller Gebäudeplan · Erste Übersicht</p>
      ${t==="heat"?f`<p>${i.length} konfigurierte Heizungsräume</p>
        ${i.length?i.map(({floor:s,room:a,cfg:l})=>f`<div style="border:1px solid var(--hs3d-line);border-radius:10px;padding:12px;margin:10px 0">
          <b>${a.name}</b> · ${s}<p>${l.mode==="loops"?`${l.circuitCount??1} Heizkreise \xB7 ca. ${Math.round(Oo(a.points,l).circuits.reduce((d,c)=>d+c.length,0))} m Rohr`:"Fl\xE4chendarstellung"}</p>
          ${Array.from({length:l.mode==="loops"?l.circuitCount??1:1},(d,c)=>{let h=l.circuitEntities?.[c]??l.entity,p=h?this.hass?.states[h]:void 0;return f`<div>Kreis ${c+1}: ${h?U(this.hass,h):"Keine Entit\xE4t"} · ${p?.attributes.hvac_action??p?.state??"\u2013"}</div>`})}
        </div>`):f`<p>Im Raumeditor Heizungsentitäten und Heizkreise zuordnen.</p>`}
      `:f`<p>Platzierte Energie- und Leistungssensoren</p>
        ${r.length?r.map(s=>f`<div style="border:1px solid var(--hs3d-line);border-radius:10px;padding:12px;margin:10px 0"><b>${U(this.hass,s)}</b> · ${this.hass?.states[s]?.state??"\u2013"} ${this.hass?.states[s]?.attributes.unit_of_measurement??""}</div>`):f`<p>Keine passenden platzierten Sensoren gefunden.</p>`}
      `}
      <button class="hs3d-btn" @click=${()=>this.setMode("editor")}>Zum Editor</button>
      <p style="opacity:.7">Anlageneditor und frei gestaltbare Übersichten folgen in weiteren Versionen.</p>
    </section>`}async saveHeatNetwork(next,old){if(this._heatSaving)throw Error("Ein Speichervorgang läuft bereits.");this._heatSaving=true;try{await this.data.flush();if(this.data.saveState==="error"||this.data.draft?.conflict)throw Error("Gebäudeänderungen konnten nicht gespeichert werden.");await hsHeatWrite({read:()=>hn(this.hass,"main"),write:(updated,revision)=>Yn(this.hass,updated,"main",revision),old,next,refresh:async updated=>{if(this.data.planId==="main")await this.data.reload();else this.watch.others=new Map(this.watch.others).set("main",to(updated));this.requestUpdate()}})}finally{this._heatSaving=false}}
renderHeat(e){if(this._heatLocal)return f`<div class="hs3d-body" style="display:flex;flex-direction:column;min-height:0;min-width:0"><div style="padding:8px 14px;background:#162b3b;display:flex;align-items:center;gap:12px"><button class="hs3d-btn" @click=${async()=>{await this.data.flush();this._heatLocal=false}}>‹ Grundstücks-Wärmenetz</button><b>Gebäude · Speicher und lokale Leitungen</b></div>${this.renderEditor(e)}</div>`;return f`<homestudio-heat-site class="hs3d-body" .hass=${this.hass} .plans=${this.data.plans.length?this.data.plans:[{id:"main",name:"Hauptgebäude"}]} .buildings=${this.watch.all(this.data)} .site=${this.siteBuilding()} .saveNetwork=${(next,old)=>this.saveHeatNetwork(next,old)} .openBuilding=${id=>{this._heatLocal=true;this.pickPlan(id)}}></homestudio-heat-site>`}
renderEditor(e){return this._editorReady?f`<hs3d-editor
      class="hs3d-body"
      .hass=${this.hass}
      .building=${e}
      .heatStudio=${this._mode==="heat"}
      .planId=${this.data.planId}
      .plans=${this.data.plans}
      .trash=${this.data.trash}
      .locatePlan=${this.data.locatePlan}
      @plan-pick=${t=>this.pickPlan(t.detail.plan)}
      @plans-changed=${()=>{this.data.reloadPlans()}}
      .narrow=${this.narrow}
      .packs=${this.data.packs}
      @packs-changed=${()=>{this.data.reloadPacks()}}
      @director-here=${()=>this._director=Ha()}
      @voice-here=${()=>{this._voiceHere=Pa(),this._screen=Ta()}}
      @mic-probe=${()=>gt().then(()=>this._micProbe=!0).catch(()=>{})}
      @open-extensions=${()=>this.setMode("extensions")}
      @building-changed=${t=>this.data.edit(t.detail.building)}
    ></hs3d-editor>`:(Ts().then(()=>this._editorReady=!0,t=>this.data.error=String(t)),f`<div class="hs3d-empty"><p>${this.t("loading")}</p></div>`)}onNavWheel=e=>{if(this._navWrap||!e.deltaY||e.deltaX)return;let t=e.currentTarget;t.scrollWidth<=t.clientWidth||(t.scrollLeft+=e.deltaY,e.preventDefault())};renderView(e){if(!e.floors.length||!e.floors.some(d=>d.rooms.length))return f`<div class="hs3d-empty">
        <p>${this.t(this.isAdmin?"no_building_admin":"no_building")}</p>
        ${this.isAdmin?f`<button class="hs3d-btn hs3d-primary" @click=${()=>this.setMode("editor")}>${this.t("open_editor")}</button>
              <p class="hs3d-phone-only">${this.t("phone_hint")}</p>`:y}
      </div>`;let t=e.floors.find(d=>d.id===this._floorId),n=t?[t]:e.floors,i=this.tt.active,r=ft("room_bar")?this._roomBar:"off",s=r!=="off"&&!i,a=this.phoneOn&&!i&&!this._walking,l=r==="off";return f`
      ${this._clean||this.phoneOn||!l&&e.floors.length<2?y:f`<nav class="hs3d-nav ${this._navWrap?"hs3d-nav-wrap":""}" @wheel=${this.onNavWheel}>
        ${e.floors.length>1?f`<button class="hs3d-chip" aria-pressed=${this._floorId===null} @click=${()=>{this._floorId=null,this._roomId=null}}>
                ${this.t("all_floors")}
              </button>
              ${[...e.floors].reverse().map(d=>f`<button
                  class="hs3d-chip"
                  aria-pressed=${d.id===this._floorId}
                  @click=${()=>{this._floorId=d.id,this._roomId=null}}
                >
                  ${d.name}
                </button>`)}
              ${l?f`<span class="hs3d-sep"></span>`:y}`:y}
        ${(l?n:[]).flatMap(d=>[n.length>1&&ae(d).some(c=>c.name.trim())?f`<span class="hs3d-nav-floor">${d.name}</span>`:y,...ae(d).filter((c,h,p)=>c.name.trim()&&!(c.outdoor&&p.findIndex(u=>u.outdoor&&u.area_id===c.area_id&&u.name===c.name)<h)).map(c=>f`<button
              class="hs3d-chip hs3d-room-chip"
              aria-pressed=${c.id===this._roomId}
              @click=${()=>{e.floors.length>1&&(this._floorId=d.id),this._roomId=c.id===this._roomId?null:c.id}}
            >
              ${c.name}
            </button>`)])}
        <button
          class="hs3d-chip hs3d-nav-toggle"
          title=${this.t(this._navWrap?"nav_row":"nav_wrap")}
          aria-label=${this.t(this._navWrap?"nav_row":"nav_wrap")}
          aria-pressed=${this._navWrap}
          @click=${()=>{this._navWrap=!this._navWrap,Y.set("nav_wrap",this._navWrap?"1":"0")}}
        >
          ${this._navWrap?"\u2194":"\u2261"}
        </button>
      </nav>`}
      <div class="hs3d-stage-wrap ${this._roomId?"hs3d-room-open":""} ${this._controlsRight?"hs3d-side-right":""} ${i?"hs3d-tt":""} ${s?"hs3d-has-bar":""} ${a?`hs3d-phone hs3d-now-${this._nowMode}`:""}">
        <hs3d-view3d
          class="hs3d-body"
          @walk-change=${d=>this._walking=d.detail.walking}
          .pivotMark=${this._pinHover}
          .hass=${this.tt.hass(this.hass)}
          .replay=${this.tt.session?.replay??null}
          .building=${e}
          .planId=${this._site?null:this.data.planId}
          .noSave=${this._site}
          .packs=${this.data.packs}
          .floorStack=${this._floorStack}
          .roomLabels=${this._roomNames}
          .controlsRight=${this._controlsRight}
          .keepView=${this._keepView}
          .angleLock=${this._angleLock}
          ?trail=${this._trail}
          .cameraWall=${this._cameraWall&&!i}
          @camera-wall-close=${()=>this._cameraWall=!1}
          @camera-wall-open=${()=>this._cameraWall=!0}
          .clean=${this._clean||this.phoneOn}
          .cleanButton=${!this.phoneOn}
          .rooms=${a&&this._solo&&this._roomId?[this._roomId]:null}
          @clean-toggle=${()=>{this._clean=!this._clean,Y.set("clean",this._clean?"1":"0")}}
          .weather=${this._weather}
          .director=${this._director}
          .voice=${this._voiceHere}
          .screen=${this._screen||null}
          .panelOpen=${!!this._roomId}
          .floorId=${e.floors.length>1?this._floorId:e.floors[0]?.id??null}
          .roomId=${this._roomId}
          .wallMode=${this._wallMode}
          .explode=${this._explode}
          .keepRoof=${this._keepRoof}
          .thermalMode=${this._thermalMode}
          .plain=${this._plain}
          .markerMode=${this._markers}
          .pinSize=${this._pinSize}
          .heatMode=${this._heat}
          .theme=${this._theme}
          .zoomStyle=${this._zoomStyle}
          .zoomLate=${this._zoomLate}
          .zoomScope=${this._zoomScope}
          .clock=${this._clock}
          .accent=${this._accent}
          ?furnish=${this._furnish&&!i}
          .selectedFurniture=${this._selFurniture}
          @furniture-select=${d=>this._selFurniture=d.detail.id}
          @furniture-move=${this.moveFurniture}
          @device-select=${d=>this._selDevice=d.detail.id}
          @device-move=${this.moveDevice}
          .quality=${this._quality}
          ?showStats=${this._stats}
          @status-change=${()=>this.phoneOn&&setTimeout(()=>this.phoneShell()?.requestUpdate(),0)}
          @room-tap=${this.onRoomTap}
          @open-extensions=${()=>this.setMode("extensions")}
          @floor-tap=${d=>{this._floorId=d.detail.floorId,this._roomId=null}}
          @back=${()=>this.back()}
        ></hs3d-view3d>
        ${this._roomId&&!this._walking&&!(a&&this._nowMode==="check")?f`<hs3d-room-panel
              ?walk=${!0}
              @walk-here=${()=>this.view3d()?.walkHere()}
              class="hs3d-room-panel"
              ?collapsible=${this.phoneOn}
              @camera-look=${d=>this.view3d()?.lookThrough(d.detail.entity)}
              .hass=${this.tt.hass(this.hass)}
              ?readOnly=${i}
              .replayActive=${i}
              .room=${e.floors.flatMap(d=>ae(d)).find(d=>d.id===this._roomId)??null}
              .floor=${e.floors.find(d=>ae(d).some(c=>c.id===this._roomId))??null}
              .building=${e}
              .confirmEntities=${vn(this.hass,e.floors)}
              .sheets=${this._roomId?this.view3d()?.roomSheets(this._roomId)??null:null}
              @sheet-open=${d=>this._roomId&&this.view3d()?.openRoomSheet(this._roomId,d.detail.id)}
              @close=${()=>this._roomId=null}
            ></hs3d-room-panel>`:y}
        ${a?f`<hs3d-phone-shell
              .hass=${this.hass}
              .building=${e}
              .view=${()=>this.view3d()}
              .floorId=${this._floorId}
              .roomId=${this._roomId}
              .solo=${this._solo}
              .extras=${this.phoneExtras()}
              .watts=${d=>de(this.hass,d)}
              @phone-mode=${d=>this._nowMode=d.detail}
              @phone-room=${d=>{this._floorId=e.floors.length>1||d.detail.roomId?d.detail.floorId:null,this._roomId=d.detail.roomId}}
              @phone-solo=${d=>{this._solo=d.detail,Y.set("phone_solo",this._solo?"1":"0")}}
              @phone-more=${d=>this.phoneMore(d.detail)}
            ></hs3d-phone-shell>`:y}
        ${this._phoneAsk&&!i?f`<div class="hs3d-now-ask" role="dialog">
              <span>${this.t("now_try")}</span>
              <button class="hs3d-chip" @click=${()=>this.setPhone(!0)}>${this.t("now_try_yes")}</button>
              <button class="hs3d-chip" @click=${()=>this.setPhone(!1)}>${this.t("now_try_no")}</button>
            </div>`:y}
        ${s?f`<hs3d-room-bar
              class="hs3d-room-bar"
              .hass=${this.hass}
              .building=${e}
              .floorId=${e.floors.length>1?this._floorId:e.floors[0]?.id??null}
              .roomId=${this._roomId}
              ?favorites=${r==="all"}
              @room-pick=${d=>{e.floors.length>1&&(this._floorId=d.detail.floorId),this._roomId=d.detail.roomId===this._roomId?null:d.detail.roomId}}
            ></hs3d-room-bar>`:y}
        ${this.tt.session?f`<hs3d-time-bar .session=${this.tt.session}></hs3d-time-bar>`:y}
        ${this._clean||a&&!this._showOpen?y:f`<div class="hs3d-overlay">
          <div class="hs3d-show-wrap">
            <button class="hs3d-chip" aria-haspopup="true" aria-expanded=${this._showOpen} @click=${()=>this._showOpen=!this._showOpen}>${this.t("show_menu")} <span class="hs3d-caret">▾</span></button>
            ${this._showOpen?f`<div class="hs3d-show-veil" @click=${()=>this._showOpen=!1}></div>
                  <div class="hs3d-show-panel">
          <div class="hs3d-seg" title="Heizungsdarstellung">${["normal","focus","off"].map(d=>f`<button aria-pressed=${this._thermalMode===d} @click=${()=>this._thermalMode=d}>${{normal:"W\xE4rme an",focus:"W\xE4rme Fokus",off:"W\xE4rme aus"}[d]}</button>`)}</div>
          <div class="hs3d-seg">
            <button aria-pressed=${this._wallMode==="auto"} @click=${()=>this.setWallMode("auto")}>${this.t("walls_auto")}</button>
            <button aria-pressed=${this._wallMode==="cut"} @click=${()=>this.setWallMode("cut")}>${this.t("walls_cut")}</button>
          </div>
          <div class="hs3d-seg" title=${this.t("plain_hint")}>
            <button aria-pressed=${!this._plain} @click=${()=>this.setPlain(!1)}>${this.t("plain_off")}</button>
            <button aria-pressed=${this._plain} @click=${()=>this.setPlain(!0)}>${this.t("plain_on")}</button>
          </div>
          ${ft("room_bar")?f`<div class="hs3d-seg" title=${this.t("room_bar_hint")}>
                <button aria-pressed=${this._roomBar==="off"} @click=${()=>this.setRoomBar("off")}>${this.t("room_bar_none")}</button>
                <button aria-pressed=${this._roomBar==="rooms"} @click=${()=>this.setRoomBar("rooms")}>${this.t("room_bar_rooms")}</button>
                <button aria-pressed=${this._roomBar==="all"} @click=${()=>this.setRoomBar("all")}>${this.t("room_bar_all")}</button>
              </div>`:y}
          ${e.floors.length>1&&!this._floorId?f`<div class="hs3d-seg">
                <button aria-pressed=${this._explode} @click=${()=>this.setExplode(!0)}>${this.t("floors_apart")}</button>
                <button aria-pressed=${!this._explode} @click=${()=>this.setExplode(!1)}>${this.t("floors_stacked")}</button>
              </div>`:y}
          ${!this._floorId&&e.settings.roof.type!=="none"?f`<div class="hs3d-seg">
                <button aria-pressed=${this._keepRoof} title=${this.t("roof_keep_hint")} @click=${()=>this.setKeepRoof(!this._keepRoof)}>${this.t("roof_keep")}</button>
              </div>`:y}
          ${e.floors.length>1&&this._floorId?f`<div class="hs3d-seg" role="group" aria-label=${this.t("card_floor_stack")}>
                ${["dim","stacked","single"].map(d=>f`<button
                      aria-pressed=${this._floorStack===d}
                      @click=${()=>{this._floorStack=d,Y.set("floor_stack",d)}}
                    >
                      ${this.t(`floor_stack_short_${d}`)}
                    </button>`)}
              </div>`:y}
          <div class="hs3d-seg" role="group" aria-label=${this.t("heatmap")}>
            ${["none","temperature","humidity","co2","values"].map(d=>f`<button
                  aria-pressed=${this._heat===d}
                  @click=${()=>{this._heat=d,Y.set("heat",d)}}
                >
                  ${this.t(d==="none"?"heat_off":`heat_short_${d}`)}
                </button>`)}
          </div>
          <button
            class="hs3d-chip"
            aria-pressed=${this._roomNames}
            @click=${()=>{this._roomNames=!this._roomNames,Y.set("room_names",this._roomNames?"1":"0")}}
          >
            ${this.t("room_names_short")}
          </button>
          ${Le||V("camera_cockpit")?f`          <button
            class="hs3d-chip"
            aria-pressed=${this._trail}
            title=${this.t("trail_hint")}
            @click=${()=>{this._trail=!this._trail,Y.set("trail",this._trail?"1":"0")}}
          >
            ${V("camera_cockpit")?"":"\u{1F512} "}${this.t("trail_short")}
          </button>`:y}
          ${Le||V("camera_cockpit")?f`          <button
            class="hs3d-chip"
            aria-pressed=${this._cameraWall}
            title=${this.t("camera_wall_hint")}
            @click=${()=>this._cameraWall=!this._cameraWall}
          >
            ${V("camera_cockpit")?"":"\u{1F512} "}${this.t("cameras_short")}
          </button>`:y}
          ${Le||V("weather")?f`          <button
            class="hs3d-chip"
            aria-pressed=${this._weather}
            title=${this.t("weather_hint")}
            @click=${()=>{this._weather=!this._weather,Y.set("weather",this._weather?"1":"0")}}
          >
            ${V("weather")?"":"\u{1F512} "}${this.t("weather_short")}
          </button>`:y}
                  </div>`:y}
          </div>
          ${Le||V("time_travel")?f`          <button class="hs3d-chip hs3d-tt-chip" aria-pressed=${i} title=${this.t("tt_hint")} @click=${()=>this.toggleTimeTravel()}>
            ${V("time_travel")?"\u23EA":"\u{1F512}"} ${this.t("tt_chip")}
          </button>`:y}
          ${this._roomId||this._floorId&&e.floors.length>1?f`<button class="hs3d-chip" @click=${()=>this.back()}>${this.t("back")}</button>`:y}
        </div>`}
        ${this._furnish?f`<div class="hs3d-furnish-bar">
              ${this._selFurniture?f`<span>${this.furnitureName(this._selFurniture)}</span>
                    ${this.renderSizeFields(this._selFurniture)}
                    <button class="hs3d-chip" @click=${()=>this.turnFurniture(-45)}>↺ 45°</button>
                    <button class="hs3d-chip" @click=${()=>this.turnFurniture(45)}>↻ 45°</button>
                    <button class="hs3d-chip" title=${this.t("furn_mirror_hint")} @click=${()=>this.editFurniture(this._selFurniture,d=>d.mirror=!d.mirror)}>⇋ ${this.t("furn_mirror")}</button>
                    <button class="hs3d-chip hs3d-danger-chip" @click=${()=>this.deleteFurniture()}>${this.t("delete")}</button>`:this._selDevice?f`<span>${U(this.hass,this._selDevice)}</span>
                      ${this.renderDeviceFields(this._selDevice)}
                      <button class="hs3d-chip" @click=${()=>this.turnDevice(-this.turnStep())}>↺ ${this.turnStep()}°</button>
                      <button class="hs3d-chip" @click=${()=>this.turnDevice(this.turnStep())}>↻ ${this.turnStep()}°</button>
                      <button class="hs3d-chip hs3d-danger-chip" @click=${()=>this.deleteDevice()}>${this.t("delete")}</button>`:f`<span>${this.t("furnish_hint")}</span>`}
              <button class="hs3d-chip hs3d-chip-on" @click=${()=>(this._furnish=!1,this._selFurniture=null,this._selDevice=null)}>${this.t("done")}</button>
            </div>`:y}
      </div>
    `}static styles=[Te,Fe,se`
      .hs3d-gift-veil {
        position: fixed;
        inset: 0;
        z-index: 40;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(2, 6, 14, 0.55);
      }
      .hs3d-gift {
        max-width: 440px;
        padding: 22px 22px 18px;
        border-radius: 18px;
        border: 1px solid #ff9a3c;
        background: var(--hs3d-panel, #0d1628);
        box-shadow: 0 0 40px rgba(255, 154, 60, 0.3);
        text-align: center;
      }
      .hs3d-gift-pic {
        font-size: 34px;
        letter-spacing: 6px;
      }
      .hs3d-gift h3 {
        margin: 10px 0 6px;
      }
      .hs3d-gift p {
        margin: 0 0 14px;
        color: var(--hs3d-muted, #a9b8d4);
      }
      .hs3d-gift-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        justify-content: center;
      }
      .hs3d-badge {
        display: inline-block;
        margin-left: 6px;
        padding: 1px 8px;
        border-radius: 999px;
        background: #ffb547;
        color: #1a1204;
        font-size: 0.78em;
        font-weight: 700;
        line-height: 1.5;
        box-shadow: 0 0 10px rgba(255, 181, 71, 0.7);
        vertical-align: middle;
        white-space: nowrap;
        animation: hs3d-badge-in 1.6s ease-out 2;
      }
      @keyframes hs3d-badge-in {
        0% {
          box-shadow: 0 0 0 0 rgba(255, 181, 71, 0.9);
        }
        100% {
          box-shadow: 0 0 0 10px rgba(255, 181, 71, 0);
        }
      }
      :host {
        display: block;
        /* HA gives the custom panel's parent no explicit height, so 100% collapses. The parent may pad itself by the
           screen's safe areas (notches; some themes set them on every screen): those are taken off, or the panel is
           taller than the window and its bottom is cut off (#529). */
        height: calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
        background: var(--hs3d-bg);
      }
      /* dvh only where the browser knows it: a line with var() is not dropped while it is read, so a WebView without
         dvh (Chrome before 108, the Fire 7) lost the height altogether and the 3D view stayed empty (idea: CasaNeon) */
      @supports (height: 100dvh) {
        :host {
          height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
        }
      }
      .hs3d-app {
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 0;
      }
      .hs3d-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 14px 6px 4px;
        min-height: 52px;
        border-bottom: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome-solid);
        flex-wrap: wrap;
        /* the header's menus (the floor plan picker) open over the editor's tool bar and the 3D view below */
        position: relative;
        z-index: 30;
      }
      ha-menu-button {
        color: var(--hs3d-text);
      }
      h1 {
        font-family: var(--hs3d-title-font);
        font-weight: 700;
        font-size: 19px;
        letter-spacing: -0.01em;
        margin: 0 4px 0 8px;
        white-space: nowrap;
      }
      .hs3d-notices {
        display: grid;
        gap: 6px;
        padding: 8px 14px 0;
      }
      .hs3d-notice {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px 12px;
        padding: 9px 12px;
        border-radius: 10px;
        border: 1px solid var(--hs3d-line);
        background: var(--hs3d-chrome-solid);
        font-size: 13.5px;
      }
      .hs3d-notice span {
        flex: 1;
        min-width: 200px;
      }
      .hs3d-notice-warn {
        border-color: rgba(255, 181, 71, 0.6);
        color: var(--hs3d-warm);
      }
      .hs3d-notice-error {
        border-color: rgba(255, 107, 139, 0.6);
        color: var(--hs3d-danger);
        word-break: break-word;
      }
      .hs3d-chip-on {
        background: var(--hs3d-accent);
        color: var(--hs3d-accent-text);
      }
      .hs3d-furnish-bar {
        position: absolute;
        left: 50%;
        bottom: 16px;
        transform: translateX(-50%);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px;
        max-width: calc(100% - 24px);
        padding: 8px 10px 8px 16px;
        border-radius: 999px;
        background: var(--hs3d-chrome);
        box-shadow: var(--hs3d-shadow);
        font-size: 13.5px;
      }
      .hs3d-size-select {
        font: inherit;
        color: var(--hs3d-text);
        background: var(--hs3d-chrome-solid);
        border: 1px solid var(--hs3d-line);
        border-radius: 999px;
        padding: 4px 10px;
      }
      .hs3d-size {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        color: var(--hs3d-muted);
      }
      .hs3d-size input {
        width: 58px;
        padding: 5px 6px;
        border: 1px solid rgba(127, 127, 127, 0.35);
        border-radius: 8px;
        background: transparent;
        color: inherit;
        font: inherit;
        font-size: 13px;
      }
      .hs3d-danger-chip {
        color: var(--hs3d-danger);
      }
      .hs3d-grow {
        flex: 1;
      }
      .hs3d-save {
        font-size: 12.5px;
        color: var(--hs3d-muted);
      }
      /* the view options (quality, look, symbols, side) fold behind ⚙ on every screen: a tidy header */
      .hs3d-opts-btn {
        display: grid;
        place-items: center;
        order: 3;
        width: 36px;
        height: 36px;
        border: 1px solid var(--hs3d-line);
        border-radius: 10px;
        background: transparent;
        color: var(--hs3d-text);
        font-size: 17px;
        cursor: pointer;
      }
      .hs3d-opts-btn[aria-expanded="true"] {
        color: var(--hs3d-accent);
        border-color: var(--hs3d-accent);
      }
      .hs3d-view-opts {
        display: none;
      }
      .hs3d-view-opts.hs3d-opts-open {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        order: 5;
        width: 100%;
      }
      /* phones: version and grow move with it */
      @media (max-width: 700px) {
        .hs3d-version {
          order: 4;
        }
        .hs3d-header .hs3d-grow {
          display: none;
        }
      }
      /* the installed version, at the far right of the header */
      .hs3d-version {
        margin-left: auto;
        font-size: 11.5px;
        color: var(--hs3d-muted);
        white-space: nowrap;
        opacity: 0.8;
      }
      .hs3d-save-error {
        color: var(--hs3d-danger);
      }
      .hs3d-body {
        flex: 1;
        min-height: 0;
      }
      /* the colour well beside the look: a small round swatch, the reset arrow next to it */
      .hs3d-style-pick {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 6px;
      }
      .hs3d-zoom-late {
        font-size: 12px;
        color: var(--hs3d-muted, var(--hs3d-text));
      }
      .hs3d-zoom-late input {
        width: 110px;
      }
      .hs3d-style-pick select {
        background: var(--hs3d-chrome-solid);
        color: var(--hs3d-text);
        border: 1px solid var(--hs3d-line);
        border-radius: 10px;
        padding: 6px 8px;
        font: inherit;
        max-width: 230px;
      }
      .hs3d-accent-pick {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 0 4px;
      }
      .hs3d-accent-pick input[type="color"] {
        width: 22px;
        height: 22px;
        padding: 0;
        border: 1px solid var(--hs3d-line);
        border-radius: 50%;
        background: none;
        cursor: pointer;
      }
      .hs3d-accent-pick input[type="color"]::-webkit-color-swatch-wrapper {
        padding: 2px;
      }
      .hs3d-accent-pick input[type="color"]::-webkit-color-swatch {
        border: none;
        border-radius: 50%;
      }
      .hs3d-accent-reset {
        border: none;
        background: none;
        color: var(--hs3d-muted);
        cursor: pointer;
        font-size: 14px;
        padding: 0 2px;
      }
      .hs3d-nav {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 10px 14px;
        overflow-x: auto;
        scrollbar-width: none;
        flex: none;
      }
      /* a desktop shows a thin scrollbar while the pointer rests on the bar. Its room is kept all the time (an
         invisible thumb), so the bar does not grow on hover and the 3D view below does not jump; the bottom padding
         gives that room back (idea from TRusselo, #1053). Touch screens keep their overlay scrollbars. */
      @media (hover: hover) and (pointer: fine) {
        .hs3d-nav:not(.hs3d-nav-wrap) {
          scrollbar-width: thin;
          scrollbar-color: transparent transparent;
          padding-bottom: 3px;
        }
        .hs3d-nav:not(.hs3d-nav-wrap):hover {
          scrollbar-color: color-mix(in srgb, var(--hs3d-text) 35%, transparent) transparent;
        }
      }
      /* wrapped (several lines, scrolling up and down): the thin scrollbar on hover as before */
      .hs3d-nav-wrap:hover {
        scrollbar-width: thin;
      }
      /* wrapped: several lines, at most about three before the bar itself scrolls */
      .hs3d-nav-wrap {
        flex-wrap: wrap;
        overflow-x: visible;
        overflow-y: auto;
        max-height: 132px;
      }
      .hs3d-nav-floor {
        flex: none;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--hs3d-muted);
        margin-left: 6px;
      }
      .hs3d-nav-toggle {
        flex: none;
        margin-left: auto;
        position: sticky;
        right: 0;
        min-width: 34px;
        padding-left: 8px;
        padding-right: 8px;
      }
      .hs3d-nav .hs3d-chip {
        box-shadow: none;
        border: 1px solid var(--hs3d-line);
      }
      .hs3d-sep {
        flex: none;
        width: 1px;
        margin: 4px 4px;
        background: var(--hs3d-line);
      }
      .hs3d-stage-wrap {
        position: relative;
        flex: 1;
        min-height: 0;
        display: flex;
        container-type: size;
        container-name: hs3d;
      }
      .hs3d-stage-wrap hs3d-view3d {
        flex: 1;
      }
      .hs3d-room-panel {
        position: absolute;
        top: 58px;
        right: 14px;
        bottom: 14px;
        width: min(360px, calc(100% - 28px));
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        pointer-events: none;
      }
      /* the switches sit at the bottom (as in the card), where they never meet the energy values or warnings */
      hs3d-view3d {
        --hs3d-bottom-inset: 52px;
      }
      .hs3d-clean hs3d-view3d {
        --hs3d-bottom-inset: 0px;
      }
      .hs3d-furnish-bar {
        bottom: 68px;
      }
      /* time travel: its bar at the bottom; the switches, the buttons of the view and the room panel above it */
      .hs3d-tt > * {
        --hs3d-tt-h: 64px;
      }
      .hs3d-tt hs3d-view3d {
        --hs3d-bottom-inset: calc(52px + var(--hs3d-tt-h));
      }
      .hs3d-tt .hs3d-overlay {
        bottom: calc(var(--hs3d-tt-h) + 4px);
      }
      .hs3d-tt .hs3d-room-panel {
        bottom: calc(var(--hs3d-tt-h) + 6px);
      }
      .hs3d-tt-chip[aria-pressed="true"] {
        background: #ffb020;
        color: #1a1200;
      }
      /* the room bar: above the switches, beside the view's own buttons (search, eye, microphone) – nothing moves for it;
         beside an open room panel */
      .hs3d-room-bar {
        position: absolute;
        left: 148px;
        right: 12px;
        bottom: 56px;
      }
      .hs3d-side-right .hs3d-room-bar {
        left: 12px;
        right: 148px;
      }
      /* the eye tidied the switches away: the room bar sits at the bottom */
      .hs3d-clean .hs3d-room-bar {
        bottom: 12px;
      }
      .hs3d-room-open .hs3d-room-bar {
        right: calc(14px + min(360px, calc(100% - 28px)) + 10px);
      }
      /* phones and portrait tablets: panel as a sheet at the bottom, the switches step aside */
      @container hs3d ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .hs3d-room-open .hs3d-room-bar {
          display: none;
        }
        .hs3d-room-panel {
          top: auto;
          left: 8px;
          right: 8px;
          bottom: 8px;
          width: auto;
          height: 55%;
          justify-content: flex-end;
        }
        .hs3d-room-open .hs3d-overlay {
          display: none;
        }
        /* the view's own buttons (search, eye) step up above the sheet */
        .hs3d-room-open hs3d-view3d {
          --hs3d-bottom-inset: calc(55% + 8px);
        }
        /* phones: the time bar takes two rows; the switches make way for it */
        .hs3d-tt > * {
          --hs3d-tt-h: 100px;
        }
        .hs3d-tt .hs3d-overlay {
          display: none;
        }
        .hs3d-tt hs3d-view3d {
          --hs3d-bottom-inset: var(--hs3d-tt-h);
        }
      }
      /* the phone view: a bar at the bottom (Now, the rooms by floor, the blinds, More); the list is a page of its
         own above the bar, the house check a small card – the house and the list never share the screen */
      /* the view's own things step up above the bar; an open room's panel stands on it */
      .hs3d-phone hs3d-view3d {
        --hs3d-bottom-inset: calc(72px + env(safe-area-inset-bottom, 0px));
      }
      .hs3d-phone .hs3d-overlay {
        bottom: calc(76px + env(safe-area-inset-bottom, 0px));
      }
      .hs3d-phone .hs3d-room-panel {
        bottom: calc(70px + env(safe-area-inset-bottom, 0px));
        height: auto;
        max-height: calc(62% - 62px);
      }
      .hs3d-now-check hs3d-view3d {
        --hs3d-bottom-inset: 190px;
      }
      .hs3d-now-ask {
        position: absolute;
        left: 8px;
        right: 8px;
        top: 8px;
        z-index: 6;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 14px;
        background: var(--hs3d-panel-bg, rgba(13, 20, 34, 0.94));
        border: 1px solid var(--hs3d-line, rgba(120, 160, 255, 0.22));
        color: var(--hs3d-text, #e8f0ff);
      }
      .hs3d-now-ask span {
        flex: 1 1 180px;
      }
      /* search and eye on the right (#285): the bar leaves room there instead */
      .hs3d-side-right .hs3d-overlay {
        left: 12px;
        right: 100px;
      }
      /* an open room panel keeps the switches beside it, not over its last rows */
      .hs3d-room-open .hs3d-overlay {
        right: calc(min(360px, 100% - 28px) + 26px);
      }
      .hs3d-overlay {
        position: absolute;
        right: 12px;
        bottom: 12px;
        /* room for the search button and the eye beside it */
        left: 100px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
        align-items: center;
        pointer-events: none;
      }
      .hs3d-overlay > * {
        pointer-events: auto;
      }
      /* the view's switches in one "Show" menu that opens upwards */
      .hs3d-show-wrap {
        position: relative;
        display: inline-flex;
      }
      .hs3d-show-veil {
        position: fixed;
        inset: 0;
        z-index: 29;
      }
      .hs3d-show-panel {
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%);
        z-index: 30;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        width: min(470px, 92vw);
        padding: 10px;
        border-radius: 16px;
        background: var(--hs3d-chrome-solid, #0d1628);
        border: 1px solid var(--hs3d-line, rgba(120, 190, 255, 0.22));
        box-shadow: var(--hs3d-shadow);
      }
      .hs3d-show-panel > .hs3d-seg {
        flex-wrap: wrap;
      }
      .hs3d-show-panel > .hs3d-chip {
        box-shadow: none;
      }
      .hs3d-caret {
        font-size: 0.8em;
        opacity: 0.7;
      }
      .hs3d-seg-label {
        display: inline-flex;
        align-items: center;
        padding: 0 4px 0 8px;
        opacity: 0.75;
      }
      .hs3d-quality button {
        padding: 5px 11px;
        min-height: 30px;
        font-size: 13px;
      }
      .hs3d-message,
      .hs3d-empty {
        padding: 32px 20px;
        color: var(--hs3d-muted);
        text-align: center;
      }
      .hs3d-phone-only {
        display: none;
      }
      @media (max-width: 600px) {
        .hs3d-phone-only {
          display: block;
        }
      }
      .hs3d-empty {
        display: grid;
        justify-items: center;
        gap: 12px;
        margin: auto;
      }
    `]};customElements.get("homestudio-panel")||customElements.define("homestudio-panel",Ua);function Ga(o){let e=o?.orientation?.type;return typeof e=="string"&&e?e.startsWith("portrait"):(o?.height??0)>(o?.width??0)}function qp(o,e){return(e?o?.start_view_portrait:void 0)??o?.start_view??null}function cr(o,e){let t=e?.trim(),n=o?.card_templates;return t?n?.find(i=>i.id===t)??n?.find(i=>i.aliases?.includes(t)):void 0}var C_=["fill","height","fullscreen_button","plan"];function ja(o,e){let t=cr(e,o.template);if(!t)return o;let n=Object.fromEntries(C_.filter(i=>o[i]!==void 0).map(i=>[i,o[i]]));return{...t.config,...n,screen:t.config.screen||t.name,type:o.type,template:o.template}}function hr(o,e,t=new Date){if(!o||o==="off")return!1;if(o==="sun")return e?.states["sun.sun"]?.state==="below_horizon";let n=/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/.exec(o.trim());if(!n)return!1;let i=Number(n[1])*60+Number(n[2]),r=Number(n[3])*60+Number(n[4]),s=t.getHours()*60+t.getMinutes();return i<=r?s>=i&&s<r:s>=i||s<r}var Zp=new WeakMap;function Yp(o){let e=Zp.get(o);return e||(e={...o,callService:async()=>{}},Zp.set(o,e)),e}var Qp;function Xp(){let o=new URL("./homestudio-card-editor.js?v=hs-0.3.39",new URL(import.meta.url)).href;return Qp??=import(o),Qp}function Jp(){try{let o=localStorage.getItem("homestudio.card_walls");return o==="auto"||o==="cut"?o:null}catch{return null}}function L_(o){let e=o;for(let t=0;e&&t<40;t++){if(e.localName==="hui-grid-section")return!0;e=e.parentElement??e.getRootNode().host??null}return!1}var qa=class extends ne{static properties={hass:{attribute:!1},_config:{state:!0},_upright:{state:!0},_roomId:{state:!0},_walking:{state:!0},_phoneMode:{state:!0},_solo:{state:!0},_floorId:{state:!0},_walls:{state:!0},_heat:{state:!0},_explode:{state:!0},_fullscreen:{state:!0},_pseudoFull:{state:!0},_vh:{state:!0},_top:{state:!0},_cameraWall:{state:!0},_clean:{state:!0},_night:{state:!0},_orbit:{state:!0},_stretch:{state:!0}};yaml=null;appliedTemplate="";roomApplied=!1;cleanTimer;cellObserver=null;idleTimer;nightTimer;data=new fn(this);watch=new En(this);yamlPlan=null;tt=new Cn(this);constructor(){super(),this._roomId=null,this._walking=!1,this._phoneMode="bar";let e=localStorage.getItem("homestudio.phone_solo");this._solo=e===null?null:e==="1",this._floorId=void 0,this._walls=Jp(),this._heat=null,this._explode=null,this._fullscreen=!1,this._pseudoFull=!1,this._vh=window.innerHeight,this._upright=Ga(globalThis.screen),this._top=null,this._cameraWall=!1,this._clean=!1,this._night=!1,this._orbit=!1,this._stretch=!1}touch=()=>{this._orbit&&(this._orbit=!1),this.armIdle(),this.armClean(!0)};armClean(e=!1){clearTimeout(this.cleanTimer);let t=this._config?.controls_hide_after??0;t>0&&(e&&this._clean&&(this._clean=!1),this.cleanTimer=setTimeout(()=>this._clean=!0,t*1e3))}armIdle(){clearTimeout(this.idleTimer);let e=this._config?.idle_return??0;e>0&&(this.idleTimer=setTimeout(()=>this.returnHome(),e*1e3))}get shownHass(){return this._config?.view_only===!0&&this.hass?Yp(this.hass):this.hass}view3d(){return this.shadowRoot?.querySelector("hs3d-view3d")}toggleTimeTravel(){if(this.tt.active){this.tt.stop();return}let e=this.view3d(),t=this.data.building;if(!e||!t||!this.hass)return;if(!V("time_travel")){e.proHint("time_travel");return}this._cameraWall=!1;let n=this._config;this.tt.start({live:this.hass,building:t,spec:e.historyEntities(),quality:n?.quality??"auto",speed:n?.time_travel_speed??null,range:n?.time_travel_range??null,t:(i,r)=>P(this.hass,i,r)})}onKey=e=>{e.key==="Escape"&&this.tt.stop(),this.touch()};returnHome(){if(this.tt.session?.playing){this.armIdle();return}if(this._config?.studio_overview){this.hsPlan=null;this.requestUpdate();this.dispatchEvent(new CustomEvent("studio-home",{bubbles:true,composed:true}))}this.tt.stop(),this._roomId=this.homeRoom(),this._floorId=void 0,this.updateComplete.then(async()=>{let v=this.view3d();if(!v||!this.isConnected)return;await v.updateComplete;this.isConnected&&this.view3d()===v&&v.resetView()}),this._config?.idle_orbit&&(this._orbit=!0)}openDashboard(e){ho(e)}onFullscreen=()=>{this._fullscreen=!!document.fullscreenElement&&this.shadowRoot?.contains(document.fullscreenElement)===!0,requestAnimationFrame(this.onViewport)};startView(e){return qp(e,this._upright)}onViewport=()=>{let e=Ga(globalThis.screen);e!==this._upright&&(this._upright=e);let t=Math.round(window.visualViewport?.height??window.innerHeight);if(Math.abs(t-this._vh)>1&&(this._vh=t),this._config?.fill&&!this._fullscreen){let n=Math.round(this.getBoundingClientRect().top+window.scrollY);(this._top===null||Math.abs(n-this._top)>1)&&(this._top=n)}};preview=!1;connectedCallback(){super.connectedCallback(),this.preview||Ut("card"),!this.hasUpdated&&!this.preview&&this.yaml&&(()=>{const key=JSON.stringify(this.yaml),view=hs36CardViews.get(key);hs36CardViews.delete(key);if(view&&Date.now()-view.at<=5000)this.hs36Carried=view})(),document.addEventListener("fullscreenchange",this.onFullscreen),window.addEventListener("resize",this.onViewport),window.visualViewport?.addEventListener("resize",this.onViewport),globalThis.screen?.orientation?.addEventListener?.("change",this.onViewport),requestAnimationFrame(this.onViewport),setTimeout(this.onViewport,600),this.cellObserver??=new ResizeObserver(()=>{let e=this._config?.height??420,t=!this._config?.fill&&this.clientHeight>e+4&&L_(this);t!==this._stretch&&(this._stretch=t)}),this.cellObserver.observe(this),this.armIdle(),this.nightTimer=setInterval(()=>this._night=hr(this._config?.night,this.hass),6e4)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("fullscreenchange",this.onFullscreen),window.removeEventListener("resize",this.onViewport),window.visualViewport?.removeEventListener("resize",this.onViewport),globalThis.screen?.orientation?.removeEventListener?.("change",this.onViewport),this.cellObserver?.disconnect(),this.cellObserver=null,this.tt.stop(),clearTimeout(this.cleanTimer),clearTimeout(this.idleTimer),clearInterval(this.nightTimer),!this.preview&&this.yaml&&this.hasUpdated&&hs36CardViews.set(JSON.stringify(this.yaml),{...(this.hs36Carried??{floor:this._floorId,room:this._roomId}),at:Date.now()})}toggleFullscreen(){if(this._pseudoFull){this._pseudoFull=!1,this._fullscreen=!1,requestAnimationFrame(this.onViewport);return}if(document.fullscreenElement){document.exitFullscreen();return}let e=this.shadowRoot?.querySelector("ha-card"),t=()=>{this._pseudoFull=!0,this._fullscreen=!0,requestAnimationFrame(this.onViewport)};e?.requestFullscreen?e.requestFullscreen().catch(t):t()}static async getConfigElement(){return await Xp(),document.createElement("homestudio-card-editor")}static getStubConfig(){return{type:"custom:homestudio-card"}}setWalls(e){this._walls=e;try{localStorage.setItem("homestudio.card_walls",e)}catch{}}setConfig(e){if(e.height!==void 0&&!(e.height>100))throw new Error("height must be a number of pixels above 100");this.yaml=e,e.plan!==this.yamlPlan&&(this.yamlPlan=e.plan,this.roomApplied=!1,this._floorId=void 0,this._roomId=null,this.data.switchPlan(e.plan==="site"?fe:e.plan??null)),this.appliedTemplate=this.templateKey(),this.applyConfig(ja(e,this.data.building),this._config??void 0)}templateKey(){let e=cr(this.data.building,this.yaml?.template);return e?JSON.stringify([e.name,e.config]):""}applyConfig(e,t){let n=i=>!t||JSON.stringify(t[i])!==JSON.stringify(e[i]);this._config=e,n("floor")&&(this._floorId=void 0),(n("room")||n("rooms"))&&(this.roomApplied=!1),n("rooms")&&(this._floorId=void 0),(n("walls")||n("floor_navigation"))&&(this._walls=e.floor_navigation?null:Jp()),n("heatmap")&&(this._heat=null),n("explode")&&(this._explode=null),this._orbit=!1,this._night=hr(e.night,this.hass),n("controls_hidden")&&(this._clean=e.controls_hidden===!0),(n("controls_hide_after")||n("controls_hidden"))&&this.armClean(),(n("idle_return")||n("idle_orbit"))&&this.armIdle()}getCardSize(){return Math.ceil((this._config?.height??420)/50)}getGridOptions(){return{columns:"full",rows:this._config?.fill?12:Math.ceil((this._config?.height??420)/56),min_rows:4}}willUpdate(e){if(this.yaml?.template){let t=this.templateKey();t!==this.appliedTemplate&&(this.appliedTemplate=t,this.applyConfig(ja(this.yaml,this.data.building),this._config))}if(this.hs36Carried&&this.data.building){const {floor,room}=this.hs36Carried,b=this.data.building;this.hs36Carried=null;if(floor==null||b.floors.some(f=>f.id===floor))this._floorId=floor;this._roomId=room&&b.floors.some(f=>ae(f).some(r=>r.id===room))?room:null;this.roomApplied=true}if(e.has("hass")&&this.hass){this.data.setHass(this.hass),this.tt.session?.setLive(this.hass),gn(this.hass.language)||ri(this.hass.language).then(()=>this.requestUpdate());let t=hr(this._config?.night,this.hass);t!==this._night&&(this._night=t)}}get shownRooms(){return Gi(this.data.building,this._config?.rooms)}get roomsLocked(){return this.shownRooms.length>0&&this._config?.rooms_lock!==!1}get roomFloors(){let e=new Set(this.shownRooms);return(this.data.building?.floors??[]).filter(t=>ae(t).some(n=>e.has(n.id))).map(t=>t.id)}homeRoom(){if(this._config?.room)return this._config.room;let e=this.shownRooms;return e.length===1&&this._config?.room_panel!==!1?e[0]:null}allowed(e){return!e||!this.roomsLocked||this.shownRooms.includes(e)}roomsOf=null;shownBuilding(e){let t=this.shownRooms;if(!t.length)return e;let n=t.join(",");return(this.roomsOf?.from!==e||this.roomsOf.key!==n)&&(this.roomsOf={from:e,key:n,to:ji(e,t)}),this.roomsOf.to}get canSwitch(){return this.shownRooms.length?this.roomFloors.length>1:!this._config?.floor||this.thumbs}get thumbs(){return this.shownRooms.length?!1:this._config?.floor_thumbs??!this._config?.floor}currentFloor(){let e=this.hsShownPlan(),t=this._floorId===void 0?this._config?.floor??null:this._floorId,n=this.roomFloors;return this.shownRooms.length?n.length===1?n[0]:t&&n.includes(t)?t:null:e&&e.floors.length===1?e.floors[0].id:e?.floors.some(i=>i.id===t)?t:null}back(){this._roomId?this._roomId=null:this.canSwitch&&(this._floorId=null)}get isSite(){return this._config?.plan==="site"}
  hsShownPlan(){
    if(!this.isSite)return this.data.building;
    if(this.hsPlan&&this._config?.studio_overview&&!this.roomsLocked&&!this._config.floor&&this.data.plans.some(p=>p.id===this.hsPlan&&(p.id==="main"||p.site?.on))){
      const active=this.watch.all(this.data).get(this.hsPlan);
      if(active)return active;
    }
    return this.watch.site(this.data)??this.data.building
  }
  updated(){this.isSite&&this.data.plans.length>1&&this.watch.watch(this.hass,this.data);let e=this.shadowRoot?.querySelector("hs3d-view3d");
  if(this._config?.studio_overview){
    if(e&&!e.hasAttribute("studio-overview"))e.setAttribute("studio-overview","");
    this.dispatchEvent(new CustomEvent("studio-model",{bubbles:true,composed:true,detail:this}))
  }
  if(e){let t=Math.min(...[...this.shadowRoot?.querySelectorAll(".hs3d-card-full")??[]].map(i=>i.offsetLeft),1/0),n=Number.isFinite(t)?Math.max(104,e.clientWidth-t+8):104;e.style.getPropertyValue("--hs3d-walk-right")!==`${n}px`&&e.style.setProperty("--hs3d-walk-right",`${n}px`)}}render(){if(this.hass&&!gn(this.hass.language))return y;let e=this.hsShownPlan(),t=this._config?.height??420,n=this._config,i=e?this.homeRoom():null;!this.roomApplied&&e&&i&&(this.roomApplied=!0,e.floors.some(x=>ae(x).some(I=>I.id===i))&&(this._roomId=i));let r=this.shownRooms,s=r.length===1?e?.floors.flatMap(x=>ae(x)).find(x=>x.id===r[0])?.area_id??null:null,a=this.currentFloor(),l=!!this._roomId&&n?.room_panel===!1||!this.thumbs&&this.canSwitch&&!this._roomId&&!!a&&(e?.floors.length??0)>1,d=x=>n?.controls===!0||Array.isArray(n?.controls)&&n.controls.includes(x),c=["temperature","humidity","co2"].filter(x=>d(x)),h=n?.floor_navigation?this._walls??n.walls??"auto":this._walls??n?.walls??"auto",p=this._heat??n?.heatmap??"none",u=this._explode??n?.explode??!0,b=this._fullscreen?"100%":n?.fill?this._top!==null?`${Math.max(240,this._vh-this._top-2)}px`:"calc(100vh - var(--header-height, 56px) - 2px)":this._stretch?"100%":`${t}px`,_=!!e&&!this._clean&&n?.phone!==!0&&(l||(!!n?.controls||!!n?.time_travel)&&!(this._roomId&&n.room_panel!==!1)),m=this.tt.active,v=!!e&&!!n?.room_bar&&n.phone!==!0&&ft("room_bar")&&!m&&!(this._roomId&&n.room_panel!==!1),k=n?.controls_hidden!==void 0||(n?.controls_hide_after??0)>0,w=n?.phone===!0&&!!e&&!m&&!this._walking,g=x=>P(this.hass,x),$=/^#[0-9a-f]{6}$/i.test(n?.accent??"")?n.accent:null;return f`<ha-card class="${this._night?"hs3d-night":""} ${this._pseudoFull?"hs3d-pseudo-full":""}" style=${`${$?`--hs3d-accent:${$};`:""}${n?.studio_transparent?"background:transparent;box-shadow:none;border:0":""}`} @pointerdown=${this.touch} @pointerup=${this.touch} @pointercancel=${this.touch} @keydown=${this.onKey} @wheel=${this.touch}>
      <div class="hs3d-card-body ${m?"hs3d-tt":""} ${w?"hs3d-phone":""}" style="height:${b}">
        ${e&&e.floors.some(x=>x.rooms.length)?f`<hs3d-view3d
              .hass=${this.tt.hass(this.shownHass)}
              .replay=${this.tt.session?.replay??null}
              .building=${e}
              .planId=${this.isSite?null:this.data.planId}
              .noSave=${this.isSite}
              .rooms=${n?.phone===!0&&(this._solo??n.phone_solo===!0)&&this._roomId?[this._roomId]:r.length?r:null}
              .packs=${this.data.packs}
              .floorId=${a}
              .roomId=${this._roomId}
              .wallMode=${h}
              .explode=${u}
              .keepRoof=${n?.roof_fade===!1}
              .thermalMode=${n?.thermal_mode??"normal"}
              .roofFadeStart=${n?.roof_fade_start}
              .roofFadeRange=${n?.roof_fade_range}
              .plain=${n?.plain===!0}
              .surroundings=${n?.surroundings!==!1}
              .hideRoof=${n?.roof===!1||r.length>0}
              .quality=${this._config?.quality??"auto"}
              ?showStats=${this._config?.stats??!1}
              .markerMode=${this._config?.markers??"important"}
              .pinSize=${this._config?.marker_size??"normal"}
              .markerNames=${this._config?.marker_names===!0}
              .deviceActions=${this._config?.view_only?void 0:this._config?.device_actions}
              .central=${this._config?.central!==!1}
              .walkable=${this._config?.walk!==!1}
              @walk-change=${x=>this._walking=x.detail.walking}
              .petsOn=${this._config?.pets!==!1}
              .ghostOn=${this._config?.ghost!==!1}
              .buttons=${this._config?.buttons?.map((x,I)=>({id:`card_${I}`,...x}))??null}
              .heatMode=${p}
              .theme=${this._config?.theme??"studio_dusk"}
              .zoomStyle=${this._config?.zoom_style??null}
              .zoomLate=${this._config?.zoom_late??null}
              .zoomScope=${this._config?.zoom_scope??null}
              .themeEvening=${this._config?.theme_evening??null}
              .themeNight=${this._config?.theme_night??null}
              .styleEntity=${this._config?.style_entity??null}
              .clock=${this._config?.clock??null}
              .accent=${this._config?.accent??null}
              .showEnergy=${this._config?.energy??!0}
              .flows=${this._config?.flows??null}
              .holograms=${this._config?.holograms??null}
              .floorThumbs=${this.thumbs}
              .roomLabels=${n?.room_names!==!1}
              .controlsRight=${n?.controls_side==="right"}
              .keepView=${n?.keep_view===!0}
              .angleLock=${n?.angle_lock===!0}
              .floorStack=${n?.floor_stack??"dim"}
              .panelOpen=${!!this._roomId&&n?.room_panel!==!1}
              .alerts=${n?.alerts!==!1}
              .householdCard=${n?.household_card!==!1}
              .alertJump=${!!n?.alert_jump}
              .director=${!!n?.director}
              .voice=${!!n?.voice}
              .screen=${n?.screen?.trim()||null}
              .template=${n?.template?.trim()||null}
              .viewKind=${this.preview?"preview":"card"}
              .voiceArea=${n?.voice_area?.trim()||s}
              @open-extensions=${()=>this.openDashboard("/homestudio?tab=extensions")}
              .scenes=${n?.scenes!==!1}
              ?trail=${!!n?.motion_trail}
              .cameraWall=${this._cameraWall&&!m}
              @camera-wall-close=${()=>this._cameraWall=!1}
              @camera-wall-open=${()=>this._cameraWall=!0}
              .clean=${this._clean||w}
              .cleanButton=${k&&!w}
              @status-change=${()=>w&&setTimeout(()=>this.shadowRoot?.querySelector("hs3d-phone-shell")?.requestUpdate(),0)}
              @clean-toggle=${()=>{this._clean=!this._clean,this._clean?clearTimeout(this.cleanTimer):this.armClean()}}
              .weather=${n?.weather!==!1}
              .studioWeather=${n?.studio_weather===!0}
              .studioTransparent=${n?.studio_transparent===!0}
              .studioStartFloor=${n?.studio_start_floor??null}
              .weatherEntityId=${n?.weather_entity??null}
              .dimmed=${this._night}
              .autoOrbit=${this._orbit}
              .startView=${this.hsPlan?null:this.startView(n)}
              style=${m?`--hs3d-bottom-inset: ${_?"calc(52px + var(--hs3d-tt-h))":"var(--hs3d-tt-h)"}`:_?"--hs3d-bottom-inset: 52px":""}
              @room-tap=${x=>{if(this.allowed(x.detail.roomId)){if(this.canSwitch&&(e?.floors.length??0)>1&&x.detail.floorId&&this.currentFloor()!==x.detail.floorId){if(this.roomsLocked&&!this.roomFloors.includes(x.detail.floorId))return;this._floorId=x.detail.floorId,this._roomId=null;return}x.detail.roomId&&(this._roomId=x.detail.roomId===this._roomId?null:x.detail.roomId)}}}
              @floor-tap=${x=>{this.roomsLocked&&x.detail.floorId&&!this.roomFloors.includes(x.detail.floorId)||(this._floorId=x.detail.floorId,this._roomId=null)}}
              @back=${()=>this.back()}
            ></hs3d-view3d>`:f`<p class="hs3d-card-msg">${this.data.error??(e?P(this.hass,"no_building"):P(this.hass,"loading"))}</p>`}
        ${n?.floor_navigation&&!n?.studio_overview&&!w&&!this._walking&&e&&a!==null&&this.canSwitch&&e.floors.filter(x=>x.rooms.length).length>1?f`<nav class="hs3d-card-floor-picker" aria-label=${g("floors")}>
          <button class="hs3d-card-floor-home" title=${g("all_floors")} @click=${()=>{this._floorId=null,this._roomId=null}}>⌂</button>
          <select aria-label=${g("floors")} .value=${a} @change=${x=>{this._floorId=x.target.value||null,this._roomId=null}}>
            <option value="">${g("all_floors")}</option>
            ${[...e.floors].filter(x=>x.rooms.length&&(!this.roomsLocked||this.roomFloors.includes(x.id))).sort((x,I)=>I.elevation-x.elevation).map(x=>f`<option value=${x.id} ?selected=${x.id===a}>${x.name}</option>`)}
          </select></nav>`:y}
        ${e&&n?.template&&!cr(e,n.template)?f`<div class="hs3d-card-tpl-missing">${P(this.hass,"card_template_missing",{name:n.template})}</div>`:y}
        ${v?f`<hs3d-room-bar
              class="hs3d-card-room-bar"
              style="bottom:${_?54:8}px"
              .hass=${this.shownHass}
              .building=${this.shownBuilding(e)}
              .floorId=${a}
              .roomId=${this._roomId}
              ?favorites=${n?.room_bar_favorites===!0}
              @room-pick=${x=>{if(this.allowed(x.detail.roomId)){if(x.detail.floorId!==this.currentFloor()){if(!this.canSwitch)return;this._floorId=x.detail.floorId}this._roomId=x.detail.roomId===this._roomId?null:x.detail.roomId}}}
            ></hs3d-room-bar>`:y}
        ${this._roomId&&e&&this._config?.room_panel!==!1&&!this._walking&&!(w&&this._phoneMode==="check")?f`<hs3d-room-panel
              ?walk=${this._config?.walk!==!1}
              @walk-here=${()=>this.view3d()?.walkHere()}
              @camera-look=${x=>this.view3d()?.lookThrough(x.detail.entity)}
              class="hs3d-card-panel"
              ?collapsible=${w}
              .hass=${this.tt.hass(this.shownHass)}
              ?readOnly=${m||n?.view_only===!0}
              .replayActive=${m}
              .room=${e.floors.flatMap(x=>ae(x)).find(x=>x.id===this._roomId)??null}
              .floor=${e.floors.find(x=>ae(x).some(I=>I.id===this._roomId))??null}
              .building=${e}
              .confirmEntities=${vn(this.hass,e.floors)}
              .sheets=${this._roomId?this.view3d()?.roomSheets(this._roomId)??null:null}
              @sheet-open=${x=>this._roomId&&this.view3d()?.openRoomSheet(this._roomId,x.detail.id)}
              @close=${()=>this._roomId=null}
            ></hs3d-room-panel>`:y}
        ${w&&e?f`<hs3d-phone-shell
              .hass=${this.shownHass}
              .building=${e}
              .view=${()=>this.view3d()}
              .floorId=${this._floorId??null}
              .roomId=${this._roomId}
              .solo=${this._solo??n?.phone_solo===!0}
              .hide=${n?.phone_hide??[]}
              .start=${n?.phone_start}
              .places=${n?.phone_places}
              @phone-link=${x=>ho(x.detail)}
              .extras=${n?.dashboard?[{id:"dash",icon:"\u2302",label:n.dashboard_label||n.dashboard}]:[]}
              .watts=${x=>de(this.hass,x)}
              @phone-mode=${x=>this._phoneMode=x.detail}
              @phone-room=${x=>{this.allowed(x.detail.roomId)&&(this._floorId=e.floors.length>1||x.detail.roomId?x.detail.floorId:null,this._roomId=x.detail.roomId)}}
              @phone-solo=${x=>{this._solo=x.detail;try{localStorage.setItem("homestudio.phone_solo",this._solo?"1":"0")}catch{}}}
              @phone-more=${x=>x.detail==="dash"&&n?.dashboard&&ho(n.dashboard)}
            ></hs3d-phone-shell>`:y}
        ${_&&e?f`<div class="hs3d-card-controls">
              ${l?f`<button class="hs3d-chip" @click=${()=>this.back()}>${g("back")}</button>`:y}
              ${n?.time_travel?f`<button class="hs3d-chip hs3d-tt-chip" aria-pressed=${m} title=${g("tt_hint")} @click=${()=>this.toggleTimeTravel()}>
                    ${V("time_travel")?"\u23EA":"\u{1F512}"} ${g("tt_chip")}
                  </button>`:y}
              ${n?.camera_wall?f`<button class="hs3d-chip" aria-pressed=${this._cameraWall} title=${g("camera_wall_hint")} @click=${()=>this._cameraWall=!this._cameraWall}>${g("cameras_short")}</button>`:y}
              ${d("walls")?f`<div class="hs3d-seg">
                    <button aria-pressed=${h==="auto"} @click=${()=>this.setWalls("auto")}>${g("walls_auto")}</button>
                    <button aria-pressed=${h==="cut"} @click=${()=>this.setWalls("cut")}>${g("walls_cut")}</button>
                  </div>`:y}
              ${d("floors")&&e.floors.length>1&&!a?f`<div class="hs3d-seg">
                    <button aria-pressed=${u} @click=${()=>this._explode=!0}>${g("floors_apart")}</button>
                    <button aria-pressed=${!u} @click=${()=>this._explode=!1}>${g("floors_stacked")}</button>
                  </div>`:y}
              ${c.length?f`<div class="hs3d-seg" role="group" aria-label=${g("heatmap")}>
                    ${["none",...c].map(x=>f`<button aria-pressed=${p===x} @click=${()=>this._heat=x}>
                          ${g(x==="none"?"heat_off":`heat_short_${x}`)}
                        </button>`)}
                  </div>`:y}
            </div>`:y}
        ${this.tt.session?f`<hs3d-time-bar .session=${this.tt.session}></hs3d-time-bar>`:y}
        ${""}
        ${n?.fullscreen_button&&(!this._clean||this._fullscreen)&&(!w||this._fullscreen)&&!(this._roomId&&n.room_panel!==!1)?f`<button class="hs3d-card-full" title=${g(this._fullscreen?"fullscreen_exit":"fullscreen")} aria-label=${g(this._fullscreen?"fullscreen_exit":"fullscreen")} @click=${()=>this.toggleFullscreen()}>
              ${this._fullscreen?"\u2715":"\u26F6"}
            </button>`:y}
        ${n?.dashboard&&!this._clean&&!w&&!(this._roomId&&n.room_panel!==!1)?f`<button class="hs3d-card-full hs3d-card-dash ${n.fullscreen_button?"hs3d-card-dash-2":""}" title=${n.dashboard_label||n.dashboard} aria-label=${n.dashboard_label||n.dashboard} @click=${()=>this.openDashboard(n.dashboard)}>
              ${n.dashboard_label?f`<span>${n.dashboard_label}</span>`:"\u2302"}
            </button>`:y}
      </div>
    </ha-card>`}static styles=[Te,Fe,se`
      .hs3d-card-controls {
        position: absolute;
        left: 60px;
        right: 10px;
        bottom: 10px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
        pointer-events: none;
      }
      .hs3d-card-controls > * {
        pointer-events: auto;
      }
      /* time travel: its bar at the bottom, the switches and the room panel above it */
      .hs3d-tt > * {
        --hs3d-tt-h: 64px;
      }
      .hs3d-tt .hs3d-card-controls {
        bottom: calc(var(--hs3d-tt-h) + 2px);
      }
      .hs3d-tt .hs3d-card-panel {
        bottom: calc(var(--hs3d-tt-h) + 4px);
      }
      .hs3d-tt-chip[aria-pressed="true"] {
        background: #ffb020;
        color: #1a1200;
      }
      /* the view's walk button steps aside for the card's own buttons at the top right */
      hs3d-view3d {
        --hs3d-walk-right: 104px;
      }
      .hs3d-card-full {
        position: absolute;
        right: 10px;
        top: 10px;
        width: 38px;
        height: 38px;
        border: 0;
        border-radius: 12px;
        background: var(--hs3d-chrome);
        color: var(--hs3d-text);
        box-shadow: var(--hs3d-shadow);
        font-size: 18px;
        cursor: pointer;
      }
      /* the dashboard button: after the rule above, so its own width wins and, beside the full screen button, it
         steps to the left instead of covering it (D1002) */
      .hs3d-card-full.hs3d-card-dash {
        width: auto;
        min-width: 38px;
        padding: 0 12px;
        font-size: 14px;
        font-weight: 600;
      }
      .hs3d-card-full.hs3d-card-dash-2 {
        right: 56px;
      }
      /* full screen made by the card itself (iPad, the app on iOS): over the whole page */
      ha-card.hs3d-pseudo-full {
        position: fixed;
        inset: 0;
        z-index: 9999;
        height: 100vh !important;
        max-height: none !important;
        border-radius: 0;
      }
      @supports (height: 100dvh) {
        ha-card.hs3d-pseudo-full {
          height: 100dvh !important;
        }
      }
      /* a block, so the dashboard's grid cell gives it its height (and the card can measure it, #926) */
      :host {
        display: block;
      }
      ha-card {
        overflow: hidden;
        background: var(--hs3d-bg);
        height: 100%;
      }
      ha-card:fullscreen {
        display: flex;
        flex-direction: column;
        width: 100vw;
        height: 100vh;
        border-radius: 0;
        border: 0;
      }
      ha-card:fullscreen .hs3d-card-body {
        flex: 1 1 auto;
        min-height: 0;
      }
      /* night (kiosk): the whole card dimmed */
      ha-card.hs3d-night .hs3d-card-body {
        filter: brightness(0.55);
      }
      .hs3d-card-body {
        position: relative;
        display: flex;
        height: 100%;
        container-type: size;
        container-name: hs3d;
      }
      hs3d-view3d {
        flex: 1;
      }
      .hs3d-card-tpl-missing {
        position: absolute;
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        max-width: calc(100% - 40px);
        padding: 6px 12px;
        border-radius: 10px;
        background: var(--hs3d-chrome-solid, rgba(10, 16, 30, 0.92));
        border: 1px solid rgba(255, 170, 60, 0.6);
        color: var(--hs3d-text, #fff);
        font-size: 13px;
        z-index: 5;
      }
      .hs3d-card-msg {
        margin: auto;
        color: var(--hs3d-muted);
        padding: 16px;
        text-align: center;
      }
      /* beside the view's own buttons (search, eye) at the bottom left: nothing moves for the room bar */
      .hs3d-card-room-bar {
        position: absolute;
        left: 148px;
        right: 10px;
      }
      .hs3d-card-floor-picker {position:absolute;left:10px;bottom:12px;z-index:6;display:flex;align-items:center;gap:6px;max-width:calc(100% - 24px);padding:5px;border-radius:10px;background:var(--hs3d-chrome);box-shadow:var(--hs3d-shadow);color:var(--hs3d-text)}
      .hs3d-card-floor-picker select,.hs3d-card-floor-picker button {font:inherit;color:inherit;background:var(--hs3d-chrome);border:1px solid var(--hs3d-line);border-radius:7px;padding:7px;max-width:220px;cursor:pointer}
      .hs3d-card-floor-picker select {min-width:0;max-width:min(220px,50vw)}
      .hs3d-card-panel {
        position: absolute;
        top: 10px;
        right: 10px;
        bottom: 10px;
        width: min(340px, calc(100% - 20px));
        display: flex;
        flex-direction: column;
        pointer-events: none;
      }
      /* phones and portrait tablets: the room panel becomes a sheet at the bottom */
      @container hs3d ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
        .hs3d-card-panel {
          top: auto;
          left: 8px;
          right: 8px;
          bottom: 8px;
          width: auto;
          height: 55%;
          justify-content: flex-end;
        }
        /* the time bar takes two rows here */
        .hs3d-tt > * {
          --hs3d-tt-h: 100px;
        }
      }
      /* the phone view: the view's own things and an open room's panel stand above its bar */
      .hs3d-phone hs3d-view3d {
        --hs3d-bottom-inset: calc(72px + env(safe-area-inset-bottom, 0px));
      }
      /* above the bar, which is taller on a phone with a home indicator */
      .hs3d-phone .hs3d-card-panel {
        bottom: calc(70px + env(safe-area-inset-bottom, 0px));
        height: auto;
        max-height: calc(62% - 62px);
      }
    `]};if(!customElements.get("homestudio-card")){customElements.define("homestudio-card",qa);let o=window;o.customCards=o.customCards??[],o.customCards.push({type:"homestudio-card",name:P(void 0,"card_name"),description:P(void 0,"card_description"),preview:!1})}var em={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},tm=o=>(...e)=>({_$litDirective$:o,values:e}),ur=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:D_}=Dl,nm=o=>o;var om=()=>document.createComment(""),Ln=(o,e,t)=>{let n=o._$AA.parentNode,i=e===void 0?o._$AB:e._$AA;if(t===void 0){let r=n.insertBefore(om(),i),s=n.insertBefore(om(),i);t=new D_(r,s,o,o.options)}else{let r=t._$AB.nextSibling,s=t._$AM,a=s!==o;if(a){let l;t._$AQ?.(o),t._$AM=o,t._$AP!==void 0&&(l=o._$AU)!==s._$AU&&t._$AP(l)}if(r!==i||a){let l=t._$AA;for(;l!==r;){let d=nm(l).nextSibling;nm(n).insertBefore(l,i),l=d}}}return t},Dt=(o,e,t=o)=>(o._$AI(e,t),o),O_={},im=(o,e=O_)=>o._$AH=e,rm=o=>o._$AH,pr=o=>{o._$AR(),o._$AA.remove()};var sm=(o,e,t)=>{let n=new Map;for(let i=e;i<=t;i++)n.set(o[i],i);return n},am=tm(class extends ur{constructor(o){if(super(o),o.type!==em.CHILD)throw Error("repeat() can only be used in text expressions")}dt(o,e,t){let n;t===void 0?t=e:e!==void 0&&(n=e);let i=[],r=[],s=0;for(let a of o)i[s]=n?n(a,s):s,r[s]=t(a,s),s++;return{values:r,keys:i}}render(o,e,t){return this.dt(o,e,t).values}update(o,[e,t,n]){let i=rm(o),{values:r,keys:s}=this.dt(e,t,n);if(!Array.isArray(i))return this.ut=s,r;let a=this.ut??=[],l=[],d,c,h=0,p=i.length-1,u=0,b=r.length-1;for(;h<=p&&u<=b;)if(i[h]===null)h++;else if(i[p]===null)p--;else if(a[h]===s[u])l[u]=Dt(i[h],r[u]),h++,u++;else if(a[p]===s[b])l[b]=Dt(i[p],r[b]),p--,b--;else if(a[h]===s[b])l[b]=Dt(i[h],r[b]),Ln(o,l[b+1],i[h]),h++,b--;else if(a[p]===s[u])l[u]=Dt(i[p],r[u]),Ln(o,i[h],i[p]),p--,u++;else if(d===void 0&&(d=sm(s,u,b),c=sm(a,h,p)),d.has(a[h]))if(d.has(a[p])){let _=c.get(s[u]),m=_!==void 0?i[_]:null;if(m===null){let v=Ln(o,i[h]);Dt(v,r[u]),l[u]=v}else l[u]=Dt(m,r[u]),Ln(o,i[h],m),i[_]=null;u++}else pr(i[p]),p--;else pr(i[h]),h++;for(;u<=b;){let _=Ln(o,l[b+1]);Dt(_,r[u]),l[u++]=_}for(;h<=p;){let _=i[h++];_!==null&&pr(_)}return this.ut=s,im(o,l),rt}});var W_={sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],partlycloudy:["weather-partly-cloudy","Teilweise bew\xF6lkt"],cloudy:["weather-cloudy","Bew\xF6lkt"],rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],"snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],"lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],"windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Au\xDFergew\xF6hnlich"]};function lm(o,e){let t=o&&(e.entityId||Ne(o)),n=t&&o?.states[t],i=n&&n.attributes||{},[r,s]=W_[n&&n.state||""]??["weather-cloudy-alert","Keine Wetterdaten"],a=(l,d)=>typeof l=="number"?`${l.toLocaleString("de-DE",{maximumFractionDigits:1})} ${String(d??"")}`:"\u2013";return f`<div class="widget-content weather-card">
    ${e.showTitle!==!1?f`<small>${e.title}</small>`:y}
    <div class="weather-main"><ha-icon icon=${"mdi:"+r}></ha-icon><div><div class="widget-value">${a(i.temperature,i.temperature_unit??"\xB0C")}</div><span>${s}</span></div></div>
    <div class="weather-meta">${typeof i.humidity=="number"?f`<span><ha-icon icon="mdi:water-percent"></ha-icon>${a(i.humidity,"%")}</span>`:y}${typeof i.wind_speed=="number"?f`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${a(i.wind_speed,i.wind_speed_unit)}</span>`:y}</div>
  </div>`}
function hsStudioForecastRange(rows){const values=rows.flatMap(r=>[r.temperature,r.templow]).filter(Number.isFinite);const min=values.length?Math.min(...values):0,max=values.length?Math.max(...values):1;return {min,span:Math.max(1,max-min)}}
function hsStudioWeatherIcon(condition){return W_[condition]?.[0]??"weather-cloudy-alert"}
function hsStudioWeatherTone(condition){return /sunny|partlycloudy/.test(condition??"")?"sun":/rain|lightning|hail/.test(condition??"")?"rain":/snow/.test(condition??"")?"snow":"cloud"}
class HsStudioWeather extends ne{
 static properties={hass:{attribute:false},widget:{attribute:false},_forecasts:{state:true}};
 constructor(){super();this._forecasts={};this._key="";this._generation=0;this._unsubs=[]}
 disconnectedCallback(){this.stopForecasts();super.disconnectedCallback()}
 stopForecasts(){this._generation++;for(const unsub of this._unsubs)Promise.resolve().then(()=>unsub()).catch(()=>{});this._unsubs=[];this._key=""}
 updated(){const id=this.widget?.entityId|| (this.hass&&Ne(this.hass)),conn=this.hass?.connection,state=id&&this.hass?.states?.[id];if(!id||!conn||!state)return;const features=Number(state.attributes?.supported_features??0);const key=id+":"+features;if(key===this._key&&conn===this._conn)return;this.stopForecasts();this._conn=conn;this._key=key;this._forecasts={};const generation=this._generation;for(const [kind,bit] of [["daily",1],["hourly",2]]){if(features&&!(features&bit))continue;Promise.resolve().then(()=>conn.subscribeMessage(event=>{if(generation===this._generation&&this.isConnected){const rows=event?.forecast??event?.event?.forecast;if(Array.isArray(rows))this._forecasts={...this._forecasts,[kind]:rows}}},{type:"weather/subscribe_forecast",entity_id:id,forecast_type:kind})).then(unsub=>{if(generation!==this._generation||!this.isConnected){return unsub()}this._unsubs.push(unsub)}).catch(()=>{})}}
 render(){const e=this.widget??{},id=e.entityId||(this.hass&&Ne(this.hass)),state=id&&this.hass?.states?.[id],a=state?.attributes??{},condition=state?.state??"",locale=this.hass?.language||"de",unit=a.temperature_unit??"°C",fmt=(n,suffix="°")=>Number.isFinite(n)?Math.round(n)+suffix:"–",icon=(c)=>f`<ha-icon class=${"wx-icon "+hsStudioWeatherTone(c)} icon=${"mdi:"+hsStudioWeatherIcon(c)}></ha-icon>`,when=(d,options)=>{const date=new Date(d);return Number.isFinite(date.getTime())?date.toLocaleString(locale,options):"–"};const daily=(this._forecasts.daily??[]).slice(0,5),hourly=(this._forecasts.hourly??[]).slice(0,6),range=hsStudioForecastRange(daily),valid=Number.isFinite(a.temperature);
 return f`<section class="wx-card">${e.showTitle!==false?f`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:y}<div class="current">${icon(condition)}<div class="reading"><strong>${valid?fmt(a.temperature):"–"}</strong><span>${W_[condition]?.[1]??"Keine Wetterdaten"} ${valid&&unit!=="°C"?unit:""}</span></div></div><div class="meta">${Number.isFinite(a.humidity)?f`<span><ha-icon icon="mdi:water-percent"></ha-icon>${Math.round(a.humidity)} %</span>`:y}${Number.isFinite(a.wind_speed)?f`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${a.wind_speed} ${a.wind_speed_unit??""}</span>`:y}</div>
 ${hourly.length?f`<div class="forecast hourly"><div class="section-title">Nächste Stunden</div><div class="hours">${hourly.map(r=>f`<div><span>${when(r.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${icon(r.condition)}<b>${fmt(r.temperature)}</b></div>`)}</div></div>`:y}
 ${daily.length?f`<div class="forecast daily"><div class="section-title">5-Tage-Trend</div>${daily.map(r=>{const hi=r.temperature,lo=r.templow,has=Number.isFinite(hi)&&Number.isFinite(lo),low=Math.min(lo,hi),high=Math.max(lo,hi),start=has?Math.max(0,Math.min(100,(low-range.min)/range.span*100)):0,width=has?Math.max(0,Math.min(100-start,(high-low)/range.span*100)):0;return f`<div class="day"><span>${when(r.datetime,{weekday:"short"})}</span>${icon(r.condition)}<b class="low">${fmt(lo)}</b><div class="track">${has?f`<i style=${"left:"+start+"%;width:"+width+"%"}></i>`:y}</div><b>${fmt(hi)}</b></div>`})}</div>`:y}</section>`
 }
 static styles=se`
 :host{display:block;width:100%;height:100%;min-width:0;container-type:size;color:inherit;font-family:inherit}
 *{box-sizing:border-box}.wx-card{height:100%;overflow:auto;scrollbar-width:thin;scrollbar-color:#ffffff20 transparent;padding:clamp(10px,4cqw,20px);display:flex;flex-direction:column;gap:10px;font-size:calc(12px * var(--studio-font,1));font-variant-numeric:tabular-nums}
 header{display:flex;justify-content:space-between;align-items:center;color:#b8c5d2;font-size:.86em;font-weight:650;letter-spacing:1.6px}.live{display:flex;align-items:center;gap:5px;font-size:.85em;letter-spacing:0;font-weight:500}.live i{width:5px;height:5px;border-radius:50%;background:#75cbbb}
 .current{display:flex;align-items:center;gap:clamp(10px,5cqw,22px);min-height:44px}.current>.wx-icon{--mdc-icon-size:clamp(32px,24cqw,88px);flex:none;filter:drop-shadow(0 3px 8px #0002)}.reading{min-width:0;display:grid;gap:2px}.reading strong{font-size:calc(clamp(25px,19cqw,68px) * var(--studio-font,1));font-weight:550;letter-spacing:-.055em;line-height:1}.reading>span{font-size:.98em;color:#c3d0db;line-height:1.3}
 .wx-icon{color:#d2e0ed}.wx-icon.sun{color:#f3cb78}.wx-icon.rain{color:#8ac6e8}.wx-icon.snow{color:#d1efff}.meta{display:flex;flex-wrap:wrap;gap:6px 12px;color:#aabaca}.meta:empty{display:none}.meta span{display:flex;align-items:center;gap:4px}.meta ha-icon{--mdc-icon-size:15px}
 .forecast{border-top:1px solid #ffffff13;padding-top:9px;min-width:0}.section-title{font-size:.82em;letter-spacing:.7px;color:#aabaca;margin-bottom:8px}.hours{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px}.hours>div{display:grid;justify-items:center;gap:5px;min-width:0}.hours span{color:#b4c1ce;font-size:.84em}.hours ha-icon{--mdc-icon-size:clamp(15px,9cqw,28px)}b{font-weight:600}.day{display:grid;grid-template-columns:2.3em 1.5em 2.4em minmax(12px,1fr) 2.4em;align-items:center;gap:5px;min-height:25px}.day>span{color:#c6d1dc}.day ha-icon{--mdc-icon-size:18px}.day b{text-align:right}.low{color:#a1b6cb}.track{height:6px;border-radius:99px;background:#ffffff0e;position:relative;overflow:hidden}.track i{position:absolute;height:100%;border-radius:99px;background:linear-gradient(90deg,#82b9de,#87cdbb,#eed092)}
 @container(max-height:150px){.wx-card{gap:5px}.forecast{display:none}.current>.wx-icon{--mdc-icon-size:clamp(28px,14cqh,48px)}.reading strong{font-size:calc(clamp(22px,25cqh,40px) * var(--studio-font,1))}}@container(max-width:150px){.meta{display:none}.current{gap:5px}.reading strong{font-size:calc(28px * var(--studio-font,1))}.day{gap:2px;grid-template-columns:1.8em 1.3em 2em minmax(5px,1fr) 2em}.hours{grid-template-columns:repeat(3,minmax(0,1fr))}}
 `;
}
customElements.get("homestudio-studio-weather")||customElements.define("homestudio-studio-weather",HsStudioWeather);
var Za=class extends ne{static properties={hass:{attribute:!1},config:{attribute:!1},_error:{state:!0}};card;key="";generation=0;constructor(){super(),this._error=""}render(){return f`<div class="native-host"></div>${this._error?f`<p>${this._error}</p>`:y}`}updated(){this.card&&(this.card.hass=this.hass);let e=JSON.stringify(this.config);e!==this.key&&(this.key=e,this.build())}disconnectedCallback(){this.generation++,this.key="",this.card=void 0,super.disconnectedCallback()}async build(){let e=++this.generation;this._error="";let t=this.renderRoot.querySelector(".native-host");if(t){t.replaceChildren(),this.card=void 0;try{let n=window.loadCardHelpers;if(!n)throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");let r=await(await n()).createCardElement(this.config);if(e!==this.generation||!this.isConnected)return;this.card=r,r.hass=this.hass,t.append(r)}catch(n){e===this.generation&&(this._error=String(n.message??n))}}}static styles=se`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`};customElements.get("homestudio-studio-native")||customElements.define("homestudio-studio-native",Za);function dm(o,e,t){return t==="desktop"||t==="tablet"||t==="phone"?t:o==="auto"?e:o??"tablet"}function cm(o,e,t){return Number.isFinite(o)&&t>e?Math.max(0,Math.min(100,(o-e)/(t-e)*100)):0}function hm(o){let e=JSON.parse(o);if(!e||typeof e!="object"||Array.isArray(e)||typeof e.type!="string"||!e.type)throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");if(/dashboard-card|dashboard-panel/.test(String(e.type)))throw new Error("Dashboard kann sich nicht selbst enthalten.");return e}function mr(o,e){return o.responsive?.[e]??o.bounds}function fr(o){let e=Math.min(100,Math.max(1,o.width)),t=Math.min(100,Math.max(1,o.height));return{width:e,height:t,x:Math.max(0,Math.min(100-e,o.x)),y:Math.max(0,Math.min(100-t,o.y))}}var mm=[["building","3D-Geb\xE4ude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entit\xE4ten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]],N_=[["weather","Animiertes Wetter",!0],["surroundings","Umgebung / Karte",!0],["explode","Etagen auseinanderziehen",!1],["room_names","Raum- und Etagennamen",!0],["floor_thumbs","Etagenbilder",!1],["controls","3D-Bedienelemente",!1],["room_panel","Raum-Detailpanel",!0],["roof_fade","Dach beim Zoomen ausblenden",!0],["angle_lock","Kamerawinkel sperren",!1],["view_only","Nur ansehen",!0],["energy","Energie anzeigen",!1],["flows","Energiefl\xFCsse",!1],["walk","Rundgang",!1],["marker_names","Ger\xE4tenamen",!1]],um={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line","ha-card":"card-outline",settings:"tune-variant"},pm=o=>mm.find(([e])=>e===o)?.[1]??o,Ya=()=>"w_"+Math.random().toString(36).slice(2,12),gr=o=>String(o?.message??o),B_=o=>o.callWS({type:"homestudio/dashboard/get"}),Qa=class extends ne{static properties={hass:{attribute:!1},widget:{attribute:!1},_height:{state:!0}};observer;key="";constructor(){super(),this._height=420}connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=Math.floor(this.clientHeight);e>100&&(this._height=e)}),this.observer.observe(this)}disconnectedCallback(){this.observer?.disconnect(),super.disconnectedCallback()}render(){return f`<homestudio-card .hass=${this.hass}></homestudio-card>`}updated(){let e=this.widget,t=this.renderRoot.querySelector("homestudio-card");if(!e||!t?.setConfig)return;let n={type:"custom:homestudio-card",plan:e.planId||"main",floor:e.floorId||void 0,rooms:e.roomIds?.length?e.roomIds:void 0,roof:e.showRoof!==!1,plain:e.showFurniture===!1,explode:!1,height:Math.max(101,this._height-2),controls:!1,central:!1,walk:!1,fullscreen_button:!1,household_card:!1,energy:!1,room_panel:!0,room_names:!0,floor_thumbs:!1,floor_navigation:!0,view_only:!0,roof_fade:!0,...e.view,idle_return:e.view?.idle_return??300,studio_start_floor:e.view?.start_floor??null,weather:e.view?.weather!==!1,studio_weather:!0},i=JSON.stringify(n);i!==this.key&&(t.setConfig(n),this.key=i)}static styles=se`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`};customElements.get("homestudio-studio-building")||customElements.define("homestudio-studio-building",Qa);var To=class extends ne{static properties={hass:{attribute:!1},editing:{type:Boolean},_layout:{state:!0},_page:{state:!0},_selected:{state:!0},_device:{state:!0},_actual:{state:!0},_preview:{state:!0},_dirty:{state:!0},_busy:{state:!0},_error:{state:!0},_plans:{state:!0},_catalog:{state:!0},_time:{state:!0},_overrides:{state:!0},_inspectorTab:{state:!0},_snap:{state:!0},_grid:{state:!0},_sideWidth:{state:!0},_historyVersion:{state:!0},_cameraWidget:{state:!0}};_cameraWidget="";past=[];future=[];revision=0;loading=!1;observer;timer;drag=null;constructor(){super(),this.editing=!1,this._layout=null,this._page="",this._selected="",this._device="tablet",this._actual="tablet",this._preview=!1,this._dirty=!1,this._busy=!1,this._error="",this._plans=[],this._catalog={},this._time=Date.now(),this._overrides={},this._inspectorTab="cards",this._snap=!0,this._grid=!0,this._sideWidth=350,this._historyVersion=0}refreshDisplay=()=>{this.editing||this.load()};connectedCallback(){super.connectedCallback(),this.observer=new ResizeObserver(()=>{let e=this.clientWidth;e>0&&(this._actual=e<650?"phone":e<1200?"tablet":"desktop")}),this.observer.observe(this),this.timer=window.setInterval(()=>{this._time=Date.now(),this.refreshDisplay()},5e3),window.addEventListener("focus",this.refreshDisplay),window.addEventListener("homestudio-dashboard-saved",this.refreshDisplay),this.hass&&this.refreshDisplay()}disconnectedCallback(){this.observer?.disconnect(),window.clearInterval(this.timer),window.removeEventListener("focus",this.refreshDisplay),window.removeEventListener("homestudio-dashboard-saved",this.refreshDisplay),super.disconnectedCallback()}updated(e){if(e.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error&&this.load(),e.has("_selected")||e.has("_layout")||e.has("_page")||e.has("hass"))for(let t of this.page?.widgets??[])t.kind==="building"&&this.catalog(!t.planId||t.planId==="site"?"main":t.planId)}async load(e=!1){if(!(!this.hass||this.loading||this._busy||!e&&this._dirty)){this.loading=!0;try{let t=await B_(this.hass);if(!this.isConnected||this._dirty&&!e)return;(this._layout===null||t.revision!==this.revision||e)&&(this._layout=t.layout,this.revision=t.revision,t.layout.pages.some(n=>n.id===this._page)||(this._page=t.layout.startPageId),this._selected="",this._dirty=!1),this._error="",this.editing&&!this._plans.length&&(this._plans=(await Zo(this.hass)).plans)}catch(t){this._error=gr(t)}finally{this.loading=!1}}}async catalog(e){if(this._catalog[e]||!this.hass)return;let t=this.pending;if(!t.has(e)){t.add(e);try{let n=await hn(this.hass,e);this._catalog={...this._catalog,[e]:n.building}}catch(n){this._error=gr(n)}finally{t.delete(e)}}}pending=new Set;async save(){if(!(!this.hass?.user?.is_admin||!this._layout||this._busy)){this._busy=!0,this._error="";try{let e=await this.hass.callWS({type:"homestudio/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=e.revision,this._layout=e.layout,this._dirty=!1,window.dispatchEvent(new Event("homestudio-dashboard-saved"))}catch(e){this._error=gr(e)}finally{this._busy=!1}}}get hasUnsavedChanges(){return this._dirty||this._busy}get page(){return this._layout?.pages.find(e=>e.id===this._page)??this._layout?.pages[0]}get widget(){return this.page?.widgets.find(e=>e.id===this._selected)}get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview}get device(){if(this.editing)return this._device;let e=new URLSearchParams(location.search).get("layout");return dm(this._layout?.displayLayout,this._actual,e)}edit(e){if(!this.canEdit||this._busy||!this._layout)return;this.drag||(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++);let t=JSON.parse(JSON.stringify(this._layout));e(t),this._layout=t,this._dirty=!0}history(e){if(!this._layout||this._busy)return;let t=e?this.past:this.future,n=e?this.future:this.past,i=t.pop();i&&(n.push(this._layout),this._layout=i,this._dirty=!0,this._historyVersion++,i.pages.some(r=>r.id===this._page)||(this._page=i.startPageId),this._selected="")}resizeSide(e){e.preventDefault();let t=e.currentTarget,n=e.clientX,i=this._sideWidth;t.setPointerCapture(e.pointerId);let r=a=>this._sideWidth=Math.max(280,Math.min(560,i+n-a.clientX)),s=()=>{t.removeEventListener("pointermove",r),t.removeEventListener("pointerup",s),t.removeEventListener("pointercancel",s)};t.addEventListener("pointermove",r),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s)}editWidget(e,t){let n=this.page?.id;this.edit(i=>{let r=i.pages.find(s=>s.id===n);r&&(r.widgets=r.widgets.map(s=>s.id===e?{...s,...t}:s))})}position(e,t){let n=this.page?.widgets.find(r=>r.id===e);if(!n)return;let i=fr(t);this.device==="desktop"?this.editWidget(e,{bounds:i}):this.editWidget(e,{responsive:{...n.responsive,[this.device]:i}})}add(e){if(!this.page||this.page.widgets.length>=80)return;let t=Ya(),n=this.page.id,i=e==="building"?{x:22,y:3,width:75,height:82}:e==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+this.page.widgets.length*13%70,width:18,height:12},r={id:t,kind:e,title:pm(e),bounds:i,transparent:e==="building",...e==="building"?{planId:"main",showRoof:!0,showFurniture:!0}:{},...e==="text"?{text:"Eigener Text"}:{},...e==="navigation"?{targetPageId:this._layout.startPageId}:{}};this.edit(s=>s.pages.find(a=>a.id===n)?.widgets.push(r)),this._selected=t,this._inspectorTab="element"}starter(){!this.page||this.page.widgets.length||(this.add("building"),this.add("clock"),this.add("weather"))}pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;let e=Ya();this.edit(t=>t.pages.push({id:e,title:"Neue Seite",widgets:[]})),this._page=e,this._selected=""}pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;let e=this.page.id;this.edit(t=>{t.pages=t.pages.filter(n=>n.id!==e),t.startPageId===e&&(t.startPageId=t.pages[0].id);for(let n of t.pages)for(let i of n.widgets)i.targetPageId===e&&(i.targetPageId=t.startPageId)}),this._page=this._layout.startPageId,this._selected=""}begin(e,t,n){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation(),e.preventDefault();let i=this.renderRoot.querySelector(".canvas");i&&(this._selected=t.id,this._inspectorTab="element",this._layout&&(this.past.push(this._layout),this.past.length>60&&this.past.shift(),this.future=[],this._historyVersion++),this.drag={id:t.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:i.getBoundingClientRect(),bounds:{...mr(t,this.device)},resize:n},e.currentTarget.setPointerCapture(e.pointerId))}move=e=>{let t=this.drag;if(!t||t.pointer!==e.pointerId||!t.rect.width||!t.rect.height)return;let n=(e.clientX-t.x)/t.rect.width*100,i=(e.clientY-t.y)/t.rect.height*100,r=t.bounds,s=a=>this._snap?Math.round(a/2)*2:Math.round(a*10)/10;this.position(t.id,t.resize?{...r,width:Math.max(3,Math.min(100-r.x,s(r.width+n))),height:Math.max(3,Math.min(100-r.y,s(r.height+i)))}:{...r,x:s(r.x+n),y:s(r.y+i)})};end=e=>{this.drag?.pointer===e.pointerId&&(this.drag=null)};hsOverviewKey(page){return "homestudio.overview."+this.localName+"."+page.id}
    hsUseOverview(page){
      if(!page||page.widgets.filter(i=>i.kind==="building").length!==1)return false;
      const key=this.hsOverviewKey(page);
      let mode=this.hsModes?.[key];
      try{mode??=localStorage.getItem(key)}catch{}
      if(mode==="free")return false;
      const plain=page.widgets.every(w=>["building","clock","settings","weather"].includes(w.kind))&&new Set(page.widgets.map(w=>w.kind)).size===page.widgets.length;
      return !!(this.hsInFocus===page.id||plain&&(mode==="overview"||this.localName!=="homestudio-dashboard-card"))
    }
    hsToggleOverview(page,on){
      this.hsInFocus=on?page.id:null;
      const key=this.hsOverviewKey(page),mode=on?"overview":"free";
      (this.hsModes??={})[key]=mode;
      try{localStorage.setItem(key,mode)}catch{}
      this.requestUpdate()
    }
    effectiveWidget(e){let t=this._overrides[e.id];return t?{...e,...t,view:{...e.view,...t.view}}:e}updateView(e,t){let n=this._overrides[e.id];this._overrides={...this._overrides,[e.id]:{...n,...t,view:{...n?.view,...t.view}}}}themeOptions(e){let t=!e.planId||e.planId==="site"?"main":e.planId,n=this._catalog[t]?.settings.styles_custom??[],i=new Map([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...Rn.map(r=>[r.id,r.name??P(this.hass,`style_${r.id}`)]),...n.map(r=>[r.id,r.name])]);for(let r of[e.view?.theme,e.view?.zoom_style])r&&!i.has(r)&&i.set(r,r);return[...i.entries()]}settingsWidget(e){let t=this.page?.widgets.find(a=>a.id===e.targetWidgetId&&a.kind==="building")??this.page?.widgets.find(a=>a.kind==="building");if(!t)return f`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;let n=this.effectiveWidget(t),i=n.view??{},r=a=>this.updateView(t,{view:a}),s=(a,l,d)=>f`<button class=${l?"active":""} ?disabled=${this.canEdit} @click=${d}>${a}</button>`;return f`<div class="control-card"><b>${e.title}</b><select aria-label="3D-Stil" ?disabled=${this.canEdit} .value=${i.theme??"studio_dusk"} @change=${a=>r({theme:a.target.value})}>${this.themeOptions(n).map(([a,l])=>f`<option value=${a} ?selected=${a===(i.theme??"studio_dusk")}>${l}</option>`)}</select>
      <div class="add">${s("Dach",n.showRoof!==!1,()=>this.updateView(t,{showRoof:n.showRoof===!1}))}${s("M\xF6bel",n.showFurniture!==!1,()=>this.updateView(t,{showFurniture:n.showFurniture===!1}))}
      ${s("Wetter",i.weather!==!1,()=>r({weather:i.weather===!1}))}
      ${s("W\xE4rme-Fokus",i.thermal_mode==="focus",()=>r({thermal_mode:i.thermal_mode==="focus"?"normal":"focus"}))}
      ${s("W\xE4rme sichtbar",i.thermal_mode!=="off",()=>r({thermal_mode:i.thermal_mode==="off"?"normal":"off"}))}
      ${s("Namen",i.room_names!==!1,()=>r({room_names:i.room_names===!1}))}
      ${s("Umgebung",i.surroundings!==!1,()=>r({surroundings:i.surroundings===!1}))}
      ${s("Etagen",i.explode===!0,()=>r({explode:!i.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{let a={...this._overrides};delete a[t.id],this._overrides=a}}>Standard wiederherstellen</button></div>`}cardConfig(e){if(e.kind==="ha-card")return e.cardConfig??null;let t=(e.entities??[]).filter(Boolean);return t.length?e.kind==="chart"?{type:"history-graph",title:e.showTitle===!1?void 0:e.title,entities:t,hours_to_show:24}:{type:"entities",title:e.showTitle===!1?void 0:e.title,entities:t,show_header_toggle:!1}:null}showWidget(e){let t=e.entityId?this.hass?.states[e.entityId]:void 0,n=t?.state??"\u2013",i=String(t?.attributes.unit_of_measurement??""),r=e.title;if(e.kind==="building")return this.canEdit&&!(this._cameraWidget===e.id&&this._selected===e.id)?f`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${e.planId==="site"?"Gesamtes Grundst\xFCck":this._plans.find(s=>s.id===e.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:f`<homestudio-studio-building data-widget-id=${e.id} .hass=${this.hass} .widget=${this.canEdit?{...e,view:{...e.view,idle_return:0}}:this.effectiveWidget(e)}></homestudio-studio-building>`;if(e.kind==="navigation")return f`<button class="nav-widget" ?disabled=${this.canEdit} @click=${()=>{e.targetPageId&&(this._page=e.targetPageId)}}>${r||"Weiter"} ›</button>`;if(e.kind==="clock"){let s=new Date(this._time);return f`<div class="studio-clock"><div class="clock-digits">${s.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span class="clock-date">${s.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`}if(e.kind==="weather")return f`<homestudio-studio-weather .hass=${this.hass} .widget=${e}></homestudio-studio-weather>`;if(e.kind==="settings")return this.settingsWidget(e);if(e.kind==="gauge"){let s=Number(n),a=e.min??0,l=e.max??100,d=cm(s,a,l);return f`<div class="widget-content">${e.showTitle!==!1?f`<small>${r}</small>`:y}<div class="gauge" style=${"--gauge:"+d+"%"}><div class="widget-value">${n} ${i}</div></div><div class="gauge-range">${a} · ${l}</div></div>`}if(e.kind==="ha-card"||e.kind==="entities"||e.kind==="chart"){let s=this.cardConfig(e);return this.canEdit?f`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${r}</b><small>${s?String(s.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:s?f`<homestudio-studio-native .hass=${this.hass} .config=${s}></homestudio-studio-native>`:f`<div class="widget-content">Karte noch nicht konfiguriert</div>`}return e.kind==="sensor"?f`<div class="widget-content">${e.icon?f`<ha-icon icon=${e.icon}></ha-icon>`:y}${e.showTitle!==!1?f`<small>${r}</small>`:y}<div class="widget-value">${n} ${i}</div></div>`:f`<div class="widget-content">${e.showTitle!==!1?f`<small>${r}</small>`:y}<span class="widget-text">${e.text??""}</span></div>`}cameraElement(e){let host=Array.from(this.renderRoot.querySelectorAll("homestudio-studio-building")).find(v=>v.dataset.widgetId===e.id);return host?.shadowRoot?.querySelector("homestudio-card")?.view3d?.()??null}captureCamera(e){let v=this.cameraElement(e),pose=v?.currentView?.();if(!pose||![pose.theta,pose.phi,pose.radius,pose.target?.x,pose.target?.y,pose.target?.z].every(Number.isFinite)){this._error="3D-Ansicht ist noch nicht bereit.";return}let floor=v.floorId??null;if(v.roomId&&!(e.roomIds?.length===1&&e.roomIds[0]===v.roomId)||e.floorId&&floor!==e.floorId||!e.floorId&&floor&&v.building?.floors.length>1&&!(e.roomIds?.length)){this._error="Bitte zur eingestellten Startetage bzw. Hausansicht zurückkehren.";return}this.editWidget(e.id,{view:{...e.view,start_view:pose,start_floor:floor}});this._error="";this._cameraWidget=""}inspector(){let e=this.widget;if(!e)return f`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;let t=(u,b,_)=>f`<label>${u}<input .value=${b} @change=${m=>_(m.target.value)}></label>`,n=(u,b,_,m)=>f`<label>${u}<select .value=${b} @change=${v=>m(v.target.value)}>${_.map(([v,k])=>f`<option value=${v} ?selected=${v===b}>${k}</option>`)}</select></label>`,i=u=>this.editWidget(e.id,u),r=mr(e,this.device),s=this._catalog[!e.planId||e.planId==="site"?"main":e.planId],a=e.view??{},l=e.appearance??{},d=u=>i({view:{...a,...u}}),c=u=>i({appearance:{...l,...u}}),h=(u,b,_)=>f`<label class="check"><input type="checkbox" .checked=${b} @change=${m=>_(m.target.checked)}>${u}</label>`,p=(u,b,_,m,v,k)=>f`<label>${u} · ${b}<input type="range" min=${_} max=${m} step=${v} .value=${String(b)} @change=${w=>k(Number(w.target.value))}></label>`;return f`<h3>${pm(e.kind)}</h3>
      ${t("Titel",e.title,u=>i({title:u.slice(0,120)}))}
      ${e.kind==="text"?t("Text",e.text??"",u=>i({text:u.slice(0,2e3)})):y}
      ${h("Titel anzeigen",e.showTitle!==!1,u=>i({showTitle:u}))}
      ${e.kind==="sensor"?t("Icon (mdi:...)",e.icon??"",u=>i({icon:u.slice(0,100)})):y}
      ${e.kind==="gauge"?f`<div class="numbers">${t("Minimum",String(e.min??0),u=>{let b=Number(u);Number.isFinite(b)&&i({min:b})})}${t("Maximum",String(e.max??100),u=>{let b=Number(u);Number.isFinite(b)&&i({max:b})})}</div>`:y}
      ${e.kind==="entities"||e.kind==="chart"?f`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(e.entities??[]).join(`
`)} @change=${u=>i({entities:u.target.value.split(/[\n,]+/).map(b=>b.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${u=>{let b=u.target.value;b&&i({entities:[...new Set([...e.entities??[],b])].slice(0,30)})}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(u=>f`<option value=${u}>${this.hass.states[u]?.attributes.friendly_name??u} · ${u}</option>`)}</select></label>`:y}
      ${e.kind==="ha-card"?f`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(e.cardConfig??{type:"entities",entities:[]},null,2)} @change=${u=>{try{i({cardConfig:hm(u.target.value)}),this._error=""}catch(b){this._error=gr(b)}}}></textarea></label><div class="add"><button @click=${()=>i({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(u=>u.startsWith("weather."))??"weather.home",show_forecast:!0,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>i({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>i({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>i({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:y}
      ${e.kind==="settings"?f`${n("3D-Zielkarte",e.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(u=>u.kind==="building").map(u=>[u.id,u.title])],u=>i({targetWidgetId:u||void 0}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:y}
      ${e.kind==="navigation"?n("Zielseite",e.targetPageId??this._layout.startPageId,this._layout.pages.map(u=>[u.id,u.title]),u=>i({targetPageId:u})):y}
      ${e.kind==="sensor"||e.kind==="weather"||e.kind==="gauge"?f`<label>Entität<input list="studio-entities" .value=${e.entityId??""} @change=${u=>i({entityId:u.target.value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(u=>e.kind!=="weather"||u.startsWith("weather.")).sort().map(u=>f`<option value=${u}>${this.hass.states[u]?.attributes.friendly_name??u}</option>`)}</datalist>`:y}
      ${e.kind==="building"?f`${n("Geb\xE4ude",e.planId??"main",[["main","Haus"],...this._plans.filter(u=>u.id!=="main").map(u=>[u.id,u.name??u.id]),["site","Gesamtes Grundst\xFCck"]],u=>i({planId:u,floorId:void 0,roomIds:[],view:{...a,start_view:null,start_floor:null}}))}
        ${s&&e.planId!=="site"?f`${n("Etage",e.floorId??"",[["","Alle Etagen"],...s.floors.map(u=>[u.id,u.name])],u=>i({floorId:u||void 0,roomIds:[],view:{...a,start_view:null,start_floor:null}}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${u=>i({roomIds:Array.from(u.target.selectedOptions,b=>b.value),view:{...a,start_view:null,start_floor:null}})}>${s.floors.filter(u=>!e.floorId||u.id===e.floorId).flatMap(u=>u.rooms.map(b=>f`<option value=${b.id} ?selected=${e.roomIds?.includes(b.id)}>${b.name} · ${u.name}</option>`))}</select></label>`:y}
        <label class="check"><input type="checkbox" .checked=${e.showRoof!==!1} @change=${u=>i({showRoof:u.target.checked})}>Dach anzeigen</label>
        <label class="check"><input type="checkbox" .checked=${e.showFurniture!==!1} @change=${u=>i({showFurniture:u.target.checked})}>Möbel anzeigen</label>
      <section class="studio-section"><h3>Kamera & Hintergrund</h3>
${h("Haus freistellen (Himmel und Raster ausblenden)",a.studio_transparent===!0,u=>{i({transparent:u?true:e.transparent,view:{...a,studio_transparent:u}})})}
<label>Automatisch zur Startansicht zurück</label>
${n("Nach Inaktivität",String(a.idle_return??300),[["0","Nie"],["30","30 Sekunden"],["60","1 Minute"],["120","2 Minuten"],["300","5 Minuten"],["600","10 Minuten"],["900","15 Minuten"],["1800","30 Minuten"]],u=>d({idle_return:Number(u)}))}
<div class="camera-state"><ha-icon icon="mdi:camera-outline"></ha-icon><span>${a.start_view?"Eigene Startperspektive gespeichert":"Automatische Startperspektive"}</span></div>
${this._cameraWidget===e.id?f`<small class="muted">Drehe, zoome und verschiebe das Live-Modell. Speichere dann den aktuellen Blickwinkel.</small><button class="primary" @click=${()=>this.captureCamera(e)}>Aktuelle Perspektive speichern</button><button @click=${()=>{this._cameraWidget="";this._error=""}}>Abbrechen</button>`:f`<button class="primary" @click=${()=>{this._cameraWidget=e.id;this._error=""}}>Startperspektive einstellen</button>`}
<button ?disabled=${!a.start_view} @click=${()=>{d({start_view:null,start_floor:null});this._cameraWidget=""}}>Automatische Perspektive verwenden</button>
<small class="muted">Gilt nur für diese 3D-Karte, auch beim gesamten Grundstück. Speichern oben übernimmt die Änderungen ins Dashboard.</small></section>
<details class="studio-section" open><summary>3D-Darstellung</summary>
      ${n("Stil",a.theme??"neon",this.themeOptions(e),u=>d({theme:u}))}
      ${n("Stil beim Zoomen",a.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(e).filter(([u])=>u!=="auto"&&u!=="house")],u=>d({zoom_style:u}))}
      ${n("W\xE4rmedarstellung",a.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","W\xE4rme hervorheben"],["off","Heizung ausblenden"]],u=>d({thermal_mode:u}))}
      ${n("Qualit\xE4t",a.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],u=>d({quality:u}))}
      ${n("W\xE4nde",a.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],u=>d({walls:u}))}
      ${n("Etagenansicht",a.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gew\xE4hlte Etage"]],u=>d({floor_stack:u}))}
      ${n("Ger\xE4tesymbole",a.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],u=>d({markers:u}))}
      ${n("Raumwerte",a.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO\u2082"],["values","Messwerte"]],u=>d({heatmap:u}))}
      ${n("Wetterentit\xE4t",a.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(u=>u.startsWith("weather.")).map(u=>[u,u])],u=>d({weather_entity:u}))}
      <label>Akzentfarbe<input type="color" .value=${a.accent??"#37e0ff"} @change=${u=>d({accent:u.target.value})}></label>
      ${N_.map(([u,b,_])=>h(b,typeof a[u]=="boolean"?!!a[u]:_,m=>d({[u]:m})))}
      </details>${f`<details class="studio-section"><summary>Dachanimation</summary>${p("Ausblendung beginnt bei Zoom (%)",a.roof_fade_start??s?.settings.roof_fade_start??8,0,90,1,u=>d({roof_fade_start:u,roof_fade:!0}))}${p("\xDCbergangsbereich (%)",a.roof_fade_range??s?.settings.roof_fade_range??30,5,50,1,u=>d({roof_fade_range:u,roof_fade:!0}))}<small class="muted">0 % = Startansicht, 100 % = nächster Zoom. Höhere Werte lassen das Dach länger stehen. Beim Verstellen der Regler wird die Animation eingeschaltet. Dach anzeigen und Wände Automatisch müssen aktiv sein.</small><button @click=${()=>{let u={...a};delete u.roof_fade_start,delete u.roof_fade_range,i({view:u})}}>Hauseinstellung übernehmen</button></details>`}
      `:y}
      <label class="check"><input type="checkbox" .checked=${!!e.transparent} @change=${u=>i({transparent:u.target.checked})}>Ohne Rahmen / transparent</label>
      <details class="studio-section" open><summary>Karten-Design</summary><div class="numbers"><label>Hintergrund<input type="color" .value=${l.background??"#182535"} @change=${u=>c({background:u.target.value})}></label><label>Schriftfarbe<input type="color" .value=${l.color??"#e4eefb"} @change=${u=>c({color:u.target.value})}></label></div>
      ${p("Ecken",l.radius??20,0,40,1,u=>c({radius:u}))}
      ${p("Schriftfaktor",l.fontScale??1,.5,2.5,.1,u=>c({fontScale:u}))}
      ${p("Hintergrund-Deckkraft",l.opacity??.85,0,1,.05,u=>c({opacity:u}))}
      </details><details class="studio-section" open><summary>Position & Größe · ${this.device}</summary>
      <div class="numbers">${["x","y","width","height"].map(u=>f`<label>${{x:"Links",y:"Oben",width:"Breite",height:"H\xF6he"}[u]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(r[u]*10)/10)} @change=${b=>{let _=b.target.valueAsNumber;Number.isFinite(_)&&this.position(e.id,{...r,[u]:_})}}></label>`)}</div>
      ${this.device!=="desktop"?f`<button @click=${()=>{let u={...e.responsive};delete u[this.device],i({responsive:u})}}>Desktop-Position übernehmen</button>`:y}
      <div class="add"><button @click=${()=>this.position(e.id,{...r,x:(100-r.width)/2,y:(100-r.height)/2})}>Zentrieren</button><button @click=${()=>this.position(e.id,{x:0,y:0,width:100,height:100})}>Vollfläche</button></div></details><div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;let u=Ya(),b=this.page.id,_=JSON.parse(JSON.stringify(e));if(_.id=u,_.bounds=fr({..._.bounds,x:_.bounds.x+2,y:_.bounds.y+2}),_.responsive)for(let m of Object.keys(_.responsive)){let v=_.responsive[m];v&&(_.responsive[m]=fr({...v,x:v.x+2,y:v.y+2}))}this.edit(m=>m.pages.find(v=>v.id===b)?.widgets.push(_)),this._selected=u}}>Duplizieren</button><button @click=${()=>{let u=this.page.id;this.edit(b=>{let _=b.pages.find(v=>v.id===u).widgets,m=_.findIndex(v=>v.id===e.id);_.push(..._.splice(m,1))})}}>Nach vorne</button></div>
      <button class="danger" @click=${()=>{let u=this.page.id;this.edit(b=>{let _=b.pages.find(m=>m.id===u);_.widgets=_.widgets.filter(m=>m.id!==e.id)}),this._selected=""}}>Element entfernen</button>`}render(){let e=this._layout,t=this.page;if(!e||!t)return f`<div class="empty">${this._error||"Dashboard wird geladen \u2026"}<button @click=${()=>{this.load(!0)}}>Neu laden</button></div>`;let n=this.canEdit;return f`<div class="root ${n?"editing":""}">
      ${this.editing?f`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard Studio</strong><small>LAYOUT & DESIGN</small></div></div><span class="spacer"></span><button @click=${()=>{this._preview=!this._preview}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>{this.save()}}>${this._busy?"Speichert \u2026":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/homestudio-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:y}
      ${this._error?f`<div class="error">${this._error} <button @click=${()=>{(!this._dirty||confirm("Ungespeicherte \xC4nderungen verwerfen?"))&&this.load(!0)}}>Neu laden</button></div>`:y}
      ${n?f`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(!0)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(!1)}>↷</button><button class=${this._snap?"active":""} @click=${()=>this._snap=!this._snap}>Einrasten</button><button class=${this._grid?"active":""} @click=${()=>this._grid=!this._grid}>Raster</button><select .value=${t.id} @change=${i=>{this._page=i.target.value,this._selected=""}}>${e.pages.map(i=>f`<option value=${i.id} ?selected=${i.id===t.id}>${i.title}</option>`)}</select><button @click=${()=>this.pageAdd()}>＋ Seite</button><button ?disabled=${e.pages.length<2} @click=${()=>{confirm("Seite entfernen?")&&this.pageDelete()}}>Seite löschen</button><span class="spacer"></span>${["desktop","tablet","phone"].map(i=>f`<button class=${i===this._device?"active":""} @click=${()=>this._device=i}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[i]}</button>`)}</div>`:y}
      <main>
        <div class="workspace ${n?"design":""}">
          <div class="canvas ${n?this.device:""} ${n&&this._grid?"grid-on":""}" style=${"background:"+(e.background??"#101827")} @pointerdown=${()=>{n&&(this._selected="",this._inspectorTab="cards")}}>
            ${!n&&this.hsUseOverview(t)?f`<homestudio-overview .hostPanel=${this} .pageData=${t} .hass=${this.hass} .tick=${this._time} .overrides=${this._overrides} .kiosk=${this.kioskActive}></homestudio-overview>`:am(t.widgets,i=>i.id,i=>{let r=mr(i,this.device);return f`<article class=${"widget widget-"+i.kind+" "+(i.transparent?"transparent ":"")+(n&&i.id===this._selected?"selected":"")} style=${`left:${r.x}%;top:${r.y}%;width:${r.width}%;height:${r.height}%;--studio-card-color:${i.appearance?.background??"#182535"}${Math.round((i.appearance?.opacity??.85)*255).toString(16).padStart(2,"0")};--studio-fg:${i.appearance?.color??"#e4eefb"};--studio-radius:${i.appearance?.radius??20}px;--studio-font:${i.appearance?.fontScale??1}`} @pointerdown=${s=>{n&&(s.stopPropagation(),this._selected=i.id,this._inspectorTab="element")}}>
              ${this.showWidget(i)}
              ${n?f`<button class="drag" aria-label="Element verschieben" @pointerdown=${s=>this.begin(s,i,!1)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${i.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${s=>this.begin(s,i,!0)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:y}
            </article>`})}
            ${!n&&!this.hsUseOverview(t)&&t.widgets.filter(i=>i.kind==="building").length===1?f`<button class="hs-open-overview" @click=${()=>this.hsToggleOverview(t,true)}>3D-Übersicht</button>`:y}
            ${n&&!t.widgets.length?f`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:y}
          </div>
          ${!n&&e.pages.length>1?f`<nav>${e.pages.map(i=>f`<button class=${i.id===t.id?"active":""} @click=${()=>this._page=i.id}>${i.title}</button>`)}</nav>`:y}
        </div>
        ${n?f`<div class="side-grip" @pointerdown=${i=>this.resizeSide(i)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${[["cards","Karten"],["element","Eigenschaften"],["page","Seite"]].map(([i,r])=>f`<button class=${this._inspectorTab===i?"active":""} @click=${()=>this._inspectorTab=i}>${r}</button>`)}</div>${this._inspectorTab==="page"?f`<h3>Seiteneinstellungen</h3><label>Name<input .value=${t.title} maxlength="120" @change=${i=>this.edit(r=>{r.pages.find(s=>s.id===t.id).title=i.target.value||"Seite"})}></label><label>Hintergrund<input type="color" .value=${e.background??"#101827"} @change=${i=>this.edit(r=>r.background=i.target.value)}></label><button ?disabled=${e.startPageId===t.id} @click=${()=>this.edit(i=>i.startPageId=t.id)}>${e.startPageId===t.id?"\u2713 Startseite":"Als Startseite"}</button>
          <label>Layout in HA-Seitenleiste<select .value=${e.displayLayout??"tablet"} @change=${i=>this.edit(r=>r.displayLayout=i.target.value)}>${["tablet","desktop","phone","auto"].map(i=>f`<option value=${i} ?selected=${i===(e.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[i]}</option>`)}</select></label><span class="muted">Die Anzeige verwendet dieses gespeicherte Layout. Die Tablet-Ansicht öffnet immer das Tablet-Layout.</span><label><input type="checkbox" .checked=${e.kiosk===true} @change=${ev=>this.edit(r=>r.kiosk=ev.target.checked)}> Kioskmodus (Dashboard in HA-Seitenleiste)</label><span class="muted">Vollbild mit Ausstieg per Escape oder Symbol. Gilt nur für die Dashboard-Ansicht.</span>`:this._inspectorTab==="cards"?f`<h3>Kartenbibliothek</h3><p class="muted">Wähle ein Element für deine Seite.</p><div class="card-library">${mm.map(([i,r])=>f`<button @click=${()=>this.add(i)}><ha-icon icon=${"mdi:"+um[i]}></ha-icon><span>${r}</span><small>＋</small></button>`)}</div><h3>Auf dieser Seite</h3>${t.widgets.map(i=>f`<button class="layer-row" @click=${()=>{this._selected=i.id,this._inspectorTab="element"}}><ha-icon icon=${"mdi:"+um[i.kind]}></ha-icon>${i.title}</button>`)} `:this.inspector()}</aside>`:y}
      </main>
    </div>`}static styles=se`
    :host{display:block;height:100%;min-height:0;color:var(--primary-text-color,#e4eefb);font:inherit}
    *{box-sizing:border-box} .root{height:100%;min-height:0;display:flex;flex-direction:column;background:#101827;color:#e4eefb}
    header,.toolbar,nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 12px;background:#162235;border-bottom:1px solid #35445a}
    header a{color:#65deef;font-size:13px}.spacer{flex:1}
    button,select,input,textarea{font:inherit;border:1px solid #43556d;background:#1a293d;color:#eef6ff;border-radius:7px;padding:7px 9px;min-width:0}
    button{cursor:pointer}button:disabled{opacity:.5;cursor:default}.primary,.active{background:#37dfff;color:#102334;border-color:#37dfff}.danger{color:#ff9797}
    main{display:flex;flex:1;min-height:0;min-width:0;overflow:hidden}.workspace{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:auto;background:#0b111c}
    .canvas{position:relative;width:100%;height:100%;min-height:0;overflow:hidden;flex:1}
    .design{padding:10px}.design .canvas{flex:none;outline:1px solid #40516a;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:20px 20px}
    .design .desktop{width:100%;height:auto;aspect-ratio:16/9;max-height:100%}.design .tablet{width:100%;height:auto;aspect-ratio:16/10;max-height:100%}.design .phone{height:100%;width:auto;aspect-ratio:9/16;max-width:100%}
    .widget{position:absolute;overflow:hidden;border:1px solid #506079;border-radius:var(--studio-radius,12px);background:#202d40d9;background:var(--studio-bg,#202d40);background:var(--studio-card-color,#202d40d9);color:var(--studio-fg,#e4eefb);display:flex;align-items:stretch;justify-content:stretch;min-width:0}
    .widget.transparent{background:transparent;border-color:transparent;border-radius:0}.editing .widget{outline:1px dashed #5e7087}.editing .selected{outline:2px solid #37dfff;z-index:2}
    .widget-content,.building-placeholder{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;padding:8px;overflow:hidden}
    .widget-value{font-size:calc(clamp(16px,2.4vw,36px) * var(--studio-font,1));font-weight:650;line-height:1.15;overflow-wrap:anywhere}.widget-text{white-space:pre-wrap;overflow-wrap:anywhere}.building-placeholder ha-icon{--mdc-icon-size:58px;color:#37dfff}.building-placeholder{background:linear-gradient(150deg,#1b3045,#112133);color:#aac9df}
    .nav-widget{width:100%;height:100%;background:#213b50;border:0;border-radius:inherit;color:#dcf7ff;font-weight:600}.nav-widget:disabled{opacity:1}.drag,.resize{position:absolute;z-index:4;touch-action:none;user-select:none;opacity:.85;font-size:12px}.drag{top:0;left:0;cursor:grab;max-width:90%;overflow:hidden;white-space:nowrap;padding:3px 7px}.resize{bottom:0;right:0;cursor:nwse-resize;padding:3px 5px}
    aside{width:300px;max-width:40%;overflow:auto;background:#152034;border-left:1px solid #40516a;padding:14px;display:flex;flex-direction:column;gap:10px}aside h3{font-size:15px;margin:6px 0;color:#83d9ec}label{display:flex;flex-direction:column;gap:4px;font-size:13px}label.check{flex-direction:row;align-items:center}.numbers,.add{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}input[type=color]{height:32px;width:100%}hr{width:100%;border:0;border-top:1px solid #40516a}.muted{color:#9aaec5}.error{padding:10px;background:#572b35}.empty,.empty-canvas{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;text-align:center}.empty-canvas{position:absolute;inset:0}.empty{height:100%}nav{width:100%;justify-content:center;border-top:1px solid #35445a;border-bottom:0}
    .widget-content small,.widget-content span{font-size:calc(13px * var(--studio-font,1))}.weather-main{display:flex;align-items:center;gap:8px}.weather-main>ha-icon{--mdc-icon-size:clamp(26px,4vw,58px);color:#93d9fa}.weather-meta{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.weather-meta span{display:flex;align-items:center;gap:3px}.weather-meta ha-icon{--mdc-icon-size:16px}.control-card{display:flex;flex-direction:column;gap:6px;overflow:auto;padding:8px;width:100%}.control-card button{padding:5px}.gauge{width:95%;border-radius:16px;background:linear-gradient(90deg,#1d8da5 var(--gauge),#ffffff16 var(--gauge));padding:10px 4px}.gauge-range{font-size:11px;opacity:.7}.widget-content>ha-icon{color:#7fdcf3}textarea{width:100%;resize:vertical;font-family:monospace;font-size:12px}aside{width:340px}
    .studio-brand{display:flex;align-items:center;gap:12px}.studio-brand>ha-icon{--mdc-icon-size:30px;color:#75dbe9}.studio-brand strong{display:block;font-size:17px;letter-spacing:-.3px}.studio-brand small{display:block;font-size:9px;letter-spacing:1.6px;color:#8296b2;margin-top:3px}
    .editing header{padding:13px 18px;background:linear-gradient(110deg,#18263a,#111b2b)}.toolbar{background:#121d2d;padding:10px 16px}.editing button{transition:background .15s,border-color .15s}.editing button:hover:not(:disabled){border-color:#72d4e4}.editing .active{background:#224d5c;color:#a8f4ff;border-color:#427f8c}.editing .primary{background:#8ce4ef;color:#143142;border-color:#8ce4ef;font-weight:650}
    .editing .design{padding:22px;background:radial-gradient(ellipse at 50% 20%,#26364d,#0b111c 75%)}.design .canvas{border-radius:14px;box-shadow:0 12px 40px #0008;background-image:none}.design .canvas.grid-on{background-image:linear-gradient(#ffffff09 1px,transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px);background-size:2% 2%}.editing aside{background:#111c2c;border:0;padding:16px;max-width:48%;gap:12px}.side-grip{width:7px;flex:none;cursor:col-resize;background:#30445b;touch-action:none}.side-grip:hover{background:#69cfe1}.inspector-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:4px;border:1px solid #293c53;border-radius:12px;background:#0c1625}.inspector-tabs button{font-size:12px;border-color:transparent;padding:9px 3px}.editing aside h3{margin:8px 0 0;color:#e4edf9;font-size:15px;letter-spacing:.1px}.editing aside label{color:#b4c7db}.editing aside input,.editing aside select,.editing aside textarea{border-color:#30445b;background:#17263a}.card-library{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.card-library button{display:flex;flex-direction:column;align-items:flex-start;gap:9px;text-align:left;position:relative;min-height:84px;padding:13px;background:linear-gradient(145deg,#21354b,#17263a);border:1px solid #314961;border-radius:12px}.card-library ha-icon,.layer-row ha-icon{color:#79d9e8;--mdc-icon-size:25px}.card-library small{position:absolute;right:9px;top:9px;color:#8da4bf}.layer-row{display:flex;align-items:center;gap:9px;text-align:left}.widget{box-shadow:0 3px 15px #0002}.widget.transparent{box-shadow:none}.editing .drag,.editing .resize{background:#1b3347;border-color:#467b8d;color:#d0f4fb}
     .studio-section{display:flex;flex-direction:column;gap:10px;border:1px solid #2e435a;border-radius:12px;padding:12px;background:#17263a70}.studio-section summary{cursor:pointer;font-size:14px;font-weight:650;color:#dcebf7;padding:2px 0}.studio-section[open]>summary{margin-bottom:10px}.studio-section>label,.studio-section>button,.studio-section>div,.studio-section>small{margin-top:5px}.studio-section>button{width:100%}.camera-state{display:flex;align-items:center;gap:8px;font-size:12px;color:#a6e9f2}.camera-state ha-icon{--mdc-icon-size:20px}.editing .selected:has(homestudio-studio-building){outline-offset:-2px} @media(max-width:700px){.editing main{flex-direction:column;overflow:auto}.editing aside{width:100%;max-width:none;min-height:250px;flex:none}.editing .workspace{min-height:300px}.design .phone{height:300px}.widget-value{font-size:clamp(15px,4vw,30px)}}

    /* HomeStudio dashboard: premium glass, local card sizing, no geometry migration. */
    .widget:not(.transparent):not(.widget-building){background:linear-gradient(145deg,#ffffff0b,#ffffff00 55%),var(--studio-card-color,#182535d9);border:1px solid #a6c2db26;box-shadow:0 6px 20px #0002,inset 0 1px 0 #ffffff0a;backdrop-filter:blur(14px)}
    .widget-clock,.widget-sensor,.widget-gauge,.widget-text{container-type:size}
    .studio-clock{width:100%;height:100%;padding:6px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;overflow:hidden;font-variant-numeric:tabular-nums}
    .clock-digits{font-size:calc(clamp(15px,min(24cqw,61cqh),110px) * var(--studio-font,1));letter-spacing:-.055em;font-weight:500;line-height:1;white-space:nowrap}.clock-date{font-size:calc(clamp(9px,5cqw,15px) * var(--studio-font,1));color:#aebdcb;white-space:nowrap;max-width:100%;text-overflow:ellipsis;overflow:hidden;text-transform:capitalize}
    @container(max-height:55px){.clock-date{display:none}.clock-digits{font-size:calc(clamp(15px,min(25cqw,78cqh),70px) * var(--studio-font,1))}}
    .widget-sensor .widget-content,.widget-text .widget-content,.widget-gauge .widget-content{padding:clamp(8px,5cqw,19px);align-items:flex-start;text-align:left;gap:6px}.widget-sensor .widget-value,.widget-gauge .widget-value{font-size:calc(clamp(13px,min(16cqw,35cqh),48px) * var(--studio-font,1));font-weight:550;letter-spacing:-.04em;font-variant-numeric:tabular-nums}.widget-content small{color:#b0c1d0;font-weight:550}.widget-content>ha-icon{color:#9bcada}
    .nav-widget{background:linear-gradient(145deg,#ffffff0e,#ffffff03);font-weight:550;border:1px solid #ffffff12}.nav-widget:hover:not(:disabled){background:#ffffff14}.root:not(.editing) nav{background:#121c29e8;border-color:#ffffff13;gap:6px;padding:8px}.root:not(.editing) nav button{border:0;background:transparent;color:#a9bdcf;border-radius:12px;padding:9px 16px}.root:not(.editing) nav button.active{background:#a6d9e51c;color:#d4f4fa}
    .widget-ha-card,.widget-entities,.widget-chart{--ha-card-border-width:0px;--ha-card-background:transparent;--card-background-color:transparent}
    .widget-weather homestudio-studio-weather{flex:1;min-width:0}
    .root:not(.editing) .workspace{background:#101827}.root:not(.editing) .canvas{background-image:radial-gradient(ellipse at 30% 0%,#7890b00b,transparent 65%)}

    .hs-open-overview{position:absolute;top:12px;right:12px;z-index:12;min-height:40px;box-shadow:0 4px 18px #0002;background:#182835eb;border-color:#afdad433;border-radius:14px;padding:0 16px}
    .root button{border-radius:10px;transition:background .15s ease}
    .root :is(.active,.primary){background:#9fe2cf;color:#102d2a;border-color:#9fe2cf}
    .root button:focus-visible{outline:2px solid #a4ecda;outline-offset:2px}
    .root nav{background:#101b26;border-radius:14px;max-width:100%;overflow:auto;flex-wrap:nowrap}
    .root nav button{white-space:nowrap;min-height:40px}
    .root .control-card .add{gap:8px}
    .root .control-card button{min-height:40px}
    .root .control-card .add button.active{background:#214540;color:#a7efda;border-color:#427568}
    .root .control-card{gap:12px}
    .root .widget-settings{background:linear-gradient(135deg,#23374788,#19273688),var(--studio-card-color);border-radius:var(--studio-radius)}
    .root [hidden]{display:none!important}
  `};customElements.get("homestudio-dashboard-editor")||customElements.define("homestudio-dashboard-editor",To);var Xa=class extends To{_kioskOverride=null;get kioskActive(){return this._kioskOverride??(this._layout?.kiosk===true||new URLSearchParams(location.search).get("kiosk")==="1")}setKiosk(value){this._kioskOverride=value;this.requestUpdate()}_kioskKey=(ev)=>{if(ev.key==="Escape"&&this.kioskActive)this.setKiosk(false)};connectedCallback(){super.connectedCallback();window.addEventListener("keydown",this._kioskKey);this.syncKiosk()}disconnectedCallback(){window.removeEventListener("keydown",this._kioskKey);super.disconnectedCallback()}updated(changes){super.updated(changes);this.syncKiosk()}syncKiosk(){const on=this.kioskActive;Object.assign(this.style,{position:on?"fixed":"",inset:on?"0":"",zIndex:on?"2147483000":"",width:on?"100vw":"",height:on?"100dvh":"calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))",background:on?"var(--primary-background-color, #101827)":""})}render(){if(!this.canEdit&&this.hsUseOverview(this.page))return super.render();return f`${super.render()}<button title=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} aria-label=${this.kioskActive?"Kioskmodus verlassen":"Kioskmodus starten"} style="position:absolute;right:10px;bottom:10px;z-index:10000;width:36px;height:36px;border-radius:12px;background:#1a2939df;color:#fff;border:1px solid #71869b;cursor:pointer;display:grid;place-items:center" @click=${()=>this.setKiosk(!this.kioskActive)}><ha-icon icon=${this.kioskActive?"mdi:fullscreen-exit":"mdi:fullscreen"}></ha-icon></button>`}};customElements.get("homestudio-dashboard-panel")||customElements.define("homestudio-dashboard-panel",Xa);var Ja=class extends To{static getStubConfig(){return{type:"custom:homestudio-dashboard-card"}}setConfig(e){this.style.height=typeof e.height=="number"?Math.max(200,e.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)"}getCardSize(){return 12}};customElements.get("homestudio-dashboard-card")||customElements.define("homestudio-dashboard-card",Ja);var el=window;el.customCards??=[];el.customCards.some(o=>o.type==="homestudio-dashboard-card")||el.customCards.push({type:"homestudio-dashboard-card",name:"HomeStudio Dashboard",description:"Das in HomeStudio konfigurierte Dashboard anzeigen."});ml();sr();
function hsHeatEditorClass(){return class extends ne{
 static properties={hass:{attribute:false},plans:{attribute:false},buildings:{attribute:false},site:{attribute:false},saveNetwork:{attribute:false},openBuilding:{attribute:false},_draft:{state:true},_selected:{state:true},_pick:{state:true},_busy:{state:true},_message:{state:true},_zoom:{state:true},_pan:{state:true},_preview:{state:true},_height:{state:true},_portOptions:{state:true}};
 constructor(){super();this.plans=[];this.buildings=new Map;this._draft=null;this._selected="";this._pick="from";this._busy=false;this._message="";this._zoom=1;this._pan=[0,0];this._preview=false;this._height=.15;this._portOptions=[]}
 get main(){return this.buildings.get("main")}
 get pipes(){return this.main?.settings.homestudio_site_thermal??[]}
 get catalog(){return hsHeatCatalog(this.main,this.plans.filter(p=>p.id!=="main").map(p=>({...p,building:this.buildings.get(p.id)})))}
 get ready(){return !!this.main&&this.plans.filter(p=>p.id!=="main"&&p.site?.on).every(p=>this.buildings.has(p.id))}
 get editable(){return this.ready&&this.hass?.user?.is_admin&&!this.main?.settings.lock_plan&&!this._busy}
 name(id){return this.plans.find(p=>p.id===id)?.name??(id==="main"?"Hauptgebäude":id)}
 label(p){return this.name(p.ref.plan)+" · "+p.floorName+" · "+p.tankName+" / "+p.name+" · "+p.height+"% · "+p.localHeight.toFixed(2)+" m · "+p.angle+"°"}
 refKey(r){return r?hsHeatKey(r):""}
 patch(x){if(this._draft){if(Object.hasOwn(x,"waypoints"))this._routePristine=false;this._draft={...this._draft,...x}}}
 newPipe(role){this._routePristine=false;this._autoRoute=false;this._height=.15;this._message="";this._selected="";this._pick="from";this._draft={id:"sp_"+(globalThis.crypto?.randomUUID?.()??Math.random().toString(36).slice(2)),name:role==="return"?"Rücklauf":"Vorlauf",role,diameter:.032,entity:"",direction:"forward",attachments:[],from:null,to:null,waypoints:[]};this._portOptions=[];this._preview=false}
 get defaultWaypoints(){const d=this._draft;if(!d?.from||!d?.to)return null;const c=this.catalog;return hsHeatDefaultRoute(c.ports.find(p=>p.key===this.refKey(d.from)),c.ports.find(p=>p.key===this.refKey(d.to)))}
 applyDefaultRoute(ask=false){if(!this.editable)return;const pts=this.defaultWaypoints;if(!pts)return;if(ask&&this._draft.waypoints.length&&!confirm("Vorhandene Wegpunkte durch die Standardtrasse ersetzen?"))return;this.patch({waypoints:pts});this._routePristine=true;this._autoRoute=true;this._height=-.5;this._pick="waypoint";this._preview=false}
 choose(which,key){if(!this._draft||!this.editable)return;const port=this.catalog.ports.find(p=>p.key===key),regenerate=!this._selected&&(this._routePristine||!this._draft.waypoints.length);this.patch({[which]:port?.ref??null});this._pick=which==="from"?"to":"waypoint";this._portOptions=[];if(regenerate){if(this.defaultWaypoints)this.applyDefaultRoute();else if(this._routePristine){this.patch({waypoints:[]});this._autoRoute=false;this._height=.15}}}
 selectPipe(p){this._routePristine=false;this._autoRoute=false;this._height=p.points.slice(1,-1).some(q=>q.y===-.5)?-.5:.15;this._selected=p.id;this._draft={...p,from:p.points[0],to:p.points.at(-1),waypoints:p.points.slice(1,-1)};this._pick="waypoint";this._message=""}
 cancel(){this._routePristine=false;this._autoRoute=false;this._draft=null;this._selected="";this._message="";this._portOptions=[]}
 get draftPipe(){const d=this._draft;if(!d?.from||!d?.to)return null;return {id:d.id,name:d.name||"Heizungsrohr",role:d.role,diameter:d.diameter,entity:d.entity,direction:d.direction??"forward",attachments:d.attachments??[],points:[d.from,...d.waypoints,d.to]}}
 async save(){const p=this.draftPipe;if(!this.isConnected||!p||!this.editable||this.refKey(p.points[0])===this.refKey(p.points.at(-1))||!hsHeatResolve([p],this.catalog).length){this._message="Bitte zwei unterschiedliche, sichtbare Anschlüsse wählen.";return}const old=this.pipes;if(!this._selected&&old.length>=300){this._message="Maximal 300 Grundstücksleitungen.";return}const next=this._selected?old.map(x=>x.id===p.id?p:x):[...old,p];this._busy=true;try{await this.saveNetwork(next,old);this.cancel();this._message="Leitung gespeichert."}catch(err){this._message=String(err?.message??err)}finally{this._busy=false}}
 async deletePipe(p){if(!this.isConnected||!p?.id||!this.editable||!this.pipes.some(x=>x.id===p.id))return;this._busy=true;try{if(!confirm("Leitung löschen?")||!this.isConnected)return;const old=this.pipes;if(!old.some(x=>x.id===p.id))return;await this.saveNetwork(old.filter(x=>x.id!==p.id),old);this.cancel();this._message="Leitung gelöscht."}catch(err){this._message=String(err?.message??err)}finally{this._busy=false}}
 bounds(c){const pts=[...c.rooms.flatMap(r=>r.points),...c.ports.map(p=>p.point),...c.tanks,...hsHeatResolve(this.pipes,c).flatMap(p=>p.points),...(this._draft?.waypoints??[])];if(!pts.length)return [-10,-10,20,20];const minX=Math.min(...pts.map(p=>p.x)),maxX=Math.max(...pts.map(p=>p.x)),minZ=Math.min(...pts.map(p=>p.z)),maxZ=Math.max(...pts.map(p=>p.z));let w=Math.max(8,maxX-minX+8),h=Math.max(8,maxZ-minZ+8);return [(minX+maxX-w/this._zoom)/2+this._pan[0],(minZ+maxZ-h/this._zoom)/2+this._pan[1],w/this._zoom,h/this._zoom]}
 world(e){const svg=this.renderRoot.querySelector("svg.map");if(!svg)return null;const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=svg.getScreenCTM();return m?p.matrixTransform(m.inverse()):null}
 clickMap(e){if(!this._draft||!(this._pick==="waypoint"||this._pick==="to"&&this._draft.from)||!this.editable||this._draft.waypoints.length>=254||this._dragged)return;const p=this.world(e);if(p){const pt={x:Math.round(p.x*100)/100,y:this._height,z:Math.round(p.y*100)/100},d=this._draft,waypoints=[...d.waypoints];if((this._autoRoute||this._selected)&&d.from&&d.to){const c=this.catalog,from=c.ports.find(q=>q.key===this.refKey(d.from)),to=c.ports.find(q=>q.key===this.refKey(d.to));if(from&&to)waypoints.splice(hsHeatInsertIndex([from.point,...waypoints,to.point],pt),0,pt);else waypoints.push(pt)}else waypoints.push(pt);this.patch({waypoints})}}
 dragStart(e){if(e.button!==1&&!(e.button===0&&!this._draft))return;const p=this.world(e);if(!p)return;this._drag={x:e.clientX,y:e.clientY,pan:[...this._pan],scale:1/(this.renderRoot.querySelector("svg.map").getScreenCTM()?.a||1)};this._dragged=false;e.currentTarget.setPointerCapture(e.pointerId)}
 dragWaypoint(e,index){if(e.button!==0||!this.editable||!this._draft)return;e.stopPropagation();const svg=this.renderRoot.querySelector('svg.map'),p=this.world(e);if(!p)return;this._drag={waypoint:index,x:e.clientX,y:e.clientY,origin:p,point:{...this._draft.waypoints[index]},bounds:this.bounds(this.catalog)};this._dragged=false;svg.setPointerCapture(e.pointerId)}
 dragMove(e){if(!this._drag)return;const d=this._drag,dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>3)this._dragged=true;if(d.waypoint!==undefined){if(!this._dragged)return;const p=this.world(e);if(!p)return;const grid=e.altKey?.01:Math.max(.01,this.main?.settings.grid||.05);const snap=v=>Math.round(Math.round(v/grid)*grid*1000)/1000;this.patch({waypoints:this._draft.waypoints.map((q,j)=>j===d.waypoint?{...d.point,x:snap(d.point.x+p.x-d.origin.x),z:snap(d.point.z+p.y-d.origin.y)}:q)});return}this._pan=[d.pan[0]-dx*d.scale,d.pan[1]-dy*d.scale]}
 dragEnd(e){const d=this._drag;if(e?.type==='pointercancel'&&d?.waypoint!==undefined&&this._draft)this.patch({waypoints:this._draft.waypoints.map((q,j)=>j===d.waypoint?d.point:q)});this._drag=null;this.requestUpdate();setTimeout(()=>this._dragged=false,0)}
 pickPortAt(p,c,scale){if(!this._draft||!this.editable)return;const candidates=c.ports.filter(q=>Math.hypot(q.point.x-p.point.x,q.point.z-p.point.z)<=Math.max(.24,scale*.42));if(candidates.length>1){this._portOptions=candidates.map(q=>q.key);return}this.choose(this._pick==="from"?"from":"to",p.key)}
 attachmentPatch(id,patch){this.patch({attachments:(this._draft.attachments??[]).map(a=>a.id===id?{...a,...patch}:a)})}
 attachmentForm(d){return f`<h3>Sensoren & Pumpen am Rohr</h3><div class="tools">${["sensor","pump"].map(kind=>f`<button type="button" ?disabled=${(d.attachments??[]).length>=30} @click=${()=>this.patch({attachments:[...d.attachments??[],{id:"at_"+(globalThis.crypto?.randomUUID?.()??Math.random().toString(36).slice(2)),kind,name:kind==="pump"?"Pumpe":"Temperatur",entity:"",position:.5}]})}>＋ ${kind==="pump"?"Pumpe":"Sensor"}</button>`)}</div>${(d.attachments??[]).map(a=>f`<details open><summary>${a.name} · ${Math.round(a.position*100)} %</summary><label>Name<input maxlength="120" .value=${a.name} @change=${e=>this.attachmentPatch(a.id,{name:e.target.value})}></label><label>Entität<select .value=${a.entity} @change=${e=>this.attachmentPatch(a.id,{entity:e.target.value})}><option value="">Keine</option>${a.entity&&!this.hass?.states[a.entity]?f`<option value=${a.entity}>${a.entity}</option>`:y}${Object.keys(this.hass?.states??{}).filter(id=>a.kind==="pump"?/^(switch|binary_sensor|input_boolean|sensor|fan)\./.test(id):/^(sensor|input_number)\./.test(id)).sort().map(id=>f`<option value=${id} ?selected=${id===a.entity}>${this.hass.states[id]?.attributes.friendly_name??id} · ${id}</option>`)}</select></label><label>Position entlang des Rohrs · ${Math.round(a.position*100)} %<input type="range" min="0" max="100" step="1" .value=${String(a.position*100)} @input=${e=>this.attachmentPatch(a.id,{position:Number(e.target.value)/100})}></label>${a.kind==="pump"?f`<label>Leuchtfarbe<input type="color" .value=${a.color??"#ffa52f"} @change=${e=>this.attachmentPatch(a.id,{color:e.target.value})}></label>`:y}<button type="button" @click=${()=>this.patch({attachments:(d.attachments??[]).filter(x=>x.id!==a.id)})}>Entfernen</button></details>`)}<small>0 % = Startanschluss, 100 % = Ziel. Bei zugeordneten Pumpen aktiviert mindestens eine laufende Pumpe die Animation.</small>`}
 map(c){const b=this._drag?.bounds??this.bounds(c),scale=Math.max(.15,Math.min(1.3,Math.max(b[2],b[3])/85)),line=pts=>pts.map(p=>p.x+","+p.z).join(" "),resolved=hsHeatResolve(this.pipes,c),d=this._draft,from=c.ports.find(p=>p.key===this.refKey(d?.from)),to=c.ports.find(p=>p.key===this.refKey(d?.to)),draft=[...(from?[from.point]:[]),...(d?.waypoints??[]),...(to?[to.point]:[])];return f`<svg class="map" viewBox=${b.join(" ")} @click=${e=>this.clickMap(e)} @pointerdown=${e=>this.dragStart(e)} @pointermove=${e=>this.dragMove(e)} @pointerup=${e=>this.dragEnd(e)} @pointercancel=${e=>this.dragEnd(e)} @wheel=${e=>{e.preventDefault();this._zoom=Math.max(.4,Math.min(20,this._zoom*(e.deltaY<0?1.15:1/1.15)))}}>
 <defs><pattern id="heatgrid" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M 1 0 L 0 0 0 1" fill="none" stroke="#30455b" stroke-width=".025"/></pattern></defs>
 <rect x=${b[0]} y=${b[1]} width=${b[2]} height=${b[3]} fill="url(#heatgrid)"/>
 ${c.rooms.map(r=>st`<polygon points=${line(r.points)} fill=${r.plan==="main"?"#263e53":"#314854"} stroke="#7894a7" stroke-width=".07"><title>${this.name(r.plan)} · ${r.name}</title></polygon>`)}
 ${c.local.map(p=>st`<polyline points=${line(p.points)} fill="none" stroke=${hsHeatColor(p.role)} stroke-width=".11" opacity=".65"/>`)}
 ${resolved.map(p=>st`<polyline points=${line(p.points)} fill="none" stroke=${hsHeatColor(p.role)} stroke-width=${p.id===this._selected?.valueOf()?.toString()?.trim()?Math.max(.15,scale*.18):Math.max(.10,scale*.12)} stroke-linejoin="round" stroke-linecap="round" @click=${e=>{if(!this._draft){e.stopPropagation();this.selectPipe(this.pipes.find(x=>x.id===p.id))}}}><title>${p.name}</title></polyline>`)}
 ${draft.length>1?st`<polyline points=${line(draft)} fill="none" stroke="#ffd277" stroke-width=${Math.max(.12,scale*.16)} stroke-dasharray=".35 .18"/>`:y}
 ${c.tanks.map(t=>st`<g><circle cx=${t.x} cy=${t.z} r=${Math.max(t.diameter/2,scale*.42)} fill="#17344a" stroke="#9fe6f2" stroke-width=${scale*.08}/><text x=${t.x} y=${t.z-Math.max(t.diameter/2,scale*.42)-scale*.18} fill="#e1f3ff" font-size=${scale*.72} text-anchor="middle" paint-order="stroke" stroke="#101c29" stroke-width=${scale*.12}>${t.name} · ${this.name(t.plan)}</text></g>`)}
 ${c.ports.map(p=>st`<circle class="port" cx=${p.point.x} cy=${p.point.z} r=${Math.max(.12,scale*.20)} fill=${hsHeatColor(p.role)} stroke=${[from?.key,to?.key].includes(p.key)?"#ffdb78":"#edfaff"} stroke-width=${scale*.08} @pointerdown=${e=>e.stopPropagation()} @click=${e=>{e.stopPropagation();if(this._draft&&this.editable)this.pickPortAt(p,c,scale)}}><title>${this.label(p)}</title></circle>`)}
 ${[...resolved.filter(p=>p.id!==this._selected),...(d&&draft.length>1?[{...d,points:draft}]:[])].flatMap(p=>(p.attachments??[]).map(a=>{const q=hsPipeAt(p.points,a.position);return q?st`<g pointer-events="none"><circle cx=${q.x} cy=${q.z} r=${scale*.38} fill="#17344a" stroke=${a.kind==="pump"?"#77e4c4":"#e4f2ff"} stroke-width=${scale*.08}/><text x=${q.x} y=${q.z+scale*.12} font-size=${scale*.36} fill="#fff" text-anchor="middle">${a.kind==="pump"?"P":"T"}</text></g>`:y}))}
 ${d?.waypoints.map((p,j)=>st`<circle cx=${p.x} cy=${p.z} r=${Math.max(.15,scale*.22)} fill="#ffd277" stroke="#fff" stroke-width=${scale*.07} style="cursor:move" @pointerdown=${e=>this.dragWaypoint(e,j)} @click=${e=>e.stopPropagation()}><title>Wegpunkt ziehen</title></circle>`)}
 </svg>`}
 portSelect(c,which,label){const val=this.refKey(this._draft?.[which]);return f`<label>${label}<select .value=${val} @change=${e=>this.choose(which,e.target.value)}><option value="">Anschluss auswählen …</option>${val&&!c.ports.some(p=>p.key===val)?f`<option value=${val}>Nicht verfügbar / Gebäude ausgeblendet</option>`:y}${c.ports.map(p=>f`<option value=${p.key} ?selected=${p.key===val}>${this.label(p)}</option>`)}</select></label><button class=${this._pick===which?"active":""} @click=${()=>this._pick=which}>${label} im Plan wählen</button>`}
 render(){const c=this.catalog,d=this._draft,visible=new Set(hsHeatResolve(this.pipes,c).map(p=>p.id));return f`<div class="heat-root"><header><div><h2>Wärmestudio · Grundstück</h2><small>Ein Wärmenetz, mehrere Gebäude und Etagen.</small></div><div class="tools"><button @click=${()=>{this._zoom=1;this._pan=[0,0]}}>Einpassen</button><button @click=${()=>this._zoom=Math.min(20,this._zoom*1.25)}>＋</button><button @click=${()=>this._zoom=Math.max(.4,this._zoom/1.25)}>−</button><button class=${this._preview?"active":""} @click=${()=>this._preview=!this._preview}>${this._preview?"2D-Wärmenetz":"3D-Vorschau"}</button></div></header>
 ${!this.ready?f`<div class="notice">Gebäude werden geladen. Zum Speichern müssen alle platzierten Pläne verfügbar sein.</div>`:y}
 ${this._message?f`<div class="notice" role="status">${this._message}</div>`:y}
 <main><section class="canvas">${this._preview&&this.site?f`<hs3d-view3d .hass=${this.hass} .building=${this.site} .noSave=${true} .thermalMode=${"focus"} .floorId=${null} .roomId=${null} .hideRoof=${true} .showEnergy=${false} .roomLabels=${false} .floorThumbs=${false} .walkable=${false}></hs3d-view3d>`:this.map(c)}<footer><span class="red">● Vorlauf</span><span class="blue">● Rücklauf</span><span>Lokale Leitungen bleiben im Gebäude.</span></footer></section>
 <aside><h3>Gebäude & Speicher</h3>${this.plans.map(p=>f`<button class="building" ?disabled=${this._busy} @click=${()=>{if(!this._draft||confirm("Ungespeicherte Leitung verwerfen?"))this.openBuilding(p.id)}}><span><b>${p.name??p.id}</b><small>${p.id!=="main"&&!p.site?.on?"Nicht auf dem Grundstück":(this.buildings.get(p.id)?.floors??[]).reduce((sum,fl)=>sum+(fl.thermal?.tanks?.length??0),0)+" Speicher"}</small></span><span>Bearbeiten ›</span></button>`)}
 <h3>Grundstücksleitungen</h3><div class="tools"><button ?disabled=${!this.editable} class="red" @click=${()=>this.newPipe("supply")}>＋ Vorlauf</button><button ?disabled=${!this.editable} class="blue" @click=${()=>this.newPipe("return")}>＋ Rücklauf</button></div>
 ${this.pipes.map(p=>f`<div class="pipe-row"><button class=${p.id===this._selected?"active":""} @click=${()=>this.selectPipe(p)}><span style=${"color:"+hsHeatColor(p.role)}>━</span> ${p.name}<small>${visible.has(p.id)?"Verbunden": "Ausgeblendet / Anschluss fehlt"}</small></button><button ?disabled=${!this.editable} type="button" title="Leitung löschen" @click=${e=>{e.stopPropagation();this.deletePipe(p)}}>✕</button></div>`)}
 ${d?f`<div class="form"><h3>${this._selected?"Leitung bearbeiten":"Neue Leitung"}</h3><label>Name<input .value=${d.name} maxlength="120" @change=${e=>this.patch({name:e.target.value})}></label><label>Typ<select .value=${d.role} @change=${e=>this.patch({role:e.target.value})}><option value="supply">Vorlauf</option><option value="return">Rücklauf</option><option value="neutral">Neutral</option></select></label>${this.portSelect(c,"from","Start")}${this.portSelect(c,"to","Ziel")}${this._portOptions.length?f`<div class="form"><b>Mehrere Anschlüsse an dieser Stelle</b>${c.ports.filter(p=>this._portOptions.includes(p.key)).sort((a,b)=>b.localHeight-a.localHeight).map(p=>f`<button type="button" @click=${()=>this.choose(this._pick==="from"?"from":"to",p.key)} style=${"color:"+hsHeatColor(p.role)}>${this.label(p)}</button>`)}</div>`:y}
 <label>Flussrichtung<select .value=${d.direction??"forward"} @change=${e=>this.patch({direction:e.target.value})}><option value="forward">Start → Ziel</option><option value="reverse">Ziel → Start</option></select></label><label>Rohrdurchmesser (mm)<input type="number" min="10" max="200" .value=${String(Math.round(d.diameter*1000))} @change=${e=>{if(Number.isFinite(e.target.valueAsNumber))this.patch({diameter:Math.max(10,Math.min(200,e.target.valueAsNumber))/1000})}}></label><label>Durchfluss / Pumpenstatus<input list="heat-entities" .value=${d.entity} @change=${e=>this.patch({entity:e.target.value.trim()})}></label><datalist id="heat-entities">${Object.keys(this.hass?.states??{}).filter(x=>/^(sensor|switch|binary_sensor|input_boolean)\./.test(x)).map(x=>f`<option value=${x}></option>`)}</datalist>
 ${this.defaultWaypoints?f`<button ?disabled=${!this.editable} @click=${()=>this.applyDefaultRoute(true)}>Standardtrasse erzeugen</button><small>30 cm vom Anschluss weg · senkrecht auf −0,50 m (Grundstückshöhe) · gerade zum Ziel. Alle Punkte bleiben veränderbar.</small>`:y}<button class=${this._pick==="waypoint"?"active":""} @click=${()=>{this._pick="waypoint";this._preview=false}}>Wegpunkte im Plan setzen</button><label>Höhe neuer Wegpunkte (m, Grundstückskoordinate)<input type="number" step=".1" min="-1000" max="1000" .value=${String(this._height)} @change=${e=>{if(Number.isFinite(e.target.valueAsNumber))this._height=Math.max(-1000,Math.min(1000,e.target.valueAsNumber))}}></label>
 ${d.waypoints.map((p,i)=>f`<div class="waypoint"><small>Punkt ${i+1}</small><button aria-label=${"Punkt "+(i+1)+" entfernen"} ?disabled=${!this.editable} @click=${()=>this.patch({waypoints:d.waypoints.filter((_,j)=>j!==i)})}>✕</button><div class="waypoint-coords">${[["x","X (m)"],["z","Z (m)"],["y","Höhe Y (m)"]].map(([axis,label])=>f`<label>${label}<input type="number" step=".01" min="-1000" max="1000" ?disabled=${!this.editable} .value=${String(p[axis])} @change=${e=>{const v=e.target.valueAsNumber;if(Number.isFinite(v))this.patch({waypoints:this._draft.waypoints.map((q,j)=>j===i?{...q,[axis]:Math.max(-1000,Math.min(1000,v))}:q)})}}></label>`)}</div></div>`)}
 ${this.attachmentForm(d)}<div class="tools"><button class="primary" ?disabled=${!this.editable||!this.draftPipe} @click=${()=>this.save()}>${this._busy?"Speichert …":"Speichern"}</button><button @click=${()=>this.cancel()}>Abbrechen</button></div></div>`:f`<p>Speicher im jeweiligen Gebäude anlegen. Danach hier Vorlauf und Rücklauf zwischen ihren Anschlüssen zeichnen.</p>`}
 <p>Wird ein Gebäude vom Grundstück ausgeblendet, verschwinden seine Speicher und die daran angeschlossenen Grundstücksleitungen. Beim erneuten Einblenden bleiben die Verbindungen erhalten.</p></aside></main></div>`}
 static styles=se`:host{display:block;flex:1;min-height:0;min-width:0;color:#e5effa}*{box-sizing:border-box}.heat-root{height:100%;display:flex;flex-direction:column;background:#101b2a}header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px;background:#172537;border-bottom:1px solid #334b60;flex-wrap:wrap}h2,h3{margin:0 0 6px}h2{font-size:19px}h3{font-size:15px;color:#cce6ef}small,p{color:#99b2c7;font-size:12px}main{display:flex;flex:1;min-height:0;overflow:hidden}.canvas{flex:1;min-width:0;min-height:0;position:relative;display:flex;flex-direction:column;background:#101c29}.map{width:100%;height:100%;flex:1;min-height:0;touch-action:none;cursor:crosshair}.port{cursor:pointer}hs3d-view3d{flex:1;position:relative;min-height:0}footer{display:flex;gap:14px;flex-wrap:wrap;padding:9px;font-size:12px;background:#172537}aside{width:355px;max-width:45%;overflow:auto;background:#152235;border-left:1px solid #334b60;padding:14px;display:flex;flex-direction:column;gap:9px}button,input,select{font:inherit;background:#203449;color:#e4f0fb;border:1px solid #405b72;border-radius:8px;padding:8px;min-width:0}button{cursor:pointer}button:disabled{opacity:.5;cursor:default}.primary,.active{background:#27566a;border-color:#76dfec;color:#c7faff}.tools{display:flex;gap:6px;flex-wrap:wrap}.red{color:#ff826c}.blue{color:#75bdff}.building{display:flex;justify-content:space-between;align-items:center;text-align:left;gap:5px}.building small,.pipe-row small{display:block;margin-top:3px}.pipe-row{display:flex;gap:5px}.pipe-row button:first-child{flex:1;text-align:left}.form{display:flex;flex-direction:column;gap:8px;padding:10px;border:1px solid #3b586e;border-radius:12px;background:#182b3c}label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:#aac6d8}.notice{padding:9px 16px;background:#29455a}.waypoint{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px;padding:7px;border:1px solid #405b72;border-radius:8px}.waypoint-coords{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}.waypoint-coords input{width:100%;padding:5px}@media(max-width:750px){main{flex-direction:column;overflow:auto}.canvas{min-height:340px}aside{width:100%;max-width:none;overflow:visible}}`
}}
customElements.get('homestudio-heat-site')||customElements.define('homestudio-heat-site',hsHeatEditorClass());

// HomeStudio dashboard – the overview uses the same plan controller and renderer as the free canvas.
(function installStudioOverview({ LitElement, html, css, nothing, indexBuilding, weatherEntity, weatherNames }) {
  if (customElements.get("homestudio-overview")) return;
  const paths = {
    home: "M3 10 12 3l9 7v10H3z M9 20v-7h6v7",
    building: "M3 21h18M5 21V4l10-2v19M15 9h4v12M9 7h2m-2 4h2m-2 4h2",
    floor: "m2 8 10-5 10 5-10 5z M2 12l10 5 10-5M2 16l10 5 10-5",
    room: "M3 21V3h18v18h-6M3 21h6M11 3v8H3M16 11h5",
    device: "M8 15a7 7 0 1 1 8 0l-1 2H9zM9 20h6M11 22h2",
    heat: "M12 2c3 5-1 6 3 9l3-4c7 10-1 15-6 15S1 16 6 10c0 2 1 3 2 3C7 8 12 7 12 2z",
    search: "M17 10A7 7 0 1 1 3 10a7 7 0 0 1 14 0Zm-2 5 6 6",
    back: "m14 5-7 7 7 7",
    next: "m9 5 7 7-7 7",
    close: "m6 6 12 12M6 18 18 6",
    expand: "M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",
    shrink: "M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",
    fit: "M2 12h5m10 0h5M12 2v5m0 10v5M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 12h.01",
    plus: "M5 12h14M12 5v14",
    minus: "M5 12h14",
    top: "M3 5h18v14H3zM12 9v6M9 12h6",
    roof: "M2 14 12 4l10 10M5 12v7h14v-7M9 15h6",
    furniture: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 17v-5a2 2 0 1 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2m14-2v2",
    settings:
      "M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    reset: "M3 4v6h6M3 10a9 9 0 1 1 2 8",
    cloud: "M6 17a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7z",
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
    rain: "M6 16a4 4 0 0 1 0-8 6 6 0 0 1 12 1 3.5 3.5 0 0 1 0 7M9 15l-2 5m6-5-2 6m6-6-2 5",
    menu: "M3 6h18M3 12h18M3 18h18",
    mark: "M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z",
  };
  const icon = (id) =>
    html`<svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d=${paths[id]}></path>
    </svg>`;
  const clean = (v) =>
    String(v ?? "")
      .normalize("NFD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/ß/g, "ss")
      .replace(/ae/g, "a")
      .replace(/oe/g, "o")
      .replace(/ue/g, "u");
  const readable = (h, id) => {
    const state = id && h?.states?.[id];
    if (!state) return "";
    try {
      if (h.formatEntityState) return h.formatEntityState(state);
    } catch {}
    return (
      { on: "Ein", off: "Aus", unknown: "Unbekannt", unavailable: "Offline", open: "Offen", closed: "Zu" }[
        state.state
      ] ?? [state.state, state.attributes?.unit_of_measurement].filter(Boolean).join(" ")
    );
  };
  const center = (floor, site) => {
    let xMin = Infinity,
      xMax = -Infinity,
      zMin = Infinity,
      zMax = -Infinity;
    for (const room of floor.rooms)
      for (const [x, z] of room.points) {
        xMin = Math.min(xMin, x);
        xMax = Math.max(xMax, x);
        zMin = Math.min(zMin, z);
        zMax = Math.max(zMax, z);
      }
    if (!Number.isFinite(xMin)) return null;
    const x = (xMin + xMax) / 2,
      z = (zMin + zMax) / 2,
      angle = ((site?.rot ?? 0) * Math.PI) / 180;
    return {
      x: x * Math.cos(angle) - z * Math.sin(angle) + (site?.x ?? 0),
      z: x * Math.sin(angle) + z * Math.cos(angle) + (site?.y ?? 0),
      y: floor.elevation + floor.height + 1,
    };
  };
  function heatItems(pipe, points, base) {
    const valid = points.filter((p) => p && Number.isFinite(p.x) && Number.isFinite(p.z));
    if (!valid.length) return [];
    const at = (fraction) => hsPipeAt(valid, fraction);
    const name = pipe.name || { supply: "Vorlauf", return: "Rücklauf" }[pipe.role] || "Leitung";
    return [
      { ...base, ...at(0.5), name, entity: pipe.entity },
      ...(pipe.attachments ?? []).map((part) => ({
        ...base,
        ...at(Number.isFinite(part.position) ? part.position : 0.5),
        entity: part.entity,
        name: part.name || part.kind || "Sensor",
        where: [name, base.where].join(" · "),
      })),
    ];
  }
  function catalogue(card, hass) {
    if (!card?.data.building) return [];
    const { data, watch } = card,
      all = watch.all(data),
      items = [];
    const locked = card.roomsLocked || !!card._config.floor;
    const site = card.isSite && !locked;
    const entries = site
      ? data.plans.filter((p) => p.id === "main" || p.site?.on)
      : [data.plans.find((p) => p.id === data.planId) ?? { id: data.planId }];
    for (const entry of entries) {
      const model = site ? all.get(entry.id) : card.hsShownPlan();
      if (!model) continue;
      const floors = model.floors.filter(
        (f) =>
          (!card._config.floor || f.id === card._config.floor) &&
          f.rooms.some((r) => card.allowed(r.id) && r.points.length >= 3),
      );
      if (!floors.length) continue;
      const planId = site ? entry.id : null,
        planName = card.isSite && locked ? "Grundstück" : entry.name || "Mein Zuhause";
      const base = { planId, planName };
      const children = indexBuilding(hass, { ...model, floors }).filter(
        (a) => !card.roomsLocked || (a.roomId && card.allowed(a.roomId)),
      );
      const rooms = children.filter((i) => i.kind === "room");
      const count = (n) => (n === 1 ? "1 Raum" : n + " Räume");
      const first = floors.find((f) => f.elevation >= 0) ?? floors[0];
      items.push({
        ...base,
        kind: "building",
        name: planName,
        where: (floors.length === 1 ? "1 Etage" : floors.length + " Etagen") + " · " + count(rooms.length),
        anchor: center(first, entry.id === "main" ? null : entry.site),
      });
      for (const floor of floors) {
        const where = [planName, floor.name].filter(Boolean).join(" · "),
          floorId = floor.id;
        items.push({
          ...base,
          floorId,
          kind: "floor",
          name: floor.name || "Etage",
          where: planName + " · " + count(rooms.filter((r) => r.floorId === floorId).length),
        });
        if (card.roomsLocked) continue;
        const heat = { ...base, floorId, kind: "heat", where };
        const ports = new Map(
          hsHeatCatalog({ floors: [floor] }, []).ports.map((p) => [
            p.ref.tank + ":" + p.ref.port,
            { ...p.point, y: p.localHeight },
          ]),
        );
        for (const tank of floor.thermal?.tanks ?? []) {
          items.push({
            ...heat,
            name: tank.name || "Speicher",
            x: tank.x,
            z: tank.z,
            y: (tank.y ?? 0) + (tank.height ?? 1.6) / 2,
            entity: tank.top || tank.middle || tank.bottom,
            refs: [tank.top, tank.middle, tank.bottom].filter(Boolean),
          });
        }
        for (const pipe of floor.thermal?.pipes ?? [])
          items.push(
            ...heatItems(
              pipe,
              (pipe.points ?? []).map((p) => ports.get(p.port) ?? p),
              heat,
            ),
          );
      }
      for (const a of children) items.push({ ...base, ...a, where: [planName, a.where].filter(Boolean).join(" · ") });
    }
    if (site)
      for (const pipe of watch.site(data)?.siteThermalPipes ?? [])
        items.push(...heatItems(pipe, pipe.points, { kind: "heat", where: "Grundstück", world: true, planId: null }));
    return items;
  }
  const groups = { building: "Gebäude", room: "Räume", device: "Geräte", heat: "Wärme" };
  class HomeOverview extends LitElement {
    static properties = {
      hostPanel: { attribute: false },
      pageData: { attribute: false },
      hass: { attribute: false },
      tick: { attribute: false },
      overrides: { attribute: false },
      kiosk: { attribute: false },
      query: { state: true },
      group: { state: true },
      popup: { state: true },
      drawer: { state: true },
      selection: { state: true },
      targets: { state: true },
      notice: { state: true },
    };
    constructor() {
      super();
      this.query = "";
      this.group = "building";
      this.popup = "";
      this.drawer = false;
      this.selection = null;
      this.targets = [];
      this.notice = "";
      this.seq = 0;
    }
    get widget() {
      return this.pageData.widgets.find((w) => w.kind === "building");
    }
    get effective() {
      return this.hostPanel.effectiveWidget(this.widget);
    }
    get card() {
      return this.renderRoot.querySelector("homestudio-studio-building")?.shadowRoot?.querySelector("homestudio-card");
    }
    connectedCallback() {
      super.connectedCallback();
      window.addEventListener("keydown", this.quickSearch);
    }
    disconnectedCallback() {
      window.removeEventListener("keydown", this.quickSearch);
      super.disconnectedCallback();
      this.release();
    }
    quickSearch = (e) => {
      if (
        e.defaultPrevented ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.key !== "/" ||
        !this.offsetWidth ||
        this.hostPanel?.editing ||
        this.hostPanel?.localName !== "homestudio-dashboard-panel"
      )
        return;
      if (e.composedPath().some((el) => el.isContentEditable || ["textarea", "select", "input"].includes(el.localName)))
        return;
      e.preventDefault();
      this.openSearch();
    };
    release() {
      this.tapCard?.removeEventListener("room-tap", this.tapRoom, true);
      this.tapCard = null;
      this.seq++;
      clearTimeout(this.retry);
      if (this.viewer?.studioProject === this.project) this.viewer.studioProject = null;
      this.viewer = null;
      this.modelKey = null;
    }
    willUpdate(changed) {
      if (changed.has("pageData")) {
        const key = JSON.stringify([
          this.pageData.id,
          this.widget.id,
          this.widget.planId,
          this.widget.floorId,
          this.widget.roomIds,
        ]);
        if (this.pageKey !== key) {
          this.pageKey = key;
          this.release();
          this.query = "";
          this.popup = "";
          this.drawer = false;
          this.selection = null;
          this.targets = [];
          this.group = "building";
          this.notice = "";
        }
      }
    }
    sync = (event) => {
      const card = event.detail;
      if (card !== this.card || !card._config?.studio_overview) return;
      if (this.tapCard !== card) {
        this.tapCard?.removeEventListener("room-tap", this.tapRoom, true);
        this.tapCard = card;
        card.addEventListener("room-tap", this.tapRoom, true);
      }
      const key = [
        card,
        card.data.building,
        card.data.plans,
        card.watch.others,
        card._config.floor,
        card._config.rooms,
        this.hass?.entities,
      ];
      if (!this.modelKey || key.some((v, i) => v !== this.modelKey[i])) {
        this.modelKey = key;
        this.targets = catalogue(card, this.hass);
        if (this.selection)
          this.selection =
            this.targets.find(
              (a) =>
                a.planId === this.selection.planId &&
                a.kind === this.selection.kind &&
                a.floorId === this.selection.floorId &&
                a.name === this.selection.name &&
                a.entity === this.selection.entity,
            ) ?? null;
        if (card.hsPlan && !this.targets.some((i) => i.planId === card.hsPlan)) {
          card.returnHome();
          return;
        }
      }
      const scope = [card.hsPlan, card.currentFloor(), card._roomId].join("|");
      if (scope !== this.scope) {
        this.scope = scope;
        if (
          this.selection &&
          ((card._roomId && card._roomId !== this.selection.roomId) ||
            (this.selection.floorId && this.selection.floorId !== card.currentFloor()) ||
            (this.selection.kind === "room" && this.selection.roomId !== card._roomId))
        )
          this.selection = null;
        this.requestUpdate();
      }
      this.attach();
    };
    attach = (tries = 0) => {
      if (!this.isConnected) return;
      const v = this.card?.view3d()?.viewer;
      clearTimeout(this.retry);
      if (!v) {
        if (tries < 60) this.retry = setTimeout(() => this.attach(tries + 1), 120);
        return;
      }
      if (this.viewer === v) return;
      if (this.viewer) this.viewer.studioProject = null;
      this.viewer = v;
      v.studioProject = this.project;
      if (!this.selection && this.card.isSite && !this.card._config.start_view) v.fit(0, true);
      v.placeGround();
      v.invalidate();
      this.requestUpdate();
    };
    updated() {
      this.project();
    }
    project = () => {
      const v = this.viewer,
        layer = this.renderRoot.querySelector(".pins");
      if (!v || !layer || !this.anchors?.length) return;
      const width = layer.clientWidth,
        height = layer.clientHeight,
        placed = [];
      const vector = v.controls.view.target.clone();
      for (const [index, button] of Array.from(layer.children).entries()) {
        const a = this.anchors[index]?.anchor;
        if (!a) {
          button.hidden = true;
          continue;
        }
        const p = vector.set(a.x, a.y, a.z).project(v.camera),
          x = ((p.x + 1) * width) / 2,
          y = ((1 - p.y) * height) / 2;
        const w = button.offsetWidth || Number(button.dataset.width) || 112;
        const hide =
          p.z > 1 ||
          p.z < -1 ||
          x < w / 2 ||
          x > width - w / 2 ||
          y < (height < 330 ? 95 : 120) ||
          y > height - 75 ||
          placed.some((b) => Math.abs(x - b.x) < (w + b.w) / 2 + 8 && Math.abs(y - b.y) < 48);
        if (!button.hidden && button.dataset.width !== String(w)) button.dataset.width = String(w);
        if (button.hidden !== hide) button.hidden = hide;
        if (!hide) {
          placed.push({ x, y, w });
          const pos = "translate(" + Math.round(x) + "px," + Math.round(y) + "px) translate(-50%,-100%)";
          if (button.style.transform !== pos) button.style.transform = pos;
        }
      }
    };
    reset = () => {
      this.seq++;
      this.selection = null;
      this.group = "building";
      this.query = "";
      this.popup = "";
      this.drawer = false;
      this.notice = "";
    };
    home() {
      this.reset();
      this.card?.returnHome();
    }
    change(patch) {
      this.hostPanel.updateView(this.widget, patch);
    }
    tapRoom = (event) => {
      const detail = event.detail;
      if (
        !detail?.roomId ||
        this.card?.roomsLocked ||
        this.card?._config?.floor ||
        this.card?._roomId === detail.roomId
      )
        return;
      const item = this.targets.find(
        (a) =>
          a.kind === "room" &&
          (this.card.isSite && !this.card.hsPlan
            ? (a.planId === "main" ? a.roomId : a.planId + ":" + a.roomId) === detail.roomId
            : a.planId === (this.card.hsPlan ?? null) &&
              a.roomId === detail.roomId &&
              (!detail.floorId || a.floorId === detail.floorId)),
      );
      if (item) {
        event.stopPropagation();
        this.go(item);
      }
    };
    async go(item) {
      if (!item || !this.card) return;
      const card = this.card,
        ticket = ++this.seq;
      this.roofAuto = true;
      this.selection = item;
      this.popup = "";
      this.drawer = false;
      this.query = "";
      this.notice = "";
      this.group = item.kind === "building" || item.kind === "floor" ? "room" : item.kind;
      const list = this.renderRoot.querySelector(".results");
      if (list) list.scrollTop = 0;
      if (item.kind === "heat" && this.effective.view?.thermal_mode === "off")
        this.change({ view: { thermal_mode: "normal" } });
      card.touch();
      card.hsPlan = item.planId ?? null;
      card._floorId = item.floorId ?? card._config.floor ?? null;
      card._roomId = item.kind === "room" ? item.roomId : null;
      card.roomApplied = true;
      card.requestUpdate();
      await this.hostPanel.updateComplete;
      await this.updateComplete;
      await this.renderRoot.querySelector("homestudio-studio-building")?.updateComplete;
      await card.updateComplete;
      const view = card.view3d();
      await view?.updateComplete;
      for (let i = 0; i < 65 && this.isConnected && this.seq === ticket; i++) {
        const viewer = view?.viewer;
        if (viewer && (!item.floorId || viewer.floorMap.has(item.floorId))) {
          if (item.world) {
            const target = viewer.controls.view.target.clone().set(item.x, item.y, item.z);
            viewer.controls.flyTo({ target, radius: 10, phi: 0.58 }, 650);
            viewer.invalidate();
          } else if (item.kind === "device" || item.kind === "heat") {
            viewer.focus(item.floorId, item.x, item.z, item.y ?? 0, item.entity || null, {
              radius: item.kind === "heat" ? 5 : 4.4,
              phi: 0.68,
            });
          } else if (item.kind === "room") {
            const room = viewer.floorMap.get(item.floorId)?.floor.rooms.find((r) => r.id === item.roomId);
            const span = room ? Math.max(...room.points.map(([x, z]) => Math.hypot(x - item.x, z - item.z))) : 3;
            viewer.focus(item.floorId, item.x, item.z, 0.35, null, { radius: Math.max(4.6, span * 2.1), phi: 0.4 });
          } else viewer.fit(650, true);
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 80));
      }
      if (this.seq === ticket) this.notice = "Die 3D-Ansicht ist noch nicht bereit. Bitte erneut auswählen.";
    }
    camera(action) {
      const v = this.viewer;
      if (!v) return;
      this.card.touch();
      const cur = v.controls.view;
      if (action === "fit") {
        v.fit(550, true);
        return;
      }
      if (action === "top") v.controls.flyTo({ phi: cur.phi < 0.2 ? 0.88 : 0.06 }, 450, true);
      else
        v.controls.flyTo(
          { radius: Math.min(v.controls.maxRadius, Math.max(1, cur.radius * (action === "plus" ? 0.75 : 1.33))) },
          300,
          true,
        );
      v.invalidate();
    }

    button(id, label, fn, active = null, show = false) {
      return html`<button
        class=${show ? "named" : "tool"}
        aria-label=${label}
        title=${label}
        aria-pressed=${active === null ? nothing : String(active)}
        @click=${fn}
      >
        ${icon(id)}${show ? html`<span>${label}</span>` : nothing}
      </button>`;
    }
    weather() {
      const widget = this.pageData.widgets.find((w) => w.kind === "weather");
      if (!widget) return nothing;
      const state = this.hass?.states?.[widget.entityId || weatherEntity(this.hass)];
      const value = state?.attributes?.temperature,
        condition = state?.state;
      const symbol = /rain|pour|hail|lightning/.test(condition) ? "rain" : condition === "sunny" ? "sun" : "cloud";
      return html`<button
        class="weather"
        aria-label="Wettervorhersage"
        aria-expanded=${this.popup === "weather"}
        @click=${() => this.toggle("weather")}
      >
        ${icon(symbol)}<b
          >${Number.isFinite(value) ? Math.round(value) + (state.attributes.temperature_unit || "°") : "–"}</b
        ><span>${weatherNames[condition]?.[1] ?? "Wetter"}</span>
      </button>`;
    }
    toggle(kind) {
      this.drawer = false;
      this.popup = this.popup === kind ? "" : kind;
    }
    filters() {
      const plan = this.card?.hsPlan;
      const scope = this.targets.filter((a) => !plan || a.planId === plan);
      const words = clean(this.query).trim().split(/\s+/).filter(Boolean);
      if (words.length) {
        return this.targets
          .filter((a) => {
            const ids = a.refs ?? [a.entity];
            const text = clean(
              [
                a.name,
                ...ids,
                ...ids.map((id) => this.hass?.states?.[id]?.attributes?.friendly_name),
                a.where,
                groups[a.kind],
              ].join(" "),
            );
            return words.every((w) => text.includes(w));
          })
          .sort((a, b) => Number(clean(b.name).startsWith(words[0])) - Number(clean(a.name).startsWith(words[0])));
      }
      if (this.group === "building") return this.targets.filter((i) => i.kind === "building");
      const level = this.card?.currentFloor();
      if (level && this.floors.length > 1 && this.group === "room")
        return scope.filter((i) => i.kind === this.group && i.floorId === level);
      return scope.filter((i) => i.kind === this.group);
    }
    row(item) {
      const value = readable(this.hass, item.entity),
        on = this.selection === item;
      return html`<button
        class="result"
        data-kind=${item.kind}
        aria-current=${on ? "true" : nothing}
        @click=${() => this.go(item)}
      >
        <span class="glyph">${icon(item.kind)}</span
        ><span class="info"><b>${item.name}</b><small>${item.where}</small></span>
        ${value ? html`<span class="value">${value}</span>` : icon("next")}
      </button>`;
    }
    get activePlan() {
      return this.targets.find((a) => a.kind === "building" && a.planId === (this.card?.hsPlan ?? null));
    }
    get floors() {
      return this.targets.filter((a) => a.kind === "floor" && a.planId === (this.card?.hsPlan ?? null));
    }
    selectGroup(group) {
      this.query = "";
      this.group = group;
      const list = this.renderRoot.querySelector(".results");
      if (list) list.scrollTop = 0;
    }
    sidebar() {
      const results = this.filters(),
        search = !!this.query.trim(),
        floors = this.floors;
      const buildings = this.targets.filter((i) => i.kind === "building");
      const level = floors.find((f) => f.floorId === this.card?.currentFloor());
      const allRooms = this.targets.filter((i) => i.kind === "room");
      const choices = Object.keys(groups).filter(
        (k) => k === "building" || k === "room" || this.targets.some((i) => i.kind === k),
      );
      const summary = this.targets.filter((i) => i.kind === "heat" && readable(this.hass, i.entity));
      const recent = this.targets.filter((i) => i.kind === "device" && this.hass?.states?.[i.entity]?.state === "on");
      const quick = summary.length ? summary : recent;
      const heading = search
        ? "Treffer"
        : this.group === "building"
          ? "Gebäude"
          : (this.activePlan?.name ?? "Alle Gebäude");
      return html`<aside class=${this.drawer ? "open" : ""} aria-label="Ziele">
        <div class="mobileHead">
          <b>Direkt zum Ziel</b>${this.button("close", "Suche schließen", () => (this.drawer = false))}
        </div>
        <label class="search"
          >${icon("search")}<input
            type="search"
            aria-label="Gebäude, Räume oder Geräte suchen"
            placeholder="Raum, Gerät oder Speicher"
            .value=${this.query}
            @input=${(e) => {
              this.query = e.target.value;
              this.renderRoot.querySelector(".results").scrollTop = 0;
            }}
            @keydown=${(e) => {
              if (e.key === "Enter" && this.query.trim()) this.go(this.filters()[0]);
            }}
          />
          ${this.query ? this.button("close", "Suche leeren", () => (this.query = "")) : html`<kbd>/</kbd>`}</label
        >
        <div class="groups">
          ${choices.map((k) => html`<button data-group=${k} aria-pressed=${!search && this.group === k} @click=${() => this.selectGroup(k)}>${icon(k)}${groups[k]}</button>`)}
        </div>
        <section class="results">
          ${!search && this.group === "room" && floors.length > 1 ? html`<div class="floors">${floors.map((f) => html`<button aria-pressed=${level === f} @click=${() => (level === f ? this.go(this.activePlan) : this.go(f))}>${icon("floor")}${f.name}</button>`)}</div>` : nothing}
          <h3 aria-live="polite">${heading} <span>${results.length}</span></h3>
          ${results.length ? results.map((i) => this.row(i)) : html`<p>${this.card?.data?.error || (!this.card?.data?.building ? "Plan wird geladen …" : search ? "Kein Treffer. Versuche einen Raum- oder Gerätenamen." : "Keine passenden Objekte in dieser Ansicht.")}</p>`}
          ${
            !search && this.group === "building" && buildings.length === 1 && floors.length > 1
              ? html`<h3>Etagen</h3>
                  ${floors.map((f) => this.row(f))}`
              : nothing
          }
          ${
            !search && this.group === "building" && quick.length
              ? html`<h3>
                    ${summary.length ? "Wärme" : "Gerade aktiv"}
                    <button @click=${() => this.selectGroup(summary.length ? "heat" : "device")}>Alle anzeigen</button>
                  </h3>
                  ${quick.slice(0, 3).map((a) => this.row(a))}`
              : nothing
          }
          ${
            !search && this.group === "building" && !quick.length && allRooms.length
              ? html`<h3>Räume <button @click=${() => this.selectGroup("room")}>Alle anzeigen</button></h3>
                  ${allRooms.slice(0, 3).map((a) => this.row(a))}`
              : nothing
          }
        </section>
        <button class="free" @click=${() => this.hostPanel.hsToggleOverview(this.pageData, false)}>
          ${icon("grid")}Freies Layout${icon("next")}
        </button>
      </aside>`;
    }
    inspector() {
      const settings = this.popup === "settings",
        current = this.effective,
        opts = current.view ?? {};
      const prefs = [
        ["room_names", "Raumnamen", true],
        ["weather", "Wetter im Modell", true],
        ["surroundings", "Umgebung", false],
        ["explode", "Etagen auseinanderziehen", false],
      ];
      const close = () => (this.popup = "");
      return html`<div class="shade" @click=${close}></div>
        <section class=${"panel " + this.popup} role="dialog" aria-label=${settings ? "Ansicht" : "Wettervorhersage"}>
          <div class="panelHead">
            <strong>${settings ? "Ansicht" : "Wettervorhersage"}</strong>${this.button("close", "Schließen", close)}
          </div>
          ${
            settings
              ? html`<label class="style"
                    >3D-Stil<select @change=${(e) => this.change({ view: { theme: e.target.value } })}>
                      ${this.hostPanel.themeOptions(current).map(([id, label]) => html`<option value=${id} ?selected=${id === (opts.theme ?? "studio_dusk")}>${label}</option>`)}
                    </select></label
                  >
                  <div class="prefs">
                    ${prefs.map(([k, label, def]) => html`<button role="switch" aria-checked=${opts[k] ?? def} @click=${() => this.change({ view: { [k]: !(opts[k] ?? def) } })}>${label}<i></i></button>`)}
                    <button
                      role="switch"
                      aria-checked=${opts.thermal_mode !== "off"}
                      @click=${() => this.change({ view: { thermal_mode: opts.thermal_mode === "off" ? "normal" : "off" } })}
                    >
                      Wärme sichtbar<i></i>
                    </button>
                  </div>
                  <button
                    class="free"
                    @click=${() => {
                      const o = { ...this.hostPanel._overrides };
                      delete o[this.widget.id];
                      this.hostPanel._overrides = o;
                      this.home();
                    }}
                  >
                    ${icon("reset")}Standard wiederherstellen
                  </button>`
              : html`<homestudio-studio-weather
                  .hass=${this.hass}
                  .widget=${this.pageData.widgets.find((w) => w.kind === "weather")}
                ></homestudio-studio-weather>`
          }
        </section>`;
    }
    openSearch() {
      this.drawer = true;
      this.popup = "";
      if (matchMedia("(pointer:coarse)").matches) return;
      this.updateComplete.then(() => this.renderRoot.querySelector("input")?.focus());
    }
    key(e) {
      if (e.key === "Escape" && (this.drawer || this.popup || this.query)) {
        e.stopPropagation();
        if (this.popup) this.popup = "";
        else if (this.query) this.query = "";
        else this.drawer = false;
      }
    }
    render() {
      const active = this.effective,
        opts = active.view ?? {},
        item = this.selection;
      const inRoom = this.card?._roomId && opts.room_panel !== false;
      const interior = this.roofAuto && item && item.kind !== "building" && !item.world;
      const model = {
        ...active,
        showRoof: interior ? false : active.showRoof,
        view: { studio_transparent: true, surroundings: false, ...opts, studio_overview: true },
      };
      const time = new Date(this.tick),
        clock = this.pageData.widgets.some((w) => w.kind === "clock"),
        site = active.planId === "site";
      const plan = this.activePlan,
        level = this.floors.find((f) => f.floorId === this.card?.currentFloor());
      const title = site ? "Grundstück" : plan?.name || "Mein Zuhause";
      const building = site && plan?.planId ? plan : null;
      const focused = item && (item.kind === "device" || item.kind === "heat");
      const heat = opts.thermal_mode === "focus";
      const places = this.targets.filter((t) => t.kind === "building" && t.planId && t.anchor);
      this.anchors =
        site && !building && !this.card?._roomId && !this.card?._floorId && !focused && places.length > 1 ? places : [];
      const pin = focused && !item.world && this.viewer?.floorMap.get(item.floorId);
      if (pin)
        this.anchors = [
          { ...item, anchor: { x: item.x, y: item.y + pin.floor.elevation + pin.ty + 0.35, z: item.z }, focus: true },
        ];
      const queryLabel = this.query.trim() || "Raum oder Gerät suchen";
      return html`<div class="shell" tabindex="-1" @keydown=${this.key}>
        <header>
          <div class="identity">
            <span class="logo">${icon("home")}</span>
            <div><small>HomeStudio</small><strong>${this.pageData.title || "Übersicht"}</strong></div>
          </div>
          <div class="context">
            ${this.weather()}
            ${clock ? html`<div class="clock"><b>${time.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}</b><span>${time.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "short" })}</span></div>` : nothing}
            ${this.hostPanel.setKiosk ? this.button(this.kiosk ? "shrink" : "expand", this.kiosk ? "Kiosk beenden" : "Kioskmodus", () => this.hostPanel.setKiosk(!this.kiosk)) : nothing}
          </div>
        </header>
        <button class="mobileSearch" @click=${() => this.openSearch()}>
          ${icon("search")}${queryLabel}${icon("menu")}
        </button>
        ${this.drawer ? html`<div class="scrim" @click=${() => (this.drawer = false)}></div>` : nothing}
        ${this.sidebar()}
        <main>
          <div class="stage">
            <div class="crumbs" ?hidden=${!!inRoom}>
              <button @click=${this.home} title="Zur Gesamtansicht">${icon("home")}${title}</button>
              ${building ? html`${icon("next")}<button @click=${() => this.go(building)}>${building.name}</button>` : nothing}
              ${level && this.floors.length > 1 ? html`${icon("next")}<button @click=${() => this.go(level)}>${level.name}</button>` : nothing}
            </div>
            <homestudio-studio-building
              .hass=${this.hass}
              .widget=${model}
              @studio-model=${this.sync}
              @studio-home=${this.reset}
            ></homestudio-studio-building>
            <div class="pins">
              ${this.anchors.map((a) => html`<button class=${a.focus ? "pin selected" : "pin"} @click=${() => this.go(a)}>${icon(a.focus ? "mark" : "building")}<span>${a.name}</span></button>`)}
            </div>
            <div class="camera" ?hidden=${!!inRoom}>
              ${this.button("plus", "Vergrößern", () => this.camera("plus"))}${this.button("minus", "Verkleinern", () => this.camera("minus"))}
              ${this.button("top", "Draufsicht wechseln", () => this.camera("top"))}${this.button("fit", "Ansicht einpassen", () => this.camera("fit"))}
            </div>
            ${this.notice ? html`<span class="notice" role="status">${this.notice}</span>` : nothing}
            ${
              focused
                ? html`<div class="focusDetail" role="status">
                    ${icon(item.kind)}
                    <div class="info"><b>${item.name}</b><small>${item.where}</small></div>
                    <span class="reading"
                      >${(item.refs?.length ? item.refs : [item.entity])
                        .map((id) => readable(this.hass, id))
                        .filter(Boolean)
                        .join(" · ")}</span
                    >${this.button("close", "Fokus schließen", () => (level ? this.go(level) : this.home()))}
                  </div>`
                : nothing
            }
          </div>
          <footer>
            ${this.button("reset", "Übersicht", this.home, null, true)}
            <div class="dock">
              ${this.button(
                "roof",
                "Dach",
                () => {
                  this.roofAuto = false;
                  this.change({ showRoof: model.showRoof === false });
                },
                model.showRoof !== false,
                true,
              )}
              ${this.button("furniture", "Möbel", () => this.change({ showFurniture: active.showFurniture === false }), active.showFurniture !== false, true)}
              ${this.button("heat", "Wärme", () => this.change({ view: { thermal_mode: heat ? "normal" : "focus" } }), heat, true)}
            </div>
            ${this.button("settings", "Ansicht", () => this.toggle("settings"), this.popup === "settings", true)}
          </footer>
        </main>
        ${this.popup ? this.inspector() : nothing}
      </div>`;
    }

    static styles = css`
      :host {
        display: block;
        height: 100%;
        width: 100%;
        container: studio / size;
        color: #f2f6fa;
        --fg: #f2f6fa;
        --soft: #a3b5c5;
        --accent: #a1ebd5;
        --line: #c9eaff18;
        --panel: #192631;
        --selected: #24423f;
        font: 400 14px/1.4 var(--primary-font-family, system-ui, sans-serif);
        font-variant-numeric: tabular-nums;
        color-scheme: dark;
      }
      * {
        box-sizing: border-box;
      }
      [hidden],
      .mobileHead,
      .mobileSearch,
      .scrim {
        display: none !important;
      }
      svg {
        width: 20px;
        height: 20px;
        flex: none;
      }
      button,
      input,
      select {
        border: 0;
        color: inherit;
        font: inherit;
        background: transparent;
        min-width: 0;
      }
      button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        touch-action: manipulation;
        min-height: 44px;
        border-radius: 12px;
        font-weight: 500;
        transition:
          background 0.14s,
          color 0.14s;
        padding: 0 12px;
      }
      button:hover {
        background: #ffffff0c;
        color: white;
      }
      button[aria-pressed="true"],
      button[aria-current="true"] {
        background: var(--selected);
        color: var(--accent);
      }
      button:focus-visible,
      input:focus-visible,
      select:focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: -2px;
      }
      .shell {
        width: 100%;
        height: 100%;
        display: grid;
        grid-template-columns: clamp(290px, 23cqw, 354px) minmax(0, 1fr);
        grid-template-rows: 74px minmax(0, 1fr);
        gap: 14px 20px;
        padding: 0 24px 22px;
        background: linear-gradient(125deg, #121f2b, #0d1722 64%);
        isolation: isolate;
        overflow: hidden;
      }
      header,
      .identity,
      .context,
      .clock,
      .weather,
      footer,
      .groups,
      .floors,
      .dock,
      .style,
      .panelHead,
      .search,
      .crumbs,
      .focusDetail {
        display: flex;
        align-items: center;
      }
      header {
        grid-column: 1/-1;
        justify-content: space-between;
        gap: 10px;
        border-bottom: 1px solid var(--line);
      }
      .identity {
        gap: 12px;
        min-width: 0;
      }
      .identity div {
        min-width: 0;
      }
      .identity strong {
        font-size: 20px;
        font-weight: 600;
        line-height: 1.3;
        letter-spacing: -0.6px;
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .identity small {
        font-size: 10px;
        text-transform: uppercase;
        color: var(--accent);
        font-weight: 650;
        letter-spacing: 1.8px;
      }
      .logo {
        display: grid;
        place-items: center;
        color: var(--accent);
        background: #1c3938;
        border: 1px solid #8ff3cc23;
        border-radius: 15px;
        width: 44px;
        height: 44px;
        flex: none;
      }
      .logo svg {
        width: 24px;
        height: 24px;
      }
      .context {
        gap: 18px;
        flex: none;
      }
      .context span,
      .free,
      .tool,
      .named {
        color: var(--soft);
      }
      .context span {
        font-size: 13px;
      }
      .weather svg {
        color: #a8d5fd;
        width: 24px;
        height: 24px;
      }
      .weather b {
        font-size: 17px;
        font-weight: 550;
      }
      .clock {
        gap: 11px;
        padding: 0 12px 0 22px;
        border-left: 1px solid var(--line);
      }
      .clock b {
        font-size: 26px;
        letter-spacing: -0.9px;
        font-weight: 500;
      }
      .clock span {
        white-space: nowrap;
        line-height: 1.25;
      }
      .tool {
        padding: 0;
        min-width: 44px;
        width: 44px;
        flex: none;
      }
      .context .tool {
        border: 1px solid var(--line);
      }
      aside,
      main,
      .panel {
        border-radius: 24px;
        border: 1px solid var(--line);
        background: #16232f;
      }
      aside {
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        padding: 16px 14px 8px;
      }
      .search {
        background: #101c27;
        border-radius: 14px;
        border: 1px solid #ffffff1f;
        padding: 0 10px 0 13px;
        gap: 8px;
        min-height: 48px;
        color: var(--soft);
      }
      .search:focus-within {
        border-color: var(--accent);
      }
      .search input {
        flex: 1;
        outline: 0;
        font-size: 14px;
        color: var(--fg);
        width: 100%;
        height: 42px;
      }
      input::-webkit-search-cancel-button {
        display: none;
      }
      input::placeholder {
        color: #91a6b9;
      }
      kbd {
        font-size: 13px;
        border: 1px solid var(--line);
        padding: 1px 6px;
        border-radius: 6px;
      }
      .groups {
        gap: 3px;
        padding: 14px 0;
        border-bottom: 1px solid var(--line);
        color: var(--soft);
      }
      .groups button {
        flex: 1;
        flex-direction: column;
        gap: 5px;
        min-height: 62px;
        font-size: 12px;
        padding: 0 2px;
      }
      .floors {
        gap: 6px;
        flex-wrap: wrap;
        margin-top: 12px;
      }
      .floors button {
        font-size: 12px;
        background: #ffffff0a;
        max-width: 100%;
        overflow-wrap: anywhere;
      }
      .results {
        min-height: 0;
        flex: 1;
        overflow: auto;
        scrollbar-width: thin;
        scrollbar-color: #ffffff25 transparent;
        overscroll-behavior: contain;
        padding-bottom: 10px;
      }
      .results p {
        color: var(--soft);
        padding: 0 6px;
        font-size: 14px;
      }
      h3 {
        font-size: 13px;
        color: #c3d1df;
        letter-spacing: 0.2px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin: 18px 4px 11px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      h3 span {
        font-size: 12px;
        background: #d7efff0e;
        color: var(--soft);
        padding: 1px 8px;
        border-radius: 9px;
      }
      h3 button {
        font-size: 12px;
        color: var(--accent);
        min-height: 34px;
        padding: 0 6px;
      }
      .result {
        width: 100%;
        text-align: left;
        border: 1px solid #e1f3ff0a;
        background: #ffffff05;
        gap: 10px;
        padding: 12px 10px;
        margin-bottom: 7px;
        border-radius: 15px;
      }
      .result:focus-visible,
      .result:hover {
        border-color: #a7e9d54f;
        background: #ffffff09;
      }
      .info {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .info b,
      .info small {
        display: block;
        overflow-wrap: anywhere;
      }
      .info b {
        font-weight: 550;
        font-size: 15px;
      }
      .info small {
        font-size: 12px;
        font-weight: 400;
        color: var(--soft);
      }
      .result > svg,
      .free svg:last-child {
        color: var(--soft);
        width: 16px;
      }
      .glyph {
        flex: none;
        width: 34px;
        height: 34px;
        display: grid;
        place-items: center;
        color: #a4d2fa;
        border-radius: 11px;
        background: #6ab7fb16;
      }
      [data-kind="building"] {
        background: linear-gradient(130deg, #203441, #1a2c39);
        padding-block: 15px;
      }
      [data-kind="building"] .glyph {
        background: #75edce14;
        color: var(--accent);
      }
      [data-kind="heat"] .glyph {
        color: #ffc4a1;
        background: #fa956617;
      }
      [data-kind="device"] .glyph {
        color: #f0d99a;
        background: #ffaa4015;
      }
      .value,
      .reading {
        max-width: 37%;
        overflow-wrap: anywhere;
        color: var(--accent);
        font-size: 13px;
      }
      .free {
        justify-content: flex-start;
        padding: 0 8px;
        min-height: 48px;
        border-top: 1px solid var(--line);
        border-radius: 0;
        font-size: 13px;
        gap: 12px;
      }
      .free svg:last-child {
        margin-left: auto;
      }
      main {
        position: relative;
        display: flex;
        flex-direction: column;
        min-height: 0;
        min-width: 0;
        background: radial-gradient(ellipse at 49% 47%, #304655 0%, #1d303e 46%, #15232f 80%);
        overflow: hidden;
      }
      .stage {
        position: relative;
        min-height: 0;
        flex: 1;
        isolation: isolate;
      }
      homestudio-studio-building {
        position: absolute;
        inset: 0;
        z-index: 0;
      }
      .crumbs {
        position: absolute;
        left: 16px;
        top: 14px;
        gap: 2px;
        max-width: calc(100% - 32px);
        color: var(--soft);
        z-index: 3;
        background: #12212cbf;
        border: 1px solid var(--line);
        border-radius: 14px;
        backdrop-filter: blur(10px);
        overflow: auto;
        scrollbar-width: none;
      }
      .crumbs button {
        font-size: 13px;
        white-space: nowrap;
        min-width: max-content;
      }
      .crumbs button:last-child {
        color: #eff8fb;
      }
      .crumbs button svg {
        width: 17px;
        color: var(--accent);
      }
      .crumbs > svg {
        width: 13px;
      }
      .camera {
        position: absolute;
        bottom: 16px;
        right: 16px;
        display: flex;
        flex-direction: column;
        border-radius: 15px;
        border: 1px solid var(--line);
        background: #11202dd9;
        backdrop-filter: blur(14px);
        z-index: 2;
        color: var(--soft);
      }
      .camera .tool:nth-child(3) {
        border-top: 1px solid var(--line);
        border-radius: 0;
      }
      .camera .tool {
        color: #d9e6f2;
      }
      .pins {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 1;
      }
      .pin {
        position: absolute;
        top: 0;
        left: 0;
        pointer-events: auto;
        min-height: 38px;
        border: 1px solid #a0f2d84d;
        background: #11212ef0;
        color: #f1faf9;
        box-shadow: 0 6px 22px #030d193b;
        border-radius: 13px;
        font-weight: 550;
        font-size: 13px;
        max-width: 42%;
        padding: 0 12px;
      }
      .pin span {
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
      }
      .pin svg {
        width: 16px;
        color: var(--accent);
      }
      .pin:after {
        content: "";
        position: absolute;
        top: 100%;
        left: 50%;
        height: 18px;
        border-left: 1px solid #adead9bd;
      }
      .pin:before {
        content: "";
        position: absolute;
        top: calc(100% + 16px);
        left: calc(50% - 3px);
        background: #b1f6df;
        width: 7px;
        height: 7px;
        border-radius: 50%;
        box-shadow: 0 0 0 4px #a4ffe42b;
      }
      .pin:hover,
      .pin.selected {
        background: #214840;
      }
      footer {
        justify-content: center;
        gap: 16px;
        min-height: 76px;
        border-top: 1px solid var(--line);
        background: #111f2bc9;
        padding: 8px 12px;
      }
      .dock {
        gap: 6px;
        border-inline: 1px solid var(--line);
        padding: 0 16px;
      }
      .named {
        font-size: 14px;
        gap: 8px;
        min-width: 54px;
      }
      .focusDetail,
      .notice {
        position: absolute;
        bottom: 16px;
        left: 16px;
        max-width: calc(100% - 94px);
        min-width: min(330px, 70%);
        gap: 12px;
        border: 1px solid var(--line);
        border-radius: 16px;
        background: #101f2ef5;
        padding: 10px 10px 10px 16px;
        z-index: 3;
        box-shadow: 0 8px 18px #0002;
      }
      .focusDetail > svg {
        color: var(--accent);
      }
      .reading {
        font-size: 15px;
      }
      .shade,
      .scrim {
        position: absolute;
        inset: 0;
        z-index: 5;
        background: #030d1755;
      }
      .panel {
        position: absolute;
        right: 24px;
        width: min(364px, calc(100% - 48px));
        bottom: 98px;
        padding: 16px 18px;
        z-index: 6;
        box-shadow: 0 16px 50px #0004;
        max-height: calc(100% - 110px);
        overflow: auto;
        scrollbar-width: thin;
      }
      .panel.weather {
        top: 72px;
        bottom: auto;
        display: block;
        max-height: calc(100% - 84px);
      }
      .panelHead,
      .style,
      .prefs button {
        justify-content: space-between;
        gap: 10px;
      }
      .panelHead strong {
        font-size: 18px;
        font-weight: 550;
      }
      .style {
        padding: 12px 0;
        border-bottom: 1px solid var(--line);
      }
      select {
        border: 1px solid var(--line);
        background: #213240;
        border-radius: 12px;
        max-width: 68%;
        padding: 10px;
      }
      .prefs {
        margin: 8px 0;
      }
      .prefs button {
        min-height: 48px;
        width: 100%;
        padding: 0 4px;
        font-size: 14px;
        text-align: left;
      }
      .prefs i {
        width: 36px;
        border-radius: 18px;
        padding: 3px;
        background: #506270;
        flex: none;
      }
      .prefs i:before {
        content: "";
        display: block;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: #fff;
      }
      [aria-checked="true"] i {
        background: var(--accent);
      }
      [aria-checked="true"] i:before {
        margin-left: auto;
        background: #143630;
      }
      homestudio-studio-weather {
        display: block;
        height: min(480px, 65cqh);
        margin-top: 8px;
      }
      @container studio (max-width:1100px) {
        .clock span {
          display: none;
        }
        .shell {
          grid-template-columns: 270px minmax(0, 1fr);
          padding: 0 12px 12px;
          gap: 12px;
          grid-template-rows: 66px 1fr;
        }
        .named {
          flex-direction: column;
          font-size: 12px;
          gap: 4px;
          min-height: 54px;
          padding: 0 9px;
        }
        footer {
          gap: 6px;
          min-height: 70px;
        }
        .dock {
          padding: 0 6px;
        }
        aside {
          padding: 12px 10px 6px;
        }
        .result {
          gap: 8px;
          padding: 11px 8px;
        }
        .groups button {
          font-size: 11px;
        }
        kbd {
          display: none;
        }
      }
      @container studio (max-width:790px) or (max-height:480px) {
        .shell {
          grid-template-columns: 1fr;
          grid-template-rows: 60px 46px minmax(0, 1fr);
          gap: 10px;
          padding: 0 10px 10px;
        }
        .mobileSearch,
        .mobileHead,
        .scrim {
          display: flex !important;
        }
        .mobileSearch {
          background: #1d2d3a;
          border: 1px solid var(--line);
          color: var(--soft);
          gap: 12px;
          justify-content: flex-start;
        }
        .mobileSearch svg:last-child {
          margin-left: auto;
        }
        .mobileHead {
          align-items: center;
          justify-content: space-between;
          margin: 0 0 6px 6px;
        }
        aside {
          position: absolute;
          z-index: 6;
          inset: 8px;
          max-width: 400px;
          box-shadow: 0 10px 36px #09111755;
        }
        aside:not(.open) {
          display: none;
        }
        .search input {
          font-size: 16px;
        }
        .context {
          gap: 8px;
        }
        .clock {
          padding: 0 5px 0 10px;
        }
        .clock b {
          font-size: 20px;
        }
        .identity strong {
          font-size: 16px;
        }
        .identity small {
          font-size: 9px;
        }
        .logo {
          width: 36px;
          height: 36px;
          border-radius: 12px;
        }
        .logo svg {
          width: 20px;
        }
        .context span {
          display: none;
        }
        .weather {
          padding: 0 4px;
          gap: 5px;
        }
        .weather b {
          font-size: 15px;
        }
        .panel {
          right: 10px;
          bottom: 78px;
          max-height: calc(100% - 90px);
          width: min(370px, calc(100% - 20px));
        }
        .camera {
          right: 9px;
          bottom: 12px;
        }
        .crumbs {
          top: 9px;
          left: 9px;
          max-width: calc(100% - 18px);
        }
        .focusDetail {
          bottom: 10px;
          left: 8px;
          max-width: calc(100% - 72px);
          gap: 6px;
          padding: 6px 8px;
        }
        .focusDetail > svg {
          display: none;
        }
        .focusDetail .reading {
          font-size: 13px;
        }
        .groups button {
          font-size: 12px;
        }
      }
      @container studio (max-width:520px) {
        .identity {
          gap: 7px;
        }
        .context {
          gap: 4px;
        }
        .clock b {
          font-size: 18px;
        }
        .named {
          font-size: 11px;
          padding: 2px 3px;
          min-width: 0;
          flex: 1;
        }
        .dock {
          flex: 3;
          gap: 2px;
          padding: 0;
          border: none;
        }
        footer {
          gap: 2px;
          padding-inline: 4px;
        }
        .crumbs button,
        .pin {
          padding: 0 9px;
          font-size: 12px;
        }
        .pin {
          gap: 5px;
          max-width: 48%;
        }
        .pin svg {
          display: none;
        }
      }
      @container studio (max-height:550px) {
        .named {
          flex-direction: row;
          min-height: 44px;
        }
        footer {
          min-height: 52px;
          padding: 4px;
        }
        .camera {
          flex-direction: row;
        }
        .camera .tool:nth-child(3) {
          border-top: 0;
        }
        .focusDetail {
          bottom: 5px;
          left: 5px;
          max-width: calc(100% - 206px);
          min-width: 0;
        }
      }
      @container studio (max-height:480px) {
        .shell {
          grid-template-rows: 48px minmax(0, 1fr);
          grid-template-columns: minmax(0, 1fr) minmax(180px, 36%);
          gap: 6px;
        }
        header {
          grid-column: 1;
        }
        .identity,
        .mobileHead,
        .context span,
        .logo,
        .clock span {
          display: none !important;
        }
        main {
          grid-column: 1/-1;
        }
        .mobileSearch {
          margin-top: 4px;
          font-size: 12px;
        }
        .mobileSearch svg:last-child {
          display: none;
        }
        .groups {
          padding: 4px 0;
        }
        .groups button {
          min-height: 42px;
          gap: 1px;
        }
        aside {
          padding-top: 8px;
        }
        .panel {
          bottom: 12px;
          max-height: calc(100% - 24px);
        }
      }
      @container studio (max-width:480px) and (max-height:550px) {
        .named {
          flex-direction: column;
        }
        .focusDetail {
          bottom: 60px;
          max-width: calc(100% - 10px);
        }
        .context .weather,
        .identity {
          display: none;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        button {
          transition: none;
        }
      }
    `;
  }
  customElements.define("homestudio-overview", HomeOverview);
})({ LitElement: ne, html: f, css: se, nothing: y, indexBuilding: Ji, weatherEntity: Ne, weatherNames: W_ });
