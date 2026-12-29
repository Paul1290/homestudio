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
      {id:"house",title:"Haus",presentation:"overview",widgets:[{id:"house",kind:"building",planId:"main",title:"Haus",bounds:{x:0,y:0,width:100,height:100},view:{quality:"low",theme:"studio_atelier",weather:false}}]}
    ]};
    window.hass={...original,user:{...original.user,is_admin:true},callWS:async msg=>msg.type==="homestudio/dashboard/get"?{revision:1,layout}:original.callWS(msg)};
    document.body.replaceChildren();document.body.style.cssText="margin:0;height:100vh;width:100%";
    window.host=document.createElement("homestudio-dashboard-editor");
    host.hass=hass;host.editing=true;document.body.append(host);
    window.runtime=()=>host.shadowRoot?.querySelector("hs3d-dashboard-editor,hs3d-dashboard-panel,hs3d-dashboard-card");
  });
  await page.waitForFunction(()=>runtime()?.page?.id==="home"&&runtime()?.shadowRoot.querySelector(".display-frame"));
  assert.equal(requested.filter(u=>u.includes("/homestudio-dashboard.js?")).length,1);
  assert.equal(await page.evaluate(()=>runtime().canEdit),true);
  await page.evaluate(()=>{host.remove();window.host=document.createElement("homestudio-dashboard-panel");host.hass=hass;document.body.append(host);});
  await page.waitForFunction(()=>runtime()?.page?.id==="home");
  await page.evaluate(()=>{runtime()._page="house";});
  await page.waitForFunction(()=>{
    const overview=runtime()?.shadowRoot?.querySelector("homestudio-overview");
    return overview?.viewer?.renderer?.info?.render?.calls>0&&overview.targets.some(t=>t.kind==="room");
  },{timeout:60000});
  const result=await page.evaluate(()=>{
    const ov=runtime().shadowRoot.querySelector("homestudio-overview");
    return {rooms:ov.targets.filter(t=>t.kind==="room").length,project:ov.viewer.studioProject===ov.project,transparent:ov.viewer.studioTransparent,drawCalls:ov.viewer.renderer.info.render.calls};
  });
  assert.ok(result.rooms>0&&result.drawCalls>0&&result.project&&result.transparent,JSON.stringify(result));
  assert.deepEqual(errors,[]);
  console.log("Staged lazy dashboard editor, live panel and 3D overview passed:",JSON.stringify(result));
}finally{await browser.close();server.close();}
