// Browser regression for the real shipped dashboard editor, panel, and saved layouts.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { resolve, extname } from "node:path";
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";

const root = resolve(import.meta.dirname, "..");
const server = createServer((req, res) => {
  try {
    const path=new URL(req.url,"http://localhost").pathname,prefix="/custom_components/homestudio/frontend/";
    const p=process.env.HOMESTUDIO_TEST_STAGED&&path.startsWith(prefix)?resolve(root,"frontend/.build/frontend",path.slice(prefix.length)):resolve(root,"."+path);
    if (!p.startsWith(root + "/")) return res.writeHead(403).end();
    if (p.includes("/private/packs/")) return res.writeHead(200, {"content-type":"application/json"})
      .end(p.endsWith("starter.json") ? '{"id":"test.empty","items":[],"name":"Empty"}' : "[]");
    let content = readFileSync(p);
    if (p.endsWith("/preview/index.html")) {
      content = content.toString().split('if (params.has("site")) {')[0] +
        "window.testHass=hass; window.demoPlans=plans; </script></body></html>";
    }
    res.writeHead(200, {"content-type":{".html":"text/html",".js":"text/javascript",".json":"application/json",".woff2":"font/woff2"}[extname(p)] ?? "application/octet-stream"}).end(content);
  } catch { res.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || ["/usr/bin/google-chrome","/usr/bin/chromium"].find(existsSync),
  headless:true, args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({width:1440,height:900});
  const errors = [];
  page.on("pageerror", error => { errors.push(String(error)); console.error(error); });
  await page.goto("http://127.0.0.1:" + server.address().port + "/preview/index.html?plans",{waitUntil:"domcontentloaded"});
  await page.waitForFunction(()=>window.testHass && customElements.get("homestudio-dashboard-editor"),{timeout:20000});
  await page.evaluate(async staged=>{
    window.dashboardTag=kind=>(staged?"hs3d":"homestudio")+"-dashboard-"+kind;
    if(staged){
      const loader=document.createElement("homestudio-dashboard-panel");loader.hass=testHass;
      document.body.append(loader);await customElements.whenDefined("hs3d-dashboard-panel");loader.remove();
    }
  },!!process.env.HOMESTUDIO_TEST_STAGED);
  await page.evaluate(()=>{
    const source = window.testHass;
    window.savedLayout = {
      version:1, startPageId:"home", displayLayout:"tablet",
      pages:[
        {id:"home",title:"Home",widgets:[
          {id:"clock",kind:"clock",title:"Uhr",bounds:{x:10,y:10,width:30,height:20}},
          {id:"heat-button",kind:"navigation",title:"Wärme",targetPageId:"heat",bounds:{x:45,y:45,width:30,height:14}},
        ]},
        {id:"heat",title:"Wärme",widgets:[{id:"text",kind:"text",title:"Wärme",text:"Heizkreise",bounds:{x:1,y:1,width:50,height:20}}]},
      ],
    };
    window.revision = 1;
    window.mockHass = {
      ...source, user:{...source.user,is_admin:true},
      states:{...source.states,
        "sensor.test_temp":{entity_id:"sensor.test_temp",state:"21",attributes:{friendly_name:"Temperatur"}},
        "light.test_light":{entity_id:"light.test_light",state:"on",attributes:{friendly_name:"Testlicht"}},
        "scene.test_scene":{entity_id:"scene.test_scene",state:"unknown",attributes:{friendly_name:"Testszene"}},
      },
      callService:async (...args)=>window.serviceCalls.push(args),
      callWS: async m => {
        if (m.type==="homestudio/dashboard/get") return {layout:structuredClone(savedLayout),revision};
        if (m.type==="homestudio/dashboard/save"){
          if (revision!==m.base_revision) throw Error("Revision mismatch");
          window.savedLayout=JSON.parse(JSON.stringify(m.layout)); revision++;
          return {layout:structuredClone(savedLayout),revision};
        }
        return source.callWS(m);
      },
    };
    window.infoEvents=[];
    window.serviceCalls=[];
    document.addEventListener("hass-more-info",e=>infoEvents.push(e.detail.entityId));
    document.body.replaceChildren();
    document.body.style.cssText="margin:0;width:100%;height:100vh";
    window.ed=document.createElement(dashboardTag("editor"));
    ed.editing=true;ed.hass=mockHass;document.body.append(ed);
  });
  await page.waitForFunction(()=>ed.page && ed.shadowRoot.querySelector(".display-frame")?.clientWidth===1280);
  // Helpers operate on real Lit controls rather than calling editor mutators.
  const click = async (selector,text="") => page.evaluate(([selector,text])=>{
    const element=[...ed.shadowRoot.querySelectorAll(selector)].find(el=>el.textContent.includes(text));
    if (!element || element.disabled) throw Error("Missing/disabled control "+selector+" "+text);
    element.click();
  },[selector,text]);
  const change = async (selector,value) => page.evaluate(([selector,value])=>{
    const element=ed.shadowRoot.querySelector(selector);
    if (!element) throw Error("Missing control "+selector);
    element.value=value; element.dispatchEvent(new Event("change",{bubbles:true}));
  },[selector,value]);
  const settled = () => page.evaluate(async()=>{
    await ed.updateComplete;
    await new Promise(requestAnimationFrame);
  });
  await click(".inspector-tabs button","Seite"); await settled();
  await change('select[aria-label="Seitendarstellung"]',"free"); await settled();
  await change('select[aria-label="Navigationsmodus"]',"custom"); await settled();
  // All four dock positions must actually change the rendered rail.
  for (const position of ["top","right","bottom","left"]) {
    await change('select[aria-label="Position der Navigation"]',position); await settled();
    assert.ok(await page.evaluate(position=>{
      const root=ed.shadowRoot,b=root.querySelector(".canvas").getBoundingClientRect(),
        n=root.querySelector(".dashboard-nav").getBoundingClientRect();
      return {top:n.bottom<=b.top+1,bottom:n.top>=b.bottom-1,left:n.right<=b.left+1,right:n.left>=b.right-1}[position];
    },position),position+" rail is not at its configured position");
  }
  assert.equal(await page.evaluate(()=>ed._layout.navigation.position),"left");
  await click(".nav-settings button","Button hinzufügen"); await settled();
  await click("details.nav-item summary","Neuer Button"); await settled();
  await change('details.nav-item:last-of-type input[maxlength="120"]',"Energie"); await settled();
  await change('details.nav-item:last-of-type select[aria-label="Aktion"]',"navigate"); await settled();
  await change('details.nav-item:last-of-type input[aria-label="HA-Pfad"]',"/lovelace/energy"); await settled();
  await click('details.nav-item:last-of-type button[aria-label="Nach oben"]'); await settled();
  assert.deepEqual(await page.evaluate(()=>ed._layout.navigation.items.map(i=>i.title)),["Home","Energie","Wärme"]);
  await click(".nav-settings button","Button hinzufügen"); await settled();
  await click("details.nav-item summary","Neuer Button"); await settled();
  await change('details.nav-item:last-of-type input[maxlength="120"]',"Abend"); await settled();
  await change('details.nav-item:last-of-type select[aria-label="Aktion"]',"scene"); await settled();
  await change('details.nav-item:last-of-type select[aria-label="Entität"]',"scene.test_scene"); await settled();
  await click(".nav-settings button","Button hinzufügen"); await settled();
  await click("details.nav-item summary","Neuer Button"); await settled();
  await change('details.nav-item:last-of-type input[maxlength="120"]',"Licht"); await settled();
  await change('details.nav-item:last-of-type select[aria-label="Aktion"]',"toggle"); await settled();
  await change('details.nav-item:last-of-type select[aria-label="Entität"]',"light.test_light"); await settled();
  assert.deepEqual(await page.evaluate(()=>serviceCalls),[],"editing must never activate HA devices");
  const layoutGeometry = () => page.evaluate(()=>{
    const root=ed.shadowRoot, frame=root.querySelector(".display-frame"), canvas=root.querySelector(".canvas"),
      clock=root.querySelector(".widget-clock"),nav=root.querySelector(".dashboard-nav");
    const b=canvas.getBoundingClientRect(), c=clock.getBoundingClientRect(), n=nav.getBoundingClientRect();
    return {frame:[frame.clientWidth,frame.clientHeight], canvas:[canvas.clientWidth,canvas.clientHeight],
      clock:[(c.left-b.left)/b.width,(c.top-b.top)/b.height,c.width/b.width,c.height/b.height].map(n=>Math.round(n*10000)/10000),
      navLeft:n.right<=b.left+1};
  });
  const before=await layoutGeometry();
  assert.deepEqual(before.frame,[1280,800]);
  assert.equal(before.navLeft,true);
  // Move in the editor through the position input. The free page stays free.
  await click(".inspector-tabs button","Karten"); await settled();
  await click(".layer-row","Uhr"); await settled();
  await change('input[type="number"]',"17.25"); await settled();
  assert.equal(await page.evaluate(()=>ed.page.widgets.find(w=>w.id==="clock").responsive.tablet.x),17.25);
  // Customize the standalone button.
  await click(".inspector-tabs button","Karten"); await settled();
  await click(".layer-row","Wärme"); await settled();
  await change('select[aria-label="Aktion"]',"more-info"); await settled();
  await change('select[aria-label="Entität"]',"sensor.test_temp"); await settled();
  assert.deepEqual(await page.evaluate(()=>JSON.parse(JSON.stringify(ed.page.widgets.find(w=>w.id==="heat-button").action))),{kind:"more-info",entityId:"sensor.test_temp"});
  assert.equal(await page.evaluate(()=>ed.page.widgets.find(w=>w.id==="heat-button").targetPageId),undefined);
  const editing=await layoutGeometry();
  // Preview uses the same virtual resolution, rail, canvas and widget bounds.
  await click("header button","Live-Vorschau"); await settled();
  await page.waitForFunction(()=>!ed.canEdit && ed.shadowRoot.querySelector(".display-frame")?.clientWidth===1280);
  const preview=await layoutGeometry();
  assert.deepEqual(preview.frame,editing.frame);
  assert.deepEqual(preview.canvas,editing.canvas);
  assert.deepEqual(preview.clock,editing.clock);
  assert.equal(preview.navLeft,true);
  await click(".nav-widget","Wärme"); await settled();
  assert.equal(await page.evaluate(()=>infoEvents.at(-1)),"sensor.test_temp");
  await click(".dashboard-nav button","Wärme"); await settled();
  assert.equal(await page.evaluate(()=>ed.page.id),"heat");
  await click(".dashboard-nav button","Home"); await settled();
  assert.equal(await page.evaluate(()=>ed.page.id),"home");
  await click(".dashboard-nav button","Energie"); await settled();
  assert.equal(await page.evaluate(()=>location.pathname),"/lovelace/energy");
  assert.equal(await page.evaluate(()=>ed.shadowRoot.querySelector('button[aria-label="Licht"]').getAttribute("aria-pressed")),"true");
  await click(".dashboard-nav button","Licht"); await settled();
  await click(".dashboard-nav button","Abend"); await settled();
  assert.deepEqual(await page.evaluate(()=>serviceCalls),[
    ["light","toggle",{entity_id:"light.test_light"}],
    ["scene","turn_on",{entity_id:"scene.test_scene"}],
  ]);
  // Phone preview actually runs phone media/container layout logic.
  await change('select[aria-label="Vorschauformat"]',"phone"); await settled();
  assert.deepEqual(await page.evaluate(()=>[ed.shadowRoot.querySelector(".display-frame").clientWidth,ed.shadowRoot.querySelector(".display-frame").clientHeight]),[390,844]);
  await change('select[aria-label="Vorschauformat"]',"tablet"); await settled();
  // Save and reopen a real dashboard panel.
  await click("header button","Speichern"); await page.waitForFunction(()=>!ed._dirty && !ed._busy);
  assert.equal(await page.evaluate(()=>savedLayout.pages[0].presentation),"free");
  assert.equal(await page.evaluate(()=>savedLayout.navigation.position),"left");
  await page.evaluate(()=>{
    ed.remove(); window.ed=document.createElement(dashboardTag("panel"));
    ed.hass=mockHass;document.body.append(ed);
  });
  await page.waitForFunction(()=>ed.page && ed.shadowRoot.querySelector(".dashboard-nav"));
  assert.equal(await page.evaluate(()=>ed.page.presentation),"free");
  assert.equal((await layoutGeometry()).navLeft,true);
  await click(".dashboard-nav button","Wärme"); await settled();
  assert.equal(await page.evaluate(()=>ed.page.id),"heat");
  // New pages get a purposeful starter, without altering existing pages/styles.
  await page.evaluate(()=>{
    ed.remove(); window.ed=document.createElement(dashboardTag("editor"));
    ed.editing=true; ed.hass=mockHass; document.body.append(ed);
  });
  await page.waitForFunction(()=>ed.page && ed.shadowRoot.querySelector(".toolbar"));
  await click(".toolbar button","＋ Seite"); await settled();
  await click(".empty-canvas button","Starter-Layout"); await settled();
  assert.equal(await page.evaluate(()=>ed.page.presentation),"free");
  assert.deepEqual(await page.evaluate(()=>ed.page.widgets.map(w=>w.kind)),["building","clock","weather","settings"]);
  assert.equal(await page.evaluate(()=>ed.page.widgets.find(w=>w.kind==="building").view.theme),"studio_atelier");
  assert.equal(await page.evaluate(()=>ed.page.widgets.find(w=>w.kind==="building").view.explode),false);
  assert.equal(await page.evaluate(()=>ed._layout.pages.find(p=>p.id==="home").widgets.length),2);
  if(process.env.HS_DASHBOARD_SHOT) await page.screenshot({path:process.env.HS_DASHBOARD_SHOT});
  // Forecast subscriptions must be retired when an entity is removed or the
  // widget is disconnected. Late messages from the retired entity are ignored.
  await page.evaluate(()=>{
    ed.remove();
    window.weatherSubs=[];
    window.weatherConnection={subscribeMessage:async (cb,msg)=>{
      const item={cb,msg,unsubscribed:false};
      weatherSubs.push(item);
      return ()=>{item.unsubscribed=true;};
    }};
    window.weatherHass={...mockHass,connection:weatherConnection,states:{
      "weather.test":{entity_id:"weather.test",state:"sunny",attributes:{temperature:12,supported_features:3}},
    }};
    window.wx=document.createElement("homestudio-studio-weather");
    wx.hass=weatherHass;wx.widget={entityId:"weather.test"};document.body.append(wx);
  });
  await page.waitForFunction(()=>weatherSubs.length===2);
  await page.evaluate(()=>weatherSubs[0].cb({forecast:[{temperature:14,templow:7,datetime:"2026-12-30T12:00:00Z",condition:"sunny"}]}));
  await page.waitForFunction(()=>wx._forecasts.daily?.length===1);
  await page.evaluate(()=>{wx.hass={...weatherHass,states:{}}});
  await page.waitForFunction(()=>weatherSubs.every(s=>s.unsubscribed)&&Object.keys(wx._forecasts).length===0);
  await page.evaluate(()=>weatherSubs[0].cb({forecast:[{temperature:99}]}));
  assert.equal(await page.evaluate(()=>Object.keys(wx._forecasts).length),0);
  await page.evaluate(()=>{wx.hass=weatherHass});
  await page.waitForFunction(()=>weatherSubs.length===4);
  await page.evaluate(()=>{wx.remove()});
  await page.waitForFunction(()=>weatherSubs.every(s=>s.unsubscribed));
  await page.evaluate(()=>document.body.append(wx));
  await page.waitForFunction(()=>weatherSubs.length===6);
  await page.evaluate(()=>wx.remove());
  // Native HA cards must also recreate themselves on re-attachment without
  // retaining stale DOM or accepting a response from an outdated configuration.
  await page.evaluate(()=>{
    window.nativeBuilds=[];
    window.loadCardHelpers=async ()=>({createCardElement:async config=>{
      const card=document.createElement("div");card.textContent=config.title;
      nativeBuilds.push(card);return card;
    }});
    window.native=document.createElement("homestudio-studio-native");
    native.config={type:"entities",title:"Testkarte"};native.hass=mockHass;
    document.body.append(native);
  });
  await page.waitForFunction(()=>native.shadowRoot.querySelector(".native-host")?.textContent==="Testkarte");
  await page.evaluate(()=>{native.remove();document.body.append(native)});
  await page.waitForFunction(()=>nativeBuilds.length===2&&native.shadowRoot.querySelector(".native-host")?.children.length===1);
  assert.equal(await page.evaluate(()=>nativeBuilds[0].isConnected),false);
  await page.evaluate(()=>native.remove());
  console.log("Weather subscription lifecycle and native card reconnection passed.");
  assert.deepEqual(errors,[]);
  console.log("Dashboard layout browser regression passed: positions, editor/preview parity, profiles, navigation actions, save/reopen.");
} finally { await browser.close(); server.close(); }
