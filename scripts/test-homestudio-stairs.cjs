const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const dir="custom_components/homestudio/frontend/";
const ed=fs.readFileSync(dir+"homestudio-editor.js","utf8");
const viewer=fs.readFileSync(dir+"homestudio-3d.js","utf8");
function code(s){const a=s.indexOf("/* HS_STAIR_LAYOUT_BEGIN */"),b=s.indexOf("/* HS_STAIR_LAYOUT_END */");assert.ok(a>=0&&b>a);return s.slice(a,b)}
assert.equal(code(ed),code(viewer));
const api=vm.runInNewContext(code(viewer)+"\n({hsStairConfig,hsStairVariant,hsStairLayout,hsStairHoles})");
assert.equal(api.hsStairLayout("stairs",2,3,3,null),null);
for(const kind of ["straight","l","u","spiral"]){
 const variant=api.hsStairVariant(kind,17,360);
 const p=api.hsStairLayout(kind==="u"?"stairs_u":"stairs",2,3,3.2,variant);
 assert.equal(p.cfg.kind,kind);assert.equal(p.treads.length,17);
 assert.ok(Math.abs(p.treads.at(-1).y-3.2)<1e-8);
 assert.ok(p.treads.every((t,i)=>t.y>0&&(i===0||t.y>p.treads[i-1].y)));
 assert.ok(p.treads.every(t=>t.poly.every(([x,z])=>Math.abs(x)<=1+1e-8&&Math.abs(z)<=1.5+1e-8)));
 assert.ok(p.holes.length>0);
 const placed=api.hsStairHoles({x:10,z:20,rotation:90,mirror:true},p);
 assert.equal(placed.length,p.holes.length);assert.ok(placed.flat().every(([x,z])=>Math.abs(x-10)<=1.5+1e-8&&Math.abs(z-20)<=1+1e-8));
}
assert.ok(ed.includes("renderStairConfigurator(e)"));assert.ok(viewer.includes("if(layout)hsDrawStair(u,layout)"));assert.ok(viewer.includes("if(layout)return hsStairHoles(r,layout)"));
console.log("Stair configurator geometry and floor openings passed");
