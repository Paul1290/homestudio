// Reproducibly compile the migrated dashboard block into the shipped main bundle.
// This is a temporary bridge while other historic HomeStudio bundle changes are
// migrated into source. It does not bypass the full source/artifact CI gate.
import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const here = import.meta.dirname;
const destination = resolve(here, "../custom_components/homestudio/frontend/homestudio.js");
const start = "/* HOMESTUDIO_DASHBOARD_RUNTIME_START */";
const end = "/* HOMESTUDIO_DASHBOARD_RUNTIME_END */";
const { outputFiles } = await build({
  stdin: {
    contents: `import { defineDashboardRuntime } from "./src/dashboard-runtime.js";
defineDashboardRuntime({
  LitElement: ne, html: f, css: se, nothing: y, repeat: am,
  loadLayout: B_, loadPlans: Zo, loadBuilding: hn, errorText: gr,
  resolveProfile: dm, gaugePercent: cm, parseCardConfig: hm,
  widgetId: Ya, widgetTitle: pm, widgetKinds: mm, widgetIcons: um,
  viewFlags: N_, looks: Rn, translate: P, icon: (...args) => hs40Icon(...args),
});`,
    resolveDir: here, loader: "js",
  },
  bundle: true, write: false, minify: true, format: "iife",
  target: ["safari15", "chrome94", "firefox93", "edge94"],
  legalComments: "none",
});
const bundle = readFileSync(destination, "utf8");
let from = bundle.indexOf(start), to;
if (from < 0) {
  // Exact original registration boundary (first migration only).
  from = bundle.indexOf("var To=class extends ne{");
  to = bundle.indexOf("var el=window", from);
} else {
  to = bundle.indexOf(end, from) + end.length;
}
if (from < 0 || to <= from || !bundle.slice(from, to).includes("homestudio-dashboard-card")) {
  throw new Error("Could not find the dashboard registration block; refusing to modify the bundle");
}
const next = bundle.slice(0, from) + start + "\n" + outputFiles[0].text + end + "\n" + bundle.slice(to).replace(/^\n/, "");
if (process.argv.includes("--check")) {
  if (next !== bundle) throw new Error("Dashboard source and shipped block differ: run node frontend/sync-dashboard-runtime.mjs");
  console.log("Dashboard block matches its maintained source");
} else {
  writeFileSync(destination, next);
  console.log("Updated the maintained dashboard block");
}
