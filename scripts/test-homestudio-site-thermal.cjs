// Test the actual shipped site thermal helper, not an independent copy.
const fs=require("node:fs"),assert=require("node:assert/strict");
const main=fs.readFileSync("custom_components/homestudio/frontend/homestudio.js","utf8");
const viewer=fs.readFileSync("custom_components/homestudio/frontend/homestudio-3d.js","utf8");
const code=main.slice(main.indexOf("function hsHeatKey("),main.indexOf("function Fh("));
const {hsHeatCatalog,hsHeatResolve}=new Function(code+";return {hsHeatCatalog,hsHeatResolve}")();
const tank=(id,x,z)=>({id,name:id,x,z,y:0,diameter:1,height:2,ports:[{id:"s",name:"VL",height:100,angle:0,role:"supply"},{id:"r",name:"RL",height:0,angle:90,role:"return"}]});
const building=(elevation,t)=>({floors:[{id:"eg",name:"EG",elevation,rooms:[],thermal:{tanks:[t],pipes:[]}}]});
const mainB=building(0,tank("same",0,0)),annex=building(3,tank("same",2,0));
const other={id:"annex",building:annex,site:{on:true,x:40,y:5,rot:90}};
const catalog=hsHeatCatalog(mainB,[other]);assert.equal(catalog.tanks.length,2);assert.equal(catalog.ports.length,4);
const from={plan:"main",floor:"eg",tank:"same",port:"s"},to={plan:"annex",floor:"eg",tank:"same",port:"s"};
const pipe={id:"p",role:"supply",diameter:.032,entity:"switch.pump",points:[from,{x:20,y:-.5,z:0},to]};
const projected=hsHeatResolve([pipe],catalog);assert.equal(projected.length,1);assert.deepEqual(projected[0].points[0],{x:0,y:2,z:.6});assert.ok(Math.abs(projected[0].points[2].x-39.4)<1e-8);assert.ok(Math.abs(projected[0].points[2].z-7)<1e-8);assert.equal(projected[0].points[2].y,5);assert.equal(projected[0].entity,"switch.pump");
assert.equal(hsHeatResolve([pipe],hsHeatCatalog(mainB,[{...other,site:{...other.site,on:false}}])).length,0);
assert.equal(hsHeatResolve([pipe],hsHeatCatalog(mainB,[{...other,building:building(3,tank("different",2,0))}])).length,0);
assert.equal(hsHeatResolve([pipe],hsHeatCatalog(mainB,[{...other,site:{...other.site,x:50}}]))[0].points[2].x,49.4);
assert.ok(viewer.includes("this.siteThermalLayer=new Bu"));assert.ok(viewer.includes("this.siteThermalLayer?.dispose()"));assert.ok(main.includes("siteThermalPipes:hsHeatResolve"));
console.log("Site thermal: stable cross-plan references, placement, elevations, missing/hidden building and renderer integration passed");
