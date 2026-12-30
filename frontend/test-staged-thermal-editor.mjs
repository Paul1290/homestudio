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
try{
 const page=await browser.newPage();await page.setViewport({width:1500,height:900});
 const errors=[];page.on("pageerror",e=>{errors.push(e.stack??String(e));console.log("BROWSER ERROR",e.stack??String(e))});page.on("console",m=>{if(m.type()==="error")console.log("CONSOLE",m.text())});
 await page.goto("http://127.0.0.1:"+server.address().port+"/preview/index.html?plans",{waitUntil:"domcontentloaded"});
 await page.waitForFunction(()=>window.testHass&&customElements.get("homestudio-panel"));
 await page.evaluate(()=>{document.body.replaceChildren();document.body.style.cssText="margin:0;height:100vh;width:100%";window.fp3dPanel=document.createElement("homestudio-panel");fp3dPanel.hass={...testHass,user:{...testHass.user,is_admin:true}};document.body.append(fp3dPanel);});
 await page.waitForFunction(()=>window.fp3dPanel?.data?.building,{timeout:20000});
 await page.evaluate(()=>{window.fp3dPanel.setMode("heat")});
 await page.waitForFunction(()=>window.fp3dPanel.shadowRoot.querySelector("homestudio-heat-site")?.openBuilding);
 await page.evaluate(()=>{const p=window.fp3dPanel;const other=p.data.plans.find(x=>x.id!=="main");p.shadowRoot.querySelector("homestudio-heat-site").openBuilding(other?.id??"main")});
 await page.waitForFunction(()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");return e?.floor&&e?.heatStudio&&e?.shadowRoot?.querySelector(".hs3d-editor")},{timeout:20000});
 const state=await page.evaluate(async()=>{const p=window.fp3dPanel,e=p.shadowRoot.querySelector("hs3d-editor");await e.updateComplete;return {text:e.shadowRoot.textContent.includes("Wärmestudio"),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height,plan:p.data.planId,heat:e.heatStudio}});
 console.log("HEAT EDITOR",JSON.stringify(state));assert.ok(state.text&&state.width>100&&state.height>100&&state.heat);
 await page.evaluate(async()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");e._thermalAction="pipe";await e.updateComplete});
 assert.ok(await page.evaluate(()=>window.fp3dPanel.shadowRoot.querySelector("hs3d-editor").shadowRoot.textContent.includes("Startanschluss")));
 const result=await page.evaluate(async()=>{
 const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");
 const tank={id:"test-tank",name:"Test Speicher",kind:"storage",x:1,y:0,z:1,diameter:1,height:2,ports:[],top:"",middle:"",bottom:"",infoCard:{enabled:true,showDelta:true,supply:"sensor.test_vl",return:"sensor.test_rl"}};
 const pipe={id:"test-pipe",name:"Test Rohr",role:"supply",diameter:.032,entity:"",points:[{x:1,y:.3,z:1},{x:3,y:.3,z:1}],attachments:[]};
 e.thermalChange(t=>{t.tanks.push(tank);t.pipes.push(pipe)});
 e._thermalAction="select";e._thermalSelected=pipe.id;await e.updateComplete;
 const add=[...e.shadowRoot.querySelectorAll("button")].find(b=>b.textContent.includes("Punkt danach einfügen")&&!b.disabled);if(!add)throw Error("No enabled add point button");add.click();await e.updateComplete;await new Promise(r=>requestAnimationFrame(r));await e.updateComplete;
 const points=e.floor.thermal.pipes.find(p=>p.id===pipe.id).points;const added=points.length===3&&points[1].x===2;
 const remove=[...e.shadowRoot.querySelectorAll("button")].find(b=>b.textContent.includes("Punkt entfernen")&&!b.disabled);if(!remove)throw Error("No remove point button: "+JSON.stringify({points,selected:e._thermalSelected,admin:e.isAdmin,buttons:[...e.shadowRoot.querySelectorAll("button")].filter(b=>b.textContent.includes("Punkt")).map(b=>[b.textContent,b.disabled])}));remove.click();await e.updateComplete;await new Promise(r=>requestAnimationFrame(r));await e.updateComplete;
 const removed=e.floor.thermal.pipes.find(p=>p.id===pipe.id).points.length===2;
 e._thermalSelected=tank.id;await e.updateComplete;
 return {added,removed,card:e.shadowRoot.textContent.includes("Spreizung ΔT anzeigen"),width:e.shadowRoot.textContent.includes("Kartenbreite (%)"),status:e.shadowRoot.textContent.includes("Symbol oben rechts")};
 });
 assert.deepEqual(result,{added:true,removed:true,card:true,width:true,status:true});

 const drag=await page.evaluate(async()=>{
   const ed=fp3dPanel.shadowRoot.querySelector("hs3d-editor"),svg=ed.shadowRoot.querySelector("svg.hs3d-plan");
   // Drive the actual pointer handlers against the rendered SVG; a synthetic pointer has no browser capture.
   svg.setPointerCapture=()=>{};
   const tank=()=>ed.floor.thermal.tanks.find(t=>t.id==="test-tank");
   const a=tank().x,b=tank().z,rooms=ed.floor.rooms.length;
   const pointer=(target,type,x,y)=>target.dispatchEvent(new PointerEvent(type,{pointerId:88,button:0,buttons:type==="pointerup"?0:1,clientX:x,clientY:y,bubbles:true,composed:true,pointerType:"mouse"}));
   const [sx,sy]=ed.toScreen([a,b]),box=svg.getBoundingClientRect(),point=ed.shadowRoot.querySelector('[data-thermal-id="test-tank"] circle');
   const x=box.left+sx,y=box.top+sy,dx=ed._view.scale*.5,dz=ed._view.scale*.25;
   pointer(point,"pointerdown",x,y);pointer(svg,"pointermove",x+dx,y+dz);await ed.updateComplete;
   const previewOnly=tank().x===a&&tank().z===b;
   pointer(svg,"pointerup",x+dx,y+dz);await ed.updateComplete;
   const moved=Math.abs(tank().x-a-.5)<.015&&Math.abs(tank().z-b-.25)<.015;
   ed.undo();await ed.updateComplete;await new Promise(r=>requestAnimationFrame(r));await ed.updateComplete;
   const undone=tank().x===a&&tank().z===b;
   // A normal editor Delete shortcut must not remove a room when in the heat workspace.
   window.dispatchEvent(new KeyboardEvent("keydown",{key:"Delete",bubbles:true}));
   const protectedRoom=ed.floor.rooms.length===rooms;
   // A cancelled drag never changes the persisted coordinates.
   pointer(ed.shadowRoot.querySelector('[data-thermal-id="test-tank"] circle'),"pointerdown",x,y);
   pointer(svg,"pointermove",x+dx,y+dz);pointer(svg,"pointercancel",x+dx,y+dz);await ed.updateComplete;
   const cancelled=tank().x===a&&tank().z===b;
   return {previewOnly,moved,undone,protectedRoom,cancelled};
 });
 assert.deepEqual(drag,{previewOnly:true,moved:true,undone:true,protectedRoom:true,cancelled:true});
 await page.evaluate(()=>fp3dPanel.setMode("editor"));
 await page.waitForFunction(()=>{const e=fp3dPanel.shadowRoot.querySelector("hs3d-editor");return e?.floor&&!e.heatStudio});
 const loops=await page.evaluate(async()=>{
   const ed=fp3dPanel.shadowRoot.querySelector("hs3d-editor");
   const room=ed.floor.rooms[0]; if(!room)throw Error("Fixture has no room");
   ed.selectItem("room",room.id);ed._sideMin=false;ed._sideOpen=true;await ed.updateComplete;
   const tick=async()=>{await ed.updateComplete;await new Promise(r=>requestAnimationFrame(r));await ed.updateComplete;};
   const control=(text,tag)=>[...ed.shadowRoot.querySelectorAll("label")].find(l=>l.textContent.includes(text)&&l.querySelector(tag))?.querySelector(tag);
   const set=async(text,tag,value)=>{const el=control(text,tag);if(!el)throw Error("Missing heating input: "+text);el.value=value;el.dispatchEvent(new Event("change",{bubbles:true}));await tick();};
   await set("Darstellung","select","loops");
   await set("Verlegeart","select","meander");
   await set("Anzahl Heizkreise","input","2");
   const button=[...ed.shadowRoot.querySelectorAll("button")].find(b=>b.textContent.includes("♨ Heizkreise"));
   if(!button)throw Error("Missing floor heating overlay toggle");
   if(!ed._heatingOverlay)button.click();await tick();
   return {mode:ed.room.heating.mode,pattern:ed.room.heating.pattern,circuitCount:ed.room.heating.circuitCount,
     preview:!!ed.shadowRoot.querySelector('svg[aria-label="Fußbodenheizung Vorschau"]'),overlay:ed.shadowRoot.querySelectorAll(".hs3d-heating-overlay polygon").length,
     individual:ed.shadowRoot.textContent.includes("Eigene Entität (optional)")};
 });
 assert.ok(loops.mode==="loops"&&loops.pattern==="meander"&&loops.circuitCount===2&&loops.preview&&loops.overlay>0&&loops.individual,JSON.stringify(loops));
 console.log("Staged floor heating form and plan overlay passed:",JSON.stringify(loops));
 assert.deepEqual(errors,[]);
 console.log("Staged local thermal editor: navigation, pipe points, storage info card, drag, undo, cancellation and safe keyboard handling passed.");
}finally{await browser.close();server.close();}
