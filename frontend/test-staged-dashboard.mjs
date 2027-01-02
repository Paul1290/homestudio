// Test the real public HA elements from the rebuilt source, not the legacy bundle.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { resolve, extname } from "node:path";
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";
const root=resolve(import.meta.dirname,".."), prefix="/custom_components/homestudio/frontend/", build=resolve(root,"frontend/.build/frontend");
const server=createServer((req,res)=>{
  try {
    const path=new URL(req.url,"http://localhost").pathname;
    const p=path.startsWith(prefix)?resolve(build,path.slice(prefix.length)):resolve(root,"."+path);
    if (!p.startsWith(root+"/")) return res.writeHead(403).end();
    if (path.includes("/private/packs/"))return res.writeHead(200,{"content-type":"application/json"}).end(path.endsWith("starter.json")?'{"id":"test.empty","items":[],"name":"Empty"}':"[]");
    let content=readFileSync(p);
    if(path.endsWith("/preview/index.html"))content=content.toString().split('if (params.has("site")) {')[0]+"window.testHass=hass;window.demoPlans=plans;</script></body></html>";
    res.writeHead(200,{"content-type":{".html":"text/html",".js":"text/javascript",".json":"application/json",".woff2":"font/woff2"}[extname(p)]??"application/octet-stream"}).end(content);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||["/usr/bin/google-chrome","/usr/bin/chromium"].find(existsSync),headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
try {
  const page=await browser.newPage();await page.setViewport({width:1440,height:900});
  const errors=[],requested=[];
  page.on("pageerror",e=>{errors.push(e.message);console.error(e.message);});page.on("request",r=>requested.push(r.url()));
  await page.goto("http://127.0.0.1:"+server.address().port+"/preview/index.html?plans",{waitUntil:"domcontentloaded"});
  await page.waitForFunction(()=>window.testHass&&customElements.get("homestudio-dashboard-panel"));
  assert.equal(requested.some(u=>u.includes("/homestudio-dashboard.js?")),false,"ordinary panel must not request dashboard code");
  await page.evaluate(()=>{
    const original=testHass;
    window.layout={version:1,startPageId:"home",displayLayout:"tablet",pages:[
      {id:"home",title:"Home",presentation:"free",widgets:[{id:"clock",kind:"clock",title:"Uhr",bounds:{x:5,y:5,width:30,height:20}}]},
      {id:"house",title:"Haus",presentation:"overview",widgets:[{id:"house",kind:"building",planId:"main",title:"Haus",bounds:{x:0,y:0,width:100,height:100},view:{quality:"low",theme:"studio_arch",weather:false,view_only:false}}]}
    ]};
    window.hass={...original,user:{...original.user,is_admin:true},states:{...original.states,
      "climate.test_heat":{entity_id:"climate.test_heat",state:"heat",attributes:{friendly_name:"Testthermostat",temperature:21,current_temperature:20}},
      "sensor.router_speed":{entity_id:"sensor.router_speed",state:"12.5",attributes:{unit_of_measurement:"Mbit/s"}},
      "sensor.test_tank":{entity_id:"sensor.test_tank",state:"62",attributes:{unit_of_measurement:"°C"}},
      "switch.test_pump":{entity_id:"switch.test_pump",state:"on",attributes:{}},
      "sensor.test_return":{entity_id:"sensor.test_return",state:"48",attributes:{unit_of_measurement:"°C"}}
    },callService:async (...args)=>{ (window.heatCalls??=[]).push(args); },callWS:async msg=>{
      if(msg.type==="homestudio/dashboard/get")return {revision:1,layout};
      if(msg.type==="homestudio/building/save"){
        window.savedNetwork=structuredClone(msg.building.settings.homestudio_site_thermal);window.savedBase=msg.base_revision;
        return original.callWS(msg);
      }
      const result=await original.callWS(msg);
      if(msg.type==="homestudio/building/get"&&result?.building){
        const b=structuredClone(result.building),floor=b.floors[0],point=floor.rooms[0].points[0];
        floor.placements.push({entity_id:"climate.test_heat",x:point[0]+1.4,z:point[1]+1.5,rotation:0,y:1.2,marker:"always"});
        floor.furniture.push({id:"test_router",type:"wifi_ap",x:point[0]+1.5,z:point[1]+1,w:.4,h:.2,d:.3,rotation:0,variant:null,extra:"sensor.router_speed"});
        b.settings.floor_label_scale=.5;b.settings.floor_label_info=false;b.settings.floor_labels=false;
        floor.rooms[0].heating={mode:"loops",entity:"switch.test_pump",spacing:.18,width:.025,color:"#ff782e",brightness:.9,direction:"horizontal",pattern:"spiral",circuitCount:1};
        floor.thermal={tanks:[{id:"test_tank",name:"Test-Pufferspeicher",x:point[0]+1,y:0,z:point[1]+1,diameter:1,height:2,top:"sensor.test_tank",middle:"",bottom:"",infoCard:{enabled:true,supply:"sensor.test_tank",return:"sensor.test_return",showSupply:true,showReturn:true,showDelta:true,status:"switch.test_pump",showStatus:true},ports:[{id:"supply",name:"Vorlauf",role:"supply",angle:90,height:80}]}],
          pipes:[{id:"test_pipe",name:"Vorlauf",role:"supply",diameter:.05,entity:"switch.test_pump",points:[{x:point[0]+1,y:1,z:point[1]+1},{x:point[0]+3,y:1,z:point[1]+1}]}]};
        return {...result,building:b};
      }
      return result;
    }};
    document.body.replaceChildren();document.body.style.cssText="margin:0;height:100vh;width:100%";
    window.host=document.createElement("homestudio-dashboard-editor");
    host.hass=hass;host.editing=true;document.body.append(host);
    window.runtime=()=>host.shadowRoot?.querySelector("hs3d-dashboard-editor,hs3d-dashboard-panel,hs3d-dashboard-card");
  });
  await page.waitForFunction(()=>runtime()?.page?.id==="house"&&runtime()?.shadowRoot.querySelector(".display-frame"));
  assert.equal(requested.filter(u=>u.includes("/homestudio-dashboard.js?")).length,1);
  assert.equal(await page.evaluate(()=>runtime().canEdit),true);
  await page.waitForFunction(()=>runtime().shadowRoot.querySelector("homestudio-overview")?.viewer?.houseRadius>2);
  const calibrated=await page.evaluate(async()=>{
    const ed=runtime(), root=ed.shadowRoot, ov=root.querySelector("homestudio-overview"), v=ov.viewer;
    ed._inspectorTab="page";
    await ed.updateComplete;
    const model=root.querySelector('[data-settings-category="model"]');
    if(!model)throw Error("3D & Wärme category missing");
    model.click();await ed.updateComplete;
    const roof=root.querySelector(".roof-settings");
    roof.open=true;
    const distance=v.startView?.radius??v.houseRadius;
    const capture=async (key,percent)=>{
      v.controls.flyTo({radius:distance-(distance-v.controls.minRadius)*percent/100},0);
      roof.querySelector('[data-capture="'+key+'"]').click();
      await ed.updateComplete;
      await ov.updateComplete;
    };
    await capture("start",35);
    await capture("end",72);
    const view=ed.page.widgets.find(w=>w.kind==="building").view;
    return [view.roof_fade_start,view.roof_fade_range];
  });
  assert.deepEqual(calibrated,[35,37]);
  await page.waitForFunction(()=>{
    const v=runtime().shadowRoot.querySelector("homestudio-overview")?.viewer;
    return v?.roofAnimation?.roof_fade_start===35 && v.roofAnimation.roof_fade_range===37;
  });
  console.log("Editor captured both camera distances and sent the range to the live viewer.");
  await page.evaluate(()=>{host.remove();window.host=document.createElement("homestudio-dashboard-panel");host.hass=hass;document.body.append(host);});
  await page.waitForFunction(()=>runtime()?.page?.id==="house");
  assert.equal(await page.evaluate(()=>runtime()._layout.pages.length),2);
  await page.waitForFunction(()=>{
    const overview=runtime()?.shadowRoot?.querySelector("homestudio-overview");
    return overview?.viewer?.renderer?.info?.render?.calls>0&&overview.targets.some(t=>t.kind==="room");
  },{timeout:60000});
  const result=await page.evaluate(()=>{
    const ov=runtime().shadowRoot.querySelector("homestudio-overview");
    return {rooms:ov.targets.filter(t=>t.kind==="room").length,project:ov.viewer.studioProject===ov.project,transparent:ov.viewer.studioTransparent,drawCalls:ov.viewer.renderer.info.render.calls};
  });
  assert.ok(result.rooms>0&&result.drawCalls>0&&result.project&&result.transparent,JSON.stringify(result));
  // A furniture readout updates in the live panel without rebuilding the plan.
  await page.evaluate(()=>{
    window.routerPins=()=>runtime().shadowRoot.querySelector("homestudio-overview").viewer.devices
      .filter(d=>d.furnitureId==="test_router"&&d.id==="sensor.router_speed").map(d=>d.text);
    window.routerState=state=>{
      const id="sensor.router_speed";
      host.hass={...hass,states:{...hass.states,[id]:{...hass.states[id],state}}};
    };
  });
  assert.match((await page.evaluate(()=>routerPins())).join(),/^12[.,]5 Mbit\/s$/);
  await page.evaluate(()=>routerState("24.75"));
  await page.waitForFunction(()=>/^24[.,]75 Mbit\/s$/.test(routerPins().join()),{timeout:15000});
  await page.evaluate(()=>routerState("unavailable"));
  await page.waitForFunction(()=>routerPins().length===0,{timeout:15000});
  await page.evaluate(()=>{host.hass=hass;});
  const ground=await page.evaluate(()=>{
    const viewer=runtime().shadowRoot.querySelector("homestudio-overview").viewer;
    viewer.setStudioTransparent(false);viewer.placeGround();
    const texture=viewer.ground.material.map;
    viewer.placeGround();
    const info={style:viewer.style.id,visible:viewer.ground.visible,width:texture?.image?.width,reused:viewer.ground.material.map===texture};
    viewer.setStudioTransparent(true);
    return info;
  });
  assert.deepEqual(ground,{style:"studio_arch",visible:true,width:512,reused:true});
  console.log("Staged studio architecture contact shadow and texture caching passed.");

  await page.waitForFunction(()=>{
    const viewer=runtime().shadowRoot.querySelector("homestudio-overview").viewer;
    const layers=viewer.thermalHooks?.layers;
    return layers?.size&&[...layers.values()].some(l=>l.tanks[0]?.target[2]===62&&l.tanks[0]?.info?.valid&&l.tanks[0]?.info?.key&&l.flows.length>0);
  },{timeout:30000});
  assert.equal(requested.filter(u=>u.includes("/homestudio-thermal.js?")).length,1);
  await page.waitForFunction(()=>runtime().shadowRoot.querySelector("homestudio-overview").viewer.patches.some(p=>p.glow&&p.y===.025),{timeout:30000});
  assert.equal(requested.filter(u=>u.includes("/homestudio-floor-heating.js?")).length,1);
  const thermal=await page.evaluate(()=>{
    const viewer=runtime().shadowRoot.querySelector("homestudio-overview").viewer;
    const layer=[...viewer.thermalHooks.layers.values()][0];
    viewer.thermalHooks.update(hass.states,"off");
    const hidden=!layer.group.visible;
    viewer.thermalHooks.update(hass.states,"focus");
    return {hidden,mode:viewer.thermalMode,flows:layer.flows.length,temperature:layer.tanks[0].target[2]};
  });
  assert.equal(thermal.hidden,true);assert.equal(thermal.mode,"focus");assert.equal(thermal.temperature,62);
  // Run the real focus path twice. Only the icon may animate. In particular,
  // the translated pin and the 3D model should stay out of the search effect.
  const pulse = () => page.evaluate(()=>{
    const v=runtime().shadowRoot.querySelector("homestudio-overview").viewer;
    const id="climate.test_heat",d=v.devices.find(m=>m.id===id);
    const pin=v.devicePins.get(id).el,icon=pin.querySelector(".hs3d-dev-icon");
    for(let i=0;i<2;i++)v.focus(d.floorId,d.x,d.z,d.y,id);
    const animations=icon.getAnimations().filter(a=>a.id==="hs-heat");
    return {durations:animations.map(a=>a.effect.getTiming().duration),found:pin.classList.contains("hs3d-dev-found"),flash:v.flashes.has(id)};
  });
  assert.deepEqual(await pulse(),{durations:[420],found:false,flash:false});
  await page.emulateMediaFeatures([{name:"prefers-reduced-motion",value:"reduce"}]);
  assert.deepEqual(await pulse(),{durations:[],found:false,flash:false});
  await page.emulateMediaFeatures([]);
  console.log("Thermostat icon pulses once without displacing its pin, reduced motion respected.");
  await page.evaluate(()=>{
    const ov=runtime().shadowRoot.querySelector("homestudio-overview");
    const viewer=ov.viewer,[id,layer]=[...viewer.thermalHooks.layers][0],tank=layer.tanks[0].tank;
    viewer.setFloor(id,false);viewer.setHideRoof(true);viewer.focus(id,tank.x,tank.z,1,null,{radius:4,phi:.25});
    window.heatView=()=>ov.card.view3d();
    window.pickHeat=()=>{
      const body=layer.tanks[0].body,point=body.position.clone();body.getWorldPosition(point);point.project(viewer.camera);
      const rect=viewer.renderer.domElement.getBoundingClientRect(),x=(point.x+1)*rect.width/2,y=(1-point.y)*rect.height/2;
      const hit=viewer.thermalHooks.pick(viewer.rayAt(x,y));
      return hit?.id==="test_tank"?{x,y}:null;
    };
  });
  await page.waitForFunction(()=>pickHeat(),{timeout:30000});
  await page.evaluate(()=>{
    const {x,y}=pickHeat();
    heatView().viewer.onTap(x,y);
  });
  await page.waitForFunction(()=>heatView().shadowRoot.querySelector(".hs3d-heat-detail")?.textContent.includes("14.0 K"));
  assert.equal(await page.evaluate(()=>heatView().shadowRoot.querySelectorAll(".hs3d-heat-levels>div").length),3);
  const control=await page.evaluate(async()=>{
    const view=heatView(),panel=()=>view.shadowRoot.querySelector(".hs3d-heat-detail"),
      button=()=>[...panel().querySelectorAll("button")].find(b=>b.textContent.trim()==="Ausschalten");
    window.confirm=()=>false;button().click();await view.updateComplete;
    const denied=(window.heatCalls??[]).length===0;
    window.confirm=()=>true;button().click();await view.updateComplete;
    const calls=window.heatCalls??[];
    view.thermalReadOnly=true;await view.updateComplete;
    const readOnly=!button();
    await view.hsHeatToggle("switch.test_pump","Pumpe");
    panel().querySelector('[aria-label="Schließen"]').click();await view.updateComplete;
    return {denied,readOnly,calls,closed:!panel()};
  });
  assert.ok(control.denied&&control.readOnly&&control.closed);
  assert.deepEqual(control.calls,[["switch","turn_off",{entity_id:"switch.test_pump"}]]);
  console.log("Staged 3D heat picking, live details, confirmation and read-only guard passed.");

  await page.evaluate(()=>{
    window.heatRoot=()=>runtime().shadowRoot.querySelector("homestudio-overview").shadowRoot;
    const states={...hass.states};
    for(const [key,value,on] of [["nord",85,"on"],["sued",15,"off"]]){
      for(const [suffix,state,unit] of [["monat",value,"kWh"],["anteil_monat",value,"%"],["vorlauf",51.2,"°C"],["ruecklauf",37.5,"°C"]]){
        const id="sensor.waerme_"+key+"_"+suffix;
        states[id]={entity_id:id,state:String(state),attributes:{unit_of_measurement:unit}};
      }
      const id="binary_sensor.waerme_"+key+"_pumpe_aktiv";
      states[id]={entity_id:id,state:on,attributes:{}};
    }
    host.hass={...hass,states,entities:{...hass.entities}};
    heatRoot().querySelector('[data-group="heat"]').click();
  });
  await page.waitForFunction(()=>heatRoot().querySelectorAll(".hs-meter").length===2&&heatRoot().querySelector(".hs-store"));
  const summary=await page.evaluate(()=>{
    const r=heatRoot(), panel=r.querySelector(".hs-heat-summary");
    return {content:panel.innerText,expanded:panel.querySelectorAll("details[open]").length,
      overflow:[...panel.querySelectorAll(".hs-meter,.hs-store,.hs-flow,.hs-values")].some(e=>e.scrollWidth>e.clientWidth+1),
      live:panel.querySelectorAll('.hs-meter [data-state="on"]').length};
  });
  assert.ok(!summary.overflow && summary.expanded===0 && summary.live===1,JSON.stringify(summary));
  for(const label of ["85 %","15 %","100 kWh","Test-Pufferspeicher","14 K","62°","48°"])assert.ok(summary.content.includes(label),summary.content);
  assert.ok(!summary.content.includes("Testthermostat"));
  await page.evaluate(()=>{
    const id="binary_sensor.waerme_nord_pumpe_aktiv", states=host.hass.states;
    host.hass={...host.hass,states:{...states,[id]:{...states[id],state:"unavailable"}}};
  });
  await page.waitForFunction(()=>heatRoot().querySelector('.hs-meter [data-state="unknown"]'));
  await page.evaluate(()=>heatRoot().querySelector(".hs-store").click());
  await page.waitForFunction(()=>heatView().shadowRoot.querySelector(".hs3d-heat-detail h3")?.textContent.includes("Test-Pufferspeicher"));
  assert.equal(await page.evaluate(()=>heatCalls.length),1,"reading a tank should not switch a pump");
  console.log("Compact monthly heat shares, live pumps and direct storage details passed.");

  assert.equal(requested.some(u=>u.includes("/homestudio-heat-editor.js?")),false);
  await page.evaluate(()=>{host.remove();window.host=document.createElement("homestudio-panel");host.hass=hass;document.body.append(host);});
  await page.waitForFunction(()=>host.data?.building&&host.data?.plans?.length>1, {timeout:60000});
  await page.waitForFunction(()=>host.shadowRoot.querySelector("hs3d-view3d")?.viewer);
  assert.ok(await page.evaluate(()=>!host.shadowRoot.querySelector(".hs3d-tab-ext") && !host.shadowRoot.querySelector("hs3d-extensions")));
  await page.evaluate(()=>host.setMode("extensions"));
  assert.equal(await page.evaluate(()=>host._mode),"view");
  assert.ok(await page.evaluate(()=>{const v=host.shadowRoot.querySelector("hs3d-view3d");return v.building.settings.floor_labels===false&&v.building.settings.floor_label_scale===.5&&[...v.shadowRoot.querySelectorAll(".hs3d-pin-floor")].every(el=>el.hidden)}));
  await page.evaluate(()=>host.setMode("heat"));
  await page.waitForFunction(()=>host.shadowRoot?.querySelector("homestudio-heat-site")?.ready);
  assert.equal(requested.filter(u=>u.includes("/homestudio-heat-editor.js?")).length,1);
  const heatResult=await page.evaluate(async()=>{
    const ed=host.shadowRoot.querySelector("homestudio-heat-site");
    await ed.updateComplete;
    const c=ed.catalog,a=c.ports.find(p=>p.ref.plan==="main"),b=c.ports.find(p=>p.ref.plan!=="main");
    if(!a||!b)throw Error("Missing ports for staged property heat editor");
    ed.newPipe("supply");ed.choose("from",a.key);ed.choose("to",b.key);
    await ed.updateComplete;
    if(!ed.shadowRoot.querySelector("svg.map"))throw Error("Heat map missing");
    const points=ed.draftPipe.points.length;
    await ed.save();await ed.updateComplete;
    return {points,saved:window.savedNetwork?.length,base:window.savedBase,message:ed._message};
  });
  assert.ok(heatResult.points>=2&&heatResult.saved===1&&Number.isFinite(heatResult.base)&&heatResult.message==="Leitung gespeichert.",JSON.stringify(heatResult));
  console.log("Staged property heat editor and revision-checked save passed:",JSON.stringify(heatResult));
  assert.deepEqual(errors,[]);console.log("Staged thermal model, flow and focus mode passed:",JSON.stringify(thermal));
  console.log("Staged lazy dashboard editor, live panel and 3D overview passed:",JSON.stringify(result));
}finally{await browser.close();server.close();}
