// Each split level has its own room outline. Two rooms sharing a boundary on
// different levels therefore both generate an exterior wall. At rest the upper
// level owns the shared stretch, down to the underside of its slab.
import type { BufferGeometry } from "three";
import { floorGroups } from "../floor-groups.ts";
import { generateWalls, type Wall } from "../geometry/walls.ts";
import type { Building, Floor } from "../model.ts";
import type { GeoBuffer, LineBuffer } from "./geo.ts";

export interface Neighbour { floor: Floor; walls: Wall[] }
export function splitNeighbours(b: Building) {
  const pairs = new Map<string, Neighbour[]>();
  for (const { floors } of floorGroups(b.floors)) {
    for (const upper of floors) {
      const below = floors.filter(f => upper.elevation > f.elevation + .01 && upper.elevation < f.elevation + f.height);
      if (!below.length) continue;
      const { walls } = generateWalls(upper.rooms, { exterior: b.settings.wall_exterior, interior: b.settings.wall_interior }, upper.walls ?? []);
      const neighbour = { floor: upper, walls: walls.filter(w => w.exterior && !w.slope) };
      for (const f of below) pairs.set(f.id, [...(pairs.get(f.id) ?? []), neighbour]);
    }
  }
  return pairs;
}

type Vertex = number[]; // x, y, z, r, g, b
type Plane = (p: Vertex) => number;
interface Overlap { id: string; planes: Plane[] }
type OpeningSpan = { s0: number; s1: number; top: number };

function overlap(w: Wall, other: Wall, id: string, bottom: number, openings?: readonly OpeningSpan[]): Overlap | null {
  const dx = w.b[0] - w.a[0], dz = w.b[1] - w.a[1], len = Math.hypot(dx, dz);
  if (len < .01) return null;
  const along = (x: number, z: number) => ((x - w.a[0]) * dx + (z - w.a[1]) * dz) / len;
  const across = (x: number, z: number) => ((x - w.a[0]) * dz - (z - w.a[1]) * dx) / len;
  const a = along(...other.a), b = along(...other.b);
  const d = across(...other.a), e = across(...other.b);
  // Either the room edges meet, or the outer walls occupy the same band.
  // Do not bridge an alley, a perpendicular corner or two separate façades.
  if (Math.abs(d-e) > .005 || d < -.005 || d > (a > b ? Math.min(w.right, other.right) : 0) + .005) return null;
  let lo = Math.max(0, Math.min(a,b)), hi = Math.min(len, Math.max(a,b));
  if (hi - lo < .02) return null;
  // Do not remove a lower window or doorway. An opening elsewhere on
  // the same façade need not prevent joining this shared stretch.
  if (openings?.some(o => o.s0 < hi && o.s1 > lo && o.top > bottom)) return null;
  const ends = w.footprint.map(p => along(...p));
  if (lo < .005) lo = Math.min(0, ...ends);
  if (hi > len - .005) hi = Math.max(len, ...ends);
  return { id, planes: [
    p => p[1] - bottom,
    p => across(p[0], p[2]) + w.left,
    p => w.right - across(p[0], p[2]),
    p => along(p[0], p[2]) - lo,
    p => hi - along(p[0], p[2]),
  ] };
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

export type JoinUpdate = (walls: BufferGeometry, lines: BufferGeometry, together: (id: string) => boolean) => void;

export function joinLevelWalls(floor: Floor, neighbours: Neighbour[] | undefined, walls: Wall[],
  openings: ReadonlyMap<Wall, readonly OpeningSpan[]>, solid: GeoBuffer, lines: LineBuffer, slab: number): JoinUpdate | undefined {
  if (!neighbours) return;
  const cuts: Overlap[] = [];
  for (const w of walls) {
    if (!w.exterior || w.slope) continue;
    const h = w.height ?? floor.height;
    for (const { floor: upper, walls: peers } of neighbours) {
      const dy = upper.elevation - floor.elevation;
      if (h <= dy - slab) continue;
      for (const peer of peers) {
        if (dy + (peer.height ?? upper.height) < h - .005) continue;
        const cut = overlap(w, peer, upper.id, dy - slab, openings.get(w));
        if (cut) cuts.push(cut);
      }
    }
  }
  if (!cuts.length) return;

  // Save just the covered fragments. Collapsing them in place preserves
  // furniture picking ranges and lets exploded views restore both full walls.
  const updates: ((geo: BufferGeometry, together: (id: string) => boolean) => void)[] = [];
  for (const buf of [solid, lines]) {
    const n = buf === solid ? 3 : 2;
    const { p, c, f } = buf;
    buf.p = []; buf.c = []; buf.f = [];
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
          emit(poly, id);
          return;
        }
        emit(poly);
      };
      visit(Array.from({ length: n }, (_,i) => {
        const j = (start+i)*3;
        return [...p.slice(j,j+3), ...c.slice(j,j+3)];
      }), 0);
    }
    const fragments = [...hidden].map(([id, offsets]) => ({
      id, offsets, saved: offsets.map(i => buf.p.slice(i, i+3*n)), joined: false,
    }));
    updates.push((geo, together) => {
      for (const group of fragments) {
        const joined = together(group.id);
        if (joined === group.joined) continue;
        group.joined = joined;
        const pos = geo.getAttribute("position");
        group.offsets.forEach((i,j) => {
          const original = group.saved[j];
          if (joined) for (let k = 1; k < n; k++) pos.array.set(original.slice(0,3), i+k*3);
          else pos.array.set(original, i);
        });
        pos.needsUpdate = true;
      }
    });
  }
  return (solidGeo, lineGeo, together) => {
    updates[0](solidGeo, together);
    updates[1](lineGeo, together);
  };
}
