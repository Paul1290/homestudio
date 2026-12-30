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
    document.body.style.cssText = "margin:0;width:100%;height:100vh;background:#101827";
    window.db = document.createElement(dashboardTag("panel"));
    window.over = () => db.shadowRoot?.querySelector("homestudio-overview");
    window.rootOv = () => over()?.shadowRoot;
    window.calls = [];
    db.hass = {
      ...orig,
      callService: (...args) => calls.push(args),
      callWS: async (m) => {
        if (m.type === "homestudio/dashboard/get") return { revision: 1, layout };
        const r = await orig.callWS(m);
        if (m.type === "homestudio/building/get" && (!m.plan || m.plan === "main")) {
          const f = r.building.floors.find((f) => f.rooms.length);
          f.thermal = {
            tanks: [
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
              },
            ],
            pipes: [],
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
      const box = rootOv().querySelector(".shell"),
        buttons = [...rootOv().querySelectorAll("footer button")];
      return (
        box.scrollWidth <= box.clientWidth + 1 &&
        box.scrollHeight <= box.clientHeight + 1 &&
        buttons.every((b) => b.offsetWidth > 40 && b.getBoundingClientRect().right <= innerWidth + 1)
      );
    });
  await page.waitForFunction(() => over().targets.filter((i) => i.kind === "building").length === 3);
  await shot("desktop");
  assert.ok(await checkBounds());
  assert.equal(await page.evaluate(() => rootOv().querySelectorAll(".pin").length), 3);
  const initial = await page.evaluate(() => JSON.stringify(db.page));
  await page.keyboard.press("/");
  assert.ok(await page.evaluate(() => rootOv().activeElement.localName === "input"));
  console.log("Overview loaded");
  await click('.result[data-kind="building"]', "Gartenhaus");
  await selected("building");
  try {await page.waitForFunction(
    () => over().card.hsPlan === "pgarten" && over().viewer.building === over().card.watch.others.get("pgarten"), {timeout:12000}
  );} catch(error){
    console.log("Building selection diagnostic",await page.evaluate(()=>{const o=over(),c=o.card,v=o.viewer;return {plan:c.hsPlan,config:c._config.plan,studio:c._config.studio_overview,roomsLocked:c.roomsLocked,other:[...c.watch.others.keys()],shown:c.hsShownPlan()?.floors.map(f=>f.id),rendered:v.building?.floors.map(f=>f.id),view:c.view3d()?.building?.floors.map(f=>f.id),sameView:v===c.view3d()?.viewer,sameShown:v.building===c.hsShownPlan(),sameData:c.hsShownPlan()===c.watch.others.get("pgarten")}}));throw error;
  }
  await shot("building");
  console.log("Building selected");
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
  await search("Kueche");
  await click('[data-kind="room"]');
  await selected("room");
  await shot("room");
  assert.ok(
    await page.evaluate(
      () =>
        over().card._roomId === over().selection.roomId &&
        rootOv().querySelector(".camera").hidden &&
        over().card._config.roof === false,
    ),
  );
  await click('[aria-label="Übersicht"]');
  await page.waitForFunction(() => !over().card.hsPlan && !over().card._roomId && !over().selection);
  await page.evaluate(() => {
    const room = over().targets.find((i) => i.planId === "pgarten" && i.kind === "room");
    over()
      .card.view3d()
      .dispatchEvent(
        new CustomEvent("room-tap", { bubbles: true, composed: true, detail: { roomId: "pgarten:" + room.roomId } }),
      );
  });
  await selected("room");
  assert.ok(
    await page.evaluate(() => over().card.hsPlan === "pgarten" && over().card._roomId === over().selection.roomId),
  );
  await click('[aria-label="Übersicht"]');
  await click('[data-group="device"]');
  await click('[data-kind="device"]');
  await selected("device");
  assert.ok(
    await page.evaluate(
      () => Math.abs(over().viewer.controls.view.target.x - over().selection.x) < 0.1 && calls.length === 0,
    ),
  );
  await click('[aria-label="Übersicht"]');
  await click('[aria-label="Dach"]');
  await page.waitForFunction(() => over().card._config.roof === false);
  await click('[aria-label="Ansicht"]');
  await shot("settings");
  await click(".panel .free");
  await page.waitForFunction(() => over().card._config.roof === true);
  await click('[aria-label="Wettervorhersage"]');
  assert.ok(await page.evaluate(() => !!rootOv().querySelector("homestudio-studio-weather")));
  await click('.panel [aria-label="Schließen"]');
  console.log("Room, device, weather and settings passed");
  for (const [width, height, name] of [
    [1024, 768, "tablet"],
    [390, 844, "phone"],
    [740, 360, "landscape"],
  ]) {
    await page.setViewport({ width, height });
    await wait(500);
    await click('[aria-label="Ansicht einpassen"]');
    await wait(300);
    await shot(name);
    assert.ok(await checkBounds(), name + " overflow");
    if (width < 790) {
      await click(".mobileSearch");
      await search("gartenhaus");
      await shot(name + "Find");
      await click('[data-kind="building"]', "Gartenhaus");
      assert.ok(await page.evaluate(() => !over().drawer && over().card.hsPlan === "pgarten"));
      await click('[aria-label="Übersicht"]');
    }
  }
  console.log("Responsive checks passed");
  assert.equal(await page.evaluate(() => JSON.stringify(db.page)), initial);
  await page.setViewport({ width: 1280, height: 800 });
  await click("aside .free");
  await page.waitForFunction(() => !over() && db.shadowRoot.querySelectorAll(".widget").length === 4, {
    timeout: 60000,
  });
  const paletteAbsent = async () =>
    page.evaluate(() => {
      const forbidden = '.hs-choices,.hs-custom,input[type="color"],[aria-label="3D-Stil"]';
      const model = db.shadowRoot.querySelector("homestudio-overview,homestudio-map");
      return !db.shadowRoot.querySelector(forbidden) && !model?.shadowRoot?.querySelector(forbidden);
    });
  assert.ok(await paletteAbsent());
  console.log("Free layout mounted");
  await page.waitForFunction(() => !!db.shadowRoot.querySelector("homestudio-map")?.viewer, { timeout: 90000 });
  await page.evaluate(() => db.shadowRoot.querySelector('.hs-tiles [aria-label="Ansicht"]').click());
  await page.waitForFunction(() => db.shadowRoot.querySelector("homestudio-map").shadowRoot.querySelector(".prefs"));
  assert.ok(await paletteAbsent());
  await page.evaluate(() => {
    db.shadowRoot.querySelector("homestudio-map").popup = "";
    db.setKiosk(true);
  });
  assert.ok(await paletteAbsent());
  await page.evaluate(() => db.setKiosk(false));
  const measure = async () =>
    page.evaluate(() => {
      const b = db.shadowRoot.querySelector(".hs-controls"),
        frame = db.shadowRoot.querySelector("homestudio-map");
      return (
        b.scrollHeight <= b.clientHeight + 1 &&
        frame.clientWidth > 190 &&
        frame.clientHeight > 120 &&
        [...b.querySelectorAll(".hs-tiles button")].every((el) => el.offsetWidth >= 40 && el.offsetHeight >= 35)
      );
    });
  assert.ok(await measure(), "free dashboard controls clipped");
  await shot("free");
  await page.setViewport({ width: 390, height: 844 });
  await wait(500);
  assert.ok(await measure(), "free mobile dashboard controls clipped");
  await shot("free-phone");
  console.log("Free layout desktop and mobile sizing passed");
  await page.setViewport({ width: 1280, height: 800 });
  await wait(300);

  await page.evaluate(() => {
    db._layout.pages[0].widgets.push({
      id: "test",
      kind: "text",
      text: "Eigene Karte",
      bounds: { x: 70, y: 20, width: 20, height: 10 },
    });
    db.requestUpdate();
  });
  await page.waitForFunction(() => db.shadowRoot.querySelectorAll(".widget").length === 5);
  assert.ok(
    await page.evaluate(() => {
      localStorage.removeItem(db.hsOverviewKey(db.page));
      db.hsModes = null;
      return !db.hsUseOverview(db.page);
    }),
  );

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
  await page.evaluate(() => db.shadowRoot.querySelector(".hs-open-overview").click());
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
  console.log("HomeStudio overview, camera targets and free layout passed");
} finally {
  await browser.close();
  server.close();
}
