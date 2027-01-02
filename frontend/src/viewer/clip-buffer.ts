import type { GeoBuffer, LineBuffer } from "./geo.ts";

type Vertex = number[]; // x, y, z, r, g, b
type Plane = (p: Vertex) => number;
export interface ClipVolume {
  /** A named volume keeps the cut-out for an exploded view. Unnamed volumes discard it. */
  id?: string;
  planes: Plane[];
}

// Split triangles and outline segments at exactly the same planes. Clipping
// only complete triangles leaves a diagonal streak in a transparent wall.
function partition(poly: Vertex[], distance: Plane): [Vertex[], Vertex[]] {
  const inside: Vertex[] = [], outside: Vertex[] = [];
  const ds = poly.map(p => { const d = distance(p); return Math.abs(d) < 1e-6 ? 0 : d; });
  if (ds.every(d => d >= 0)) return [poly, outside];
  if (ds.every(d => d <= 0)) return [inside, poly];
  for (let i = 0; i < poly.length; i++) {
    const j = (i + 1) % poly.length, p = poly[i];
    if (ds[i] >= 0) inside.push(p);
    if (ds[i] <= 0) outside.push(p);
    if ((poly.length === 2 && i === 1) || ds[i]*ds[j] >= 0) continue;
    const t = ds[i] / (ds[i] - ds[j]);
    const hit = p.map((v,k) => v + t * (poly[j][k] - v));
    inside.push(hit);
    outside.push(hit);
  }
  return [inside, outside];
}

/** Clip only the newly added geometry so adjacent sections sharing a buffer remain independent. */
export function clipBuffer(buf: GeoBuffer | LineBuffer, n: 2 | 3, cuts: ClipVolume[], first = 0) {
  const p = buf.p.splice(first*3), c = buf.c.splice(first*3), f = buf.f.splice(first);
  const hidden = new Map<string, number[]>();
  for (let start = 0; start < f.length; start += n) {
    const emit = (poly: Vertex[], id?: string) => {
      for (let j = n-1; j < poly.length; j++) {
        if (id) {
          if (!hidden.has(id)) hidden.set(id, []);
          hidden.get(id)!.push(buf.p.length);
        }
        for (const v of n === 3 ? [poly[0],poly[j-1],poly[j]] : [poly[0],poly[j]]) {
          buf.p.push(v[0],v[1],v[2]);
          buf.c.push(v[3],v[4],v[5]);
          buf.f.push(f[start]);
        }
      }
    };
    const visit = (poly: Vertex[], from: number) => {
      for (let k = from; k < cuts.length; k++) {
        const { planes, id } = cuts[k];
        if (planes.some(d => poly.every(v => d(v) < -1e-6))) continue;
        for (const d of planes) {
          const [inside, outside] = partition(poly, d);
          if (outside.length >= n) visit(outside, k+1);
          if (inside.length < n) return;
          poly = inside;
        }
        if (id) emit(poly, id);
        return;
      }
      emit(poly);
    };
    visit(Array.from({ length: n }, (_,i) => {
      const j = (start+i)*3;
      return [...p.slice(j,j+3), ...c.slice(j,j+3)];
    }), 0);
  }
  return hidden;
}
