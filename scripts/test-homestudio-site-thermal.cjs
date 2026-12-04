// Test the actual shipped site thermal helper, not an independent copy.
const fs=require("node:fs"),assert=require("node:assert/strict");
const main=fs.readFileSync("custom_components/homestudio/frontend/homestudio.js","utf8");
const viewer=fs.readFileSync("custom_components/homestudio/frontend/homestudio-3d.js","utf8");
const code=main.slice(main.indexOf("function hsPipeAt("),main.indexOf("function Fh("));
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

/* Regression: Lit calls native HTMLElement.remove() when changing tabs.
   The heat editor must never override that DOM lifecycle API. */
const classCode=main.slice(main.indexOf("function hsHeatEditorClass()"),main.lastIndexOf("customElements.get('homestudio-heat-site')"));
let detached=0,confirmCalls=0,saves=0;
class NativeElement {isConnected=true;remove(){detached++;this.isConnected=false}}
const HeatEditor=new Function("ne","se","confirm",code+"\n"+classCode+";return hsHeatEditorClass()")(NativeElement,()=>null,()=>{confirmCalls++;return true});
assert.equal(Object.hasOwn(HeatEditor.prototype,"remove"),false);
const editor=new HeatEditor();editor.hass={user:{is_admin:true}};editor.buildings=new Map([["main",{settings:{homestudio_site_thermal:[pipe]}}]]);editor.saveNetwork=async()=>{saves++};
editor.remove();assert.equal(detached,1);assert.equal(confirmCalls,0);assert.equal(saves,0);
const {hsHeatWrite}=new Function(code+";return {hsHeatWrite}")();
(async()=>{
 await editor.deletePipe(pipe);assert.equal(confirmCalls,0);
 editor.isConnected=true;await editor.deletePipe(undefined);assert.equal(confirmCalls,0);
 await editor.deletePipe({id:"missing"});assert.equal(confirmCalls,0);
 await editor.deletePipe(pipe);assert.equal(confirmCalls,1);assert.equal(saves,1);
 let attempt=0,rev=10,building={settings:{homestudio_site_thermal:[pipe]},floors:[]};
 await hsHeatWrite({read:async()=>({building,revision:rev}),write:async(updated,revision)=>{attempt++;assert.equal(revision,rev);if(attempt===1){rev++;building={...building,floors:[{id:"unrelated"}]};throw {code:"stale_plan"}}assert.deepEqual(updated.floors,[{id:"unrelated"}]);building=updated},old:[pipe],next:[],refresh:async()=>{}});
 assert.equal(attempt,2);assert.deepEqual(building.settings.homestudio_site_thermal,[]);
 let writes=0,refreshes=0;
 await assert.rejects(hsHeatWrite({read:async()=>({building,revision:rev}),write:async()=>writes++,old:[pipe],next:[],refresh:async()=>refreshes++}),/inzwischen geändert/);
 assert.equal(writes,0);assert.equal(refreshes,1);
 console.log("Site thermal regression: native removal, deliberate deletion, revision retry and conflict protection passed");
})().catch(err=>{console.error(err);process.exitCode=1});

const {hsPipeAt,hsPipeActive}=new Function(code+";return {hsPipeAt,hsPipeActive}")();
const route=[{x:0,y:0,z:0},{x:0,y:3,z:0},{x:4,y:3,z:0}];assert.deepEqual(hsPipeAt(route,3/7),{x:0,y:3,z:0,dx:0,dy:1,dz:0});assert.equal(hsPipeAt(route,5/7).x,2);
assert.equal(hsPipeActive({entity:"switch.legacy",attachments:[{kind:"pump",entity:"switch.pump"}]},{"switch.legacy":{state:"on"},"switch.pump":{state:"off"}}),false);
assert.equal(hsPipeActive({attachments:[{kind:"pump",entity:"switch.pump"}]},{"switch.pump":{state:"on"}}),true);
assert.equal(hsPipeActive({entity:"sensor.flow"},{"sensor.flow":{state:"2.5"}}),true);
const rotated=building(0,{...tank("same",0,0),rotation:90,ports:[{id:"s",name:"VL",height:100,angle:0,role:"supply"},{id:"r",name:"RL",height:0,angle:0,role:"return"}]});
const rc=hsHeatCatalog(rotated,[]);assert.ok(Math.abs(rc.ports[0].point.x-.6)<1e-8);assert.ok(Math.abs(rc.ports[1].point.x-.6)<1e-8);assert.equal(rc.ports[0].point.y,2);assert.equal(rc.ports[1].point.y,0);assert.notEqual(rc.ports[0].key,rc.ports[1].key);
const ed=fs.readFileSync("custom_components/homestudio/frontend/homestudio-editor.js","utf8");
const ep=new Function(ed.slice(ed.indexOf("function Li("),ed.indexOf("var no="))+";return {Li,Un}")();const vp=new Function(viewer.slice(viewer.indexOf("function Id("),viewer.indexOf("function Ld("))+";return {Id,Kb}")();
const rt=rotated.floors[0].thermal.tanks[0];assert.deepEqual(ep.Li(rt,rt.ports[0]),vp.Id(rt,rt.ports[0]));assert.equal(ep.Un({port:"same:r"},[rt]).y,0);assert.equal(vp.Kb({port:"same:s"},[rt]).y,2);
assert.ok(viewer.includes('r.pipe.direction==="reverse"'));assert.ok(ed.includes("thermalPickPort(key)"));console.log("Tank rotation, distinct same-side port heights, sensor placement and pump-driven animation passed");

/* v0.3.21: exercise shipped palette, interpolation and zoom scaling. */
const start=viewer.indexOf("function Ld("),end=viewer.indexOf("var Fd",start);
const color=new Function(viewer.slice(start,end)+";return Ld")();
assert.ok(color(75)[0]>color(75)[1]);
assert.ok(color(58)[0]>color(58)[1]&&color(58)[1]>color(58)[2]);
assert.ok(color(46)[0]>.9&&color(46)[1]>.7);
assert.ok(color(30)[2]>color(30)[1]&&color(30)[1]>color(30)[0]);
for(let t=0;t<=100;t+=.25){const [r,g,b]=color(t);assert.ok(g<=Math.max(r,b),"No green-dominant temperatures")}
const paintStart=viewer.indexOf("paint(t){if(!t.body)return;let e=t.body.geometry.getAttribute"),paintEnd=viewer.indexOf("paintBadges(t){",paintStart);
const paint=new Function(viewer.slice(start,end)+";return ({"+viewer.slice(paintStart,paintEnd)+"}).paint")();
const colors=[],attrs={color:{setXYZ:(i,...v)=>colors[i]=v},position:{count:3,getY:i=>[-.86,0,.86][i]}};
const testTank={tank:{height:2},body:{geometry:{getAttribute:k=>attrs[k]}},values:[20,null,80]};
paint(testTank);assert.deepEqual(colors,[color(20),color(50),color(80)]);
testTank.values=[null,60,null];paint(testTank);assert.deepEqual(colors,[color(60),color(60),color(60)]);
assert.ok(viewer.includes('depthTest:!1,depthWrite:!1,toneMapped:!1,opacity:1'));
assert.ok(viewer.includes('p.width=640,p.height=288'));
assert.ok(viewer.includes('this.siteThermalLayer.group.visible=this.thermalMode!=="off";'));
assert.ok(main.includes("siteNetworkView(building)"));
assert.ok(main.includes("dragWaypoint(e,index)"));
assert.ok(ed.includes('case"thermalmove"'));
console.log("Thermal v0.3.21: gradient interpolation, visible chips, zoom resolution and drag/selection hooks passed");

/* v0.3.22: actual shipped heater catalog and roof geometry. */
const kindsStart=ed.indexOf("const hsThermalKinds="),kindsEnd=ed.indexOf("function Va(",kindsStart);
const {hsThermalKinds,hsThermalRoofPlacement}=new Function(ed.slice(kindsStart,kindsEnd)+";return {hsThermalKinds,hsThermalRoofPlacement}")();
assert.equal(Object.keys(hsThermalKinds).length,8);
const roof={key:"roof:a",ls:4,lu:5,pitch:30,o:[0,3,0],eu:[1,0,0],es:[0,.5,Math.sqrt(.75)],n:[0,Math.sqrt(.75),-.5],span:()=>[0,5]};
const place=hsThermalRoofPlacement(roof,{elevation:0});
assert.equal(place.roof_face,"roof:a");assert.equal(place.pitch,30);assert.ok(place.y>3);assert.equal(place.rotation,0);
const collector={...tank("solar",0,0),...place,kind:"solar_thermal",ports:[{id:"s",name:"VL",height:50,angle:0,role:"supply"},{id:"r",name:"RL",height:50,angle:180,role:"return"}]};
for(const p of collector.ports){assert.deepEqual(ep.Li(collector,p),vp.Id(collector,p));const cat=hsHeatCatalog(building(0,collector),[]),point=cat.ports.find(q=>q.ref.port===p.id).point,local=vp.Id(collector,p);assert.deepEqual(point,{x:local.x,y:local.y,z:local.z})}
assert.ok(vp.Id(collector,collector.ports[0]).y>vp.Id(collector,collector.ports[1]).y);
const filters=main.match(/\?\/\^\(switch\|binary_sensor\|input_boolean\|sensor\|fan\).*?\.test\(id\):\/\^\(sensor\|input_number\).*?\.test\(id\)/g);assert.ok(filters?.length);
const selectEntity=new Function("id","pump","return pump"+filters.at(-1));assert.equal(selectEntity("sensor.pipe_temperature",false),true);assert.equal(selectEntity("switch.pump",true),true);assert.equal(selectEntity("light.living",false),false);
const devStart=viewer.indexOf("addDevice(t){"),devEnd=viewer.indexOf("paint(t){",devStart);
const pointClass=class {constructor(x=0,y=0,z=0){this.set(x,y,z)}set(x,y,z){Object.assign(this,{x,y,z});return this}copy(v){return this.set(v.x,v.y,v.z)}};
class Group {constructor(){this.children=[];this.position=new pointClass();this.rotation={x:0,y:0,z:0};this.scale=new pointClass();this.userData={};this.quaternion={setFromUnitVectors(){}}}add(...objects){this.children.push(...objects)}}
class Mesh extends Group {constructor(geometry,material){super();this.geometry=geometry;this.material=material}}
const Dummy=class {constructor(...args){this.args=args}};
const addDevice=new Function("Me","Et","Or","$t","_i","j","co","lo","en","Ue","Ta","Id","Fd","document","return ({"+viewer.slice(devStart,devEnd)+"}).addDevice")(Group,Mesh,Dummy,Dummy,Dummy,pointClass,Group,Dummy,Dummy,"srgb",()=>({scale:1}),vp.Id,()=>"#fff",{createElement:()=>({})});
for(const kind of Object.keys(hsThermalKinds).filter(k=>k!=="storage")){const context={group:new Group(),tanks:[],tube(){}};addDevice.call(context,{...tank(kind,0,0),...hsThermalKinds[kind],kind,pitch:30});assert.equal(context.tanks.length,1);assert.equal(context.tanks[0].badges.length,3);assert.ok(context.group.children[0].children[0].children.length>0,kind)}
assert.ok(viewer.includes("thermalOcclusion(){"));
console.log("Thermal v0.3.22: heater models, roof placement, cross-view connectors and entity domain filtering passed");

// v0.3.23: select both local endpoints before routing, preserve free waypoints and prevent self-connections.
const draftStart=ed.indexOf("thermalDraftPoints(){"),draftEnd=ed.indexOf("renderThermalPlan(e){",draftStart);
const DraftEditor=new Function("Un","Z","return class {"+ed.slice(draftStart,draftEnd)+"}")(ep.Un,()=> "new-pipe");
const localThermal={tanks:[rt,{...rt,id:"other",x:5}],pipes:[]};
const localEditor=Object.assign(new DraftEditor(),{isAdmin:true,_doc:{settings:{}},floor:{thermal:localThermal},_thermalAction:"pipe",_thermalDraft:[],_thermalEnd:null,_thermalRole:"return",thermalChange(fn){fn(localThermal)}});
localEditor.thermalChooseEndpoint("from","same:r");localEditor.thermalChooseEndpoint("to","other:r");
assert.equal(localEditor.thermalDraftPoints().length,2);
assert.equal(localThermal.pipes.length,0,"Selecting an endpoint must not auto-save");
localEditor._thermalDraft.push({x:2.31,y:.17,z:3.14});
localEditor.thermalChooseEndpoint("to","same:r");assert.equal(localEditor._thermalEnd.port,"other:r");
localEditor.thermalChooseEndpoint("from","same:s");assert.equal(localEditor._thermalDraft[0].port,"same:s");
localEditor.finishThermalPipe();assert.equal(localThermal.pipes.length,1);assert.equal(localThermal.pipes[0].role,"return");
assert.deepEqual(localThermal.pipes[0].points.map(p=>p.port??p),["same:s",{x:2.31,y:.17,z:3.14},"other:r"]);
assert.equal(localEditor._thermalEnd,null);
assert.ok(ed.includes("Startanschluss")&&ed.includes("Zielanschluss"));
assert.ok(main.includes('["x","X (m)"],["z","Z (m)"],["y","Höhe Y (m)"]'));

// Match the solid wall shader's actual standing/glass masks in the ray-based badge occlusion check.
let intersections=[];
class MockRay {set(){} intersectObjects(){return intersections}}
const occStart=viewer.indexOf("thermalOcclusion(){"),occEnd=viewer.indexOf("hsPickThermal(t,e){",occStart);
const occlusion=new Function("Ws","return ({"+viewer.slice(occStart,occEnd)+"}).thermalOcclusion")(MockRay);
let foldValue=0;
const wall={visible:true,geometry:{getAttribute:()=>({getX:()=>foldValue})}},slab={visible:true};
const floor={wallMesh:wall,floorMesh:slab,group:{visible:true},o:1,geo:{},mask:{standing:{value:65535},glass:{value:1}}};
const occlusionContext={thermalMode:"on",thermalLayers:new Map([["test",{}]]),floors:[floor],camera:{position:{}},root:{updateMatrixWorld(){}}};
const pt={clone:()=>({sub(){return this},length:()=>10,normalize(){return this}})};
const hit={object:wall,face:{a:0},faceIndex:0};
const isHidden=occlusion.call(occlusionContext);
intersections=[hit];assert.equal(isHidden(pt),false,"Glass front wall must not hide a badge");
foldValue=1;assert.equal(isHidden(pt),true,"Opaque wall must still hide a badge");
foldValue=32;assert.equal(isHidden(pt),false,"Lower glass wall must not hide a badge");
foldValue=33;assert.equal(isHidden(pt),true,"Opaque lower wall must hide a badge");
foldValue=0;intersections=[hit,{object:slab}];assert.equal(isHidden(pt),true,"Opaque slab behind glass still blocks");
console.log("Thermal v0.3.23: explicit local endpoints, precise coordinates and glass-aware badge occlusion passed");

assert.ok(!ed.includes("this._thermalDraftPoints("),"Thermal rendering must call thermalDraftPoints without a leading underscore");
assert.ok(ed.includes("this.thermalDraftPoints().length?T`<polyline"));

// v0.3.25: default property routing follows the port direction, then the common site elevation.
const {hsHeatDefaultRoute,hsHeatInsertIndex}=new Function(code+";return {hsHeatDefaultRoute,hsHeatInsertIndex}")();
const ap=catalog.ports.find(p=>p.key===JSON.stringify(["main","eg","same","s"]));
const bp=catalog.ports.find(p=>p.key===JSON.stringify(["annex","eg","same","s"]));
const route25=hsHeatDefaultRoute(ap,bp);
assert.equal(route25.length,4);
assert.ok(Math.abs(route25[0].z-ap.point.z-.3)<1e-9);
assert.ok(Math.abs(route25[3].x-bp.point.x+.3)<1e-9,"rotated target outlet direction");
assert.equal(route25[0].y,ap.point.y);assert.equal(route25[3].y,bp.point.y);
assert.deepEqual(route25[1],{...route25[0],y:-.5});assert.deepEqual(route25[2],{...route25[3],y:-.5});
assert.equal(hsHeatDefaultRoute(ap,ap),null);
assert.equal(hsHeatInsertIndex([ap.point,...route25,bp.point],{x:(route25[1].x+route25[2].x)/2,y:-.5,z:(route25[1].z+route25[2].z)/2}),2);
const routeEditor=new HeatEditor();routeEditor.hass={user:{is_admin:true}};
routeEditor.plans=[{id:"main",name:"Haus"},{id:"annex",name:"Scheune",site:other.site}];
routeEditor.buildings=new Map([["main",{...mainB,settings:{}}],["annex",annex]]);
routeEditor.newPipe("supply");routeEditor.choose("from",ap.key);assert.equal(routeEditor._draft.waypoints.length,0);
routeEditor.choose("to",bp.key);assert.deepEqual(routeEditor._draft.waypoints,route25);
assert.equal(routeEditor.draftPipe.points.length,6);
assert.equal(routeEditor._height,-.5);
routeEditor.patch({waypoints:[{x:1,y:-.7,z:2}]});
routeEditor.choose("to",catalog.ports.find(p=>p.ref.plan==="annex"&&p.ref.port==="r").key);
assert.deepEqual(routeEditor._draft.waypoints,[{x:1,y:-.7,z:2}],"changing endpoints must not overwrite manual edits");
routeEditor.newPipe("return");routeEditor.choose("from",ap.key);routeEditor.choose("to",bp.key);
assert.equal(routeEditor._draft.waypoints.length,4);
routeEditor.choose("to",catalog.ports.find(p=>p.ref.plan==="main"&&p.ref.port==="r").key);
assert.equal(routeEditor._draft.waypoints.length,0,"same-building pipes retain manual routing");
console.log("Thermal v0.3.25: automatic 30 cm outlets, buried route, rotated endpoints and manual editing passed");

// v0.3.26: live info card display, temperature conversion and unavailable states.
const infoStart=viewer.indexOf("function hsInfoRows("),infoEnd=viewer.indexOf("function Ta(",infoStart);
const infoRows=new Function(viewer.slice(infoStart,infoEnd)+";return hsInfoRows")();
const cardTank={...rt,top:"sensor.top",infoCard:{enabled:true,supply:"sensor.vl",return:"sensor.rl",status:"switch.pump",rate:"sensor.flow",showRate:true,showTop:true,showExtra:true,extra:"sensor.power",extraLabel:"Leistung"}};
const states={"sensor.vl":{state:"65",attributes:{unit_of_measurement:"°C"}},"sensor.rl":{state:"113",attributes:{unit_of_measurement:"°F"}},"switch.pump":{state:"on"},"sensor.flow":{state:"12.5",attributes:{unit_of_measurement:"l/min"}},"sensor.top":{state:"unknown"},"sensor.power":{state:"8.2",attributes:{unit_of_measurement:"kW"}}};
let rows=infoRows(cardTank,states);assert.equal(rows.find(r=>r.label==="Spreizung ΔT").value,"20,0 K");assert.equal(rows.find(r=>r.label==="Pumpe").value,"Läuft");assert.equal(rows.find(r=>r.label==="Durchfluss").value,"12,5 l/min");assert.equal(rows.find(r=>r.label==="Oben").value,"–");assert.equal(rows.find(r=>r.label==="Leistung").value,"8,2 kW");
rows=infoRows({...cardTank,infoCard:{...cardTank.infoCard,showSupply:false,showStatus:false}},states);assert.ok(!rows.some(r=>r.label==="Vorlauf"||r.label==="Pumpe"));assert.equal(rows.find(r=>r.label==="Spreizung ΔT").value,"20,0 K");
rows=infoRows(cardTank,{...states,"sensor.rl":{state:"unavailable"},"switch.pump":{state:"unavailable"}});assert.equal(rows.find(r=>r.label==="Spreizung ΔT").value,"–");assert.equal(rows.find(r=>r.label==="Pumpe").value,"–");
assert.equal(infoRows({...rt,infoCard:{}},{}).length,0);
const large=hsThermalRoofPlacement({...roof,ls:12,lu:16,span:()=>[0,16]},{elevation:0});assert.equal(large.diameter,8);
assert.ok(ed.includes('n.kind==="solar_thermal"?20:3'));assert.ok(ed.includes("Punkt danach einfügen"));assert.ok(ed.includes("Punkt entfernen"));assert.ok(ed.includes("Glas-Infokarte"));
console.log("Thermal v0.3.26: configurable live card, delta T, missing data, larger solar collector and local route editing passed");

// v0.3.29: responsive zoom curve, larger close up and smaller in overview.
const {hsInfoLayout,hsInfoWorldWidth,hsInfoParts}=new Function(viewer.slice(infoStart,infoEnd)+";return {hsInfoLayout,hsInfoWorldWidth,hsInfoParts}")();
const layout27=hsInfoLayout({}),wide27=hsInfoLayout({width:1.5}),scale27=hsInfoLayout({scale:1.5});
assert.equal(layout27.width,384);assert.equal(wide27.width,576);assert.equal(scale27.width,384);
assert.ok(Math.abs(wide27.base/wide27.width-layout27.base/layout27.width)<1e-10,"Changing width must not stretch text or change card height");
const perPixel=2*Math.tan(45*Math.PI/360)/800;
const pxAt=(distance,layout=layout27,viewport=1500)=>hsInfoWorldWidth(layout,distance,perPixel,viewport)/(distance*perPixel);
let previous=Infinity;
for(const distance of [0.5,1,5,10,20,50,100,500]){
 const px=pxAt(distance);
 assert.ok(px>=30-1e-9&&px<=300+1e-9,"Default card must remain within safe bounds");
 assert.ok(px<=previous+1e-9,"Zooming out must never increase screen size");
 previous=px;
 assert.ok(pxAt(distance,hsInfoLayout({scale:2,width:2}),600)<=240+1e-9,"Respect small viewport cap");
}
assert.ok(pxAt(5)>250 && pxAt(10)>150 && pxAt(20)<100 && pxAt(50)<45 && pxAt(100)<35,"Cards must grow nearby and shrink in overview");
assert.ok(pxAt(20,scale27)>pxAt(20) && pxAt(20,wide27)>pxAt(20),"Width and scale settings still apply");
assert.ok(viewer.includes("forward:this.camera.getWorldDirection(new j)"));
assert.ok(viewer.includes("world.sub(camera).dot(projection.forward)"));
assert.ok(hsInfoWorldWidth(wide27,50,perPixel,1500)>hsInfoWorldWidth(layout27,50,perPixel,1500));
const parts27=hsInfoParts(infoRows(cardTank,states),{});assert.equal(parts27.status.dot,true);assert.ok(!parts27.rows.some(r=>r.label==="Pumpe"));
assert.equal(hsInfoParts(infoRows(cardTank,{...states,"switch.pump":{state:"off"}}),{}).status.dot,false);
assert.equal(hsInfoParts(infoRows(cardTank,{...states,"switch.pump":{state:"unavailable"}}),{}).status.dot,null);
assert.equal(hsInfoParts(infoRows(cardTank,states),{statusMode:"text"}).status,null);
assert.ok(hsInfoParts(infoRows(cardTank,states),{statusMode:"text"}).rows.some(r=>r.label==="Pumpe"));
assert.ok(ed.includes("Kartenbreite (%)"));assert.ok(ed.includes("Symbol oben rechts"));
console.log("Thermal v0.3.29: independent width, responsive zoom and header status icon passed");
