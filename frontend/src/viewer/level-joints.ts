// Each split level has its own room outline. Two rooms sharing a boundary on
// different levels therefore both generate an exterior wall. At rest the upper
// level owns the shared stretch, down to the underside of its slab.
import type { BufferGeometry } from "three";
import { floorGroups } from "../floor-groups.ts";
import { generateWalls, type Wall } from "../geometry/walls.ts";
import type { Building, Floor } from "../model.ts";
import { clipBuffer, type ClipVolume } from "./clip-buffer.ts";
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

type OpeningSpan = { s0: number; s1: number; top: number };

function overlap(w: Wall, other: Wall, id: string, bottom: number, openings?: readonly OpeningSpan[]): ClipVolume | null {
  const dx = w.b[0] - w.a[0], dz = w.b[1] - w.a[1], len = Math.hypot(dx, dz);
  if (len < .01) return null;
  const along = (x: number, z: number) => ((x - w.a[0]) * dx + (z - w.a[1]) * dz) / len;
  const across = (x: number, z: number) => ((x - w.a[0]) * dz - (z - w.a[1]) * dx) / len;
  const a = along(...other.a), b = along(...other.b);
  const d = across(...other.a), e = across(...other.b);
  // Either the room edges meet, or the outer walls occupy the same band.
  // Do not bridge an alley, a perpendicular corner or two separate façades.
  // A wall placed on the 5 cm grid may have its inner edge at 25 cm
  // while the opposite wall is 24 cm thick. Allow that rounding only
  // for facing walls whose footprints still overlap.
  const facing = a>b && w.right+other.right > d;
  const limit = facing ? Math.min(w.right, other.right) + .015 : .005;
  if (Math.abs(d-e) > .005 || d < -.005 || d > limit) return null;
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

export type JoinUpdate = (walls: BufferGeometry, lines: BufferGeometry, together: (id: string) => boolean) => void;

export function joinLevelWalls(floor: Floor, neighbours: Neighbour[] | undefined, walls: Wall[],
  openings: ReadonlyMap<Wall, readonly OpeningSpan[]>, solid: GeoBuffer, lines: LineBuffer, slab: number): JoinUpdate | undefined {
  if (!neighbours) return;
  const cuts: ClipVolume[] = [];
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
    const hidden = clipBuffer(buf, n, cuts);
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
