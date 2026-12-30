// Historic release checks, now executed against the maintained implementations
// rather than extracting functions from minifier-specific JavaScript text.
import assert from "node:assert/strict";
import {test} from "node:test";
import * as three from "three";
import {hsInfoRows,hsInfoLayout,hsInfoWorldWidth,hsInfoParts,hsHeaterActive,hsPipeActive,thermalPortPoint,resolveThermalPoint,temperatureColor} from "./thermal-visuals.js";
import {hsThermalKinds,hsThermalRoofPlacement,localThermalMethods} from "./components/local-thermal-editor.js";
import {hsHeatDefaultRoute,hsHeatInsertIndex,hsHeatEditorClass} from "./site-thermal-editor.js";
import {hsHeatCatalog,hsHeatResolve} from "./site-thermal-geometry.ts";
import {makeThermalLayer} from "./viewer/thermal-renderer.js";
import {thermalOcclusion} from "./viewer/thermal-entry.js";
import {dormerWallTop,splitRoofJumpPatches,roofJumpSideBands,topJump,hsSlabSegments} from "./viewer/build.ts";
import {outsideRects} from "./viewer/roof.ts";
import {hsStairLayout,hsStairVariant,hsStairHoles} from "./stairs.ts";
import {defineDashboardSupport} from "./dashboard-support.js";
import {styleById} from "./looks.ts";

const tank=(id,x=0,z=0)=>({id,name:id,x,z,y:0,diameter:1,height:2,ports:[{id:"s",name:"VL",height:100,angle:0,role:"supply",diameter:.05},{id:"r",name:"RL",height:0,angle:90,role:"return",diameter:.05}]});
const building=(elevation,t)=>({settings:{},floors:[{id:"eg",name:"EG",elevation,rooms:[],thermal:{tanks:[t],pipes:[]}}]});
const main=building(0,tank("same")),annex=building(3,tank("same",2)),other={id:"annex",building:annex,site:{on:true,x:40,y:5,rot:90}};
const catalog=hsHeatCatalog(main,[other]),ap=catalog.ports.find(p=>p.ref.plan==="main"&&p.ref.port==="s"),bp=catalog.ports.find(p=>p.ref.plan==="annex"&&p.ref.port==="s");
const pipe={id:"p",role:"supply",diameter:.032,entity:"switch.pump",points:[ap.ref,{x:20,y:-.5,z:0},bp.ref]};
class NativeElement {isConnected=true;remove(){this.isConnected=false;this.removed=true;}}
const HeatEditor=hsHeatEditorClass({LitElement:NativeElement,html:()=>null,css:()=>null,svg:()=>null,nothing:null});

test("historic property heating: rotation, elevation, hidden plans, manual routing and native removal",async()=>{
  assert.equal(catalog.tanks.length,2);assert.equal(catalog.ports.length,4);
  const projected=hsHeatResolve([pipe],catalog)[0];
  assert.deepEqual(projected.points[0],{x:0,y:2,z:.6});
  assert.ok(Math.abs(projected.points[2].x-39.4)<1e-8);
  assert.equal(projected.points[2].z,7);assert.equal(projected.points[2].y,5);
  assert.equal(hsHeatResolve([pipe],hsHeatCatalog(main,[{...other,site:{...other.site,on:false}}])).length,0);
  assert.equal(hsHeatResolve([pipe],hsHeatCatalog(main,[{...other,building:building(3,tank("different"))}])).length,0);
  const route=hsHeatDefaultRoute(ap,bp);
  assert.equal(route.length,4);assert.equal(route[0].z,ap.point.z+.3);
  assert.ok(Math.abs(route[3].x-bp.point.x+.3)<1e-9);
  assert.deepEqual(route[1],{...route[0],y:-.5});assert.deepEqual(route[2],{...route[3],y:-.5});
  assert.equal(hsHeatDefaultRoute(ap,ap),null);
  assert.equal(hsHeatInsertIndex([ap.point,...route,bp.point],{x:(route[1].x+route[2].x)/2,y:-.5,z:(route[1].z+route[2].z)/2}),2);
  assert.equal(Object.hasOwn(HeatEditor.prototype,"remove"),false);
  const editor=new HeatEditor();editor.hass={user:{is_admin:true}};editor.plans=[{id:"main"},other];
  editor.buildings=new Map([["main",{...main,settings:{homestudio_site_thermal:[pipe]}}],["annex",annex]]);
  let confirms=0,saves=0;const oldConfirm=globalThis.confirm;
  globalThis.confirm=()=>{confirms++;return true};
  try{
    editor.saveNetwork=async()=>{saves++};editor.remove();
    await editor.deletePipe(pipe);
    assert.equal(editor.removed,true);assert.equal(confirms,0);assert.equal(saves,0);
    editor.isConnected=true;await editor.deletePipe(undefined);await editor.deletePipe({id:"missing"});
    assert.equal(confirms,0);await editor.deletePipe(pipe);assert.equal(confirms,1);assert.equal(saves,1);
    editor.newPipe("supply");editor.choose("from",ap.key);editor.choose("to",bp.key);
    assert.deepEqual(editor._draft.waypoints,route);assert.equal(editor.draftPipe.points.length,6);
    editor.patch({waypoints:[{x:1,y:-.7,z:2}]});editor.choose("to",catalog.ports.find(p=>p.ref.plan==="annex"&&p.ref.port==="r").key);
    assert.deepEqual(editor._draft.waypoints,[{x:1,y:-.7,z:2}]);
    editor.newPipe("return");editor.choose("from",ap.key);editor.choose("to",bp.key);
    editor.choose("to",catalog.ports.find(p=>p.ref.plan==="main"&&p.ref.port==="r").key);
    assert.equal(editor._draft.waypoints.length,0);
  }finally{globalThis.confirm=oldConfirm}
});

test("historic local thermal routes and solar collectors share the renderer's anchor points",()=>{
  const rt={...tank("same"),rotation:90,ports:[{...tank("t").ports[0],angle:0},{...tank("t").ports[1],angle:0}]};
  assert.ok(Math.abs(thermalPortPoint(rt,rt.ports[0]).x-.6)<1e-8);
  assert.equal(resolveThermalPoint({port:"same:r"},[rt]).y,0);
  const roof={key:"roof:a",ls:4,lu:5,pitch:30,o:[0,3,0],eu:[1,0,0],es:[0,.5,Math.sqrt(.75)],n:[0,Math.sqrt(.75),-.5],span:()=>[0,5]};
  const place=hsThermalRoofPlacement(roof,{elevation:0});
  assert.equal(place.roof_face,"roof:a");assert.equal(place.pitch,30);assert.ok(place.y>3);
  assert.equal(hsThermalRoofPlacement({...roof,ls:12,lu:16,span:()=>[0,16]},{elevation:0}).diameter,8);
  const solar={...tank("solar"),...place,kind:"solar_thermal",ports:[{...rt.ports[0],height:50},{...rt.ports[1],height:50,angle:180}]};
  const ports=hsHeatCatalog(building(0,solar),[]).ports;
  for(const port of solar.ports){const {x,y,z}=thermalPortPoint(solar,port);assert.deepEqual(ports.find(p=>p.ref.port===port.id).point,{x,y,z});}
  assert.ok(ports[0].point.y>ports[1].point.y);
  const doc={tanks:[rt,{...rt,id:"other",x:5}],pipes:[]};
  const editor=Object.assign(localThermalMethods({html:()=>null,svg:()=>null,nothing:null,uid:()=>"new-pipe"}),{isAdmin:true,_doc:{settings:{}},floor:{thermal:doc},_thermalAction:"pipe",_thermalDraft:[],_thermalEnd:null,_thermalRole:"return",thermalChange(fn){fn(doc)}});
  editor.thermalChooseEndpoint("from","same:r");editor.thermalChooseEndpoint("to","other:r");
  assert.equal(editor.thermalDraftPoints().length,2);assert.equal(doc.pipes.length,0);
  editor._thermalDraft.push({x:2.31,y:.17,z:3.14});editor.thermalChooseEndpoint("to","same:r");
  assert.equal(editor._thermalEnd.port,"other:r");editor.thermalChooseEndpoint("from","same:s");editor.finishThermalPipe();
  assert.deepEqual(doc.pipes[0].points.map(p=>p.port??p),["same:s",{x:2.31,y:.17,z:3.14},"other:r"]);
  assert.equal(doc.pipes[0].role,"return");assert.equal(editor._thermalEnd,null);
});

test("historic glass card data, independent scale and width, status dot, heater and pump states",()=>{
  for(const v of ["on","heating","running","1200"])assert.equal(hsHeaterActive(v),true);
  for(const v of [undefined,null,""," ","off","unknown","unavailable","0","-1"])assert.equal(hsHeaterActive(v),false);
  assert.equal(hsPipeActive({entity:"switch.legacy",attachments:[{kind:"pump",entity:"switch.pump"}]},{"switch.legacy":{state:"on"},"switch.pump":{state:"off"}}),false);
  assert.equal(hsPipeActive({entity:"sensor.flow"},{"sensor.flow":{state:"2.5"}}),true);
  const t={...tank("tank"),top:"sensor.top",infoCard:{supply:"sensor.vl",return:"sensor.rl",status:"switch.pump",rate:"sensor.flow",showRate:true,showTop:true,showExtra:true,extra:"sensor.power",extraLabel:"Leistung"}};
  const states={"sensor.vl":{state:"65",attributes:{unit_of_measurement:"°C"}},"sensor.rl":{state:"113",attributes:{unit_of_measurement:"°F"}},"switch.pump":{state:"on"},"sensor.flow":{state:"12.5",attributes:{unit_of_measurement:"l/min"}},"sensor.top":{state:"unknown"},"sensor.power":{state:"8.2",attributes:{unit_of_measurement:"kW"}}};
  const rows=hsInfoRows(t,states),val=name=>rows.find(r=>r.label===name).value;
  assert.equal(val("Spreizung ΔT"),"20,0 K");assert.equal(val("Pumpe"),"Läuft");assert.equal(val("Durchfluss"),"12,5 l/min");assert.equal(val("Oben"),"–");assert.equal(val("Leistung"),"8,2 kW");
  assert.ok(!hsInfoRows({...t,infoCard:{...t.infoCard,showSupply:false,showStatus:false}},states).some(r=>r.label==="Vorlauf"||r.label==="Pumpe"));
  const unavailable=hsInfoRows(t,{...states,"sensor.rl":{state:"unavailable"},"switch.pump":{state:"unavailable"}});
  assert.equal(unavailable.find(r=>r.label==="Spreizung ΔT").value,"–");assert.equal(hsInfoParts(unavailable,{}).status.dot,null);
  assert.equal(hsInfoParts(rows,{}).status.dot,true);assert.ok(!hsInfoParts(rows,{}).rows.some(r=>r.label==="Pumpe"));
  assert.equal(hsInfoParts(hsInfoRows(t,{...states,"switch.pump":{state:"off"}}),{}).status.dot,false);
  assert.equal(hsInfoParts(rows,{statusMode:"text"}).status,null);assert.ok(hsInfoParts(rows,{statusMode:"text"}).rows.some(r=>r.label==="Pumpe"));
  const base=hsInfoLayout({}),wide=hsInfoLayout({width:1.5}),scaled=hsInfoLayout({scale:1.5});
  assert.equal(base.width,384);assert.equal(wide.width,576);assert.equal(scaled.width,384);
  assert.ok(Math.abs(wide.base/wide.width-base.base/base.width)<1e-10);
  const perPixel=2*Math.tan(Math.PI/8)/800,px=(d,l=base,v=1500)=>hsInfoWorldWidth(l,d,perPixel,v)/(d*perPixel);
  let previous=Infinity;
  for(const d of [.5,1,5,10,20,50,100,500]){assert.ok(px(d)>=30-1e-9&&px(d)<=300+1e-9&&px(d)<=previous+1e-9);previous=px(d);assert.ok(px(d,hsInfoLayout({scale:2,width:2}),600)<=240+1e-9);}
  assert.ok(px(5)>250&&px(10)>150&&px(20)<100&&px(50)<45&&px(100)<35);
  assert.ok(px(20,scaled)>px(20)&&px(20,wide)>px(20));
});

test("all eight heater models generate real geometry and tank palette interpolates the measured levels",()=>{
  const old=globalThis.document;globalThis.document={createElement:()=>({})};
  try{
    const Layer=makeThermalLayer(three);
    assert.equal(Object.keys(hsThermalKinds).length,8);
    for(const kind of Object.keys(hsThermalKinds)){
      const l=new Layer({tanks:[{...tank(kind),...hsThermalKinds[kind],kind,pitch:30}],pipes:[]});
      assert.equal(l.tanks.length,1);assert.equal(l.tanks[0].badges.length,3);
      let meshes=0;l.group.traverse(o=>{if(o.isMesh){meshes++;assert.ok(o.geometry.getAttribute("position").count>0);}});
      assert.ok(meshes>0,kind);l.dispose();
    }
    const colors=[],attrs={color:{setXYZ:(i,...v)=>colors[i]=v},position:{count:3,getY:i=>[-.86,0,.86][i]}};
    const record={tank:{height:2},body:{geometry:{getAttribute:k=>attrs[k]}},values:[20,null,80]};
    Layer.prototype.paint(record);assert.deepEqual(colors,[temperatureColor(20),temperatureColor(50),temperatureColor(80)]);
    record.values=[null,60,null];Layer.prototype.paint(record);assert.deepEqual(colors,[temperatureColor(60),temperatureColor(60),temperatureColor(60)]);
    for(let t=0;t<=100;t+=.25){const [r,g,b]=temperatureColor(t);assert.ok(g<=Math.max(r,b));}
  }finally{globalThis.document=old}
});

test("thermal badge and picking occlusion agrees with glass and opaque wall masks",()=>{
  let intersections=[],fold=0;
  class Ray{set(){}intersectObjects(){return intersections;}}
  const wall={visible:true,geometry:{getAttribute:()=>({getX:()=>fold})}},slab={visible:true};
  const floor={wallMesh:wall,floorMesh:slab,group:{visible:true},o:1,geo:{},mask:{standing:{value:65535},glass:{value:1}}};
  const viewer={floors:[floor],camera:{position:{}},root:{updateMatrixWorld(){}}};
  const blocked=thermalOcclusion(viewer,Ray,new Map([["f",{}]]),"normal"),pt={clone:()=>({sub(){return this},length:()=>10,normalize(){return this}})},hit={object:wall,face:{a:0},faceIndex:0};
  intersections=[hit];assert.equal(blocked(pt),false);fold=1;assert.equal(blocked(pt),true);fold=32;assert.equal(blocked(pt),false);fold=33;assert.equal(blocked(pt),true);
  fold=0;intersections=[hit,{object:slab}];assert.equal(blocked(pt),true);
  assert.equal(thermalOcclusion(viewer,Ray,new Map([["f",{}]]),"off"),null);
});

test("historic roof jumps, dormers, eave cut, open slab edge and stair variants",()=>{
  const poly=[[0,-.24],[.3,-.24],[.3,0],[0,0]];
  for(const top of [(x,z)=>z<-.12?1:2.5,(x,z)=>x+z<.03?1:2.5,(x)=>x<.13?1:2.5]){
    const patches=splitRoofJumpPatches(poly,top,topJump);assert.equal(patches.length,2);
    for(const p of patches){assert.equal(new Set(p.poly.map(q=>top(...q))).size,1);assert.ok(p.poly.map((q,i)=>roofJumpSideBands(p.seams,q,p.poly[(i+1)%p.poly.length],top)).find(Boolean));}
  }
  assert.equal(splitRoofJumpPatches(poly,(x,z)=>1+2*x+z,topJump).length,1);
  const wall={a:[0,0],b:[3,0],left:.12,right:.12};
  for(const [raw,x,z,expected] of [[(x,z)=>z<0?1+x*.3:2.5,1,-.12,2.5],[(x,z)=>1+x*.3+z,1,-.12,1.18],[(x)=>x<1?1:2.5,.9,-.12,1]])assert.ok(Math.abs(dormerWallTop(wall,x,z,raw(x,z),raw,topJump)-expected)<1e-7);
  const clipped=outsideRects([0,0,3],[10,0,3],[{u0:4,u1:6,v0:-1,v1:1}]);assert.equal(clipped.length,2);assert.ok(Math.abs(clipped[0][1][0]-4)<.001&&Math.abs(clipped[1][0][0]-6)<.001);
  const hole=[[[2,-1],[4,-1],[4,2],[2,2]]];assert.deepEqual(hsSlabSegments([0,0],[6,0],hole),[[[0,0],[2,0]],[[4,0],[6,0]]]);assert.deepEqual(hsSlabSegments([2,0],[4,0],hole),[]);
  for(const kind of ["straight","l","u","spiral"]){const l=hsStairLayout(kind==="u"?"stairs_u":"stairs",2,3,3.2,hsStairVariant(kind,17,360));assert.equal(l.treads.length,17);assert.ok(Math.abs(l.treads.at(-1).y-3.2)<1e-8);assert.ok(hsStairHoles({x:10,z:20,rotation:90,mirror:true},l).flat().every(([x,z])=>Math.abs(x-10)<=1.5+1e-8&&Math.abs(z-20)<=1+1e-8));}
});

test("weather forecast bounds and architecture looks live in the maintained modules",()=>{
  assert.ok(styleById("studio_arch"));assert.ok(styleById("studio_dusk"));
  const old=globalThis.customElements;globalThis.customElements={get:()=>undefined,define(){}};
  try{const support=defineDashboardSupport({LitElement:class{},html:()=>null,css:()=>null,nothing:null,weatherEntity:()=>null,icon:()=>null});
    assert.deepEqual(support.forecastRange([{temperature:5,templow:-1},{temperature:9,templow:4}]),{min:-1,span:10});
    assert.deepEqual(support.forecastRange([]),{min:0,span:1});
  }finally{globalThis.customElements=old;}
});
