import type { Furniture, Vec2 } from "./model.ts";
export type StairKind = "straight" | "u" | "l" | "spiral";
export interface StairConfig { kind: StairKind; steps: number; turn: number }
export interface StairTread { poly: Vec2[]; y: number; rail: Vec2 | null }
export interface StairLayout { cfg: StairConfig; treads: StairTread[]; holes: Vec2[][]; post: number; rise: number }
/* HS_STAIR_LAYOUT_BEGIN */
export function hsStairConfig(type: string, h: number, variant?: string | null): StairConfig {
  const match = /^(?:hs-stair:)(straight|u|l|spiral):(\d{1,2}):(\d{3})$/.exec(variant ?? "");
  const kind = match ? match[1] as StairKind : type === "stairs_u" ? "u" : type==="stairs_l"?"l":type==="stairs_spiral"?"spiral":"straight";
  const steps = Math.max(6, Math.min(40, match ? Number(match[2]) : Math.round((Number.isFinite(h) ? h : 2.75) / .18)));
  const turn = Math.max(180, Math.min(450, match ? Number(match[3]) : 360));
  return { kind, steps, turn };
}
export function hsStairVariant(kind: StairKind, steps: number, turn: number): string {
  return "hs-stair:" + kind + ":" + Math.max(6, Math.min(40, Math.round(Number(steps) || 16))) + ":" + Math.max(180, Math.min(450, Math.round(Number(turn) || 360)));
}
export function hsStairLayout(type: string, w: number, d: number, h: number, variant?: string | null): StairLayout | null {
  const newType=["stairs_l","stairs_spiral","stairs_floating","stairs_steel"].includes(type);
  if ((!newType&&((type!=="stairs"&&type!=="stairs_u")||!/^hs-stair:(straight|u|l|spiral):\d{1,2}:\d{3}$/.test(variant??""))) || ![w,d,h].every(Number.isFinite)||Math.min(w,d,h)<=0)return null;
  const cfg = hsStairConfig(type,h,variant);
  const n = cfg.steps, rise = h/n, treads: StairTread[] = [], holes: Vec2[][] = [];
  const rect = (x0: number,z0: number,x1: number,z1: number): Vec2[] => [[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  const add = (poly: Vec2[], rail: Vec2 | null = null) => treads.push({poly,y:rise*(treads.length+1),rail});
  let post = 0;
  if (cfg.kind === "spiral") {
    const radius = Math.min(w,d)/2, outer = radius*.96, inner = Math.min(.09,outer*.23);
    post = inner;
    const point = (r: number,a: number): Vec2 => [r*Math.cos(a),r*Math.sin(a)];
    for(let i=0;i<n;i++){
      const a=Math.PI/2+i*cfg.turn*Math.PI/180/n, b=Math.PI/2+(i+1)*cfg.turn*Math.PI/180/n;
      add([point(inner,a),point(outer,a),point(outer,b),point(inner,b)],point(outer*.97,(a+b)/2));
    }
    holes.push(Array.from({length:32},(_,i)=>point(radius,i*Math.PI*2/32)));
  } else if (cfg.kind === "u" || cfg.kind === "l") {
    const first = Math.floor((n-1)/2), second = n-first-1;
    const gap = Math.min(.12,w*.06);
    const fw = cfg.kind === "u" ? (w-gap)/2 : Math.min(w,d)*.45;
    const landing = Math.min(fw,d*.45);
    const back = -d/2+landing, xLeft=-w/2, xRight=w/2, xInner=xLeft+fw, run=(d-landing)/first;
    for(let i=0;i<first;i++){
      const z=d/2-i*run;
      add(rect(xLeft,z-run,xInner,z),[xLeft+.035,z-run/2]);
    }
    add(rect(xLeft,-d/2,cfg.kind==="u"?xRight:xInner,back),[xLeft+.035,-d/2+.035]);
    if(cfg.kind === "u"){
      const xb=xRight-fw, run2=(d-landing)/second;
      for(let i=0;i<second;i++){const z=back+i*run2;add(rect(xb,z,xRight,z+run2),[xRight-.035,z+run2/2]);}
      holes.push(rect(xLeft,-d/2,xRight,d/2));
    }else{
      const run2=(xRight-xInner)/second;
      for(let i=0;i<second;i++){const x=xInner+i*run2;add(rect(x,-d/2,x+run2,back),[x+run2/2,-d/2+.035]);}
      holes.push(rect(xLeft,-d/2,xInner,d/2),rect(xInner,-d/2,xRight,back));
    }
  } else {
    const run=d/n;
    for(let i=0;i<n;i++){const z=d/2-i*run;add(rect(-w/2,z-run,w/2,z),[w/2-.035,z-run/2]);}
    holes.push(rect(-w/2,-d/2,w/2,d/2));
  }
  return {cfg,treads,holes,post,rise};
}
export function hsStairHoles(f: Pick<Furniture, 'x' | 'z' | 'rotation' | 'mirror'>, layout: StairLayout): Vec2[][] {
  const a=f.rotation*Math.PI/180,c=Math.cos(a),s=Math.sin(a),mx=f.mirror?-1:1;
  return layout.holes.map(poly=>{const p=poly.map(([x,z]): Vec2=>[f.x+mx*x*c-z*s,f.z+mx*x*s+z*c]);return f.mirror?p.reverse():p;});
}
/* HS_STAIR_LAYOUT_END */
