import {test} from "node:test";
import assert from "node:assert/strict";
import { BackSide, BoxGeometry, DoubleSide, FrontSide, Mesh, Raycaster, Vector3 } from "three";
import { blocksLabel } from "./label-occlusion.ts";

test("label visibility matches full Three.js raycasts through moving, rotated and scaled floors",()=>{
  const mesh=new Mesh(new BoxGeometry(7,2,3,18,5,3).toNonIndexed());
  const ray=new Raycaster();
  let hits=0,misses=0;
  for (const side of [FrontSide,BackSide,DoubleSide]) {
    mesh.material.side=side;
    for(let i=0;i<160;i++) {
      mesh.position.y=(i%9)-4;
      mesh.rotation.y=i*.15;
      mesh.scale.set(1,1.2,.7);
      mesh.updateMatrixWorld();
      const origin=new Vector3(Math.sin(i)*6,Math.cos(3*i)*5,Math.cos(i)*6);
      const goal=new Vector3(i%5-2,i%7-3,0);
      ray.set(origin,goal.sub(origin).normalize());
      ray.far=1+i%12;
      const expected=ray.intersectObject(mesh,false).length>0;
      if(expected)hits++;else misses++;
      assert.equal(blocksLabel(mesh,ray),expected,"side "+side+" angle "+i);
    }
  }
  assert.ok(hits>50 && misses>50);
});

test("bounds follow edits and fallback respects draw range, index, layers and visibility",()=>{
  const mesh=new Mesh(new BoxGeometry().toNonIndexed());
  const ray=new Raycaster(new Vector3(0,0,4),new Vector3(0,0,-1));
  assert.ok(blocksLabel(mesh,ray));
  mesh.geometry.translate(10,0,0);
  assert.equal(blocksLabel(mesh,ray),false);
  mesh.geometry.translate(-10,0,0);
  assert.ok(blocksLabel(mesh,ray));
  mesh.geometry.setDrawRange(0,0);
  assert.equal(blocksLabel(mesh,ray),false);
  mesh.geometry=new BoxGeometry();
  assert.ok(blocksLabel(mesh,ray));
  mesh.layers.set(1);
  assert.equal(blocksLabel(mesh,ray),false);
  mesh.layers.set(0);
  mesh.visible=false;
  assert.equal(blocksLabel(mesh,ray),false);
});
