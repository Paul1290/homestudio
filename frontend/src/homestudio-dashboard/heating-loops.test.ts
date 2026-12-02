import type { Point } from "./heating-loops.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { heatingStrips, heatingLoops, heatingLook, heatingCircuitLayout } from "./heating-loops.ts";
test("rectangle strips stay inside the room", () => {
  const strips = heatingStrips([[0,0],[4,0],[4,3],[0,3]]);
  assert.ok(strips.length > 10);
  for (const strip of strips) for (const [x,y] of strip) assert.ok(x>0 && x<4 && y>0 && y<3);
});
test("L-shaped room excludes missing corner", () => {
  const strips = heatingStrips([[0,0],[4,0],[4,1],[1,1],[1,4],[0,4]]);
  assert.ok(strips.some(s=>s[0][1]>2));
  for (const strip of strips) for (const [x,y] of strip) assert.ok(x<=1 || y<=1);
});
test("invalid polygons are ignored", () => {
  assert.deepEqual(heatingStrips([]), []);
  assert.deepEqual(heatingStrips([[0,0],[NaN,1],[1,0]]), []);
});

test("rectangular room produces alternating rounded U-bends", () => {
  const room: [number,number][] = [[0,0],[4,0],[4,3],[0,3]];
  const shapes = heatingLoops(room,{pattern:"meander"});
  const arcs = shapes.filter(s=>s.length>4);
  assert.ok(arcs.length > 10);
  assert.ok(arcs[0][8][0] > arcs[0][0][0]);
  assert.ok(arcs[1][8][0] < arcs[1][0][0]);
  for(const s of shapes) for(const [x,y] of s) assert.ok(x>0 && x<4 && y>0 && y<3);
});
test("concave room bends remain within footprint in both directions", () => {
  const room: [number,number][] = [[0,0],[4,0],[4,1],[1,1],[1,4],[0,4]];
  for(const direction of ["horizontal","vertical"] as const) {
    const shapes = heatingLoops(room,{direction,pattern:"meander"});
    assert.ok(shapes.some(s=>s.length>4));
    for(const s of shapes) for(const [x,y] of s) assert.ok(x<=1 || y<=1);
  }
});
test("appearance clamps dimensions and invalid color", () => {
  const look = heatingLook({spacing:0.1,width:1,color:"oops",brightness:4});
  assert.ok(look.width<=look.spacing/3);
  assert.equal(look.color,"#ff782e");
  assert.equal(look.brightness,1);
});

test("automatic circuit division produces separate approximately balanced runs", () => {
  const room: [number,number][] = [[0,0],[6,0],[6,4],[0,4]];
  const layout = heatingCircuitLayout(room,{circuitCount:3,pattern:"meander"});
  assert.equal(layout.circuits.length,3);
  assert.equal(layout.splits.length,2);
  assert.ok(layout.circuits.every(c=>c.shapes.some(s=>s.length>4)));
  const lengths=layout.circuits.map(c=>c.length);
  assert.ok(Math.max(...lengths)/Math.min(...lengths)<1.4);
  for(let i=0;i<layout.circuits.length;i++){
    const lo=(layout.splits[i-1]??0)*4, hi=(layout.splits[i]??1)*4;
    for(const shape of layout.circuits[i].shapes) for(const [,y] of shape) assert.ok(y>=lo-1e-8 && y<=hi+1e-8);
  }
});
test("manual boundaries redistribute circuit lengths and rotate with direction", () => {
  const room: [number,number][] = [[0,0],[6,0],[6,4],[0,4]];
  const l = heatingCircuitLayout(room,{circuitCount:2,circuitSplits:[0.25],direction:"vertical"});
  assert.deepEqual(l.splits,[0.25]);
  assert.ok(l.circuits[0].length<l.circuits[1].length);
  assert.ok(l.circuits[0].shapes.flat().every(([x])=>x<1.6));
});
test("invalid boundaries fall back to automatic and tiny rooms remain safe", () => {
  const room: [number,number][] = [[0,0],[1,0],[1,0.2],[0,0.2]];
  const l=heatingCircuitLayout(room,{circuitCount:12,circuitSplits:[0.9,0.1]});
  assert.equal(l.circuits.length,12);
  assert.ok(l.splits.every((v,i)=>i===0||v>l.splits[i-1]));
});

test("circuit clearance separates visible pipes in both directions", () => {
  const room: [number,number][] = [[0,0],[6,0],[6,4],[0,4]];
  for(const direction of ["horizontal","vertical"] as const){
    const l=heatingCircuitLayout(room,{circuitCount:2,circuitGap:0.4,direction});
    const axis=direction==="horizontal"?1:0;
    const a=l.circuits[0].shapes.flat().map(p=>p[axis]);
    const b=l.circuits[1].shapes.flat().map(p=>p[axis]);
    assert.ok(a.length&&b.length);
    assert.ok(Math.min(...b)-Math.max(...a)>=0.4-1e-8);
  }
});

test("clearance changes continuously instead of jumping by whole pipe rows", () => {
  const room: [number,number][] = [[0,0],[6,0],[6,4],[0,4]];
  for(const direction of ["horizontal","vertical"] as const){
    const axis=direction==="horizontal"?1:0;
    for(const gap of [0.1,0.15,0.2,0.25,0.3,0.35,0.4,0.6]){
      const l=heatingCircuitLayout(room,{circuitCount:2,circuitGap:gap,direction});
      const a=l.circuits[0].shapes.flat().map(p=>p[axis]);
      const b=l.circuits[1].shapes.flat().map(p=>p[axis]);
      assert.ok(a.length&&b.length);
      assert.ok(Math.abs(Math.min(...b)-Math.max(...a)-gap)<1e-7);
    }
  }
});

test("default double spiral is continuous with nearby ends, inside the room",()=>{
  const room: [number,number][]=[[0,0],[6,0],[6,4],[0,4]];
  const c=heatingCircuitLayout(room).circuits[0];
  assert.equal(c.pattern,"spiral");
  assert.ok(c.path && c.path.length>20);
  assert.ok(Math.hypot(c.path![0][0]-c.path!.at(-1)![0],c.path![0][1]-c.path!.at(-1)![1])<.3);
  assert.ok(c.shapes.flat().every(([x,y])=>x>=0&&x<=6&&y>=0&&y<=4));
});
test("irregular L rooms stay inside the walls",()=>{
  const room: [number,number][]=[[0,0],[4,0],[4,1],[1,1],[1,4],[0,4]];
  const c=heatingCircuitLayout(room).circuits[0];
  assert.ok(c.shapes.length>0);
  assert.ok(c.shapes.flat().every(([x,y])=>x<=1||y<=1));
});

test("automatic split follows the L-room corner in either direction",()=>{
 const room: Point[]=[[0,0],[10,0],[10,8],[5.3,8],[5.3,4],[0,4]];
 for(const direction of ["horizontal","vertical"] as const){
  const r=heatingCircuitLayout(room,{mode:"loops",circuitCount:2,direction});
  assert.ok(r.circuits.every(c=>c.pattern==="spiral"&&c.path&&c.path.length>10));
  assert.ok(Math.abs(r.splits[0]-(direction==="horizontal"?.5:.53))<1e-8);
  assert.ok(r.circuits.every(c=>c.shapes.flat().every(([x,y])=>x>0&&x<10&&y>0&&y<8&&(y<4||x>5.3))));
 }
});
test("long narrow spiral covers the central strip with a paired turn",()=>{
 const room: Point[]=[[0,0],[9,0],[9,1.3],[0,1.3]];
 const c=heatingCircuitLayout(room,{mode:"loops",spacing:.18}).circuits[0];
 assert.equal(c.pattern,"spiral");
 assert.ok(c.path?.some(([x,y],i,path)=>i>0&&x>8&&path[i-1][0]>8&&Math.min(y,path[i-1][1])<=.65&&Math.max(y,path[i-1][1])>=.65));
});
test("manual circuit split is not moved to the corner",()=>{
 const room: Point[]=[[0,0],[10,0],[10,8],[5.3,8],[5.3,4],[0,4]];
 const r=heatingCircuitLayout(room,{mode:"loops",circuitCount:2,direction:"vertical",circuitSplits:[.4]});
 assert.deepEqual(r.splits,[.4]);
});

test("L-shaped hall follows its real contour with a single spiral",()=>{
 const room: Point[]=[[0,0],[5.1,0],[5.1,1.55],[2.75,1.55],[2.75,4.05],[0,4.05]];
 const c=heatingCircuitLayout(room).circuits[0];
 assert.equal(c.pattern,"spiral");
 assert.equal(c.contour,true);
 assert.ok(c.path && c.path.length>10);
 assert.ok(c.shapes.flat().every(([x,y])=>x>0&&x<5.1&&y>0&&y<4.05&&(y<1.55||x<2.75)));
});
test("manual living-room split with a small jog still produces two spirals",()=>{
 const room: Point[]=[[0,0],[11.15,0],[11.15,8.4],[5.85,8.4],[5.85,4.35],[0,4.35]];
 const l=heatingCircuitLayout(room,{circuitCount:2,circuitSplits:[.49],direction:"vertical"});
 assert.deepEqual(l.splits,[.49]);
 assert.ok(l.circuits.every(c=>c.pattern==="spiral"));
 assert.ok(l.circuits[1].contour);
 assert.ok(l.circuits.every(c=>c.shapes.flat().every(([x,y])=>x>0&&x<11.15&&y>0&&y<8.4&&(y<4.35||x>5.85))));
});
test("circuit orientation is independent of the split and other circuits",()=>{
 const room: Point[]=[[0,0],[8,0],[8,5],[0,5]];
 const a=heatingCircuitLayout(room,{circuitCount:2,circuitSplits:[.5],circuitDirections:["horizontal","vertical"]});
 const b=heatingCircuitLayout(room,{circuitCount:2,circuitSplits:[.5],circuitDirections:["horizontal","horizontal"]});
 assert.deepEqual(a.splits,b.splits);
 assert.deepEqual(a.circuits[0],b.circuits[0]);
 assert.notDeepEqual(a.circuits[1].path,b.circuits[1].path);
});
