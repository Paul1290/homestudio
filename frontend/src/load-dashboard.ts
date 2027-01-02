import { LitElement, html, css, nothing } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { fetchBuilding, listPlans } from "./api.ts";
import { searchIndex } from "./search.ts";
import { weatherEntity } from "./weather.ts";
import { heatPanel } from "./components/heat-sidebar.ts";
import { registerHomeWaste } from "./components/home-waste.ts";
import { STYLES } from "./looks.ts";
import { translate } from "./i18n.ts";
import type { HomeAssistant } from "./types.ts";

declare const __HS_DASHBOARD_HASH__: string;
const deps = {heatPanel,LitElement,html,css,nothing,repeat,loadPlans:listPlans,loadBuilding:fetchBuilding,indexBuilding:searchIndex,weatherEntity,looks:STYLES,translate};
let loading: Promise<void> | undefined;
export function loadDashboard(): Promise<void> {
  if (!loading) {
    registerHomeWaste();
    const url = new URL(`./homestudio-dashboard.js?v=${__HS_DASHBOARD_HASH__}`, import.meta.url);
    loading = import(url.href).then(module => module.registerDashboard(deps)).catch(error => {
      loading = undefined;
      throw error;
    });
  }
  return loading!;
}

type DashboardConfig = {type?: string; height?: number};
type DashboardElement = HTMLElement & { hass?: HomeAssistant; editing?: boolean; hasUnsavedChanges?: boolean; setConfig?(config: DashboardConfig): void };
/** Public HA custom elements are available synchronously, but mount the actual
 * dashboard only on demand. Forward HA properties delivered before import. */
class LazyDashboard extends LitElement {
  static properties = { hass:{attribute:false}, editing:{type:Boolean}, ready:{state:true}, error:{state:true} };
  static styles = css`:host{display:flex;flex:1;min-height:0;min-width:0} .status{padding:24px;color:var(--primary-text-color)} hs3d-dashboard-editor,hs3d-dashboard-panel,hs3d-dashboard-card{display:block;width:100%;min-height:0;flex:1}`;
  declare hass: HomeAssistant;
  declare editing: boolean;
  private declare ready: boolean;
  private declare error: string;
  private config?: DashboardConfig;
  constructor(){super();this.editing=false;this.ready=false;this.error="";}
  connectedCallback(){super.connectedCallback();this.begin();}
  private begin = () => {
    this.error="";
    void loadDashboard().then(()=>{this.ready=true;},error=>{this.error=String(error?.message??error);});
  };
  protected render(){
    if(!this.ready)return html`<div class="status">${this.error ? html`${this.error} <button @click=${this.begin}>Erneut versuchen</button>` : "Dashboard lädt …"}</div>`;
    if(this.localName==="homestudio-dashboard-editor")return html`<hs3d-dashboard-editor .hass=${this.hass} .editing=${this.editing}></hs3d-dashboard-editor>`;
    if(this.localName==="homestudio-dashboard-card")return html`<hs3d-dashboard-card .hass=${this.hass}></hs3d-dashboard-card>`;
    return html`<hs3d-dashboard-panel .hass=${this.hass}></hs3d-dashboard-panel>`;
  }
  private get child(): DashboardElement | null {return this.renderRoot?.querySelector("hs3d-dashboard-editor,hs3d-dashboard-panel,hs3d-dashboard-card")??null;}
  get hasUnsavedChanges(){return this.child?.hasUnsavedChanges??false;}
  setConfig(config: DashboardConfig){this.config=config;this.child?.setConfig?.(config);}
  protected updated(){if(this.config)this.child?.setConfig?.(this.config);}
  static getStubConfig(){return {type:"custom:homestudio-dashboard-card"};}
  getCardSize(){return 12;}
}
for(const tag of ["homestudio-dashboard-editor","homestudio-dashboard-panel","homestudio-dashboard-card"]){
  if(!customElements.get(tag))customElements.define(tag,class extends LazyDashboard{});
}
const global = window as Window & {customCards?: {type:string;name:string;description:string}[]};
global.customCards ??= [];
if(!global.customCards.some(card=>card.type==="homestudio-dashboard-card"))global.customCards.push({type:"homestudio-dashboard-card",name:"HomeStudio Dashboard",description:"Das in HomeStudio konfigurierte Dashboard anzeigen."});
