import { LitElement, html, css, svg, nothing } from "lit";
import type { Building } from "./model.ts";
import type { SiteThermalPipe } from "./thermal-model.ts";

declare const __HS_HEAT_EDITOR_HASH__: string;
interface HeatEditorModule {
  registerHeatEditor(deps: unknown): void;
  hsHeatWrite(options: {
    read: () => Promise<{building:Building;revision:number}>;
    write: (updated:Building, revision:number) => Promise<number>;
    old:SiteThermalPipe[];
    next:SiteThermalPipe[];
    refresh: (building:Building) => Promise<void>;
  }): Promise<void>;
}
let loading: Promise<HeatEditorModule> | undefined;
export function loadHeatEditor(): Promise<HeatEditorModule> {
  if(!loading){
    const url = new URL(`./homestudio-heat-editor.js?v=${__HS_HEAT_EDITOR_HASH__}`, import.meta.url);
    loading = import(url.href).then((module:HeatEditorModule)=>{
      module.registerHeatEditor({LitElement,html,css,svg,nothing});
      return module;
    }).catch(error=>{loading=undefined;throw error;});
  }
  return loading;
}
