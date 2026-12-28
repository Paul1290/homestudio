// Repeatable, local benchmark of the shipped HomeStudio 3D view.
// Optional HS_BUNDLE_ROOT points to another release's extracted
// custom_components/homestudio/frontend directory. No external services.
import { createServer } from "node:http";
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { resolve, extname } from "node:path";
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";

const root = resolve(import.meta.dirname, "..");
const prefix = "/custom_components/homestudio/frontend/";
const bundleRoot = resolve(process.env.HS_BUNDLE_ROOT || root + prefix);
const server = createServer((req, res) => {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    const file = path.startsWith(prefix) ? resolve(bundleRoot, path.slice(prefix.length)) : resolve(root, "." + path);
    if (!file.startsWith((path.startsWith(prefix) ? bundleRoot : root) + "/")) return res.writeHead(403).end();
    if (path.includes("/private/packs/")) return res.writeHead(200, {"content-type":"application/json"}).end(path.endsWith("starter.json") ? '{"id":"test.empty","items":[],"name":"Empty"}' : "[]");
    let content = readFileSync(file);
    if (path === "/preview/index.html") content = content.toString().replaceAll("neonplan3d", "homestudio").replaceAll("fp3d-", "hs3d-");
    res.writeHead(200, {"content-type": {".html":"text/html",".js":"text/javascript",".json":"application/json",".woff2":"font/woff2"}[extname(file)] ?? "application/octet-stream"}).end(content);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(r => server.listen(0,"127.0.0.1",r));
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || ["/usr/bin/google-chrome","/usr/bin/chromium"].find(existsSync),
  headless: true,
  args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({width: 1280, height: 800, deviceScaleFactor:1});
  await page.emulateMediaFeatures([{name:"prefers-reduced-motion",value:"reduce"}]);
  await page.evaluateOnNewDocument(() => {
    window.hsPerfLongTasks = [];
    if (PerformanceObserver.supportedEntryTypes.includes("longtask")) new PerformanceObserver(list => {
      for (const entry of list.getEntries()) window.hsPerfLongTasks.push({start:entry.startTime,duration:entry.duration});
    }).observe({type:"longtask",buffered:true});
  });
  const profile = process.env.HS_PROFILE ? await page.createCDPSession() : null;
  if (profile) { await profile.send("Profiler.enable"); await profile.send("Profiler.start"); }
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("http://127.0.0.1:" + server.address().port + "/preview/index.html?plans" + (process.env.HS_STYLE ? "&style=" + encodeURIComponent(process.env.HS_STYLE) : ""), {waitUntil:"domcontentloaded"});
  await page.waitForFunction(() => {
    const view = document.querySelector("homestudio-panel")?.shadowRoot?.querySelector("hs3d-view3d");
    return !!view?.viewer?.building && view.viewer.renderer?.info?.render?.calls > 0;
  }, {timeout:60000});
  const loaded = await page.evaluate(() => {
    const viewer = document.querySelector("homestudio-panel").shadowRoot.querySelector("hs3d-view3d").viewer;
    const info = viewer.renderer.info.render;
    return {firstRenderedMs: Math.round(performance.now()), floors: viewer.building.floors.length,
      drawCalls:info.calls, triangles:info.triangles, pixelRatio:viewer.renderer.getPixelRatio(),
      jsResources:performance.getEntriesByType("resource").filter(e=>e.name.includes("/frontend/")&&e.name.split("?")[0].endsWith(".js")).map(e=>({file:e.name.split("/").at(-1).split("?")[0],bytes:e.encodedBodySize,ms:Math.round(e.duration)})),
      longTasks:window.hsPerfLongTasks.map(e=>Math.round(e.duration))};
  });
  assert.equal(errors.length, 0, errors.join("\n"));
  assert.ok(loaded.floors > 0 && loaded.drawCalls > 0);
  console.log(JSON.stringify(loaded));
  if (process.env.HS_SHOT) await page.screenshot({path:process.env.HS_SHOT});
  if (profile) { const result = await profile.send("Profiler.stop"); writeFileSync(process.env.HS_PROFILE, JSON.stringify(result.profile)); }
} finally {
  await browser.close();
  await new Promise(r=>server.close(r));
}
