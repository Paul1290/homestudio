// Migrate independently testable dashboard components without replacing the
// release's unrelated 3D and editor code. The final source/artifact gate stays.
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const here = import.meta.dirname;
const destination = new URL("../custom_components/homestudio/frontend/homestudio.js", import.meta.url);
const bundler = async (contents) => (await build({
  stdin: {contents, resolveDir: here, loader: "js"},
  bundle: true, write: false, minify: true, format: "iife",
  target: ["safari15", "chrome94", "firefox93", "edge94"], legalComments: "none",
})).outputFiles[0].text;
const support = await bundler(`import {defineDashboardSupport} from "./src/dashboard-support.js";
Object.assign(hsDashboardSupport,defineDashboardSupport({LitElement:ne,html:f,css:se,nothing:y,weatherEntity:Ne,icon:(...args)=>hs40Icon(...args)}));`);
const overview = await bundler(`import {defineStudioOverview} from "./src/dashboard-overview.js";
hs40Icon=defineStudioOverview({LitElement:ne,html:f,css:se,nothing:y,indexBuilding:Ji,weatherEntity:Ne,weatherNames:W_,hsHeatCatalog,hsPipeAt});`);
const blocks = [
  {name:"SUPPORT",from:'var W_={sunny:',to:'/* HOMESTUDIO_DASHBOARD_RUNTIME_START */',
    code:"let hs40Icon;var hsDashboardSupport={};\n"+support+
      "var {weatherNames:W_,loadLayout:B_,errorText:gr,resolveProfile:dm,gaugePercent:cm,parseCardConfig:hm,widgetId:Ya,widgetTitle:pm,widgetKinds:mm,widgetIcons:um,viewFlags:N_}=hsDashboardSupport;\n"},
  {name:"OVERVIEW",from:"(function installStudioOverview(",to:null,code:overview},
];
const old=readFileSync(destination,"utf8");let next=old;
for(const {name,from,to,code} of blocks){
  const start=`/* HOMESTUDIO_DASHBOARD_${name}_START */`,end=`/* HOMESTUDIO_DASHBOARD_${name}_END */`;
  let a=next.indexOf(start),b;
  if(a<0){a=next.indexOf(from);b=to?next.indexOf(to,a):next.length;}
  else {const e=next.indexOf(end,a);if(e<0)throw new Error("Missing "+end);b=e+end.length;}
  if(a<0||b<=a)throw new Error("Invalid "+name+" block boundary");
  const body=next.slice(a,b);
  if(!body.includes(name==="SUPPORT"?"homestudio-studio-weather":"homestudio-overview"))throw new Error("Unexpected "+name+" block");
  next=next.slice(0,a)+start+"\n"+code+end+"\n"+next.slice(b).replace(/^\n/,"");
}
if(process.argv.includes("--check")){
  if(next!==old)throw new Error("Dashboard support does not match source; run node frontend/sync-dashboard-support.mjs");
  console.log("Dashboard support and overview match their maintained sources");
}else {writeFileSync(destination,next);console.log("Migrated dashboard support and overview");}
