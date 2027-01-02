import { test } from "node:test";
import assert from "node:assert/strict";
import { DoubleSide, Mesh, MeshBasicMaterial, Raycaster, Vector3 } from "three";
import { emptyBuilding, newFloor, type Room } from "../model.ts";
import { buildFloorGeometry, SLAB } from "./build.ts";
import { splitNeighbours } from "./level-joints.ts";

function room(id: string, x0: number, z0: number, x1: number, z1: number): Room {
  return { id, name: id, area_id: null, points: [[x0,z0],[x1,z0],[x1,z1],[x0,z1]], floor_material: "wood" };
}

function scene(start = 0, end = 6, gap = 0) {
  const b = emptyBuilding();
  const low = newFloor("low", "1. Obergeschoss – tiefer", 2.65);
  const high = newFloor("high", "1. Obergeschoss", 3.65);
  low.rooms = [room("bath",0,0,5,6)];
  high.rooms = [room("bed",5+gap,start,10,end)];
  b.floors = [high, low];
  const build = (roof?: (x: number, z: number) => number) =>
    buildFloorGeometry(low, .24, .12, [], [], roof, null, undefined, splitNeighbours(b).get(low.id));
  return { b, low, high, build };
}

function probe(g: ReturnType<typeof buildFloorGeometry>) {
  const mesh = new Mesh(g.walls, new MeshBasicMaterial({ side: DoubleSide }));
  const hit = (height: number, z: number) =>
    new Raycaster(new Vector3(4.5,height,z), new Vector3(1,0,0), 0, 1).intersectObject(mesh,false).length > 0;
  const join = (on: boolean) => g.updateJoints?.(g.walls, g.lines, id => on && id === "high");
  return { hit, join };
}

test("the shared wall stops at the upper slab, no diagonal through a joined storey, restore for explode", () => {
  const { b, build } = scene();
  const original = structuredClone(b);
  const g = build(), { hit, join } = probe(g);
  const pos = g.walls.getAttribute("position"), edges = g.lines.getAttribute("position");
  const before = pos.array.slice(), lines = edges.array.slice();
  assert.ok(hit(1.5, 3));
  join(true);
  for (const z of [.1,1.1,2.2,4.7,5.9]) {
    assert.ok(hit(1-SLAB-.01,z));
    assert.ok(!hit(1-SLAB+.01,z));
    assert.ok(!hit(2.1,z));
  }
  for (let i = 0; i < edges.count; i+=2) {
    if (edges.getX(i) < 4.999 || edges.getX(i+1) < 4.999) continue;
    if (Math.abs(edges.getZ(i)-edges.getZ(i+1)) < .01) continue;
    assert.ok(Math.max(edges.getY(i),edges.getY(i+1)) <= 1-SLAB+.001);
  }
  join(false);
  assert.deepEqual(pos.array,before);
  assert.deepEqual(edges.array,lines);
  assert.deepEqual(b, original);
});

test("only the shared part of the wall is trimmed, also under a roof slope", () => {
  const { build } = scene(1,4,.24);
  const { hit, join } = probe(build((_x,z) => 1.65+z*.15));
  join(true);
  for(const z of [0.5,.99,4.01,5.1]) assert.ok(hit(1.45,z),String(z));
  for(const z of [1.01,2.5,3.99]) assert.ok(!hit(1.45,z),String(z));
  join(false);
  assert.ok(hit(1.45,2.5));
});

test("no clipping across a gap, on a different storey or across a lower window", () => {
  const a = scene(0,6,.55);
  assert.equal(a.build().updateJoints,undefined);
  const { build, low, high } = scene();
  high.display_level = "Dachgeschoss";
  assert.equal(build().updateJoints,undefined);
  high.display_level = "1. Obergeschoss";
  low.openings = [{ id:"w", room_id:"bath", edge:1, offset:3, width:1, type:"window", sill:.9,
    height:1, hinge:"left",leaves:1,swing:"in",cover:null,contact:null,contact2:null,tilt:null }];
  const { hit, join } = probe(build());
  join(true);
  assert.ok(hit(2.1,3));
  assert.ok(!hit(1.45,3));
});

test("a window outside a partial join remains open without leaving the shared wall doubled", () => {
  const { build, low } = scene(2,5);
  low.openings = [{ id:"w", room_id:"bath", edge:1, offset:1, width:.8, type:"window", sill:.9,
    height:1, hinge:"left",leaves:1,swing:"in",cover:null,contact:null,contact2:null,tilt:null }];
  const { hit, join } = probe(build());
  join(true);
  assert.ok(!hit(1.5,1));
  assert.ok(hit(2.1,1));
  assert.ok(!hit(1.5,3));
  join(false);
  assert.ok(hit(1.5,3));
});

test("a split-level step drawn on the 5 cm grid joins a 24 cm exterior wall", () => {
  const {low,high,build} = scene(0,6,.25);
  high.elevation = low.elevation + 1.15;
  low.rooms[0].wall_heights = [null,1.15,null,null];
  const {hit,join}=probe(build());
  join(true);
  assert.ok(hit(.85,3));
  assert.ok(!hit(1.05,3));
  join(false);
  assert.ok(hit(1.05,3));
  assert.equal(scene(0,6,.30).build().updateJoints,undefined);
});
