// Browser regression for the real shipped dashboard editor, panel, and saved layouts.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { resolve, extname } from "node:path";
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";

const root = resolve(import.meta.dirname, "..");
const bundleRoot = resolve(root, process.env.HOMESTUDIO_BUILD_DIR || "frontend/.build/frontend");
const server = createServer((req, res) => {
  try {
    const path=new URL(req.url,"http://localhost").pathname,prefix="/custom_components/homestudio/frontend/";
    const staged = process.env.HOMESTUDIO_TEST_STAGED && path.startsWith(prefix);
    const p = staged ? resolve(bundleRoot, path.slice(prefix.length)) : resolve(root, "." + path);
    if (!p.startsWith((staged ? bundleRoot : root) + "/")) return res.writeHead(403).end();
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
          {id:"building",kind:"building",title:"Gebäude",planId:"main",bounds:{x:0,y:0,width:100,height:100},view:{quality:"low",weather:false}},
          {id:"clock",kind:"clock",title:"Uhr",bounds:{x:10,y:10,width:30,height:20}},
          {id:"heat-button",kind:"navigation",title:"Wärme",targetPageId:"heat",bounds:{x:45,y:45,width:30,height:14}},
        ]},
        {id:"heat",title:"Wärme",widgets:[{id:"text",kind:"text",title:"Wärme",text:"Heizkreise",bounds:{x:1,y:1,width:50,height:20}}]},
      ],
    };
    window.revision = 1;
    window.mockHass = {
      ...source, user:{...source.user,is_admin:true},
      locale:{...source.locale,language:"de-DE"},
      states:{...source.states,
        "sensor.abholung":{entity_id:"sensor.abholung",state:"1",attributes:{friendly_name:"Gelbe Tonne"}},
        "sensor.test_pv":{entity_id:"sensor.test_pv",state:"0.16",attributes:{friendly_name:"PV Leistung",unit_of_measurement:"kW"}},
        "sensor.test_temp":{entity_id:"sensor.test_temp",state:"21",attributes:{friendly_name:"Temperatur"}},
        "light.test_light":{entity_id:"light.test_light",state:"on",attributes:{friendly_name:"Testlicht"}},
        "scene.test_scene":{entity_id:"scene.test_scene",state:"unknown",attributes:{friendly_name:"Testszene"}},
      },
      callService:async (...args)=>window.serviceCalls.push(args),
      callWS: async m => {
        if (m.type==="history/history_during_period")return {"sensor.test_pv":[{s:"0.1",lu:100},{s:"0.16",lu:200}],"sensor.test_temp":[{s:"19",lu:100},{s:"20",lu:200},{s:"21",lu:300}]};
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
    if (element.type === "checkbox") element.checked = value;
    else element.value = value;
    element.dispatchEvent(new Event(element.type === "range" ? "input" : "change",{bubbles:true}));
  },[selector,value]);
  const settled = () => page.evaluate(async()=>{
    await ed.updateComplete;
    await ed.shadowRoot.querySelector("homestudio-overview")?.updateComplete;
  });
  await click(".inspector-tabs button","Dashboard"); await settled();
  assert.ok(await page.evaluate(()=>ed.singleDashboard && ed.shadowRoot.querySelector("homestudio-overview") && !ed.shadowRoot.querySelector('[aria-label="Seitendarstellung"]') && !ed.shadowRoot.querySelector(".toolbar select")));
  const openPrefs = async (label) => page.evaluate(async label => {
    const category={"Navigation & Seitenleiste":"navigation","Zusätzliche Navigationsleiste":"navigation","3D-Beschriftungen":"model","Dachanimation":"model","Kopfbereich":"header","Wetter & Uhrzeit":"header","Leisten verschieben":"controls","Bedienleiste":"controls","Kameratasten":"controls"}[label];
    const back=ed.shadowRoot.querySelector(".info-back");
    if(back){back.click();await ed.updateComplete;}
    const tab=ed.shadowRoot.querySelector('[data-settings-category="'+category+'"]');
    if(tab&&tab.getAttribute("aria-pressed")!=="true"){tab.click();await ed.updateComplete;}
    const summary = [...ed.shadowRoot.querySelectorAll("details.prefs > summary")].find(el => el.textContent.includes(label));
    if (!summary) throw Error("Missing preference section " + label);
    summary.parentElement.open = true;
  }, label);
  await openPrefs("Leisten verschieben");
  await change("[data-move-bars]",true);await settled();
  const grip=await page.evaluate(()=>{
    const r=ed.shadowRoot.querySelector("homestudio-overview").shadowRoot;
    const b=r.querySelector('[data-grip="camera"]').getBoundingClientRect();
    return [b.x+b.width/2,b.y+b.height/2];
  });
  await page.mouse.move(...grip);
  await page.mouse.down();
  await page.mouse.move(grip[0]-80,grip[1]+100,{steps:4});
  await page.mouse.up();await settled();
  assert.ok(await page.evaluate(()=>ed.page.chrome?.positions?.camera?.y>0),"camera drag");
  await change("[data-move-bars]",false);await settled();
  const overview = () => page.evaluate(() => {
    const root = ed.shadowRoot.querySelector("homestudio-overview")?.shadowRoot;
    const shell = root?.querySelector(".shell");
    const dock = root?.querySelector("footer.dock");
    return {
      header: shell?.dataset.header,
      title: root?.querySelector(".identity strong")?.textContent.trim() ?? null,
      greeting: root?.querySelector(".greeting")?.textContent.trim(),
      position: dock?.dataset.position,
      direction: dock?.dataset.direction,
      align: dock?.dataset.align,
      buttons: [...(dock?.querySelectorAll("[data-action]") ?? [])].map(button => [button.dataset.action, button.getAttribute("aria-label")]),
      cameraButtons: [...(root?.querySelectorAll(".camera [data-action]") ?? [])].map(button => button.dataset.action),
      clock: !!root?.querySelector(".clock"),
      date: !!root?.querySelector(".clock span"),
      weather: !!root?.querySelector(".weather"),
      kiosk: !!root?.querySelector('header [aria-label="Kioskmodus"]'),
    };
  });
  await openPrefs("Navigation & Seitenleiste");
  assert.equal(await page.evaluate(()=>ed.shadowRoot.querySelector('[data-chrome="sidebarMode"]')===null),true);
  await change('[data-chrome="showHomeStatus"]',false); await settled();
  await page.evaluate(()=>ed.shadowRoot.querySelector("hs3d-waste-settings").shadowRoot.querySelector("summary").click());
  await page.waitForFunction(()=>ed.shadowRoot.querySelector("hs3d-waste-settings").shadowRoot.querySelector("input"));
  await page.evaluate(()=>{
    const field=ed.shadowRoot.querySelector("hs3d-waste-settings").shadowRoot.querySelector("input");
    field.value="sensor.abholung";
    field.dispatchEvent(new Event("change"));
  });
  await settled();
  assert.deepEqual(await page.evaluate(()=>ed.page.chrome.wasteSources),["sensor.abholung"]);
  const importCalendar=async(title)=>page.evaluate(title=>{
    const root=ed.shadowRoot.querySelector("hs3d-waste-settings").shadowRoot;
    const field=root.querySelector('input[type="file"]');
    const date=new Date();
    date.setDate(date.getDate()+1);
    const start=date.toLocaleDateString("sv-SE");
    const text=`BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nDTSTART;VALUE=DATE:${start.replaceAll("-","")}\r\nSUMMARY:${title}\r\nLOCATION:Private\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n`;
    const transfer=new DataTransfer();
    transfer.items.add(new File([text],"test.ics",{type:"text/calendar"}));
    field.files=transfer.files;
    field.dispatchEvent(new Event("change"));
    return start;
  },title);
  const importedStart=await importCalendar("Papiertonne");
  await page.waitForFunction(()=>ed.page.chrome?.wasteDates?.length===1);
  await settled();
  const imported=[{start:importedStart,summary:"Papier"}];
  assert.deepEqual(await page.evaluate(()=>ed.page.chrome.wasteDates),imported);
  await page.waitForFunction(()=>ed.shadowRoot.querySelector("homestudio-overview")?.shadowRoot.querySelector("hs3d-home-waste")?.shadowRoot.querySelector(".mark")?.getAttribute("aria-label")==="Papier rausgestellt");
  await importCalendar("Besprechung");
  await page.waitForFunction(()=>ed.shadowRoot.querySelector("hs3d-waste-settings").shadowRoot.querySelector('[role="alert"]'));
  assert.deepEqual(await page.evaluate(()=>ed.page.chrome.wasteDates),imported,"invalid file must keep the previous calendar");
  await page.evaluate(()=>ed.shadowRoot.querySelector("hs3d-waste-settings").shadowRoot.querySelector("button").click());
  await page.waitForFunction(()=>!ed.page.chrome.wasteDates?.length);
  await page.waitForFunction(()=>ed.shadowRoot.querySelector("homestudio-overview")?.shadowRoot.querySelector("hs3d-home-waste")?.shadowRoot?.textContent.includes("Gelbe Tonne"));
  assert.deepEqual(await page.evaluate(()=>ed.page.chrome.wasteSources),["sensor.abholung"]);
  await importCalendar("Papiertonne");
  await page.waitForFunction(()=>ed.page.chrome.wasteDates?.length===1);
  await change('[data-chrome="pathOpacity"]',40); await settled();
  assert.equal(await page.evaluate(()=>ed.shadowRoot.querySelector("homestudio-overview").shadowRoot.querySelector(".shell").style.getPropertyValue("--path-alpha")),"40%");
  await openPrefs("3D-Beschriftungen");
  await change('[data-chrome="wallTransparency"]',62);await settled();
  await change('[data-chrome="roofTransparency"]',35);await settled();
  await page.waitForFunction(()=>ed.shadowRoot.querySelector("homestudio-overview")?.viewer?.studioWallOpacity===.38);
  await change('[data-chrome="floorPinDistance"]',35); await settled();
  await change('[data-chrome="floorPinSize"]',90); await settled();
  await change('[data-chrome="floorPinOpacity"]',60); await settled();
  await change('[data-chrome="thermalBadgeDistance"]',5); await settled();
  await change('[data-chrome="thermalCardDistance"]',12); await settled();
  await change('[data-chrome="thermalPipeDistance"]',7); await settled();
  await page.waitForFunction(()=>{const v=ed.shadowRoot.querySelector("homestudio-overview")?.viewer;return v?.thermalLabelDistances?.cards===12&&v.thermalLabelDistances.badges===5&&v.thermalLabelDistances.pipes===7;});

  await change('[data-chrome="showFloorPins"]',false); await settled();
  await openPrefs("Kopfbereich");
  assert.equal((await overview()).kiosk,false);
  await change('[data-chrome="showKiosk"]', true); await settled();
  assert.equal((await overview()).kiosk,true);
  await change('[data-chrome="headerMode"]', "classic"); await settled();
  await change('[data-chrome="showGreeting"]', true); await settled();
  await change('[data-chrome="greeting"]', "Hallo, Zuhause!"); await settled();
  await change('[data-chrome="showTitle"]', false); await settled();
  await openPrefs("Wetter & Uhrzeit");
  await change('[data-chrome="showClock"]', false); await settled();
  await change('[data-chrome="showDate"]', false); await settled();
  await change('[data-chrome="showWeather"]', true); await settled();
  await openPrefs("Bedienleiste");
  await change('[data-chrome="dockDirection"]', "vertical"); await settled();
  await change('[data-chrome="dockAlign"]', "start"); await settled();
  for (const side of ["top","bottom","right","left"]) {
    await change('[data-chrome="dockPosition"]', side); await settled();
    assert.equal((await overview()).position, side);
    assert.ok(await page.evaluate(side => {
      const root = ed.shadowRoot.querySelector("homestudio-overview").shadowRoot;
      const dock = root.querySelector("footer.dock");
      const dockBox = dock.getBoundingClientRect();
      const rackBox = root.querySelector(".rack").getBoundingClientRect();
      return getComputedStyle(dock).flexDirection === "column" && Math.abs(dockBox[side] - rackBox[side]) <= 1;
    }, side), "vertical dock at " + side);
  }
  await change('select[aria-label="Schaltfläche hinzufügen"]', "fit"); await settled();
  const dockItems = 'details.prefs:has([data-chrome="dockPosition"]) > details.dock-item';
  await click(dockItems + ":last-of-type summary"); await settled();
  await change(dockItems + ":last-of-type input[maxlength='40']", "Modell einpassen"); await settled();
  await change(dockItems + ":last-of-type label.check:last-of-type input", true); await settled();
  await click(dockItems + ':last-of-type button[aria-label="Nach vorne"]'); await settled();
  await click(dockItems + " summary", "Möbel"); await settled();
  await change(dockItems + ":nth-of-type(3) label.check input", false); await settled();
  await openPrefs("Kameratasten");
  await change('select[aria-label="Kamerataste hinzufügen"]', "reset"); await settled();
  await change('select[aria-label="Schaltfläche hinzufügen"]', "explode"); await settled();
  const preferenceSnapshot = await overview();
  assert.deepEqual(preferenceSnapshot, {
    header: "classic", title: null, greeting: "Hallo, Zuhause!", position: "left", direction: "vertical", align: "start",
    buttons: [["reset", "Übersicht"], ["roof", "Dach"], ["heat", "Wärme"], ["fit", "Modell einpassen"], ["settings", "Ansicht"], ["explode", "Etagen auseinanderziehen"]],
    cameraButtons: ["plus", "minus", "top", "fit", "reset"],
    clock: false, date: false, weather: true, kiosk: true,
  });
  await openPrefs("Dachanimation");
  await change('[data-roof="roof_mode"]', "hidden"); await settled();
  assert.equal(await page.evaluate(() => ed.page.widgets[0].showRoof), false);
  await change('[data-roof="roof_mode"]', "always"); await settled();
  assert.equal(await page.evaluate(() => ed.page.widgets[0].showRoof), true);
  await change('[data-roof="roof_mode"]', "auto"); await settled();
  await change('[data-roof="preset"]', "Spät"); await settled();
  await change('[data-roof="preset"]', "custom"); await settled();
  await change('[data-roof="roof_fade_end"]', "77"); await settled();
  await change('[data-roof="roof_duration"]', "750"); await settled();
  await change('[data-roof="roof_fade_only"]', "fade"); await settled();
  await openPrefs("Zusätzliche Navigationsleiste");
  await change('select[aria-label="Navigationsmodus"]',"custom"); await settled();
  for (const position of ["top","right","bottom","left"]) {
    await click(".nav-settings button","Button hinzufügen").catch(()=>{});
    await settled();
    await change('select[aria-label="Position der Navigation"]',position); await settled();
    assert.ok(await page.evaluate(position=>{
      const r=ed.shadowRoot,b=r.querySelector(".canvas").getBoundingClientRect(),n=r.querySelector(".dashboard-nav").getBoundingClientRect();
      return {top:n.bottom<=b.top+1,bottom:n.top>=b.bottom-1,left:n.right<=b.left+1,right:n.left>=b.right-1}[position];
    },position));
    break;
  }
  await click("details.nav-item summary","Neuer Button"); await settled();
  await change('details.nav-item:last-of-type input[maxlength="120"]',"Energie"); await settled();
  await change('details.nav-item:last-of-type select[aria-label="Aktion"]',"navigate"); await settled();
  await change('details.nav-item:last-of-type input[aria-label="HA-Pfad"]',"/lovelace/energy"); await settled();
  for (const position of ["top","right","bottom","left"]) {
    await change('select[aria-label="Position der Navigation"]',position); await settled();
    assert.ok(await page.evaluate(position=>{
      const r=ed.shadowRoot,b=r.querySelector(".canvas").getBoundingClientRect(),n=r.querySelector(".dashboard-nav").getBoundingClientRect();
      return {top:n.bottom<=b.top+1,bottom:n.top>=b.bottom-1,left:n.right<=b.left+1,right:n.left>=b.right-1}[position];
    },position));
  }
  for(const [name,action,entity] of [["Licht","toggle","light.test_light"],["Abend","scene","scene.test_scene"],["Temperatur","more-info","sensor.test_temp"]]){
    await click(".nav-settings button","Button hinzufügen"); await settled();
    await click("details.nav-item summary","Neuer Button"); await settled();
    await change('details.nav-item:last-of-type input[maxlength="120"]',name); await settled();
    await change('details.nav-item:last-of-type select[aria-label="Aktion"]',action); await settled();
    await change('details.nav-item:last-of-type select[aria-label="Entität"]',entity); await settled();
  }
  assert.deepEqual(await page.evaluate(()=>serviceCalls),[]);
  const geometry=()=>page.evaluate(()=>{const r=ed.shadowRoot,b=r.querySelector(".canvas"),frame=r.querySelector(".display-frame");return [frame.clientWidth,frame.clientHeight,b.clientWidth,b.clientHeight]});
  await openPrefs("Leisten verschieben");
  await change("[data-move-bars]",true);await settled();
  const navGrip=await page.evaluate(()=>{
    const b=ed.shadowRoot.querySelector('[aria-label="Navigation verschieben"]').getBoundingClientRect();
    return [b.x+b.width/2,b.y+b.height/2];
  });
  await page.mouse.move(...navGrip);await page.mouse.down();
  await page.mouse.move(navGrip[0]+90,navGrip[1]+30,{steps:4});
  await page.mouse.up();
  await page.waitForFunction(()=>ed.page.chrome?.positions?.navigation?.x>0);
  await change("[data-move-bars]",false);await settled();
  const before=await geometry();
  await click("header button","Live-Vorschau"); await settled();
  assert.equal((await overview()).kiosk,true);
  assert.deepEqual(await geometry(),before);
  await click(".dashboard-nav button","Energie"); await settled();
  assert.equal(await page.evaluate(()=>location.pathname),"/lovelace/energy");
  await click(".dashboard-nav button","Licht"); await click(".dashboard-nav button","Abend"); await click(".dashboard-nav button","Temperatur"); await settled();
  assert.deepEqual(await page.evaluate(()=>serviceCalls),[["light","toggle",{entity_id:"light.test_light"}],["scene","turn_on",{entity_id:"scene.test_scene"}]]);
  assert.equal(await page.evaluate(()=>infoEvents.at(-1)),"sensor.test_temp");
  await change('select[aria-label="Vorschauformat"]',"phone"); await settled();
  assert.deepEqual((await geometry()).slice(0,2),[390,844]);
  await change('select[aria-label="Vorschauformat"]',"tablet"); await settled();
  await click("header button","Bearbeiten");await settled();
  // Create, place and configure a world-space information card using real editor controls.
  await click('[data-settings-category="info"]');await settled();
  await page.waitForFunction(()=>ed.shadowRoot.querySelector('[data-info-add]')?.disabled===false);
  await click('[data-info-add]');await settled();
  await page.waitForFunction(()=>ed.shadowRoot.querySelector("homestudio-overview").shadowRoot.querySelector(".info-placement"));
  await page.evaluate(()=>{
    const o=ed.shadowRoot.querySelector("homestudio-overview"),v=o.viewer,rect=v.renderer.domElement.getBoundingClientRect();
    o.shadowRoot.querySelector(".info-placement").dispatchEvent(new MouseEvent("click",{bubbles:true,clientX:rect.x+rect.width*.51,clientY:rect.y+rect.height*.51}));
  });
  await page.waitForFunction(()=>!ed._infoPlacement&&ed.page.chrome.infoPins?.length===1);
  const pinInput=async(label,value)=>page.evaluate(([label,value])=>{
    const p=ed.shadowRoot.querySelector("[data-info-config]"),field=[...p.querySelectorAll("label")].find(e=>e.textContent.trim().startsWith(label))?.querySelector("input,select");
    if(!field)throw Error("Missing info field "+label);
    if(field.type==="checkbox")field.checked=value;else field.value=String(value);
    field.dispatchEvent(new Event("change",{bubbles:true}));
  },[label,value]);
  const rowInput=async(index,label,value)=>page.evaluate(([index,label,value])=>{
    const row=ed.shadowRoot.querySelectorAll("[data-info-row]")[index],field=[...row.querySelectorAll("label")].find(e=>e.textContent.trim().startsWith(label))?.querySelector("input,select");
    if(!field)throw Error("Missing row field "+label);
    field.value=value;field.dispatchEvent(new Event("change",{bubbles:true}));
  },[index,label,value]);
  await pinInput("Titel","PV & Temperatur");await settled();
  await pinInput("Sichtbar","all");await settled();
  await pinInput("Maximaler Kameraabstand (m)",200);await settled();
  await pinInput("Durch Gebäude verdecken lassen",false);await settled();
  await change('select[aria-label="Inhalt hinzufügen"]',"value");await settled();
  await rowInput(0,"Entität","sensor.test_temp");await settled();
  await change('select[aria-label="Inhalt hinzufügen"]',"chart");await settled();
  await rowInput(1,"Entität","sensor.test_temp");await settled();
  await change('select[aria-label="Inhalt hinzufügen"]',"button");await settled();
  await rowInput(2,"Entität","light.test_light");await settled();
  await rowInput(2,"Aktion","toggle");await settled();
  // The side preview is rendered independently of 3D visibility and uses the same card grid.
  await pinInput("Darstellung","pin");await settled();
  await pinInput("Breite (px)",160);await settled();
  await rowInput(0,"Beschriftung","PV Momentanleistung");await settled();
  assert.ok(await page.evaluate(()=>{
    const e=ed.shadowRoot.querySelector(".info-preview-card .info-cell.value b");
    return e&&getComputedStyle(e).whiteSpace==="nowrap"&&e.clientWidth>=20&&e.offsetHeight<40;
  }),"compact values must not wrap into individual letters");
  await pinInput("Darstellung","card");await settled();
  await pinInput("Breite (px)",240);await settled();
  await pinInput("Spalten",2);await settled();
  await page.evaluate(()=>{
    const root=ed.shadowRoot,preview=root.querySelector(".info-preview-card"),row=ed.page.chrome.infoPins[0].rows[2];
    preview.querySelector('[data-row-id="'+row.id+'"]').click();
    // Move the selected button into the blank cell beside the first value.
  });await settled();
  await click('.info-preview-card [aria-label="Position 5"]');await settled();
  assert.equal(await page.evaluate(()=>ed.page.chrome.infoPins[0].rows[2].slot),4);
  await click('.info-preview-card [aria-label="Position 2"]');await settled();
  assert.equal(await page.evaluate(()=>ed.page.chrome.infoPins[0].rows[2].slot),1);
  assert.equal(await page.evaluate(()=>ed.shadowRoot.querySelector(".info-preview-card").querySelector('[data-row-id="'+ed.page.chrome.infoPins[0].rows[2].id+'"]').style.gridColumnStart),"2");
  if(process.env.HS_INFO_SHOT)await page.screenshot({path:process.env.HS_INFO_SHOT});

  await page.waitForFunction(()=>ed.shadowRoot.querySelector("homestudio-overview").shadowRoot.querySelector(".info-pin polyline"));
  assert.ok(await page.evaluate(()=>ed.shadowRoot.querySelector("homestudio-overview").shadowRoot.querySelector(".info-cell:is(button)").disabled),"editor must not operate devices");
  await openPrefs("Dachanimation");
  await change('[data-roof="roof_mode"]',"always");await settled();
  await page.waitForFunction(()=>ed.shadowRoot.querySelector("homestudio-overview").viewer?.roof?.group.visible);
  await click('[data-settings-category="info"]');await settled();
  await click('[data-info-add]');await settled();
  await page.waitForFunction(()=>ed.shadowRoot.querySelector("homestudio-overview").shadowRoot.querySelector(".info-placement"));
  const picked=await page.evaluate(()=>{
    const ov=ed.shadowRoot.querySelector("homestudio-overview"),v=ov.viewer,rect=v.renderer.domElement.getBoundingClientRect();
    const meshes=v.roof.parts.flatMap(p=>p.group.children.filter(m=>m.isMesh&&m.material===v.roof.solid));
    for(let y=.32;y<.75;y+=.035)for(let x=.36;x<.78;x+=.035){
      if(!v.rayAt(rect.width*x,rect.height*y).intersectObjects(meshes,false).length)continue;
      ov.shadowRoot.querySelector(".info-placement").dispatchEvent(new MouseEvent("click",{bubbles:true,clientX:rect.x+rect.width*x,clientY:rect.y+rect.height*y}));
      return true;
    }return false;
  });
  assert.ok(picked,"actual roof surface available");
  await page.waitForFunction(()=>!ed._infoPlacement&&ed.page.chrome.infoPins.length===2);
  assert.equal(await page.evaluate(()=>ed.page.chrome.infoPins[1].attachment),"roof");
  assert.ok(await page.evaluate(()=>!!ed.page.chrome.infoPins[1].roofKey));
  const addTemplate=async value=>{
    await change('[aria-label="Vorlage"]',value);await settled();
    await click("[data-info-add]");await settled();
  };
  await addTemplate("pv");
  await click(".info-placement-note button");await settled();
  await rowInput(0,"Entität","sensor.test_pv");await settled();
  assert.ok(await page.evaluate(()=>ed.shadowRoot.querySelector('[data-info-row] .info-icons button').title==="mdi:solar-power"));
  await click('[data-info-tab="place"]');await settled();
  await pinInput("Durch Gebäude verdecken lassen",false);await settled();
  await pinInput("Maximaler Kameraabstand (m)",200);await settled();
  await pinInput("Sichtbar","all");await settled();
  await click('[data-info-tab="design"]');await settled();
  await pinInput("Anordnung","free");await settled();
  await pinInput("Höhe (px)",180);await settled();
  const dragPreview=async(selector,dx,dy)=>{
    const {x,y}=await page.evaluate(selector=>{
      const el=ed.shadowRoot.querySelector(".info-preview-card "+selector);
      el.scrollIntoView({block:"center"});
      const r=el.getBoundingClientRect();
      return {x:r.left+r.width/2,y:r.top+r.height/2};
    },selector);
    await page.mouse.move(x,y);await page.mouse.down();
    await page.mouse.move(x+dx,y+dy,{steps:4});await page.mouse.up();await settled();
  };
  await dragPreview(".info-handle",-32,-40);
  assert.ok(await page.evaluate(()=>{const b=ed.page.chrome.infoPins[2].rows[0].box;return b?.w<90&&b?.h<90;}),"resize sensor in preview");
  await dragPreview(".info-cell",14,18);
  assert.ok(await page.evaluate(()=>{const b=ed.page.chrome.infoPins[2].rows[0].box;return b.x>5&&b.y>5;}),"move sensor in preview");
  await click('[data-info-tab="design"]');await settled();
  await pinInput("Anordnung","grid");await settled();
  await pinInput("Höhe (px)",60);await settled();
  assert.deepEqual(await page.evaluate(()=>{
    const el=ed.shadowRoot.querySelector(".info-preview-card[data-simple]");
    el.scrollIntoView({block:"center"});
    return [el.offsetHeight,el.querySelector("small").textContent.trim(),el.querySelector("b").textContent.trim()];
  }),[60,"PV:","0,16 kW"]);
  if(process.env.HS_INFO_SHOT)await page.screenshot({path:process.env.HS_INFO_SHOT.replace(".png","-pv.png")});
  await pinInput("Pin-Linie",true);await settled();
  await pinInput("Pfeil","none");await settled();
  assert.ok(await page.evaluate(()=>!ed.shadowRoot.querySelector(".info-preview-card .info-arrow")));
  await pinInput("Pfeil","energy");await settled();
  await pinInput("24-Stunden-Graph",true);await settled();
  await page.waitForFunction(()=>ed.shadowRoot.querySelector(".info-preview-card polyline"));
  await pinInput("24-Stunden-Graph",false);await settled();
  await click('[data-card-area="home"]');await settled();
  await addTemplate("light");
  await pinInput("Titel","Außenbeleuchtung");await settled();
  await pinInput("Nur Symbol",true);await settled();
  await pinInput("Animation","pulse");await settled();
  assert.ok(await page.evaluate(()=>ed.shadowRoot.querySelector(".info-preview-card ha-icon").getBoundingClientRect().width>0),"a button has a visible icon while the HA element loads");
  await pinInput("Auslöser","sensor.test_pv");await settled();
  assert.ok(await page.evaluate(()=>ed.shadowRoot.querySelector('.info-preview-card .info-cell[data-icon-pos=only][data-effect=pulse] ha-icon')&&!ed.shadowRoot.querySelector(".info-preview-card small")));
  await rowInput(0,"Entität","light.test_light");await settled();
  await pinInput("Design","ink");await settled();
  assert.equal(await page.evaluate(()=>ed.page.chrome.homeCards[0].rows[0].action),"toggle");
  const dragHome=async(selector,dx,dy)=>{
    const pos=await page.evaluate(selector=>{
      const el=ed.shadowRoot.querySelector("homestudio-overview").shadowRoot.querySelector(selector);
      const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];
    },selector);
    await page.mouse.move(...pos);await page.mouse.down();await page.mouse.move(pos[0]+dx,pos[1]+dy,{steps:4});await page.mouse.up();await settled();
  };
  await dragHome(".home-tile .info-handle",-66,14);
  await dragHome(".home-tile",15,20);
  const frame=await page.evaluate(()=>ed.page.chrome.homeCards[0].frame);
  assert.ok(frame.x>2&&frame.y>5&&frame.w<90&&frame.h>96,JSON.stringify(frame));
  await addTemplate("solar");
  await pinInput("Höhe (px)",156);await settled();
  assert.equal(await page.evaluate(()=>ed.shadowRoot.querySelector(".info-preview-card").offsetHeight),150);
  await rowInput(0,"Entität","sensor.test_temp");await settled();
  await rowInput(1,"Entität","sensor.test_temp");await settled();
  assert.equal(await page.evaluate(()=>serviceCalls.length),2,"editing Home must not switch devices");
  assert.ok(await page.evaluate(()=>{
    const r=ed.shadowRoot,svg=r.querySelector(".info-preview .chart svg");
    const nav=r.querySelector(".dashboard-nav").getBoundingClientRect();
    const tile=r.querySelector("homestudio-overview").shadowRoot.querySelector(".home-tile").getBoundingClientRect();
    return svg&&svg.getBoundingClientRect().bottom<=svg.parentElement.getBoundingClientRect().bottom+1&&nav.right<=tile.left;
  }),"the preview must fit the chart and Home cards must be clear of the extra navigation");
  if(process.env.HS_INFO_SHOT)await page.screenshot({path:process.env.HS_INFO_SHOT.replace(".png","-home.png")});
  await openPrefs("Dachanimation");
  await change('[data-roof="roof_mode"]',"auto");await settled();
  await click("header button","Speichern"); await page.waitForFunction(()=>!ed._dirty&&!ed._busy);
  assert.ok(await page.evaluate(()=>savedLayout.pages[0].chrome.infoPins[0].title==="PV & Temperatur"&&savedLayout.pages[0].chrome.infoPins[0].rows.length===3&&savedLayout.pages[0].chrome.infoPins[0].rows[2].slot===1&&savedLayout.pages[0].chrome.infoPins[1].attachment==="roof"));
  assert.equal(await page.evaluate(() => savedLayout.pages[0].chrome.showTitle), false);
  assert.deepEqual(await page.evaluate(()=>savedLayout.pages[0].chrome.wasteSources),["sensor.abholung"]);
  assert.deepEqual(await page.evaluate(()=>savedLayout.pages[0].chrome.wasteDates),imported);
  assert.deepEqual(await page.evaluate(()=>Object.fromEntries(["pathOpacity","floorPinDistance","floorPinSize","floorPinOpacity","thermalBadgeDistance","thermalCardDistance","thermalPipeDistance","showHomeStatus","showFloorPins"].map(k=>[k,savedLayout.pages[0].chrome[k]]))),{pathOpacity:40,floorPinDistance:35,floorPinSize:90,floorPinOpacity:60,thermalBadgeDistance:5,thermalCardDistance:12,thermalPipeDistance:7,showHomeStatus:false,showFloorPins:false});
  assert.equal(await page.evaluate(() => savedLayout.pages[0].chrome.buttons.find(item => item.action === "furniture").visible), false);
  assert.equal(await page.evaluate(() => savedLayout.pages[0].chrome.buttons.find(item => item.action === "fit").showLabel), true);
  const roofPrefs = () => page.evaluate(() => Object.fromEntries(
    Object.entries(ed.page.widgets.find(widget => widget.kind === "building").view).filter(([key]) => key.startsWith("roof_")),
  ));
  const expectedRoof = {
    roof_mode: "auto", roof_fade: true, roof_fade_start: 40, roof_fade_range: 37,
    roof_duration: 750, roof_fade_only: true,
  };
  assert.deepEqual(await roofPrefs(), expectedRoof);
  assert.equal(await page.evaluate(()=>savedLayout.navigation.position),"left");
  assert.equal(await page.evaluate(()=>savedLayout.pages.length),2);
  assert.equal(await page.evaluate(()=>savedLayout.pages[1].widgets[0].text),"Heizkreise");
  assert.ok(await page.evaluate(async()=>{
    let respond;
    ed.hass={...mockHass,callWS:m=>m.type==="homestudio/dashboard/get"
      ? new Promise(resolve=>{respond=resolve}) : mockHass.callWS(m)};
    const request=ed.load(true);
    ed.edit(layout=>layout.pages[0].title="Neuere Änderung");
    respond({layout:structuredClone(savedLayout),revision});
    await request;
    return ed.hasUnsavedChanges&&ed.page.title==="Neuere Änderung";
  }),"a reload may not overwrite a newer edit");
  await page.evaluate(()=>{ed.remove();window.ed=document.createElement(dashboardTag("panel"));ed.hass=mockHass;document.body.append(ed)});
  await page.waitForFunction(()=>ed.page&&ed.shadowRoot.querySelector("homestudio-overview"));
  await page.waitForFunction(() => !!ed.shadowRoot.querySelector("homestudio-overview")?.shadowRoot?.querySelector("footer.dock"));
  assert.deepEqual(await overview(), preferenceSnapshot, "saved header and dock after opening dashboard again");
  assert.deepEqual(await roofPrefs(), expectedRoof, "saved roof animation after opening dashboard again");
  await page.waitForFunction(()=>ed.shadowRoot.querySelector("homestudio-overview")?.viewer?.roofAnimation);
  await page.waitForFunction(()=>{
    const r=ed.shadowRoot.querySelector("homestudio-overview").shadowRoot;
    return r.querySelector(".info-pin:not([hidden])")?.textContent.includes("21")&&r.querySelector(".info-pin polyline");
  },{timeout:20000}).catch(async e=>{
    console.error("Info projection diagnostic",await page.evaluate(()=>{
      const o=ed.shadowRoot.querySelector("homestudio-overview"),v=o.viewer;
      return {pins:o.infoItems,cam:v.camera.position.toArray(),roof:v.roofShown(),roofVisible:v.roof?.group.visible,
        card:{floor:o.card._floorId,conf:o.card._config.floor,building:o.card.hsPlan},
        bounds:{...o.pinBounds,info:o.pinBounds.info.map(({el,w,h})=>({w,h,hidden:el.hidden,transform:el.style.transform,text:el.textContent.trim()}))}};
    }));if(process.env.HS_INFO_SHOT)await page.screenshot({path:process.env.HS_INFO_SHOT.replace(".png","-live.png")});throw e;
  });
  await page.evaluate(()=>ed.shadowRoot.querySelector("homestudio-overview").shadowRoot.querySelector(".info-pin .info-cell:is(button)").click());
  assert.deepEqual(await page.evaluate(()=>serviceCalls.at(-1)),["light","toggle",{entity_id:"light.test_light"}]);
  await page.evaluate(()=>{window.live=ed.shadowRoot.querySelector("homestudio-overview")});
  await page.waitForFunction(()=>live.shadowRoot.querySelector(".info-pin[data-simple]:not([hidden])"));
  assert.ok(await page.evaluate(()=>ed.page.chrome.infoPins[2].rows[0].box.x>5),"saved free placement survives reload");
  await page.evaluate(()=>live.shadowRoot.querySelector(".info-pin[data-simple] b").click());
  assert.equal(await page.evaluate(()=>infoEvents.at(-1)),"sensor.test_pv");
  const count=await page.evaluate(()=>infoEvents.length);
  assert.ok(await page.evaluate(()=>live.group!=="energy"&&live.shadowRoot.querySelector(".info-pin[data-simple][data-stem]")!==null));
  await page.evaluate(()=>live.shadowRoot.querySelector(".info-pin[data-simple] .info-arrow").click());
  assert.equal(await page.evaluate(()=>infoEvents.length),count,"arrow must not also open the sensor");
  await page.waitForFunction(()=>live.group==="energy"&&live.shadowRoot.querySelector(".energy-reading polyline"));
  assert.equal(await page.evaluate(()=>live.shadowRoot.querySelector(".energy-reading strong").textContent),"0,16 kW");
  assert.deepEqual(await page.evaluate(async()=>{
    const id="sensor.test_pv", old=ed.hass, curve=live.shadowRoot.querySelector(".energy-reading polyline").getAttribute("points");
    ed.hass={...old,states:{...old.states,[id]:{...old.states[id],state:"5.25"}}};
    await ed.updateComplete;await live.updateComplete;
    const v=live.shadowRoot.querySelector(".energy-reading strong").textContent;
    const same=curve===live.shadowRoot.querySelector(".energy-reading polyline").getAttribute("points");
    const pin=live.shadowRoot.querySelector(".info-pin[data-simple] b").textContent;
    ed.hass=old;
    return [v,pin,same];
  }),["5,25 kW","5,25 kW",true],"live energy reading and pin update while the curve stays available");
  await page.evaluate(()=>live.shadowRoot.querySelector(".energy-reading").click());
  assert.equal(await page.evaluate(()=>infoEvents.at(-1)),"sensor.test_pv");
  await page.evaluate(()=>live.shadowRoot.querySelector('[data-group="home"]').click());await settled();
  assert.deepEqual(await page.evaluate(()=>live.homeItems[0].frame),frame);
  assert.ok(await page.evaluate(()=>!live.shadowRoot.querySelector(".home-status,.building-switch,.level-grid,.building-list")),"only the configured Home cards remain");
  assert.ok(await page.evaluate(()=>{
    const waste=live.shadowRoot.querySelector("hs3d-home-waste")?.shadowRoot?.textContent;
    return waste?.includes("Papier")&&!waste.includes("Gelbe Tonne");
  }),"after reload the imported collection replaces the configured sensor");
  assert.equal(await page.evaluate(()=>live.shadowRoot.querySelectorAll(".home-card").length),2);
  await page.waitForFunction(()=>live.shadowRoot.querySelector(".home-card polyline"));
  assert.ok(await page.evaluate(()=>live.shadowRoot.querySelector('.home-card button[data-effect=pulse][aria-label="Außenbeleuchtung"]')&&live.shadowRoot.querySelector(".home-card[data-solar]").offsetHeight===150));
  if(process.env.HS_INFO_SHOT)await page.screenshot({path:process.env.HS_INFO_SHOT.replace(".png","-live.png")});
  assert.ok(await page.evaluate(()=>{
    const card=live.shadowRoot.querySelector(".home-card[data-design=ink]"),button=card.querySelector("button.info-cell");
    return getComputedStyle(card).overflow==="hidden"&&getComputedStyle(button).backgroundColor==="rgba(0, 0, 0, 0)"&&
      getComputedStyle(button).borderRadius===getComputedStyle(card).borderRadius;
  }),"the active Home switch has a single rounded background");
  await page.evaluate(()=>live.shadowRoot.querySelector(".home-card[data-design=ink] button.info-cell").click());
  assert.equal(await page.evaluate(()=>serviceCalls.length),4);
  assert.deepEqual(await page.evaluate(()=>serviceCalls.at(-1)),["light","toggle",{entity_id:"light.test_light"}]);
  await page.evaluate(()=>live.selectGroup("home"));await settled();
  assert.ok(await page.evaluate(()=>{
    const v=ed.shadowRoot.querySelector("homestudio-overview").viewer;
    return v.floors.every(f=>f.geo.buckets.every((n,i)=>!n||!!(f.mask.glass.value&(1<<i))))&&v.floors.every(f=>f.mask.glassAlpha.value===.38)&&v.studioRoofOpacity===.65;
  }),"exterior glass stays consistent in the live dashboard");

  assert.ok(await page.evaluate(()=>{
    const ov=ed.shadowRoot.querySelector("homestudio-overview");
    return ov.viewer.roofAnimation.roof_duration===750 && ov.viewer.roofAnimation.roof_fade_start===40 &&
      !!ov.shadowRoot.querySelector(".camera").style.translate;
  }),"live viewer after reload");
  assert.equal(await page.evaluate(()=>ed.page.id),"home");
  assert.ok(await page.evaluate(()=>!ed.shadowRoot.querySelector(".widget")&&!ed.shadowRoot.querySelector(".hs-open-overview")&&ed._layout.pages.length===2));
  await page.evaluate(()=>{
    window.live=ed.shadowRoot.querySelector("homestudio-overview");
    window.zoomTo=p=>{
      const v=live.viewer,start=v.startView?.radius??v.houseRadius;
      v.controls.flyTo({radius:start-(start-v.controls.minRadius)*p/100},0);
      v.invalidate();
    };
    zoomTo(85);
  });
  await page.waitForFunction(()=>live.viewer.roofShown()<.02);
  assert.ok(await page.evaluate(()=>live.shadowRoot.querySelector('.info-pin[data-info-id="'+ed.page.chrome.infoPins[1].id+'"]')?.hidden),"roof attachment disappears when roof fades");
  await page.evaluate(()=>zoomTo(30));
  await page.waitForFunction(()=>live.viewer.roofShown()>.98);
  assert.ok(await page.evaluate(()=>Math.abs(live.viewer.roof.solid.opacity-.65)<.02),"roof transparency remains independent of animation");
  await page.evaluate(()=>live.shadowRoot.querySelector('[data-action="explode"]').click());
  await page.waitForFunction(()=>live.viewer.explode===true);
  if(process.env.HS_DASHBOARD_SHOT) await page.screenshot({path:process.env.HS_DASHBOARD_SHOT});
  assert.deepEqual(await page.evaluate(async()=>{
    let respond,reads=0;
    ed.hass={...mockHass,callWS:async m=>{
      if(m.type!=="homestudio/dashboard/get")return mockHass.callWS(m);
      if(++reads===1)return new Promise(resolve=>{respond=resolve});
      return {layout:structuredClone(savedLayout),revision:revision+1};
    }};
    const request=ed.load();
    window.dispatchEvent(new Event("homestudio-dashboard-saved"));
    window.dispatchEvent(new Event("homestudio-dashboard-saved"));
    respond({layout:structuredClone(savedLayout),revision});
    await request;
    await ed.updateComplete;
    ed.hass=mockHass;
    return [reads,ed.revision===revision+1];
  }),[2,true],"updates during an older read trigger a single follow-up read");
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
    window.weatherHass={...mockHass,config:{time_zone:"Europe/Berlin"},connection:weatherConnection,states:{
      "weather.test":{entity_id:"weather.test",state:"sunny",attributes:{temperature:12,supported_features:3}},
    }};
    window.wx=document.createElement("homestudio-studio-weather");
    wx.hass=weatherHass;wx.widget={entityId:"weather.test"};document.body.append(wx);
  });
  await page.waitForFunction(()=>weatherSubs.length===2);
  assert.deepEqual(await page.evaluate(async()=>{
    const original=wx.render;
    let count=0;
    wx.render=function(){count++;return original.call(this)};
    wx.hass={...weatherHass,states:{...weatherHass.states,"sensor.other":{state:"7"}}};
    await wx.updateComplete;
    const skipped=count===0;
    const current=weatherHass.states["weather.test"];
    wx.hass={...weatherHass,states:{"weather.test":{...current,attributes:{...current.attributes,temperature:15}}}};
    await wx.updateComplete;
    const reading=wx.shadowRoot.querySelector(".reading strong").textContent;
    wx.render=original;wx.hass=weatherHass;
    return [skipped,reading,weatherSubs.length];
  }),[true,"15°",2]);
  await page.evaluate(()=>{
    weatherSubs[0].cb({forecast:[{temperature:14,templow:7,datetime:"2026-12-30",condition:"sunny"},
      {temperature:9,templow:2,datetime:"2026-12-31",condition:"rainy",precipitation_probability:65}]});
    weatherSubs[1].cb({forecast:[{datetime:"2026-12-30T21:15:00Z",temperature:11},{datetime:"2026-12-30T23:15:00Z",temperature:4}]});
  });
  await page.waitForFunction(()=>wx.shadowRoot.querySelectorAll(".day").length===2);
  await page.evaluate(()=>wx.shadowRoot.querySelectorAll(".day")[1].click());
  await page.waitForFunction(()=>wx.shadowRoot.querySelector('.day[aria-pressed=true]'));
  assert.deepEqual(await page.evaluate(()=>[wx.shadowRoot.querySelector(".reading strong").textContent,
    wx.shadowRoot.querySelector(".meta").textContent.includes("65 %"),[...wx.shadowRoot.querySelectorAll(".hours b")].map(b=>b.textContent)]),["9°",true,["4°"]]);
  await page.evaluate(()=>wx.shadowRoot.querySelector("header button").click());
  await page.waitForFunction(()=>wx.shadowRoot.querySelector(".reading strong").textContent==="12°");
  for(const [width,height] of [[510,560],[290,270],[210,185]]){
    const overlaps=await page.evaluate(async ([w,h])=>{
      wx.style.cssText="display:block;width:"+w+"px;height:"+h+"px";
      weatherSubs[0].cb({forecast:Array.from({length:7},(_,i)=>({temperature:-10,templow:-22,datetime:"2027-01-0"+(i+1),condition:"partlycloudy",wind_speed:14,humidity:85,precipitation_probability:90}))});
      await wx.updateComplete;
      wx.shadowRoot.querySelector(".day").click();await wx.updateComplete;
      const box=e=>e.getBoundingClientRect(), root=wx.shadowRoot;
      const blocks=[...root.querySelector(".wx-card").children].filter(e=>e.offsetHeight);
      return blocks.some((el,i)=>i&&box(blocks[i-1]).bottom>box(el).top+1)||
        [...root.querySelectorAll(".day")].some(day=>day.scrollWidth>day.clientWidth+1)||
        box(root.querySelector(".reading")).bottom>box(root.querySelector(".meta")).top;
    },[width,height]);
    assert.equal(overlaps,false,"weather at "+width+" px");
  }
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
  assert.deepEqual(await page.evaluate(async()=>{
    const bins=document.createElement("hs3d-home-waste");
    const base={...mockHass,states:{},entities:{}};
    bins.hass=base;
    document.body.append(bins);
    await bins.updateComplete;
    const empty=!bins.shadowRoot.querySelector("section");
    const id="sensor.altpapier";
    bins.hass={...base,entities:{[id]:{}},states:{[id]:{entity_id:id,state:"1",attributes:{friendly_name:"Altpapier"}}}};
    await bins.updateComplete;
    const found=bins.shadowRoot.textContent.includes("Papier");
    bins.tick=Date.now();
    bins.dates=savedLayout.pages[0].chrome.wasteDates;
    await bins.updateComplete;
    let renders=0;
    const render=bins.render;
    bins.render=function(){renders++;return render.call(this)};
    const noon=new Date().setHours(12,0,0,0);
    bins.tick=noon;
    await bins.updateComplete;
    bins.tick=noon+60000;
    await bins.updateComplete;
    const minute=renders;
    bins.tick=noon+86400000;
    await bins.updateComplete;
    bins.remove();
    return [empty,found,minute,renders];
  }),[true,true,0,1],"newly discovered waste sensors and one daily refresh for an imported calendar");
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
  console.log("Dashboard layout browser regression passed: single overview, editor/preview parity, all dock positions, actions and legacy pages preserved.");
} finally { await browser.close(); server.close(); }
