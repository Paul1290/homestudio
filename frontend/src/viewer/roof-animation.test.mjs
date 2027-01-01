import assert from "node:assert/strict";
import { test } from "node:test";
import { BoxGeometry, Group, Mesh, PerspectiveCamera, Raycaster, Vector3 } from "three";
import { FloorplanViewer, thermalLib } from "./viewer3d.ts";
import { createThermalController } from "./thermal-entry.js";
import { zoomPercent, zoomOpacity, roofStep } from "./roof-animation.ts";

test("zoom uses the whole travel from saved view to nearest stop, with bounded intervals",()=>{
  assert.equal(zoomPercent(24,22,2),0);
  assert.equal(zoomPercent(14,22,2),40);
  assert.equal(zoomPercent(2,22,2),100);
  assert.equal(zoomOpacity(20,{}),1);
  assert.equal(zoomOpacity(40,{}),.5);
  assert.equal(zoomOpacity(55,{}),0);
  assert.equal(zoomOpacity(95,{roof_fade_start:90,roof_fade_range:30}),.5);
  assert.equal(zoomOpacity(30,{roof_animation:false}),0);
  assert.equal(roofStep(0,1,100,{roof_duration:400}),.25);
  assert.equal(roofStep(.25,0,50,{roof_duration:400}),.125);
  assert.equal(roofStep(1,.4,16,{roof_duration:0}),.4);
});

// Exercise the real placement and picking paths without a GPU or a page.
function fixture(){
  const floor={id:"ground",elevation:0,height:3};
  const fv={group:new Group(),floor,o:1,y:0,ty:0,wallMesh:{visible:false},floorMesh:{visible:false}};
  const part=face=>({group:new Group(),floorId:floor.id,rideId:floor.id,base:3,rest:3,low:0,faces:[face],lift:true});
  const roof={group:new Group(),wins:new Group(),parts:[part("main:a"),part("shed:top")],below:[],
    solid:{},lines:{},glass:{},live:{},roofWinGlass:{},cheekSolid:{}};
  const viewer=Object.assign(Object.create(FloorplanViewer.prototype),{
    root:new Group(),roof,roofO:0,floors:[fv],floorMap:new Map([[floor.id,fv]]),floorId:null,thermalMode:"normal",
    building:{settings:{}},camera:new PerspectiveCamera(),size:{w:800,h:600},startView:{radius:22},
    controls:{view:{radius:22},minRadius:2},roofAnimation:{},invalidate(){},applyFloor(){},
    redraws:0,buildSunFx(){this.redraws++;}
  });
  viewer.root.add(fv.group);
  viewer.camera.position.set(0,10,0);
  viewer.camera.lookAt(0,0,0);
  viewer.placeRoof();
  return viewer;
}

test("auto, manual, always and hidden modes restore after focus without rebuilding the roof",()=>{
  const v=fixture(),roof=v.roof;
  v.controls.view.radius=14;
  v.setRoofAnimation({roof_lift:4,roof_duration:600});
  assert.equal(v.placeRoof(150),true);
  assert.equal(v.roofShown(),.75);
  assert.equal(roof.parts[0].group.position.y,4);
  assert.equal(v.placeRoof(150),false);
  assert.equal(v.roofShown(),.5);
  assert.equal(roof.parts[0].group.position.y,5);
  v.setRoofAnimation({roof_fade_only:true});
  v.placeRoof();
  assert.equal(roof.parts[0].group.position.y,3);
  v.setRoofAnimation({roof_animation:false});
  v.placeRoof(16);
  assert.equal(v.roofShown(),0);
  assert.equal(roof.parts[0].group.position.y,3);
  v.setRoofAnimation({roof_mode:"always"});
  v.wallMode="cut";
  v.placeRoof();
  assert.equal(v.roofShown(),1);
  for(const [mode,hide,expected] of [["always",false,1],["manual",true,0],["manual",false,1],["hidden",false,0],["auto",false,.5]]){
    v.wallMode="auto";
    v.setRoofAnimation({roof_mode:mode});
    v.setHideRoof(hide);
    v.placeRoof();
    assert.equal(v.roofShown(),expected);
    v.setThermalMode("focus");
    assert.equal(roof.group.visible,false);
    assert.equal(roof.wins.visible,false);
    v.setThermalMode("normal");
    v.placeRoof(600);
    assert.equal(v.roofShown(),expected);
    assert.equal(v.roof,roof);
  }
  assert.ok(v.redraws>0);
  const count=v.redraws;
  v.placeRoof(16);
  assert.equal(v.redraws,count);
});

test("collectors, badges and picking follow the correct roof, free-standing units stay on the floor",t=>{
  const old=globalThis.document;
  globalThis.document={createElement:()=>({getContext:()=>null})};
  t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document;});
  const v=fixture(),fv=v.floors[0];
  const tank={x:0,y:3,z:0,height:.3,diameter:1,kind:"solar_thermal",ports:[],top:"sensor.temp",infoCard:{enabled:true,showTop:true}};
  fv.floor.thermal={pipes:[],tanks:[
    {...tank,id:"onroof",roof_face:"main:a"},{...tank,id:"shed",roof_face:"shed:top",x:4},
    {...tank,id:"garden",y:0,x:8}
  ]};
  const hooks=createThermalController(v,thermalLib);
  const states={"sensor.temp":{state:"47"}};
  hooks.sync();
  hooks.update(states,"normal");
  const [garden,house,shed]=hooks.layers.values();
  v.controls.view.radius=14;
  v.placeRoof();
  v.roof.parts[1].group.position.y+=2;
  hooks.step(0,16);
  assert.ok(Math.abs(house.group.position.y-1.1)<1e-8);
  assert.ok(Math.abs(shed.group.position.y-3.1)<1e-8);
  assert.equal(garden.group.position.y,0);
  assert.equal(house.tanks[0].badges[2].sprite.material.opacity,.5);
  assert.equal(house.tanks[0].info.sprite.material.opacity,.5);
  assert.equal(garden.tanks[0].info.sprite.material.opacity,1);
  assert.equal(garden.tanks[0].info.sprite.material.depthTest,false);
  v.thermalLabelDistances={badges:1,cards:1};
  hooks.step(0,16);
  assert.equal(garden.tanks[0].badges[2].sprite.visible,false);
  assert.equal(garden.tanks[0].info.sprite.visible,false);
  v.thermalLabelDistances={badges:30,cards:30};
  hooks.step(0,16);
  assert.equal(garden.tanks[0].badges[2].sprite.visible,true);
  delete v.thermalLabelDistances;
  const pick=x=>{
    const ray=new Raycaster(new Vector3(x,10,0),new Vector3(0,-1,0));
    ray.camera=v.camera;
    return hooks.pick(ray)?.id;
  };
  assert.equal(pick(0),"onroof");
  assert.equal(pick(4),"shed");
  hooks.update(states,"focus");
  assert.equal(v.roof.group.visible,false);
  assert.equal(house.group.visible,true);
  assert.equal(shed.group.visible,true);
  assert.equal(house.group.position.y,0,"no roof animation lift in heat focus");
  assert.equal(house.opacity,1);
  assert.equal(pick(0),"onroof");
  assert.equal(pick(8),"garden");
  v.controls.view.radius=3;
  v.setCollectorFace("main:a");
  hooks.step(0,16);
  assert.equal(v.roofShown(),0);
  assert.equal(pick(0),"onroof");
  assert.equal(pick(4),"shed");
  v.setCollectorFace();
  assert.equal(v.roofShown(),0);
  v.controls.view.radius=22;
  hooks.update(states,"normal");
  v.placeRoof();
  hooks.step(0,16);
  assert.equal(pick(0),"onroof");
  v.controls.view.radius=3;
  v.setCollectorFace("main:a");
  assert.equal(v.roofShown(),1,"ordinary selection keeps its supporting roof");
  v.setCollectorFace();
  hooks.step(0,16);
  assert.equal(pick(0),undefined,"a normal zoom still hides the roof and collector together");
  assert.equal(hooks.mounted.children[0],house.group);
  hooks.clear();
  assert.equal(hooks.mounted.parent,null);
  assert.equal(hooks.mounted.children.length,0);
});

test("a manually enabled roof cannot float over an isolated floor",()=>{
  const v=fixture();
  v.floors.push({...v.floors[0],floor:{id:"upper",elevation:3,height:3}});
  v.floorId="ground";
  v.setRoofAnimation({roof_mode:"manual"});
  v.placeRoof(16);
  assert.equal(v.roof.group.visible,false);
  v.floorId=null;
  v.placeRoof();
  assert.equal(v.roof.group.visible,true);
});

test("a nearer wall or roof hides a building pin, geometry beyond the pin does not",()=>{
  const v=fixture(),fv=v.floors[0],anchor=new Vector3(0,0,0);
  fv.floorMesh=new Mesh(new BoxGeometry());
  fv.wallMesh=new Mesh(new BoxGeometry());
  fv.group.add(fv.floorMesh,fv.wallMesh);
  fv.group.position.y=-3;
  v.root.updateMatrixWorld(true);
  assert.equal(v.buildingBlocked(anchor),false);
  fv.wallMesh.position.y=7;
  v.root.updateMatrixWorld(true);
  assert.equal(v.buildingBlocked(anchor),true);
  fv.group.visible=false;
  const roof=new Mesh(new BoxGeometry());
  roof.position.y=5;
  v.roof.group.add(roof);
  v.roof.group.updateMatrixWorld(true);
  assert.equal(v.buildingBlocked(anchor),true);
  const raised=anchor.clone();
  v.raiseBuildingLabel(raised);
  assert.ok(raised.y>5.5);
  assert.equal(v.buildingBlocked(raised),false);
  roof.visible=false;
  assert.equal(v.buildingBlocked(anchor),false);
  roof.visible=true;
  roof.material.opacity=.1;
  assert.equal(v.buildingBlocked(anchor),false);
});

test("boiler cards stay together and cannot appear through a wall or another card",async()=>{
  const {makeThermalLayer}=await import("./thermal-renderer.js");
  const layer=new (makeThermalLayer(thermalLib))({tanks:[],pipes:[]});
  const camera=new PerspectiveCamera(50,1.5,.01,100);
  camera.position.set(0,1,10);
  camera.updateMatrixWorld();
  const projection={camera,occupied:[],forward:camera.getWorldDirection(new Vector3()),metersPerPixel:.0015,viewportWidth:900};
  const sprite=new Group();
  new Group().add(sprite);
  const record={tank:{height:2,diameter:1,infoCard:{}},info:{sprite,valid:true,aspect:.5}};
  const place=blocked=>layer.placeInfoCard(record,camera.position,blocked,projection);
  place(point=>point.x===0);
  assert.equal(sprite.visible,false);
  place(point=>point.y>1.01);
  assert.equal(sprite.visible,false);
  place(()=>false);
  assert.equal(sprite.visible,true);
  const preferred=sprite.position.x;
  place(()=>false);
  assert.equal(sprite.visible,true);
  assert.ok(preferred*sprite.position.x<0,"the second card may use the other side");
  projection.occupied=[{x:0,y:0,w:2,h:2}];
  place(()=>false);
  assert.equal(sprite.visible,false);
  projection.occupied.length=0;
  projection.cardDistance=8;
  place(()=>false);
  assert.equal(sprite.visible,false);
  projection.cardDistance=20;
  place(()=>false);
  assert.equal(sprite.visible,true);
  projection.occupied.length=0;
  projection.cardDistance=0;
  place(()=>false);
  assert.equal(sprite.visible,false);
});

test("thermal distance applies to pipe labels too, with zero explicitly disabling them",async()=>{
  const {makeThermalLayer}=await import("./thermal-renderer.js");
  const layer=new (makeThermalLayer(thermalLib))({tanks:[],pipes:[]});
  const camera=new Vector3(0,0,10),sprite=new Group(),parent=new Group();
  parent.add(sprite);sprite.userData.thermalBase=.62;
  layer.attachments.push({sprite});
  layer.step(0,16,camera,null,{pipeDistance:9});
  assert.equal(sprite.visible,false);
  layer.step(0,16,camera,null,{pipeDistance:10});
  assert.equal(sprite.visible,true);
  layer.step(0,16,camera,null,{pipeDistance:0});
  assert.equal(sprite.visible,false);
});

test("floor navigation hides site and other-level heating layers, including stacked reference floors",()=>{
  const v=fixture(), ground=v.floors[0];
  const pipe={id:"local",name:"Vorlauf",role:"supply",diameter:.05,entity:"",points:[{x:0,y:0,z:0},{x:3,y:0,z:0}]};
  const thermal={tanks:[],pipes:[pipe]};
  ground.floor.thermal=thermal;
  for(const [id,elevation] of [["split",2],["upper",3]]){
    const f={...ground,floor:{id,elevation,height:3,thermal},group:new Group()};
    v.floors.push(f);v.floorMap.set(id,f);v.root.add(f.group);
  }
  v.building.siteThermalPipes=[{...pipe,id:"network",hsEndpoints:[]}];
  const hooks=createThermalController(v,thermalLib);
  hooks.sync();
  const visible=()=>[...hooks.layers].filter(([,l])=>l.group.visible).map(([k])=>k);
  assert.deepEqual(visible(),["ground","split","upper","site"]);
  const layers=[...hooks.layers.values()];
  v.floorId="upper";v.floorGroup=new Set(["split","upper"]);
  hooks.step(0,16);
  assert.deepEqual(visible(),["split","upper"]);
  hooks.update({},"focus");
  assert.deepEqual(visible(),["split","upper"]);
  hooks.update({},"off");
  assert.deepEqual(visible(),[]);
  hooks.update({},"normal");
  assert.deepEqual(visible(),["split","upper"]);
  v.floorId=null;v.floorGroup.clear();
  hooks.step(0,16);
  assert.deepEqual(visible(),["ground","split","upper","site"]);
  assert.deepEqual([...hooks.layers.values()],layers,"no thermal mesh rebuild");
  hooks.clear();
});
