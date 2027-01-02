import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyBuilding, newFloor, type Room, type RoofSection } from "../model.ts";
import { DEG } from "./geo.ts";
import { buildFloorGeometry } from "./build.ts";
import { dormerRise, roofUnderAt, proposeDormer, sectionTurn, turnPoint } from "../roof-sections.ts";
import { roofFaces } from "../solar.ts";
import { buildRoof, roofFloor } from "./roof.ts";

const rect = (id: string, x1: number, z1: number): Room => ({ id, name: id, area_id: null, points: [[0, 0], [x1, 0], [x1, z1], [0, z1]], floor_material: "wood" });

function house(type: "none" | "flat" | "gable") {
  const b = emptyBuilding();
  b.floors = [
    { ...newFloor("eg", "EG", 0), rooms: [rect("a", 10, 8)] },
    { ...newFloor("og", "OG", 2.75), rooms: [rect("b", 10, 8)] },
    { ...newFloor("dg", "Dachboden", 5.5) },
  ];
  b.settings.roof = { type, pitch: 45, overhang: 0.5 };
  return b;
}

test("the roof sits on the highest floor with rooms", () => {
  assert.equal(roofFloor(house("gable"))?.id, "og");
  assert.equal(buildRoof(house("none")).length, 0);
});

test("a gable roof rises to half the house depth times the slope", () => {
  const roof = buildRoof(house("gable"))[0];
  const p = roof.solid.p;
  let top = -Infinity;
  for (let i = 1; i < p.length; i += 3) top = Math.max(top, p[i]);
  // 8 m deep + 2 × (0.24 wall + 0.5 overhang) = 9.48 m; half of it at 45° rises as much
  assert.ok(Math.abs(top - 9.48 / 2) < 1e-6, `ridge at ${top}`);
  assert.ok(buildRoof(house("flat"))[0].solid.count > 0);
});

test("a gable ridge can run along the short side", () => {
  // highest points of the roof: they lie on the ridge, so their spread shows its direction
  const ridge = (dir?: "long" | "short") => {
    const b = house("gable");
    b.settings.roof.ridge = dir;
    const p = buildRoof(b)[0].solid.p;
    let top = -Infinity;
    for (let i = 1; i < p.length; i += 3) top = Math.max(top, p[i]);
    let x = [Infinity, -Infinity];
    let z = [Infinity, -Infinity];
    for (let i = 0; i < p.length; i += 3) {
      if (Math.abs(p[i + 1] - top) > 1e-6) continue;
      x = [Math.min(x[0], p[i]), Math.max(x[1], p[i])];
      z = [Math.min(z[0], p[i + 2]), Math.max(z[1], p[i + 2])];
    }
    return { top, dx: x[1] - x[0], dz: z[1] - z[0] };
  };
  // the house is 10 m along x and 8 m along z
  const long = ridge();
  assert.ok(long.dx > 10 && long.dz < 1e-6, JSON.stringify(long));
  const short = ridge("short");
  assert.ok(short.dz > 8 && short.dx < 1e-6, JSON.stringify(short));
  // across the 10 m side: 10 + 2 × (0.24 + 0.5) = 11.48 m, half of it rises at 45°
  assert.ok(Math.abs(short.top - 11.48 / 2) < 1e-6, `ridge at ${short.top}`);
});

test("a floating roof window over a room of a lower floor belongs to that floor (#482)", () => {
  // the top floor has no room in the middle: the slope there lies over the ground floor's room
  const side = (id: string, x0: number, x1: number): Room => ({ id, name: id, area_id: null, points: [[x0, 0], [x1, 0], [x1, 8], [x0, 8]], floor_material: "wood" });
  const b = emptyBuilding();
  b.floors = [
    { ...newFloor("eg", "EG", 0), rooms: [rect("a", 10, 8)] },
    { ...newFloor("og", "OG", 2.75), rooms: [side("b1", 0, 4), side("b2", 6, 10)] },
  ];
  b.settings.roof = { type: "gable", pitch: 45, overhang: 0.5 };
  const face = roofFaces(b)[0].key;
  b.settings.roof.windows = [
    { id: "over_og", face, u: 1, v: 1, float: true },
    { id: "over_eg", face, u: 5, v: 1, float: true },
  ];
  const [part] = buildRoof(b);
  assert.ok(part.win?.solid.count, "the window over the top floor's room rides with the roof's part");
  const below = part.winBelow?.get("eg");
  assert.ok(below?.solid.count, "the window over the ground floor's room goes with the ground floor");
  // in the ground floor's own heights: above its ceiling (2.75 m), below the ridge
  const ys = below!.solid.p.filter((_, i) => i % 3 === 1);
  assert.ok(Math.min(...ys) > 2.75 && Math.max(...ys) < 2.75 + 6, `${Math.min(...ys)} … ${Math.max(...ys)}`);
  // not floating: only in the roof
  b.settings.roof.windows = [{ id: "w", face, u: 5, v: 1 }];
  const [plain] = buildRoof(b);
  assert.ok(!plain.winBelow && plain.winRoof?.solid.count);
});

test("two sections in one plane show no joint where they meet; a step between them keeps its edge (#1184)", () => {
  // a lean-to roof over an 8 × 6 m room, from two pent sections: the front one (z 3 … 6) runs up to z = 3,
  // the back one (z 0 … 3) goes on from there at the same pitch – one plane, no overhang at the joint
  const pent = (id: string, z0: number, z1: number, eave: number, sides: (number | null)[], x1 = 8): RoofSection => ({
    id,
    x0: 0,
    z0,
    x1,
    z1,
    shape: "pent",
    axis: "x",
    flip: true,
    eave_a: eave,
    eave_b: eave,
    pitch_a: 20,
    pitch_b: 20,
    base: 2.5,
    overhang_sides: sides,
  });
  const rise = 3 * Math.tan(20 * DEG);
  const roofOf = (back: RoofSection) => {
    const b = emptyBuilding();
    b.floors = [{ ...newFloor("eg", "EG", 0), rooms: [rect("a", 8, 6)] }];
    b.settings.roof = { type: "custom", pitch: 20, overhang: 0.4, sections: [pent("front", 3, 6, 2.5, [null, 0, null, null]), back] };
    return buildRoof(b)[0];
  };
  // what lies at the joint (z = 3): lines along it, triangles in it (the rim's thickness, a knee wall), within x
  const atJoint = (part: ReturnType<typeof roofOf>, x0 = -1, x1 = 9) => {
    const on = (p: number[], i: number) => Math.abs(p[i + 2] - 3) < 0.005 && p[i] > x0 - 1e-6 && p[i] < x1 + 1e-6;
    let lines = 0;
    for (let i = 0; i < part.lines.p.length; i += 6) if (on(part.lines.p, i) && on(part.lines.p, i + 3) && Math.abs(part.lines.p[i] - part.lines.p[i + 3]) > 1e-3) lines++;
    let tris = 0;
    for (let i = 0; i < part.solid.p.length; i += 9) if (on(part.solid.p, i) && on(part.solid.p, i + 3) && on(part.solid.p, i + 6)) tris++;
    return { lines, tris };
  };
  const flush = roofOf(pent("back", 0, 3, 2.5 + rise, [0, null, null, null]));
  assert.deepEqual(atJoint(flush), { lines: 0, tris: 0 });
  // the roof's outer edges stay: the eave at the front, the high edge at the back
  const along = (part: ReturnType<typeof roofOf>, z: number) => {
    let n = 0;
    for (let i = 0; i < part.lines.p.length; i += 6) if (Math.abs(part.lines.p[i + 2] - z) < 0.005 && Math.abs(part.lines.p[i + 5] - z) < 0.005) n++;
    return n;
  };
  assert.ok(along(flush, 6.4) > 0 && along(flush, -0.4) > 0);
  // a few millimetres off still count as one plane
  assert.deepEqual(atJoint(roofOf(pent("back", 0, 3.004, 2.5 + rise + 0.003, [0, null, null, null]))), { lines: 0, tris: 0 });
  // a step of 20 cm is a real roof end: its edge and the wall under it stay
  const step = atJoint(roofOf(pent("back", 0, 3, 2.7 + rise, [0, null, null, null])));
  assert.ok(step.lines > 0 && step.tris > 0, JSON.stringify(step));
  // a back section only half as wide: the joint goes over x 0 … 4, beyond it the front's high edge is a roof end
  const half = roofOf(pent("back", 0, 3, 2.5 + rise, [0, null, null, null], 4));
  assert.deepEqual(atJoint(half, 0.01, 3.99), { lines: 0, tris: 0 });
  const rest = atJoint(half, 4.01, 9);
  assert.ok(rest.lines > 0 && rest.tris > 0, JSON.stringify(rest));
});

test("a dormer's front over a floor wall in its plane leaves that wall's height to it: its window shows (#1185)", () => {
  // an attic floor (walls up to 2.75 + 2.5 = 5.25 m) under a gable roof from 3.7 m; the dormer's front lies in the
  // outer face of the room's eave wall (z = -0.24), its walls start at 3.7 m, its ridge is at about 5.8 m
  const section: RoofSection = { id: "s", x0: -0.24, z0: -0.24, x1: 8.24, z1: 6.24, shape: "gable", axis: "x", eave_a: 3.7, eave_b: 3.7, pitch_a: 40, pitch_b: 40, base: 3.7 };
  const front = (dz: number, height = 2.5, custom = height) => {
    const d = proposeDormer(section, "a", "d", 4);
    const b = emptyBuilding();
    b.settings.wall_exterior = 0.24;
    b.floors = [{ ...newFloor("og", "OG", 2.75), height, rooms: [{ ...rect("a", 8, 6), wall_heights: [custom, null, null, null] }] }];
    b.settings.roof = { type: "custom", pitch: 40, overhang: 0.4, sections: [section, { ...d, z0: d.z0 + dz, z1: d.z1 + dz }] };
    const cheeks = buildRoof(b).find((p) => p.cheeks)?.cheeks;
    assert.ok(cheeks);
    // the front gable's triangles: all three corners in the dormer's front plane; their lowest point, absolute
    const z = -0.24 + dz;
    let n = 0;
    let low = Infinity;
    for (let i = 0; i < cheeks.p.length; i += 9) {
      if (![0, 3, 6].every((k) => Math.abs(cheeks.p[i + k + 2] - z) < 1e-6)) continue;
      n++;
      low = Math.min(low, 2.75 + cheeks.p[i + 1], 2.75 + cheeks.p[i + 4], 2.75 + cheeks.p[i + 7]);
    }
    return { n, low };
  };
  // the floor wall builds the front up to 5.25 m, with its window; the dormer adds only its gable above it
  const flush = front(0);
  assert.ok(flush.n > 0 && Math.abs(flush.low - 5.25) < 1e-6, JSON.stringify(flush));
  const tall = front(0, 2.1, 2.6);
  assert.ok(tall.n > 0 && Math.abs(tall.low - 5.35) < 1e-6, JSON.stringify(tall));
  // set back 50 cm from the wall: no floor wall there, the dormer's front stays closed from its foot (3.7 − 0.14 m)
  const back = front(0.5);
  assert.ok(back.n > 0 && Math.abs(back.low - 3.56) < 1e-6, JSON.stringify(back));
  // a floor wall that ends below the dormer's front changes nothing (it rises to it, #1156)
  const low = front(0, 0.7);
  assert.ok(low.n > 0 && Math.abs(low.low - 3.56) < 1e-6, JSON.stringify(low));
});

test("a dormer's cheeks stand on the slope: nothing of them hangs in the room below (#1315)", () => {
  const section: RoofSection = { id: "s", x0: -0.24, z0: -0.24, x1: 8.24, z1: 6.24, shape: "gable", axis: "x", eave_a: 3.7, eave_b: 3.7, pitch_a: 40, pitch_b: 40, base: 3.7 };
  const d = proposeDormer(section, "a", "d", 4);
  const b = emptyBuilding();
  b.settings.wall_exterior = 0.24;
  b.floors = [{ ...newFloor("og", "OG", 2.75), rooms: [{ ...rect("a", 8, 6) }] }];
  b.settings.roof = { type: "custom", pitch: 40, overhang: 0.4, sections: [section, d] };
  const cheeks = buildRoof(b).find((p) => p.cheeks)?.cheeks;
  assert.ok(cheeks);
  const slope = (z: number) => 3.7 + (z + 0.24) * Math.tan((40 * Math.PI) / 180);
  let n = 0;
  for (const x of [d.x0, d.x1]) {
    for (let i = 0; i < cheeks.p.length; i += 9) {
      if (![0, 3, 6].every((k) => Math.abs(cheeks.p[i + k] - x) < 1e-6)) continue;
      n++;
      for (const k of [0, 3, 6]) {
        const y: number = 2.75 + cheeks.p[i + k + 1];
        const z: number = cheeks.p[i + k + 2];
        assert.ok(y >= slope(z) - 0.14 - 1e-6, `cheek at z ${z} reaches down to ${y}, the slope is at ${slope(z)}`);
      }
    }
  }
  assert.ok(n > 0);
});

for (const shape of ["flat", "parapet", "pent"] as const) {
  test(`${shape} dormer joins both cheeks to the roof without covering a window`, () => {
    const b = emptyBuilding();
    b.settings.wall_exterior = 0.24;
    b.floors = [{ ...newFloor("og", "OG", 2.75), height: 2.5, rooms: [rect("r", 8, 6)] }];
    const main: RoofSection = { id: "main", x0: -.24, z0: -.24, x1: 8.24, z1: 6.24, shape: "gable", axis: "x",
      eave_a: 3.7, eave_b: 3.7, pitch_a: 45, pitch_b: 45, base: 3.7 };
    const d: RoofSection = { ...main, id: "bay", dormer: true, shape, x0: 2, x1: 6, z1: 2.7, pitch_a: 10,
      eave_a: 5.6, eave_b: 5.6, base: 3.7, overhang: 0.16 };
    const top = (z: number) => shape === "pent" ? d.eave_a + (z - d.z0) * Math.tan(10 * DEG) - .14 : d.eave_a;
    const low = (z: number) => main.eave_a + (z - main.z0) - .14;
    b.settings.roof = { type: "custom", pitch: 45, overhang: .4, sections: [main, d] };
    const part = buildRoof(b).find(r => r.cheeks)!;
    const p = part.cheeks!.p;
    const plane = (axis: number, n: number) => {
      const points: number[][] = [];
      for (let i = 0; i < p.length; i += 9) {
        if (![0, 3, 6].every(k => Math.abs(p[i+k+axis] - n) < 1e-6)) continue;
        for (const k of [0, 3, 6]) points.push([p[i+k], 2.75 + p[i+k+1], p[i+k+2]]);
      }
      return points;
    };
    assert.equal(plane(2,d.z0).length,0,"no overlay above an existing room wall");
    const floor=b.floors[0];
    const rise=dormerRise(b,floor.elevation)!;
    const relative=(y:number|null)=>y===null?null:y-floor.elevation;
    const geo=buildFloorGeometry(floor,.24,.12,[],[],(x,z)=>relative(roofUnderAt(b,x,z,floor.elevation)),null,
      (x,z,h)=>relative(rise(x,z,h)));
    const lintel:number[]=[];
    const pos=geo.walls.getAttribute('position');
    for(let i=0;i<pos.count;i++) {
      const [x,y,z]=[pos.getX(i),pos.getY(i),pos.getZ(i)];
      if(x>2.01&&x<5.99&&Math.abs(z-d.z0)<1e-6)lintel.push(y+floor.elevation);
    }
    assert.ok(lintel.length>0 && Math.abs(Math.max(...lintel)-top(d.z0))<1e-6,"lintel meets the roof");
    for (const x of [d.x0,d.x1]) {
      const side = plane(0,x);
      assert.ok(side.length >= 3, `missing cheek at ${x}`);
      assert.ok(side.every(([,y,z])=>y>=low(z)-1e-6&&y<=top(z)+1e-6));
      assert.ok(side.some(([,y,z])=>Math.abs(z-d.z0)<1e-6&&Math.abs(y-top(z))<1e-6));
      assert.ok(side.some(([,y,z])=>Math.abs(y-low(z))<1e-6&&Math.abs(y-top(z))<1e-6), "slope intersection");
    }
    assert.equal(plane(2,d.z1).length,0,"no rear panel inside the attic");
    floor.rooms[0].points=[[0,1.2],[2.24,1.2],[2.24,0],[5.76,0],[5.76,1.2],[8,1.2],[8,6],[0,6]];
    floor.openings=[{id:"window",room_id:"r",edge:2,offset:1.76,width:3.2,type:"window",
      sill:.9,height:1.45,hinge:"left",leaves:2,swing:"in",cover:null,contact:null,contact2:null,tilt:null}];
    const bump=buildRoof(b).find(r=>r.cheeks)!.cheeks!.p;
    for(let i=0;i<bump.length;i+=3){
      const [x,,z]=bump.slice(i,i+3);
      assert.ok(z>.95 || (z<-.239 && (x<2.001||x>5.999)), "no opaque panel over the window or its side walls");
    }
    const room=buildFloorGeometry(floor,.24,.12,[],[],(x,z)=>relative(roofUnderAt(b,x,z,floor.elevation)),null,
      (x,z,h)=>relative(rise(x,z,h)));
    assert.equal(room.openings.length,1);
    assert.ok(Math.abs(room.openings[0].top-2.35)<1e-6);
    const side=room.walls.getAttribute("position");
    let n=0;
    for(let i=0;i<side.count;i++) {
      const x=side.getX(i),z=side.getZ(i),y=side.getY(i)+floor.elevation;
      if(Math.abs(x-2)>1e-6 || z<0 || z>.9 || y<5) continue;
      assert.ok(Math.abs(y-top(z))<1e-5,"the wall itself meets the slab, without a horizontal seam");
      n++;
    }
    assert.ok(n>0);
  });
}

test("a dormer and the slope it sits on each keep only what shows above the other, and meet in two valleys (#1315)", () => {
  // a gable roof from 3.7 m at 40° over an attic floor; a wide dormer with low eaves (4.6 m, 30°) and a wide overhang,
  // drawn deeper than its ridge needs: its ridge (5.52 m) meets the slope at z = 1.93, its eaves already at z = 0.83
  const section: RoofSection = { id: "s", x0: -0.24, z0: -0.24, x1: 8.24, z1: 6.24, shape: "gable", axis: "x", eave_a: 3.7, eave_b: 3.7, pitch_a: 40, pitch_b: 40, base: 3.7 };
  const d: RoofSection = { id: "d", x0: 2.4, z0: -0.24, x1: 5.6, z1: 4, shape: "gable", axis: "z", eave_a: 4.6, eave_b: 4.6, pitch_a: 30, pitch_b: 30, base: 3.7, overhang: 0.4, dormer: true };
  const b = emptyBuilding();
  b.settings.wall_exterior = 0.24;
  b.floors = [{ ...newFloor("og", "OG", 2.75), rooms: [{ ...rect("a", 8, 6) }] }];
  b.settings.roof = { type: "custom", pitch: 40, overhang: 0.4, sections: [section, d] };
  const part = buildRoof(b).find((p) => p.sections?.includes("d"));
  assert.ok(part);
  const T = 0.14;
  const main = (z: number) => 3.7 + (z + 0.24) * Math.tan(40 * DEG);
  const dormer = (x: number) => 4.6 + Math.min(x - 2.4, 5.6 - x) * Math.tan(30 * DEG);
  const on = (y: number, plane: number) => Math.abs(y - plane) < 1e-7 || Math.abs(y - (plane - T)) < 1e-7;
  let ofDormer = 0;
  let ofMain = 0;
  let behind = 0;
  const p = part.solid.p;
  for (let i = 0; i < p.length; i += 9) {
    // points well inside the triangle
    for (const [wa, wb, wc] of [[1 / 3, 1 / 3, 1 / 3], [0.8, 0.1, 0.1], [0.1, 0.8, 0.1], [0.1, 0.1, 0.8]]) {
      const x = wa * p[i] + wb * p[i + 3] + wc * p[i + 6];
      const y = 2.75 + wa * p[i + 1] + wb * p[i + 4] + wc * p[i + 7];
      const z = wa * p[i + 2] + wb * p[i + 5] + wc * p[i + 8];
      // the side of the main roof the dormer sits on, within the dormer's outline with its overhang
      if (z > 3 || x < 2 || x > 6) continue;
      const [M, D] = [main(z), dormer(x)];
      if (Math.abs(M - D) < 0.02) continue;
      if (on(y, D) && z < 4.4) {
        ofDormer++;
        assert.ok(D >= M - 0.011, `the dormer's roof at ${x.toFixed(2)}, ${z.toFixed(2)} lies ${(M - D).toFixed(2)} m under the slope`);
      } else if (on(y, M) && x > 2.41 && x < 5.59 && z > -0.23) {
        ofMain++;
        if (z > 2) behind++;
        assert.ok(M >= D - 0.011, `the slope at ${x.toFixed(2)}, ${z.toFixed(2)} lies ${(D - M).toFixed(2)} m under the dormer's roof`);
      }
    }
  }
  assert.ok(ofDormer > 0 && ofMain > 0 && behind > 0, JSON.stringify({ ofDormer, ofMain, behind }));
  // the valleys: a line on both planes on either side of the dormer's ridge, from its eave up to where the ridge meets the slope
  const l = part.lines.p;
  const valleys: number[] = [];
  for (let i = 0; i < l.length; i += 6) {
    const ends = [0, 3].map((k) => ({ x: l[i + k], y: 2.75 + l[i + k + 1] - 0.004, z: l[i + k + 2] }));
    if (!ends.every((e) => e.x > 2 && e.x < 6 && Math.abs(e.y - main(e.z)) < 1e-3 && Math.abs(e.y - dormer(e.x)) < 1e-3)) continue;
    if (Math.hypot(ends[1].x - ends[0].x, ends[1].z - ends[0].z) > 0.5) valleys.push((ends[0].x + ends[1].x) / 2);
  }
  assert.equal(valleys.length, 2, JSON.stringify(valleys));
  assert.ok(Math.min(...valleys) < 4 && Math.max(...valleys) > 4);
});

test("a roof drawn under another one shows nothing of its overhang where the edge it hangs off is hidden (#1315)", () => {
  // a gable (eaves 2.75 m) over the house and a part of the garage; the garage's hip roof (eaves 2.4 m) lies under it
  // from x = 0 on, front walls flush at z = 0, and looks out beside it (x < 0)
  const b = emptyBuilding();
  b.settings.wall_exterior = 0.24;
  const room = (id: string, x0: number, x1: number, z1: number): Room => ({ ...rect(id, 1, 1), points: [[x0, 0], [x1, 0], [x1, z1], [x0, z1]] });
  b.floors = [{ ...newFloor("eg", "EG", 0), height: 2.75, rooms: [room("living", 4, 9, 7.5), room("garage", -3, 4, 7)] }];
  const gable: RoofSection = { id: "gable", x0: 0, z0: 0, x1: 9, z1: 7.5, shape: "gable", axis: "x", eave_a: 2.75, eave_b: 2.75, pitch_a: 40, pitch_b: 40, base: 2.75 };
  const hip: RoofSection = { id: "hip", x0: -3, z0: 0, x1: 4, z1: 7, shape: "hip", axis: "x", eave_a: 2.4, eave_b: 2.4, pitch_a: 25, pitch_b: 25, base: 2.4 };
  b.settings.roof = { type: "custom", pitch: 40, overhang: 0.45, sections: [gable, hip] };
  const [part] = buildRoof(b);
  // the hip's eave overhang in front of the wall (z < 0): its top face and its eave line at z = −0.45
  const front = (z: number) => 2.4 + z * Math.tan(25 * DEG);
  const p = part.solid.p;
  const xs: number[] = [];
  for (let i = 0; i < p.length; i += 9) {
    const c = [0, 1, 2].map((k) => (p[i + k] + p[i + 3 + k] + p[i + 6 + k]) / 3);
    if (c[2] < -0.01 && c[2] > -0.45 && Math.abs(c[1] - front(c[2])) < 1e-6) xs.push(c[0]);
  }
  assert.ok(xs.some((x) => x < -0.5), "the eave beside the gable stays");
  assert.deepEqual(xs.filter((x) => x > 0.2), [], "no eave left under the gable");
  const l = part.lines.p;
  let beside = 0;
  for (let i = 0; i < l.length; i += 6) {
    if (![0, 3].every((k) => Math.abs(l[i + k + 2] + 0.45) < 1e-6 && Math.abs(l[i + k + 1] - front(-0.45)) < 1e-6)) continue;
    assert.ok(Math.max(l[i], l[i + 3]) < 0.2, `an eave line under the gable up to x = ${Math.max(l[i], l[i + 3])}`);
    beside++;
  }
  assert.ok(beside > 0);
});

test("an L with a hip at its outer corner only: no second hip line on the faces that go on in one plane", () => {
  // two wings of 6 m, each hipped at the corner they share (12, 0): the north wing's hipped end is one plane with
  // the east wing's outer slope, and the other way round – one hip at the corner, one valley at the inner corner
  const L: Room = { id: "a", name: "a", area_id: null, points: [[0, 0], [12, 0], [12, 12], [6, 12], [6, 6], [0, 6]], floor_material: "wood" };
  const wing = (id: string, x0: number, z0: number, x1: number, z1: number, axis: "x" | "z", end: Partial<RoofSection>): RoofSection => ({ id, x0, z0, x1, z1, shape: "gable", axis, eave_a: 2.5, eave_b: 2.5, pitch_a: 35, pitch_b: 35, base: 2.5, ...end });
  for (const overhang of [0, 0.4]) {
    const b = emptyBuilding();
    b.floors = [{ ...newFloor("eg", "EG", 0), rooms: [L] }];
    b.settings.roof = { type: "custom", pitch: 35, overhang, sections: [wing("north", 0, 0, 12, 6, "x", { end_u1: "hip" }), wing("east", 6, 0, 12, 12, "z", { end_u0: "hip" })] };
    const p = buildRoof(b)[0].lines.p;
    // the diagonal lines on the roof, each by the corner it starts from at the eaves (the ridges meet at 9, 3)
    const from = new Set<string>();
    for (let i = 0; i < p.length; i += 6) {
      const dx = p[i + 3] - p[i];
      const dz = p[i + 5] - p[i + 2];
      if (Math.abs(Math.abs(dx) - Math.abs(dz)) > 1e-3 || Math.abs(dx) < 0.5) continue;
      const low = p[i + 1] < p[i + 4] ? i : i + 3;
      from.add(`${p[low] > 9 ? "east" : "west"} ${p[low + 2] > 3 ? "south" : "north"}`);
    }
    assert.deepEqual([...from].sort(), ["east north", "west south"], `overhang ${overhang}`);
  }
});

// Intersect the actual rendered faces, including the underside. Vertex-only
// checks miss a large triangle whose corners are all outside the opening.
function throughSlab(b: ReturnType<typeof emptyBuilding>, x: number, z: number, base: number, thickness = .25) {
  const hits = new Set<number>();
  for (const part of buildRoof(b)) {
    const p = part.solid.p;
    for (let i = 0; i < p.length; i+=9) {
      const [ax,ay,az,bx,by,bz,cx,cy,cz] = p.slice(i,i+9);
      const det = (bx-ax)*(cz-az)-(cx-ax)*(bz-az);
      if (Math.abs(det) < 1e-8) continue;
      const u = ((x-ax)*(cz-az)-(z-az)*(cx-ax))/det;
      const v = ((bx-ax)*(z-az)-(bz-az)*(x-ax))/det;
      const h = ay + u*(by-ay) + v*(cy-ay) + part.floor.elevation;
      if (u>=-1e-6 && v>=-1e-6 && u+v<=1.000001 &&
          Math.min(Math.abs(h-base),Math.abs(h-base-thickness)) < 1e-6) hits.add(Math.round(h*100));
    }
  }
  return hits.size;
}

const pitched: RoofSection = { id:"pitch", shape:"gable", axis:"x", x0:0, x1:10, z0:0, z1:8,
  eave_a:3,eave_b:3,base:3,pitch_a:45,pitch_b:45,overhang:0 };
const small: RoofSection = { ...pitched, id:"annex", shape:"flat", x0:3,x1:7,z0:-1,z1:3,
  base:4.4,eave_a:4.4,eave_b:4.4 };
function joinedRoof(parts: RoofSection[]) {
  const b=emptyBuilding();
  b.floors=[{...newFloor("eg","EG",0),height:3,rooms:[rect("r",10,8)]}];
  b.settings.roof={type:"custom", pitch:45, overhang:0, sections:parts};
  return b;
}

for (const shape of ["flat","parapet"] as const) {
  test(shape+" roof ends at a slope on both faces and along the rim, regardless of drawing order", () => {
    const d={...small,shape};
    for (const parts of [[pitched,d],[d,pitched]]) {
      const b=joinedRoof(parts), original=structuredClone(b);
      assert.equal(throughSlab(b,4.7,-.5,4.4),2);
      assert.equal(throughSlab(b,4.7,1.3,4.4),2);
      assert.equal(throughSlab(b,4.7,2.7,4.4),0,"no roof projecting into the room");
      for (const part of buildRoof(b)) {
        const p=part.lines.p;
        for (let i=0;i<p.length;i+=3) {
          const y=p[i+1]+part.floor.elevation;
          if (p[i]>=3 && p[i]<=7 && (Math.abs(y-4.4)<.001 || Math.abs(y-4.652)<.001))
            assert.ok(p[i+2]<=1.67, "no floating back edge");
        }
      }
      assert.deepEqual(b,original);
    }
  });
}

test("an annex ends at the window face even with the upper roof set back",()=>{
  const annex = {...small, x0:2, x1:8, z0:-3,z1:2,base:1.4,eave_a:1.4,eave_b:1.4};
  const upper = {...small, id:"upper",x0:0,x1:10,z0:0,z1:8,base:3,eave_a:3,eave_b:3};
  const b=joinedRoof([annex,upper]);
  b.settings.wall_exterior=.24;
  b.floors[0].openings=[{id:"w",type:"window",room_id:"r",edge:0,offset:5,width:2,sill:.9,height:1.4,
    hinge:"left",leaves:1,swing:"in",cover:null,contact:null,contact2:null,tilt:null}];
  assert.equal(throughSlab(b,5,-.4,1.4),2);
  assert.equal(throughSlab(b,5,-.12,1.4),0,"window reveal");
  assert.equal(throughSlab(b,5,.5,1.4),0,"room behind window");
  assert.equal(throughSlab(b,5,.5,3),2,"upper roof intact");
  const slope = {...annex, shape:"gable" as const, axis:"z" as const, pitch_a:10, pitch_b:10};
  const g = joinedRoof([upper, slope]);
  g.floors[0].openings=b.floors[0].openings;
  g.settings.wall_exterior=.24;
  const bottom = 1.4 + 3*Math.tan(10*DEG) - .14;
  assert.equal(throughSlab(g,5,-.12,bottom,.14),0,"pitched roof also clears reveal");
  assert.equal(throughSlab(g,5,-.45,bottom,.14),2,"slope in front survives");

  annex.z0 = -.24;
  const lip = joinedRoof([{...annex,overhang:.5},upper]);
  lip.floors[0].openings=b.floors[0].openings;
  lip.settings.wall_exterior=.24;
  assert.equal(throughSlab(lip,5,-.45,1.4),0,"no loose strip in front of the frame");
  assert.equal(throughSlab(lip,3,-.45,1.4),2,"eave next to the window");
  lip.floors[0].openings[0].sill=1.8;
  assert.equal(throughSlab(lip,5,-.45,1.4),2,"an eave below the sill is unaffected");
});

test("the lower eave cannot float in front of a window when the roof behind it is cut", () => {
  const lower = {...small, x0:0, x1:10, z0:0, z1:6, overhang:.45, base:1.4,eave_a:1.4,eave_b:1.4};
  const high = {...pitched, x0:3, x1:7, z0:0, z1:4};
  const b = joinedRoof([lower, high]);
  assert.equal(throughSlab(b,5,-.32,1.4),0,"overhang below the higher roof");
  assert.equal(throughSlab(b,2,-.32,1.4),2,"adjacent eave survives");
  assert.equal(throughSlab(b,5,4.6,1.4),2,"other side survives");
  const p = buildRoof(b)[0].solid.p;
  const rim = [];
  for (let i=0;i<p.length;i+=9) {
    const tri = [i,i+3,i+6];
    if (tri.every(j => Math.abs(p[j]-3)<1e-6 && p[j+2]<=1e-6))
      rim.push(...tri.map(j=>p[j+1]));
  }
  assert.ok(rim.some(y=>Math.abs(y-1.4)<1e-6) && rim.some(y=>Math.abs(y-1.65)<1e-6),"the exposed side is closed");
});

test("a concave upper roof leaves the inset in the lower roof, and an open canopy leaves the whole roof", () => {
  const upper: RoofSection = {...small,id:"L",eave_a:6,base:6,x0:3,x1:7,z0:0,z1:3,
    points:[[3,0],[7,0],[7,1],[5,1],[5,3],[3,3]]};
  const b = joinedRoof([small,upper]);
  assert.equal(throughSlab(b,4,1.9,4.4),0);
  assert.equal(throughSlab(b,6,1.9,4.4),2);
  assert.equal(throughSlab(joinedRoof([small,{...pitched,open:true}]),5,2.7,4.4),2);
});

test("a rotated flat dormer with a lip meets its slope in plan coordinates", () => {
  const main = {...pitched, rotation:37, pivot:[5,4] as [number,number]};
  const d = {...small,rotation:37,pivot:main.pivot,overhang:.3,dormer:true};
  const b = joinedRoof([main,d]);
  const at = (z:number) => throughSlab(b,...turnPoint(sectionTurn(d),[5,z]),4.4);
  assert.equal(at(1.45),2);
  assert.equal(at(1.8),0);
  assert.equal(at(3.21),0);
});

test("a short side wall generated under a secondary roof leaves no sliver in the window", () => {
  const annex = {...small, x0:2, x1:5.25, z0:-.24, z1:2.7, overhang:.65, base:1.4, eave_a:1.4, eave_b:1.4};
  const b = joinedRoof([pitched,annex]);
  b.settings.wall_exterior = .24;
  b.floors[0].openings=[{id:"w",type:"window",room_id:"r",edge:0,offset:5,width:2,sill:.9,height:1.4,
    hinge:"left",leaves:1,swing:"in",cover:null,contact:null,contact2:null,tilt:null}];
  for (const part of buildRoof(b)) {
    for (const buf of [part.solid,part.lines,part.cheeks]) {
      if (!buf) continue;
      for (let i=0;i<buf.p.length;i+=3) {
        const [x,y,z] = buf.p.slice(i,i+3);
        assert.ok(x<=4 || x>=6 || y<=.9 || y>=2.3 || z<=-.241 || z>=0,`window fragment at ${x}, ${y}, ${z}`);
      }
    }
  }
});

test("the eave of a cross gable ends at the main slope even when it projects past the gable wall", () => {
  // The gable datum follows the room edge. The wing starts at the outer wall face.
  const host = {...pitched,x0:.24,z0:2,z1:10,overhang:.45};
  const wing:RoofSection = {...pitched,id:"cross",axis:"z",x0:0,x1:3.6,z0:0,z1:5,overhang:.4};
  for (const turn of [0,37,180]) {
    const rotated=(s:RoofSection)=>({...s,rotation:turn,pivot:[4,4] as [number,number]});
    const h=rotated(host), w=rotated(wing);
    for (const parts of [[h,w],[w,h]]) {
      const b=joinedRoof(parts);
      b.settings.wall_exterior=.24;
      const hit=(x:number,z:number)=>throughSlab(b,...turnPoint(sectionTurn(w),[x,z]),3+x-.14,.14);
      assert.equal(hit(-.33,1),2,"keep the front eave");
      assert.equal(hit(-.33,3.2),0,"outer lip must not continue under the gable");
      assert.equal(hit(.1,3.2),0,"no roof in the wall");
      assert.equal(hit(1.45,3.2),2,"ridge still reaches the valley");
      for (const part of buildRoof(b)) {
        const p=part.lines.p;
        for(let i=0;i<p.length;i+=3) {
          const [x,z]=turnPoint(sectionTurn(w),[p[i],p[i+2]],true);
          if(x<-.3 && Math.abs(p[i+1]+part.floor.elevation-3-x)<.01) assert.ok(z<2.1,"no loose eave line");
        }
      }
    }
  }
});
