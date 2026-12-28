/** Fixed triangular glazing in the rectangular cutout. The two opaque wedges close
 * the wall at its actual thickness; glazing and frame fold at the same height as
 * other openings. Coordinates are local to the wall and can be used for any bearing. */
type P=[number,number];
type B={tri:(...args:any[])=>void};
type Tf=(x:number,n:number,y:number)=>number[];
export function clipWindowBand(poly:P[],cut:number,above:boolean):P[]{
 const out:P[]=[];
 const inside=(p:P)=>above?p[1]>=cut:p[1]<=cut;
 for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],ai=inside(a),bi=inside(b);if(ai)out.push(a);if(ai!==bi){const t=(cut-a[1])/(b[1]-a[1]);out.push([a[0]+(b[0]-a[0])*t,cut])}}
 return out;
}
export function triangularWindow(frames:B,glass:B,tf:Tf,w:number,s:number,t:number,n0:number,n1:number,mid:number,cut:number,bucket:number,always:number,wall:any,frame:any,glaze:any){
 if(!(w>0&&t>s))return;
 const outer:P[]=[[0,s],[w,s],[w/2,t]],cx=w/2,cy=(2*s+t)/3;
 const k=Math.max(.55,1-Math.min(.25,.09/Math.min(w,t-s)));
 const inner=outer.map(([x,y])=>[cx+(x-cx)*k,cy+(y-cy)*k] as P);
 const face=(buf:B,poly:P[],n:number,color:any)=>{
  for(const above of [false,true]){const q=clipWindowBand(poly,cut,above),fold=above?bucket:always;
   for(let i=1;i+1<q.length;i++){const a=tf(q[0][0],n,q[0][1]),b=tf(q[i][0],n,q[i][1]),c=tf(q[i+1][0],n,q[i+1][1]);buf.tri(a,b,c,color,color,color,undefined,fold);buf.tri(a,c,b,color,color,color,undefined,fold)}
  }
 };
 const solid=(poly:P[],lo:number,hi:number,color:any)=>{face(frames,poly,lo,color);face(frames,poly,hi,color);
  for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];for(const above of [false,true]){const q=clipWindowBand([a,b],cut,above);if(q.length<2)continue;const seg=q.filter((v,j)=>j===0||Math.hypot(v[0]-q[j-1][0],v[1]-q[j-1][1])>1e-8);if(seg.length<2)continue;const v=seg[0],z=seg[1],A=tf(v[0],lo,v[1]),B=tf(z[0],lo,z[1]),C=tf(z[0],hi,z[1]),D=tf(v[0],hi,v[1]),f=above?bucket:always;frames.tri(A,B,C,color,color,color,undefined,f);frames.tri(A,C,D,color,color,color,undefined,f);frames.tri(A,C,B,color,color,color,undefined,f);frames.tri(A,D,C,color,color,color,undefined,f)}}};
 solid([[0,s],[0,t],[w/2,t]],n0,n1,wall);solid([[w,s],[w/2,t],[w,t]],n0,n1,wall);
 for(let i=0;i<3;i++){const j=(i+1)%3;solid([outer[i],outer[j],inner[j],inner[i]],mid-.025,mid+.025,frame)}
 face(glass,inner,mid,glaze);
}
