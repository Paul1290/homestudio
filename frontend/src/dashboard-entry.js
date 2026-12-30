// Separate lazy dashboard bundle. The main bundle lends its already loaded Lit,
// API, search and language modules, so a wall tablet does not download them twice.
import { defineDashboardSupport } from "./dashboard-support.js";
import { defineStudioOverview } from "./dashboard-overview.js";
import { defineDashboardRuntime } from "./dashboard-runtime.js";
import { hsHeatCatalog, hsPipeAt } from "./site-thermal-geometry.ts";
export function registerDashboard(deps) {
  let icon;
  const support = defineDashboardSupport({...deps, icon: id => icon(id)});
  icon = defineStudioOverview({...deps, weatherNames:support.weatherNames,hsHeatCatalog,hsPipeAt});
  defineDashboardRuntime({...deps,...support,icon,prefix:"hs3d"});
}
