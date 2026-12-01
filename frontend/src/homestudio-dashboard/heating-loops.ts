export type Point = [number, number];
export type HeatingDisplay = "surface" | "loops" | "off";
/** Generate decorative pipe strips inside a simple room polygon, in metres.
 * Disconnected spans are intentional; this is not a hydraulic installation plan.
 */
export function heatingStrips(polygon: readonly Point[], spacing = 0.18, width = 0.025): Point[][] {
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
  for(let y=min+spacing/2; y+width/2<max && out.length<4000; y+=spacing) {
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
