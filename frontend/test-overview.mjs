import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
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
    if (p.includes("/private/packs/"))
      return res
        .writeHead(200, { "content-type": "application/json" })
        .end(p.endsWith("starter.json") ? '{"id":"test.empty","items":[],"name":"Empty"}' : "[]");
    let content = readFileSync(p);
    if (p.endsWith("/preview/index.html"))
      content =
        content
          .toString()
          .split('if (params.has("site")) {')[0] +
        "window.testHass=hass; window.demoPlans=plans; </script></body></html>";
    res
      .writeHead(200, {
        "content-type":
          { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2" }[
            extname(p)
          ] ?? "application/octet-stream",
      })
      .end(content);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || ["/usr/bin/google-chrome", "/usr/bin/chromium"].find(existsSync),
  headless: true,
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  page.on("response", (r) => {
    if (r.status() >= 400) console.log("HTTP", r.status(), r.url());
  });
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.stack ?? String(e));
    console.log("BROWSER ERROR", e.stack ?? String(e));
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.log("CONSOLE", m.text());
  });
  await page.goto("http://127.0.0.1:" + server.address().port + "/preview/index.html?plans", {
    waitUntil: "domcontentloaded",
  });

  await page.waitForFunction(() => window.testHass, { timeout: 12000 });
  await page.evaluate(async staged=>{
    window.dashboardTag=kind=>(staged?"hs3d":"homestudio")+"-dashboard-"+kind;
    if(staged){
      const loader=document.createElement("homestudio-dashboard-panel");loader.hass=testHass;
      document.body.append(loader);await customElements.whenDefined("hs3d-dashboard-panel");loader.remove();
    }
  },!!process.env.HOMESTUDIO_TEST_STAGED);
  await page.evaluate(() => {
    const orig = testHass;
    orig.states["weather.zuhause"].attributes.temperature = 7;
    orig.states["weather.zuhause"].state = "rainy";
    demoPlans[0].site = { on: true, x: 16, y: 2, rot: 0 };
    demoPlans[1].site = { on: true, x: 4, y: -12, rot: 0 };
    const layout = {
      version: 1,
      startPageId: "home",
      pages: [
        {
          id: "home",
          title: "Übersicht",
          widgets: [
            {
              id: "b",
              kind: "building",
              planId: "site",
              title: "3D",
              transparent: true,
              view: { quality: "low", studio_transparent: true, weather: false, theme: "studio_dusk" },
              bounds: { x: 22, y: 0, width: 78, height: 100 },
            },
            ...["clock", "weather", "settings"].map((kind, i) => ({
              id: kind,
              kind,
              title: kind,
              bounds: { x: 0, y: i * 33, width: 22, height: 32 },
            })),
          ],
        },
      ],
    };
    document.body.replaceChildren();
    document.body.style.cssText = "display:flex;margin:0;width:100%;height:100vh;background:#101827";
    window.haRail = document.createElement("div");
    haRail.setAttribute("aria-hidden", "true");
    haRail.style.cssText = "flex:none;width:0;background:#20252b";
    document.body.append(haRail);
    window.db = document.createElement(dashboardTag("panel"));
    db.style.cssText = "flex:1;min-width:0";
    window.over = () => db.shadowRoot?.querySelector("homestudio-overview");
    window.rootOv = () => over()?.shadowRoot;
    window.calls = [];
    window.binReads = 0;
    orig.states["calendar.abfallkalender"]={entity_id:"calendar.abfallkalender",state:"off",attributes:{friendly_name:"Abfallkalender"}};
    db.hass = {
      ...orig,
      callService: (...args) => calls.push(args),
      callApi: async (method,path)=>{
        if(!path.startsWith("calendars/calendar.abfallkalender?"))return orig.callApi?.(method,path);
        window.binReads++;
        const date=n=>{const d=new Date(); d.setDate(d.getDate()+n);return d.toLocaleDateString("sv-SE")};
        return [{start:date(4),summary:"Altpapier"},{start:date(1),summary:"Restmüll"},{start:date(8),summary:"Biotonne"}];
      },
      callWS: async (m) => {
        if (m.type === "homestudio/dashboard/get") return { revision: 1, layout };
        const r = await orig.callWS(m);
        if (m.type === "homestudio/building/get" && (!m.plan || m.plan === "main")) {
          const f = r.building.floors.find((f) => f.rooms.length);
          const upper=r.building.floors.find(level=>level.elevation>f.elevation);
          if(upper&&!r.building.floors.some(level=>level.id==="split-test")){
            r.building.floors.push({...structuredClone(upper),id:"split-test",name:upper.name+" – tiefer",elevation:upper.elevation-.8,
              rooms:[{...structuredClone(upper.rooms[0]),id:"split-test-room",name:"Versetzter Raum",points:[[12,0],[15,0],[15,3],[12,3]],panel:[]}],
              openings:[],placements:[],furniture:[],walls:[],thermal:undefined,outdoor:[]});
          }
          const localPipe={id:"floor-pipe",name:"Vorlauf",role:"supply",diameter:.05,entity:"",points:[{x:0,y:.2,z:0},{x:2,y:.2,z:0}]};
          for(const level of r.building.floors) {
            level.thermal={tanks:[],pipes:[{...localPipe,id:"pipe-"+level.id}]};
          }
          r.building.settings.homestudio_site_thermal=[{...localPipe,id:"site-pipe",points:[{x:0,y:.2,z:0},{x:16,y:.2,z:2}]}];
          f.thermal = {
            tanks: [
              {id:"roof-test",name:"Kollektor West",kind:"solar_thermal",x:5,z:3,y:9,diameter:2,height:.3,ports:[],top:"sensor.kollektor",roof_face:"main:top"},
              {
                id: "s1",
                name: "Pufferspeicher",
                kind: "storage",
                x: 3,
                z: 2,
                y: 0,
                diameter: 1,
                height: 2,
                ports: [],
                top: "sensor.speicher_oben",
                infoCard:{enabled:true,showTop:true},
              },
            ],
            pipes: f.thermal.pipes,
          };
        }
        return r;
      },
    };
    db.hass.states["sensor.speicher_oben"] = {
      state: "62",
      entity_id: "sensor.speicher_oben",
      attributes: { friendly_name: "Speicher oben", unit_of_measurement: "°C" },
    };
    document.body.append(db);
  });
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const shot = async (name) => {
    if (process.env.HS_SHOTS) {
      mkdirSync(process.env.HS_SHOTS, { recursive: true });
      await wait(800);
      await page.screenshot({ path: process.env.HS_SHOTS + "/" + name + ".png" });
    }
  };
  await page.waitForFunction(() => over()?.viewer, { timeout: 60000 });
  await wait(300);

  const click = (selector, text = "") =>
    page.evaluate(
      ([selector, text]) => {
        const el = [...rootOv().querySelectorAll(selector)].find((n) => n.textContent.includes(text));
        if (!el || !el.offsetWidth) throw Error("Missing control " + selector + " " + text);
        el.click();
      },
      [selector, text],
    );
  const clickBuildingPin = async (name) => {
    // The model is retained. The camera can still be travelling after the
    // sidebar has switched to Home, before the next pin projection.
    const selector = '.pin[data-kind="building"]:not([hidden])';
    await page.waitForFunction((selector, name) => {
      const v = over()?.viewer;
      return v && !v.controls.busy && [...rootOv().querySelectorAll(selector)].some(
        pin => pin.textContent.includes(name) && pin.offsetWidth && getComputedStyle(pin).visibility === "visible"
      );
    }, {}, selector, name);
    await click(selector, name);
  };
  const selected = (kind) =>
    page.waitForFunction(
      (k) => over()?.selection?.kind === k && !!over().viewer && !over().viewer.controls.busy,
      { timeout: 60000 },
      kind,
    );
  const search = async (term) => {
    await page.evaluate((value) => {
      const i = rootOv().querySelector("input");
      i.value = value;
      i.dispatchEvent(new Event("input", { bubbles: true }));
    }, term);
  };
  const checkBounds = () =>
    page.evaluate(() => {
      const root = rootOv(), shell = root.querySelector(".shell"), bounds = db.getBoundingClientRect(), issues = [];
      const regions = ["header", "aside", ".mobileSearch", ".crumbs", ".camera", "footer.dock"];
      const banner = over().card.view3d()?.shadowRoot?.querySelector(".hs3d-alert-banner");
      const visible = (element) => {
        if (!element) return false;
        const box = element.getBoundingClientRect(), style = getComputedStyle(element);
        return box.width > 0 && box.height > 0 && style.visibility === "visible" && style.opacity !== "0";
      };
      const boxes = regions.map(selector => [selector, root.querySelector(selector)]).filter(([, el]) => visible(el));
      if (visible(banner)) boxes.push(["3D alerts", banner]);
      const checkPosition = (label, box) => {
        if (box.left < bounds.left - 1 || box.right > bounds.right + 1 || box.top < bounds.top - 1 || box.bottom > bounds.bottom + 1)
          issues.push(label + " outside HA panel " + JSON.stringify(box.toJSON()));
      };
      if (shell.scrollWidth > shell.clientWidth + 1 || shell.scrollHeight > shell.clientHeight + 1)
        issues.push("overview shell scrolls");
      if (!visible(root.querySelector(".stage"))) issues.push("3D stage missing");
      for (const [label, el] of boxes) checkPosition(label, el.getBoundingClientRect());
      for (const [i, [label, el]] of boxes.entries()) {
        const a = el.getBoundingClientRect();
        for (const [other, element] of boxes.slice(i + 1)) {
          const b = element.getBoundingClientRect();
          if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
              Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2)
            issues.push(label + " overlaps " + other);
        }
      }
      const actions = [
        ["footer.dock", ["reset", "roof", "furniture", "heat", "settings"]],
        [".camera", ["plus", "minus", "top", "fit"]],
      ];
      for (const [region, buttons] of actions) {
        for (const action of buttons) {
          const label = region + " " + action;
          const button = root.querySelector(`${region} [data-action="${action}"]`);
          if (!visible(button)) {
            issues.push(label + " missing");
            continue;
          }
          const box = button.getBoundingClientRect();
          checkPosition(label, box);
          const target = root.elementFromPoint((box.left + box.right) / 2, (box.top + box.bottom) / 2);
          if (!button.contains(target)) issues.push(label + " obstructed");
        }
      }
      for (const selector of [".identity", ".weather", ".clock"]) {
        const el = root.querySelector(selector);
        if (!visible(el)) issues.push("header item missing " + selector);
        else checkPosition(selector, el.getBoundingClientRect());
      }
      if (!visible(root.querySelector("aside .search")) && !visible(root.querySelector(".mobileSearch")))
        issues.push("search unavailable");
      return issues;
    });
  await page.waitForFunction(() => over().targets.filter((i) => i.kind === "building").length === 3);
  await page.waitForFunction(()=>over().viewer.thermalHooks?.layers.get("site")?.group.visible);
  await shot("desktop");
  const homeIsClear=()=>page.evaluate(()=>!rootOv().querySelector("aside :is(.building-list,.building-switch,.level-grid,.room-list,.result)"));
  assert.ok(await homeIsClear(),"Home leaves navigation to the scene, path and search");
  await page.waitForFunction(()=>rootOv().querySelector(".home-status b"));
  const summary = await page.evaluate(async()=>{
    const o=over(), original=o.homeStatus;
    const render=async(contacts)=>{
      o.updateHomeStatus({detail:{counts:new Map([["eg",{lightsOn:1,contacts,contactOpen:0}]])}});
      await o.updateComplete;
      return rootOv().querySelectorAll(".home-status b").length;
    };
    const counts=[await render(1),await render(0)];
    o.homeStatus=original;o.requestUpdate();
    return counts;
  });
  assert.deepEqual(summary,[2,1],"hide the opening count when no contacts report a state");
  assert.ok(await page.evaluate(()=>[...rootOv().querySelectorAll(".home-status b")].every(b=>Number.isInteger(+b.textContent))));
  await page.waitForFunction(()=>rootOv().querySelector("hs3d-home-waste")?.shadowRoot?.querySelector(".mark"));
  assert.ok(await page.evaluate(async()=>{
    const bins=rootOv().querySelector("hs3d-home-waste"),root=bins.shadowRoot;
    if(!root.textContent.includes("Heute rausstellen")||!root.querySelector(".next")?.textContent.includes("Papier"))return false;
    root.querySelector(".summary").click();await bins.updateComplete;
    if(root.querySelectorAll(".row").length!==3||!root.textContent.includes("Bioabfall"))return false;
    root.querySelector(".mark").click();await bins.updateComplete;
    return root.querySelector(".mark").getAttribute("aria-pressed")==="true"&&root.textContent.includes("Rausgestellt");
  }),"next bins, expanded schedule and check-off");
  await click('[data-group="energy"]');
  await click('[data-group="home"]');
  await page.waitForFunction(()=>rootOv().querySelector("hs3d-home-waste")?.shadowRoot?.querySelector('.mark[aria-pressed="true"]'));
  assert.equal(await page.evaluate(()=>binReads),1,"the calendar must be reused across tabs");
  // Sensor updates must not force synchronous remeasurement and raycasts.
  // Keep all changes in one task to exclude camera animation and resize frames.
  assert.deepEqual(await page.evaluate(async()=>{
    const o=over(),original=o.layoutPins,old=db.hass;
    let measured=0;
    o.layoutPins=function(){measured++;return original.call(this)};
    try{
      for(let i=0;i<12;i++){
        db.hass={...old,states:{...old.states,"sensor.unrelated":{state:String(i),attributes:{}}}};
        await db.updateComplete;await o.updateComplete;
      }
      await o.renderRoot.querySelector("homestudio-studio-building").updateComplete;
      await o.card.updateComplete;
      return [measured,o.card.view3d().hass.states["sensor.unrelated"].state];
    }finally{ o.layoutPins=original;db.hass=old; }
  }),[0,"11"]);
  assert.deepEqual(await page.evaluate(async()=>{
    const old=db.hass,o=over(),id="weather.zuhause";
    const change=async states=>{
      db.hass={...old,states};
      await db.updateComplete;await o.updateComplete;
      return rootOv().querySelector(".weather b").textContent;
    };
    try{
      const current=old.states[id];
      const changed=await change({...old.states,[id]:{...current,attributes:{...current.attributes,temperature:19}}});
      const others=Object.fromEntries(Object.entries(old.states).filter(([key])=>!key.startsWith("weather.")));
      const fallback=await change({...others,"weather.other":{...current,attributes:{...current.attributes,temperature:3}}});
      return [changed.startsWith("19°"),fallback.startsWith("3°")];
    }finally{db.hass=old;await db.updateComplete;await o.updateComplete}
  }),[true,true],"weather stays live after unrelated sensor updates and station removal");
  await page.evaluate(()=>over().change({view:{explode:true}}));
  await page.waitForFunction(()=>over().viewer.explode);
  assert.ok(await page.evaluate(()=>!rootOv().querySelector('[data-group="building"]')&&over().group==="home"&&rootOv().querySelectorAll('.pin[data-kind="building"]').length===3));

  assert.ok(await page.evaluate(()=>!rootOv().querySelector('header [aria-label="Kioskmodus"]')));
  await click('[data-group="heat"]');
  await page.waitForFunction(()=>over().viewer.thermalMode==="focus" && !over().viewer.roof.group.visible && !over().viewer.explode);
  assert.ok(await page.evaluate(()=>rootOv().querySelector(".results").textContent.includes("Pufferspeicher")));
  await click('[data-group="home"]');
  await page.waitForFunction(()=>over().viewer.thermalMode!=="focus");
  assert.ok(await page.evaluate(()=>over().viewer.explode),"Home should restore the previous floor spacing");
  await page.evaluate(()=>over().change({view:{explode:false}}));
  await page.waitForFunction(()=>!over().viewer.explode);
  assert.deepEqual(await checkBounds(), [], "1280×800 default layout");
  assert.equal(await page.evaluate(() => rootOv().querySelectorAll('.pin[data-kind="building"]').length), 3);
  assert.ok(await page.evaluate(()=>!!rootOv().querySelector('.context .clock + .weather')), "clock must precede weather");
  await page.waitForFunction(()=>rootOv().querySelectorAll('.pin[data-kind="building"]:not([hidden])').length===3);
  console.log("Visible building labels",await page.evaluate(()=>[...rootOv().querySelectorAll(".pin:not([hidden])")].map(p=>p.textContent.trim())));
  // Match the demo's generated roof surface, including composed site IDs.
  await page.evaluate(()=>{
    const o=over(),v=o.viewer;
    const t=v.floors.flatMap(f=>f.floor.thermal?.tanks??[]).find(t=>t.id==="roof-test");
    t.roof_face=v.roof.parts[0].faces[0];
    v.thermalHooks.sync();
    window.prevLayout=db._layout;
    db._layout=structuredClone(prevLayout);
    db._layout.pages[0].chrome={infoPins:[{id:"kol",scene:"site",x:5,y:9.8,z:3,distance:200,attachment:"roof",roofKey:t.roof_face,kind:"card",title:"Solarthermie",icon:"mdi:solar-power",arrow:"heat",rows:[{id:"temp",type:"value",entity:"sensor.kollektor"}]}]};
  });
  await page.waitForFunction(()=>rootOv().querySelector('[data-info-id="kol"] .info-arrow'));
  await page.evaluate(()=>rootOv().querySelector('[data-info-id="kol"] .info-arrow').click());
  await page.waitForFunction(()=>over().viewer.thermalMode==="focus"&&over().card.view3d().shadowRoot.querySelector(".hs3d-heat-detail h3")?.textContent==="Kollektor West"&&!over().viewer.controls.busy);
  assert.ok(await page.evaluate(()=>{
    const v=over().viewer,view=v.controls.view;
    const layer=[...v.thermalHooks.layers.values()].find(l=>l.tanks.some(t=>t.tank.id==="roof-test"));
    return !v.roof.group.visible&&layer.group.visible&&layer.opacity===1&&Math.abs(view.target.x-5)<.05&&Math.abs(view.target.z-3)<.05&&view.radius>=11;
  }),"the solar arrow frames the collector without showing the roof");
  await page.waitForFunction(()=>!rootOv().querySelector('[data-info-id="kol"]').hidden);
  await page.evaluate(()=>{
    const v=over().viewer;
    v.controls.flyTo({radius:3},0);v.invalidate();
  });
  await page.waitForFunction(()=>over().viewer.controls.view.radius===3);
  assert.ok(await page.evaluate(()=>over().viewer.roofShown()===0),"the roof stays hidden at close range in heat focus");
  await page.evaluate(()=>over().card.view3d().shadowRoot.querySelector(".hs3d-heat-detail header button").click());
  await page.waitForFunction(()=>!over().viewer.roof.group.visible);
  await page.evaluate(()=>{db._layout=prevLayout;over().home();});
  await page.waitForFunction(()=>over().viewer.thermalMode==="normal"&&over().viewer.roof.group.visible&&!over().viewer.controls.busy);
  const initial = await page.evaluate(() => JSON.stringify(db.page));
  await page.evaluate(() => {
    window.originalViewer = over().viewer;
    window.originalModel = originalViewer.building;
    window.originalFloors = originalViewer.floors.slice();
    window.rebuilds = 0;
    const rebuild = originalViewer.rebuild.bind(originalViewer);
    originalViewer.rebuild = (...args) => {
      rebuilds++;
      return rebuild(...args);
    };
  });
  const retainedScene = () => page.evaluate(() =>
    over().viewer === originalViewer &&
    originalViewer.building === originalModel &&
    originalViewer.floors.length === originalFloors.length &&
    originalViewer.floors.every((floor, index) => floor === originalFloors[index]) &&
    rebuilds === 0,
  );
  await page.keyboard.press("/");
  await page.waitForFunction(() => rootOv().activeElement?.localName === "input");
  await search("Gartenhaus");
  console.log("Overview loaded");
  const navFrameMs = await page.evaluate(async () => {
    const start = performance.now();
    [...rootOv().querySelectorAll('.result[data-kind="building"]')].find(el => el.textContent.includes("Gartenhaus")).click();
    await over().updateComplete;
    await new Promise(requestAnimationFrame);
    return performance.now() - start;
  });
  await selected("building");
  assert.equal(await page.evaluate(() => over().card.hsPlan), "pgarten");
  assert.ok(await retainedScene(), "building navigation rebuilt the site");
  console.log("Overview navigation", JSON.stringify(await page.evaluate(navFrameMs => ({
    navFrameMs: Math.round(navFrameMs),
    drawCalls: over().viewer.renderer.info.render.calls,
    triangles: over().viewer.renderer.info.render.triangles,
    rebuilds,
    retainedModel: over().viewer.building === originalModel,
  }), navFrameMs)));
  await click('[aria-label="Übersicht"]');
  await page.waitForFunction(()=>!over().card.hsPlan&&!over().viewer.controls.busy);
  assert.ok(await retainedScene(), "return to overview rebuilt the site");
  const cameraPose=()=>page.evaluate(()=>{
    const {radius,phi,theta,target}=over().viewer.controls.view;
    return [radius,phi,Math.sin(theta),Math.cos(theta),...target.toArray()].map(n=>+n.toFixed(4));
  });
  const propertyCamera=await cameraPose();
  await clickBuildingPin("Gartenhaus");
  await selected("building");
  assert.ok(await homeIsClear());
  assert.ok(await page.evaluate(()=>rootOv().querySelector(".crumbs").textContent.includes("Gartenhaus")));
  await page.waitForFunction(()=>rootOv().querySelectorAll('.pin[data-kind="floor"]:not([hidden])').length>0);
  assert.ok(await page.evaluate(()=>{
    const o=over(),old=o.labelSettings.floorPinDistance;
    o.labelSettings.floorPinDistance=2;o.project();
    const hidden=[...rootOv().querySelectorAll('.pin[data-kind="floor"]')].every(p=>p.hidden);
    o.labelSettings.floorPinDistance=old;o.project();
    return hidden;
  }),"floor labels must be hidden beyond their configured distance");
  // Both heat entry points reveal the site while preserving the current camera.
  await page.evaluate(()=>over().viewer.controls.flyTo({radius:9,theta:1.3,phi:.6},0));
  const dockPose=await cameraPose();
  await click('footer.dock [data-action="heat"]');
  await page.waitForFunction(()=>over().viewer.thermalMode==="focus" && !rootOv().querySelector('.pin[data-kind="floor"]'));
  await page.waitForFunction(()=>!over().card.hsPlan&&!over().selection&&!over().viewer.floorId&&!over().viewer.controls.busy);
  assert.deepEqual(await cameraPose(),dockPose,"heat must keep the current view");
  assert.ok(await page.evaluate(()=>over().group==="heat"&&over().viewer.thermalHooks.layers.get("site").group.visible));
  await click('footer.dock [data-action="heat"]');
  await page.waitForFunction(()=>over().viewer.thermalMode==="normal"&&over().group==="home"&&!over().viewer.controls.busy);
  assert.deepEqual(await cameraPose(),dockPose);
  await click('[aria-label="Übersicht"]');
  await page.waitForFunction(()=>!over().viewer.controls.busy);
  assert.deepEqual(await cameraPose(),propertyCamera,"explicit reset still fits the property");
  await clickBuildingPin("Gartenhaus");
  await selected("building");
  await page.waitForFunction(()=>rootOv().querySelector('.pin[data-kind="floor"]:not([hidden])'));
  await click('.pin[data-kind="floor"]:not([hidden])');
  await selected("floor");
  assert.ok(await page.evaluate(() => over().card._floorId === over().sceneFloor(over().selection)));
  await page.waitForFunction(()=>over().viewer.thermalHooks?.layers.get("site")?.group.visible===false);
  await page.waitForFunction(()=>{
    const o=over(),a=o.selection.anchor,target=o.viewer.controls.view.target;
    return Math.abs(target.x-a.x)<.1&&Math.abs(target.z-a.z)<.1&&o.viewer.controls.view.phi<=.68;
  });
  await click('footer.dock [data-action="roof"]');
  await page.waitForFunction(()=>!over().card._floorId && over().viewer.roof.group.visible && over().card.hsPlan==="pgarten");
  await page.waitForFunction(()=>rootOv().querySelector('.pin[data-kind="floor"]:not([hidden])'));
  await click('.pin[data-kind="floor"]:not([hidden])');
  await selected("floor");
  assert.ok(await homeIsClear());
  await search(await page.evaluate(()=>over().targets.find(a=>a.kind==="room"&&a.planId==="pgarten").name));
  await click('.result[data-kind="room"]');
  await selected("room");
  assert.ok(await page.evaluate(() => over().card.hsPlan === "pgarten" && over().card._roomId === over().sceneRoom(over().selection)));
  assert.ok(await retainedScene(), "building → floor → room rebuilt the site");
  await click('[aria-label="Übersicht"]');
  // Stored sidebar preferences must never restore the redundant tree.
  await page.evaluate(()=>{window.oldDashboardLayout=db._layout;db._layout=structuredClone(db._layout);db._layout.pages[0].chrome={sidebarMode:"overview",floorPinDistance:120};});
  await page.waitForFunction(()=>over().labelSettings.sidebarMode==="overview");
  await search("Haus");
  await click('.result[data-kind="building"]',"Haus");
  await selected("building");
  await page.waitForFunction(()=>rootOv().querySelectorAll('.pin[data-kind="floor"]:not([hidden])').length===over().floors.length);
  assert.ok(await homeIsClear());
  const split=await page.evaluate(()=>over().floors.find(f=>f.floorIds.includes("split-test"))?.name);
  assert.ok(split,"split-level navigation entry must exist");
  await click('.pin[data-kind="floor"]:not([hidden])',split);
  await selected("floor");
  await page.waitForFunction(()=>over().viewer.floorMap.get("split-test")?.to===1&&over().viewer.floorMap.get(over().sceneFloor(over().selection))?.to===1);
  assert.ok(await homeIsClear());
  assert.ok(await page.evaluate(()=>over().selection.floorIds.length===2&&rootOv().querySelector(".crumbs").textContent.includes(over().selection.name)));
  assert.ok(await retainedScene(),"split level selection must not rebuild the site");
  await page.waitForFunction(()=> {
    const v=over().viewer,h=v.thermalHooks;
    return h?.layers.get("site")?.group.visible===false && h.layers.get("split-test")?.group.visible &&
      [...h.layers].filter(([k])=>typeof k==="string"&&k!=="site").every(([k,l])=>l.group.visible===v.floorGroup.has(k));
  });
  await page.waitForFunction(()=>{
    const o=over(),a=o.selection.anchor,t=o.viewer.controls.view.target;
    return Math.abs(t.x-a.x)<.1&&Math.abs(t.z-a.z)<.1;
  });
  const splitFloorRadius=await page.evaluate(()=>over().viewer.controls.view.radius);
  await search("Versetzter Raum");
  await click('.result[data-kind="room"]',"Versetzter Raum");
  await selected("room");
  assert.ok(await page.evaluate(()=>over().card._roomId==="split-test-room"));
  await page.waitForFunction(()=>{
    const o=over(),p=o.scenePoint(o.selection),t=o.viewer.controls.view.target;
    return Math.abs(t.x-p.x)<.1&&Math.abs(t.z-p.z)<.1;
  });
  assert.ok(await page.evaluate(radius=>over().viewer.controls.view.radius>=radius*.79,splitFloorRadius),"room selection must not zoom much closer than the selected storey");
  const closeRoom=async()=>{
    await page.waitForFunction(()=>over().card.shadowRoot.querySelector("hs3d-room-panel")?.shadowRoot.querySelector(".hs3d-rp-close:not(.hs3d-rp-walk)"));
    await page.evaluate(()=>over().card.shadowRoot.querySelector("hs3d-room-panel").shadowRoot.querySelector(".hs3d-rp-close:not(.hs3d-rp-walk)").click());
    await selected("floor");
    await page.waitForFunction(()=>{
      const o=over(),a=o.selection.anchor,t=o.viewer.controls.view.target;
      return !o.card._roomId&&Math.abs(t.x-a.x)<.1&&Math.abs(t.z-a.z)<.1;
    });
  };
  await closeRoom();
  assert.ok(await page.evaluate(r=>Math.abs(over().viewer.controls.view.radius-r)<.1,splitFloorRadius));
  assert.ok(await page.evaluate(()=>over().viewer.adaptiveLabels===true));
  console.log("Split-level navigation, camera and visibility passed");
  await click('[aria-label="Übersicht"]');
  await page.evaluate(()=>{db._layout=oldDashboardLayout;});
  await page.waitForFunction(()=>over().labelSettings.sidebarMode==="context"&&!over().card.hsPlan);
  await page.waitForFunction(()=>over().viewer.thermalHooks?.layers.get("site")?.group.visible);
  await click('[data-group="energy"]');
  await page.waitForFunction(() => !!rootOv().querySelector(".energyEmpty")?.textContent.trim());
  await shot("energy");
  assert.ok(await retainedScene(), "opening energy rebuilt the site");
  await click('[data-group="home"]');
  await clickBuildingPin("Gartenhaus");
  await selected("building");
  await shot("building");
  console.log("Building selected");
  const sidebarPose=await cameraPose();
  await click('[data-group="heat"]');
  await page.waitForFunction(()=>over().viewer.thermalMode==="focus" && rootOv().querySelector(".results").textContent.includes("Pufferspeicher"));
  assert.ok(await page.evaluate(()=>!over().card.hsPlan&&!over().selection&&!over().card._floorId),"heat sidebar must release building selection");
  await page.waitForFunction(()=>!over().viewer.controls.busy);
  assert.deepEqual(await cameraPose(),sidebarPose,"heat from sidebar must keep the current view");
  await search("speicher oben");
  await click(".result", "Pufferspeicher");
  await selected("heat");
  await shot("heat");
  console.log(
    "Heat",
    await page.evaluate(() => [
      over().viewer.controls.view.target.toArray(),
      over().viewer.controls.view.radius,
      rootOv().querySelector(".focusDetail")?.textContent,
    ]),
  );
  assert.ok(
    await page.evaluate(
      () =>
        over().card.hsPlan === "main" &&
        over().viewer.controls.view.target.distanceTo({ x: 3, y: 1, z: 2 }) < 0.1 &&
        rootOv().querySelector(".focusDetail").textContent.includes("62"),
    ),
  );
  await page.waitForFunction(()=>over().viewer.thermalHooks?.nearestCardDistance?.()!=null);
  // A tap on the visible 3D body must both focus the actual tank and show its details.
  await page.evaluate(()=>over().viewer.controls.flyTo({radius:12},0));
  await page.waitForFunction(()=>Math.abs(over().viewer.camera.position.distanceTo(over().viewer.controls.view.target)-12)<.1);
  assert.ok(await page.evaluate(()=>{
    const v=over().viewer,box=v.renderer.domElement.getBoundingClientRect();
    const x=box.width/2,y=box.height/2;
    if(v.thermalHooks.pick(v.rayAt(x,y))?.id!=="s1")return false;
    v.onTap(x,y);return true;
  }),"storage tank is selectable through real 3D picking");
  await page.waitForFunction(()=>!over().viewer.controls.busy&&over().card.view3d().shadowRoot.querySelector(".hs3d-heat-detail"));
  assert.ok(await page.evaluate(()=>{const c=over().viewer.controls.view;
    return c.radius>=11&&c.radius<12&&c.phi>.9&&c.target.distanceTo({x:3,y:1,z:2})<.1;}),"3D tap centres the tank and zooms in");
  const heatDistance=await page.evaluate(()=>over().viewer.thermalHooks.nearestCardDistance());
  assert.ok(heatDistance>0);
  await page.evaluate(()=>{window.heatLayout=db._layout;db._layout=structuredClone(db._layout);db._layout.pages[0].chrome={thermalBadgeDistance:0,thermalCardDistance:0,thermalPipeDistance:0};});
  await page.waitForFunction(()=>over().viewer.thermalLabelDistances?.cards===0&&[...over().viewer.thermalHooks.layers.values()].every(l=>l.tanks.every(r=>!r.info?.sprite.visible&&r.badges.every(b=>!b.sprite.visible))));
  const below=Math.max(1,Math.floor(heatDistance)-1),above=Math.ceil(heatDistance)+1;
  await page.evaluate(distance=>{db._layout=structuredClone(db._layout);db._layout.pages[0].chrome.thermalCardDistance=distance;},below);
  await page.waitForFunction(distance=>over().viewer.thermalLabelDistances?.cards===distance&&[...over().viewer.thermalHooks.layers.values()].every(l=>l.tanks.every(r=>!r.info?.sprite.visible)),{},below);
  await page.evaluate(distance=>{db._layout=structuredClone(db._layout);db._layout.pages[0].chrome.thermalCardDistance=distance;},above);
  await page.waitForFunction(distance=>over().viewer.thermalLabelDistances?.cards===distance&&[...over().viewer.thermalHooks.layers.values()].some(l=>l.tanks.some(r=>r.info?.sprite.visible)),{},above);
  await page.evaluate(()=>{db._layout=heatLayout;});
  await page.waitForFunction(()=>over().viewer.thermalLabelDistances?.cards===16);
  assert.ok(await retainedScene(),"distance changes rebuilt the site");
  const detailTitle=()=>page.evaluate(()=>over().card.view3d().shadowRoot.querySelector(".hs3d-heat-detail h3")?.textContent);
  const gesture=await page.evaluate(()=>{
    const v=over().viewer,r=v.renderer.domElement.getBoundingClientRect();
    return {x:r.x+r.width*.32,y:r.y+r.height*.54,theta:v.controls.view.theta};
  });
  await page.mouse.move(gesture.x,gesture.y);
  await page.mouse.down();
  assert.equal(await detailTitle(),"Pufferspeicher","pressing the scene must not close the panel");
  await page.mouse.move(gesture.x+88,gesture.y-25,{steps:4});
  await page.mouse.up();
  assert.ok(await page.evaluate(theta=>over().viewer.controls.view.theta!==theta,gesture.theta),"camera actually rotated");
  const radiusBeforeWheel = await page.evaluate(() => over().viewer.controls.view.radius);
  await page.mouse.wheel({deltaY:-30});
  // A released drag still rotates the camera. Wait for the zoom and the end
  // of the inertial motion before choosing a point in the new projection.
  await page.waitForFunction(radius => {
    const c = over().viewer.controls;
    return c.view.radius < radius && !c.busy &&
      Math.abs(c.velocity.theta) <= 1e-4 && Math.abs(c.velocity.phi) <= 1e-4;
  }, {timeout:90000}, radiusBeforeWheel);
  assert.equal(await detailTitle(),"Pufferspeicher","drag and mouse wheel must preserve selection");
  const background = await page.evaluate(() => {
    const v = over().viewer, canvas = v.renderer.domElement, box = canvas.getBoundingClientRect();
    // The old drag origin can now hit an object, a pipe or a floating card.
    for (const fy of [.22, .78, .35, .65, .5]) for (const fx of [.18, .3, .42, .55, .68, .8]) {
      const x = Math.round(box.left + box.width * fx), y = Math.round(box.top + box.height * fy);
      let hit = document.elementFromPoint(x, y);
      while (hit?.shadowRoot) {
        const child = hit.shadowRoot.elementFromPoint(x, y);
        if (child === hit) break;
        hit = child;
      }
      if (hit !== canvas) continue;
      const u = x - box.left, w = y - box.top;
      if (!v.thermalHooks.pick(v.rayAt(u, w)) && !v.pick(u, w)) return {x, y};
    }
    return null;
  });
  assert.ok(background,"there must be a free spot on the 3D canvas");
  await page.mouse.click(background.x,background.y);
  await page.waitForFunction(()=>!over().card.view3d().shadowRoot.querySelector(".hs3d-heat-detail"));
  await search("Kueche");
  await click('[data-kind="room"]');
  if(await page.evaluate(()=>over().selection?.kind==="floor")){
    await selected("floor");
    await search("Kueche");
    await click('[data-kind="room"]');
  }
  await selected("room");
  await shot("room");
  assert.ok(await page.evaluate(()=>rootOv().querySelector('.crumbs [aria-current="location"]')?.textContent===over().selection.name));
  assert.ok(
    await page.evaluate(
      () =>
        over().card._roomId === over().sceneRoom(over().selection) &&
        rootOv().querySelector(".camera").hidden &&
        over().card._config.roof === false,
    ),
  );
  await click('[aria-label="Übersicht"]');
  await page.waitForFunction(() => !over().card.hsPlan && !over().card._roomId && !over().selection);
  const tapGardenRoom=()=>page.evaluate(() => {
    const room = over().targets.find((i) => i.planId === "pgarten" && i.kind === "room");
    over()
      .card.view3d()
      .dispatchEvent(
        new CustomEvent("room-tap", { bubbles: true, composed: true, detail: { roomId: "pgarten:" + room.roomId } }),
      );
  });
  await tapGardenRoom();
  await selected("floor");
  assert.equal(await page.evaluate(()=>over().card._roomId),null);
  await tapGardenRoom();
  await selected("room");
  assert.ok(
    await page.evaluate(() => over().card.hsPlan === "pgarten" && over().card._roomId === over().sceneRoom(over().selection)),
  );
  await closeRoom();
  assert.equal(await page.evaluate(()=>over().card.hsPlan),"pgarten");
  await click('[aria-label="Übersicht"]');
  assert.ok(await page.evaluate(()=>!rootOv().querySelector('[data-group="device"]')));
  await click('[data-group="home"]');
  await page.waitForFunction(()=>over().group==="home");
  await search(await page.evaluate(()=>over().targets.find(t=>t.kind==="device").entity));
  await click('.result[data-kind="device"]');
  await selected("device");
  assert.ok(
    await page.evaluate(
      () => Math.abs(over().viewer.controls.view.target.x - over().scenePoint(over().selection).x) < 0.1 && calls.length === 0,
    ),
  );
  await click('[aria-label="Übersicht"]');
  await page.waitForFunction(() => over().viewer?.roof?.group.visible);
  await click('footer.dock [data-action="heat"]');
  await page.waitForFunction(() =>
    over().viewer.thermalMode === "focus" && over().viewer.roof?.group.visible === false,
  );
  assert.ok(await page.evaluate(() => rootOv().querySelector('footer.dock [data-action="roof"]').disabled));
  await shot("heat-focus");
  await click('footer.dock [data-action="heat"]');
  await page.waitForFunction(() => over().viewer.thermalMode !== "focus" && over().viewer.roof?.group.visible);
  await click('[aria-label="Dach"]');
  await page.waitForFunction(() => over().card._config.roof === false);
  await click('[aria-label="Ansicht"]');
  await shot("settings");
  await click(".panel .free");
  await page.waitForFunction(() => over().card._config.roof === true);
  await click('[aria-label="Wettervorhersage"]');
  assert.ok(await page.evaluate(() => !!rootOv().querySelector("homestudio-studio-weather")&&!!rootOv().querySelector(".context .weather[aria-expanded=true] .info-chevron")&&rootOv().querySelector(".panel.weather").offsetWidth>=500));
  await click('.panel [aria-label="Schließen"]');
  console.log("Room, device, weather and settings passed");
  for (const [width, height] of [
    [1920, 1080],
    [1366, 768],
    [1280, 800],
    [1024, 600],
    [820, 1180],
    [768, 1024],
    [390, 844],
  ]) {
    await page.setViewport({ width, height });
    // Simulate the space available to an HA custom panel with expanded
    // desktop navigation or a compact tablet/phone rail.
    for (const rail of [0, width >= 1024 ? 256 : 56]) {
      const name = `${width}x${height}-${rail ? "sidebar" : "full"}`;
      await page.evaluate(async size => {
        haRail.style.width = size + "px";
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }, rail);
      assert.equal(await page.evaluate(() => db.clientWidth), width - rail, name);
      assert.deepEqual(await checkBounds(), [], name);
      await shot(name);
      if (width - rail < 790) {
        await click(".mobileSearch");
        await page.waitForFunction(() => rootOv().querySelector("aside.open")?.getBoundingClientRect().width > 0);
        await search("gartenhaus");
        await click('.result[data-kind="building"]', "Gartenhaus");
        await selected("building");
        assert.ok(await page.evaluate(() => !over().drawer && over().card.hsPlan === "pgarten"), name);
        await click('[aria-label="Übersicht"]');
        await page.waitForFunction(() => !over().selection && !over().card.hsPlan);
      }
    }
  }
  console.log("Responsive checks passed");
  await page.evaluate(() => { haRail.remove(); document.body.style.display = "block"; });
  assert.equal(await page.evaluate(() => JSON.stringify(db.page)), initial);
  await page.setViewport({ width: 1280, height: 800 });
  const paletteAbsent = async () => page.evaluate(() => {
    const forbidden = '.hs-choices,.hs-custom,input[type="color"],[aria-label="3D-Stil"]';
    return !db.shadowRoot.querySelector(forbidden) && !rootOv()?.querySelector(forbidden);
  });
  assert.ok(await paletteAbsent());
  assert.ok(await page.evaluate(()=>!rootOv().querySelector("aside .free")));
  // Old persisted free layouts and extra pages stay stored but cannot replace the overview.
  await page.evaluate(()=>{ db._layout.pages[0].presentation="free";db._layout.pages[0].widgets.push({id:"legacy",kind:"text",text:"Alte Karte",bounds:{x:0,y:0,width:10,height:10}});db._layout.pages.push({id:"legacy",title:"Alt",widgets:[]});db._page="legacy";db.requestUpdate();});
  await page.waitForFunction(()=>over()?.viewer);
  assert.ok(await page.evaluate(()=>db.page.id==="home"&&db.hsUseOverview(db.page)&&!db.shadowRoot.querySelector(".widget")&&db._layout.pages.length===2&&db._layout.pages[0].widgets.some(w=>w.id==="legacy")));
  await page.evaluate(async () => {
    const before = structuredClone(db._layout),
      original = db.hass;
    const ed = document.createElement(dashboardTag("editor"));
    window.ed = ed;
    ed.editing = true;
    ed.style.height = "100vh";
    ed.hass = {
      ...db.hass,
      callWS: async (m) => {
        if (m.type === "homestudio/dashboard/get") return { layout: structuredClone(before), revision: 2 };
        if (m.type === "homestudio/dashboard/save") {
          window.saved = structuredClone(m.layout);
          return { revision: 3, layout: saved };
        }
        return original.callWS(m);
      },
    };
    db.remove();
    document.body.append(ed);
    ed._inspectorTab = "page";
  });
  await page.waitForFunction(() => ed.shadowRoot.querySelectorAll(".hs-sample").length === 6);
  const colors = await page.evaluate(async () => {
    const used = new Set();
    for (const button of ed.shadowRoot.querySelectorAll(".hs-sample")) {
      button.click();
      await ed.updateComplete;
      used.add(getComputedStyle(ed.shadowRoot.querySelector(".root")).getPropertyValue("--hs-panel"));
    }
    return used.size;
  });
  assert.equal(colors, 6);
  console.log("Palette controls in the editor passed");
  await page.evaluate(async () => {
    const input = ed.shadowRoot.querySelector(".hs-custom input");
    input.value = "#694412";
    input.dispatchEvent(new Event("change", { bubbles: true }));
    await ed.updateComplete;
    await ed.save();
  });
  assert.equal(await page.evaluate(() => saved.background), "#694412");
  await page.evaluate(async () => {
    ed._preview = true;
    await ed.updateComplete;
  });
  assert.ok(await page.evaluate(() => !ed.shadowRoot.querySelector(".hs-sample")));
  await page.evaluate(async () => {
    const hass = ed.hass;
    ed.remove();
    db.hass = {
      ...hass,
      callWS: async (m) => (m.type === "homestudio/dashboard/get" ? { layout: saved, revision: 3 } : hass.callWS(m)),
    };
    document.body.append(db);
    await db.load(true);
    await db.updateComplete;
  });
  await page.waitForFunction(() => db.hsColor === "#694412");
  assert.ok(await paletteAbsent());
  await page.waitForFunction(() => !!over()?.shadowRoot?.querySelector(".shell"));
  assert.ok(await paletteAbsent());
  assert.ok(
    await page.evaluate(
      () =>
        getComputedStyle(rootOv().querySelector(".shell")).getPropertyValue("--hs-canvas") ===
        getComputedStyle(db.shadowRoot.querySelector(".root")).getPropertyValue("--hs-canvas"),
    ),
  );
  console.log("All six palettes, custom color persistence and editor-only access passed");

  assert.deepEqual(errors, []);
  console.log("HomeStudio overview, retained property meshes, camera targets and legacy layout preservation passed");
} finally {
  await browser.close();
  server.close();
}
