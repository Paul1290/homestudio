const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const dir="custom_components/homestudio/frontend/";
const main=fs.readFileSync(dir+"homestudio.js","utf8"),editor=fs.readFileSync(dir+"homestudio-editor.js","utf8"),view=fs.readFileSync(dir+"homestudio-3d.js","utf8");
function section(s,start,end){const a=s.indexOf(start),b=s.indexOf(end,a+start.length);assert.ok(a>=0&&b>a,start);return s.slice(a,b)}
(async()=>{
 for(const s of [main,editor]){
  const api=vm.runInNewContext(section(s,"/* HS36 large transfer */",s===main?"async function Yn(":"async function Cd(")+"\n({hs36Save,hs36Parts})");
  const calls=[],hass={callWS:async m=>{calls.push(m);return {revision:7}}};
  assert.equal(await api.hs36Save(hass,{floors:[]}, "main",3),7);
  assert.equal(calls[0].type,"homestudio/building/save");
  calls.length=0;
  const building={payload:"ä".repeat(1600000),thermal:{tanks:[{id:"buffer"}]},dashboard:{widgets:[]}};
  assert.equal(await api.hs36Save(hass,building,"garage",6),7);assert.ok(calls.length>1);
  assert.ok(calls.every((x,i)=>x.type==="homestudio/building/save_part"&&x.index===i&&x.chunk.length<=600000&&x.plan==="garage"&&x.base_revision===6));
  assert.deepEqual(JSON.parse(calls.map(x=>x.chunk).join("")),building);
  await assert.rejects(()=>api.hs36Save({callWS:async()=>{throw {code:"stale_plan"}}},building,"garage",6),e=>e.code==="stale_plan");
 }
 const geom=vm.runInNewContext(section(view,"/* HS36_WINDER_BEGIN */","/* HS36_WINDER_END */")+"\n({hs36WinderHull})");
 const ring=geom.hs36WinderHull([[-2,-2],[-2,2],[2,2],[2,-2]],2,1);
 assert.equal(ring.length,4);assert.ok(ring.every(([x,z])=>Math.abs(x)<=1.00001&&Math.abs(z)<=.50001));
 const eave=vm.runInNewContext(section(view,"function hs36OutsideRects(","function HT(")+"\nhs36OutsideRects");
 const clipped=eave([0,0,3],[10,0,3],[{u0:4,u1:6,v0:-1,v1:1}]); assert.equal(clipped.length,2);
 assert.ok(Math.abs(clipped[0][1][0]-4)<.001&&Math.abs(clipped[1][0][0]-6)<.001);
 assert.ok(main.includes("hs36TakeKept")&&main.includes("hs36CardViews")&&main.includes("tries<5"));
 assert.ok(view.includes("onLevel?.(this.low)")&&view.includes("e?.75:t")&&main.includes("backdrop-filter: none !important"));
 assert.ok(editor.includes("hs36RoofToSections")&&editor.includes("homestudio/backup/import_part"));
 console.log("HomeStudio 0.3.36 shipped transfer, roof, stair, tablet and property checks passed");
})().catch(e=>{console.error(e);process.exitCode=1});
