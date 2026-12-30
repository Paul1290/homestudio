import {createServer} from "node:http";
import {readFileSync,existsSync} from "node:fs";
import {resolve,extname} from "node:path";
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";
const root=resolve(import.meta.dirname,".."),prefix="/custom_components/homestudio/frontend/";
const server=createServer((req,res)=>{
 try{
 const path=new URL(req.url,"http://localhost").pathname;
 const p=process.env.HOMESTUDIO_TEST_STAGED&&path.startsWith(prefix)?resolve(root,"frontend/.build/frontend",path.slice(prefix.length)):resolve(root,"."+path);
 if(!p.startsWith(root+"/"))return res.writeHead(403).end();
 if(path.includes("/private/packs/"))return res.writeHead(200,{"content-type":"application/json"}).end(path.endsWith("starter.json")?'{ "id":"test.empty","items":[],"name":"Empty" }':"[]");
 let content=readFileSync(p);
 if(p.endsWith("/preview/index.html"))content=content.toString();
 res.writeHead(200,{"content-type":({".html":"text/html",".js":"text/javascript",".json":"application/json",".woff2":"font/woff2"})[extname(p)]??"application/octet-stream"}).end(content);
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||["/usr/bin/google-chrome","/usr/bin/chromium"].find(existsSync),headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
try{
 const page=await browser.newPage();await page.setViewport({width:1500,height:900});
 const errors=[];page.on("pageerror",e=>{errors.push(e.stack??String(e));console.log("BROWSER ERROR",e.stack??String(e))});page.on("console",m=>{if(m.type()==="error")console.log("CONSOLE",m.text())});
 await page.goto("http://127.0.0.1:"+server.address().port+"/preview/index.html?plans",{waitUntil:"domcontentloaded"});
 await page.waitForFunction(()=>window.fp3dPanel?.data?.building,{timeout:20000});
 await page.evaluate(()=>{window.fp3dPanel.setMode("heat")});
 await page.waitForFunction(()=>window.fp3dPanel.shadowRoot.querySelector("homestudio-heat-site")?.openBuilding);
 await page.evaluate(()=>{const p=window.fp3dPanel;const other=p.data.plans.find(x=>x.id!=="main");p.shadowRoot.querySelector("homestudio-heat-site").openBuilding(other?.id??"main")});
 await page.waitForFunction(()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");return e?.shadowRoot?.querySelector(".hs3d-editor")},{timeout:20000});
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
 // Switch back to the ordinary editor and configure a native spiral stair.
 await page.evaluate(()=>window.fp3dPanel.setMode("editor"));
 await page.waitForFunction(()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");return e?.floor&&!e.heatStudio},{timeout:20000});
 await page.evaluate(async()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");e._tool="furniture";e.addFurniture("stairs");await e.updateComplete;});
 await page.waitForFunction(()=>window.fp3dPanel.shadowRoot.querySelector("hs3d-editor")?.shadowRoot?.querySelector(".hs3d-stair-config select"),{timeout:20000});
 await page.evaluate(()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor"),s=e.shadowRoot.querySelector(".hs3d-stair-config select");s.value="spiral";s.dispatchEvent(new Event("change",{bubbles:true}));});
 await page.waitForFunction(()=>window.fp3dPanel.shadowRoot.querySelector("hs3d-editor")?.furnitureItem?.variant?.startsWith("hs-stair:spiral:"),{timeout:10000});
 await page.waitForFunction(()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");return e?.shadowRoot?.querySelector(".hs3d-stair-config img")?.src?.startsWith("data:image/")},{timeout:20000});
 const stair=await page.evaluate(()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");return {variant:e.furnitureItem.variant,w:e.furnitureItem.w,d:e.furnitureItem.d}});
 assert.ok(stair.variant.startsWith("hs-stair:spiral:")&&stair.w===stair.d);
 await page.evaluate(()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");const input=e.shadowRoot.querySelector(".hs3d-stair-config input[type=number]");input.value="18";input.dispatchEvent(new Event("change",{bubbles:true}));});
 await page.waitForFunction(()=>window.fp3dPanel.shadowRoot.querySelector("hs3d-editor")?.furnitureItem?.variant==="hs-stair:spiral:18:360");
 // Architecture editor: exact bearing, read-only live window and document synchronization.
 await page.evaluate(async()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");e._tool="measure";e._split=true;e._sideOpen=true;e._draft=[[0,0]];e._measureLen=2;e.requestUpdate();await e.updateComplete});
 await page.waitForFunction(()=>[...window.fp3dPanel.shadowRoot.querySelector("hs3d-editor").shadowRoot.querySelectorAll("button")].some(b=>b.textContent.includes("Wand mit Winkel hinzufügen")),{timeout:15000});
 const measured=await page.evaluate(async()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor"),button=[...e.shadowRoot.querySelectorAll("button")].find(b=>b.textContent.includes("Wand mit Winkel hinzufügen"));button.click();await e.updateComplete;return e._draft.at(-1)});
 assert.deepEqual(measured,[1.4142,1.4142]);
 await page.evaluate(()=>{const old=window.open.bind(window);window.open=(...args)=>{window.__hs37Popup=old(...args);return window.__hs37Popup};});
 const live=await page.evaluateHandle(()=>[...window.fp3dPanel.shadowRoot.querySelector("hs3d-editor").shadowRoot.querySelectorAll("button")].find(b=>b.textContent.includes("Live 3D")));
 assert.ok(live.asElement());await live.asElement().click();
 const pop=await page.evaluate(()=>({opened:!!window.__hs37Popup,closed:window.__hs37Popup?.closed,body:window.__hs37Popup?.document?.body?.textContent}));console.log("LIVE WINDOW",JSON.stringify(pop));assert.ok(pop.opened&&!pop.closed,"Live 3D popup did not open");
 try{await page.waitForFunction(()=>{try{return !!window.__hs37Popup?.document.querySelector("hs3d-view3d")?.building}catch{return false}},{timeout:25000,polling:100})}catch(err){console.log("LIVE WINDOW STATE",await page.evaluate(()=>({closed:window.__hs37Popup?.closed,body:window.__hs37Popup?.document?.body?.innerHTML?.slice(0,400),script:window.__hs37Popup?.document?.head?.innerHTML?.slice(0,500),registered:!!window.__hs37Popup?.customElements?.get("hs3d-view3d")})));throw err}
 const mirror=await page.evaluate(()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor"),v=window.__hs37Popup.document.querySelector("hs3d-view3d");return {same:v.building.floors.length===e._doc.floors.length,readonly:v.furnish===false}});
 assert.deepEqual(mirror,{same:true,readonly:true});
 await page.evaluate(async()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");e.change(doc=>{doc.settings.roof.color="#663322"});await e.updateComplete});
 await page.waitForFunction(()=>window.__hs37Popup?.document.querySelector("hs3d-view3d")?.building.settings.roof.color==="#663322",{timeout:15000,polling:100});
 await page.evaluate(()=>window.__hs37Popup.close());
 console.log("Architecture editor: exact bearing and separate live 3D document passed");
 // Energy settings: change real inputs and confirm the plan contains both optional fields.
 await page.evaluate(async()=>{const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");e._tool="energy";e._sideOpen=true;e.selectItem("furniture",null);e.requestUpdate();await e.updateComplete});
 await page.waitForFunction(()=>[...window.fp3dPanel.shadowRoot.querySelector("hs3d-editor").shadowRoot.querySelectorAll("label")].some(l=>l.textContent.includes("Mindestleistung für Energiefluss")),{timeout:15000});
 await page.evaluate(()=>{
   const e=window.fp3dPanel.shadowRoot.querySelector("hs3d-editor");
   const labels=[...e.shadowRoot.querySelectorAll("label")];const watts=labels.find(l=>l.textContent.includes("Mindestleistung für Energiefluss")).querySelector("input");
   watts.value="30";watts.dispatchEvent(new Event("change",{bubbles:true}));
 });
 await page.waitForFunction(()=>window.fp3dPanel.shadowRoot.querySelector("hs3d-editor")?._doc.energy.flow_min_watts===30,{timeout:15000});
 const fan=await page.evaluateHandle(()=>[...window.fp3dPanel.shadowRoot.querySelector("hs3d-editor").shadowRoot.querySelectorAll("label")].find(l=>l.textContent.includes("Lüftungs- und Kühlströmung")).querySelector("input"));
 assert.ok(fan.asElement());await fan.asElement().click();
 await page.waitForFunction(()=>window.fp3dPanel.shadowRoot.querySelector("hs3d-editor")?._doc.energy.ventilation_flows===true,{timeout:15000});
 assert.equal(await page.evaluate(()=>window.fp3dPanel.shadowRoot.querySelector("hs3d-editor")._doc.energy.flow_min_watts),30);
 // Device actions run on the actual view component, never on an unconfigured gesture.
 const deviceAction=await page.evaluate(()=>{
   const v=document.createElement("hs3d-view3d");let info=null;
   v.addEventListener("hass-more-info",e=>info=e.detail.entityId);
   v.deviceActions={"light.test":{tap_action:{action:"more-info",entity:"sensor.test"},hold_action:{action:"none"}}};
   const tap=v.runDeviceAction("light.test",false),hold=v.runDeviceAction("light.test",true),fallback=v.runDeviceAction("light.other",false);
   return {tap,hold,fallback,info};
 });
 assert.deepEqual(deviceAction,{tap:true,hold:true,fallback:false,info:"sensor.test"});
 console.log("Energy inputs and custom actions passed");
 // Open the card editor through Home Assistant's actual lazy loader.
 const shared=await page.evaluate(async()=>{const p=window.fp3dPanel;const c=await customElements.get("homestudio-card").getConfigElement();c.hass=p.hass;c.setConfig({type:"custom:homestudio-card"});document.body.append(c);await c.updateComplete;const result={translated:window.__homeStudioI18n.translate({language:"de"},"all_floors")==="Alle Etagen",card:!!c.shadowRoot?.textContent?.trim()};c.remove();return result;});
 assert.deepEqual(shared,{translated:true,card:true});
 console.log("Browser stair configurator, spiral preview and shared card-editor translations passed");
 assert.deepEqual(errors,[]);
 console.log("Browser thermal editor navigation and pipe form passed");
}finally{await browser.close();server.close()}
