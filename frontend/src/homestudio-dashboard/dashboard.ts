import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { listPlans, fetchBuilding, type PlanEntry } from "../api.ts";
import type { Building } from "../model.ts";
import type { HomeAssistant } from "../types.ts";
import type { CardConfig } from "../card-config.ts";
import { weatherWidget } from "./widgets.ts";
import { STYLES } from "../looks.ts";
import { translate, type I18nKey } from "../i18n.ts";
import { boundsFor, clampBounds, displayDevice, gaugePercent, parseCardConfig, type ViewOptions, type Bounds, type DashboardStudio, type DeviceLayout, type DisplayLayout, type Widget, type WidgetKind } from "./model.ts";

type Snapshot = {revision:number; layout:DashboardStudio};
const KINDS: [WidgetKind,string][] = [["building","3D-Gebäude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"],["entities","Entitäten"],["gauge","Anzeige / Gauge"],["chart","Verlauf"],["ha-card","Eigene HA-Karte"],["settings","3D-Steuerung"]];
const VIEW_SWITCHES:[keyof ViewOptions,string,boolean][]=[["weather","Animiertes Wetter",true],["surroundings","Umgebung / Karte",true],["explode","Etagen auseinanderziehen",false],["room_names","Raum- und Etagennamen",true],["floor_thumbs","Etagenbilder",false],["controls","3D-Bedienelemente",false],["room_panel","Raum-Detailpanel",true],["roof_fade","Dach beim Zoomen ausblenden",true],["angle_lock","Kamerawinkel sperren",false],["view_only","Nur ansehen",true],["energy","Energie anzeigen",false],["flows","Energieflüsse",false],["walk","Rundgang",false],["marker_names","Gerätenamen",false]];
const CARD_ICONS:Record<WidgetKind,string>={building:"home-city-outline",sidebar:"dock-left",clock:"clock-outline",weather:"weather-partly-cloudy",sensor:"thermometer",text:"format-text",navigation:"arrow-right-bold-box-outline",entities:"format-list-bulleted",gauge:"gauge",chart:"chart-line", "ha-card":"card-outline",settings:"tune-variant"};
const label = (kind:WidgetKind) => KINDS.find(([k])=>k===kind)?.[1]??kind;
const newId = () => "w_"+Math.random().toString(36).slice(2,12);
const errorText = (e:unknown) => String((e as {message?:unknown})?.message??e);
const getLayout = (h:HomeAssistant) => h.callWS<Snapshot>({type:"neonplan3d/dashboard/get"});

class StudioBuilding extends LitElement {
  static properties = {hass:{attribute:false}, widget:{attribute:false}, _height:{state:true}};
  declare hass:HomeAssistant;
  declare widget:Widget;
  private declare _height:number;
  private observer?:ResizeObserver;
  private key="";
  constructor(){super();this._height=420;}
  connectedCallback(){super.connectedCallback();this.observer=new ResizeObserver(()=>{const h=Math.floor(this.clientHeight);if(h>100)this._height=h;});this.observer.observe(this);}
  disconnectedCallback(){this.observer?.disconnect();super.disconnectedCallback();}
  protected render(){return html`<neonplan3d-card .hass=${this.hass}></neonplan3d-card>`;}
  protected updated(){
    const w=this.widget;
    const c=this.renderRoot.querySelector("neonplan3d-card") as (HTMLElement&{setConfig(config:CardConfig):void})|null;
    if(!w||!c?.setConfig)return;
    const cfg:CardConfig={type:"custom:neonplan3d-card",plan:w.planId||"main",floor:w.floorId||undefined,rooms:w.roomIds?.length?w.roomIds:undefined,roof:w.showRoof!==false,plain:w.showFurniture===false,explode:false,height:Math.max(101,this._height-2),controls:false,central:false,walk:false,fullscreen_button:false,household_card:false,energy:false,room_panel:true,room_names:true,floor_thumbs:false,floor_navigation:true,view_only:true,roof_fade:true,...w.view,weather:w.view?.weather!==false,studio_weather:true};
    const key=JSON.stringify(cfg);
    if(key!==this.key){c.setConfig(cfg);this.key=key;}
  }
  static styles=css`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}neonplan3d-card{display:block;height:100%}`;
}
if(!customElements.get("neonplan3d-studio-building"))customElements.define("neonplan3d-studio-building",StudioBuilding);

export class StudioDashboard extends LitElement {
  static properties={hass:{attribute:false},editing:{type:Boolean},_layout:{state:true},_page:{state:true},_selected:{state:true},_device:{state:true},_actual:{state:true},_preview:{state:true},_dirty:{state:true},_busy:{state:true},_error:{state:true},_plans:{state:true},_catalog:{state:true},_time:{state:true},_overrides:{state:true},_inspectorTab:{state:true},_snap:{state:true},_grid:{state:true},_sideWidth:{state:true},_historyVersion:{state:true}};
  declare hass:HomeAssistant;
  declare editing:boolean;
  private declare _layout:DashboardStudio|null;
  private declare _page:string;
  private declare _selected:string;
  private declare _device:DeviceLayout;
  private declare _actual:DeviceLayout;
  private declare _preview:boolean;
  private declare _dirty:boolean;
  private declare _busy:boolean;
  private declare _error:string;
  private declare _plans:PlanEntry[];
  private declare _catalog:Record<string,Building>;
  private declare _time:number;
  private declare _overrides:Record<string,Partial<Widget>>;
  private declare _inspectorTab:"cards"|"page"|"element";
  private declare _snap:boolean;
  private declare _grid:boolean;
  private declare _sideWidth:number;
  private declare _historyVersion:number;
  private past:DashboardStudio[]=[];
  private future:DashboardStudio[]=[];
  private revision=0;
  private loading=false;
  private observer?:ResizeObserver;
  private timer?:number;
  private drag:{id:string;pointer:number;x:number;y:number;rect:DOMRect;bounds:Bounds;resize:boolean}|null=null;
  constructor(){super();this.editing=false;this._layout=null;this._page="";this._selected="";this._device="tablet";this._actual="tablet";this._preview=false;this._dirty=false;this._busy=false;this._error="";this._plans=[];this._catalog={};this._time=Date.now();this._overrides={};this._inspectorTab="cards";this._snap=true;this._grid=true;this._sideWidth=350;this._historyVersion=0;}
  private refreshDisplay=()=>{if(!this.editing)void this.load();};
  connectedCallback(){super.connectedCallback();this.observer=new ResizeObserver(()=>{const w=this.clientWidth;if(w>0)this._actual=w<650?"phone":w<1200?"tablet":"desktop";});this.observer.observe(this);this.timer=window.setInterval(()=>{this._time=Date.now();this.refreshDisplay();},5000);window.addEventListener("focus",this.refreshDisplay);window.addEventListener("neonplan3d-dashboard-saved",this.refreshDisplay);if(this.hass)this.refreshDisplay();}
  disconnectedCallback(){this.observer?.disconnect();window.clearInterval(this.timer);window.removeEventListener("focus",this.refreshDisplay);window.removeEventListener("neonplan3d-dashboard-saved",this.refreshDisplay);super.disconnectedCallback();}
  protected updated(changed:PropertyValues){
    if(changed.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error)void this.load();
    if(changed.has("_selected")||changed.has("_layout")||changed.has("_page")||changed.has("hass")){for(const w of this.page?.widgets??[])if(w.kind==="building")void this.catalog(!w.planId||w.planId==="site"?"main":w.planId);}
  }
  private async load(force=false){
    if(!this.hass||this.loading||this._busy||(!force&&this._dirty))return;
    this.loading=true;
    try{const r=await getLayout(this.hass);if(!this.isConnected||this._dirty&&!force)return;if(this._layout===null||r.revision!==this.revision||force){this._layout=r.layout;this.revision=r.revision;if(!r.layout.pages.some(p=>p.id===this._page))this._page=r.layout.startPageId;this._selected="";this._dirty=false;}this._error="";
      if(this.editing&&!this._plans.length){this._plans=(await listPlans(this.hass)).plans;}
    }catch(e){this._error=errorText(e);}finally{this.loading=false;}
  }
  private async catalog(id:string){
    if(this._catalog[id]||!this.hass)return;
    // Record a pending request to avoid repeatedly fetching on pointer moves.
    const pending=this.pending;if(pending.has(id))return;pending.add(id);
    try{const r=await fetchBuilding(this.hass,id);this._catalog={...this._catalog,[id]:r.building};}catch(e){this._error=errorText(e);}finally{pending.delete(id);}
  }
  private pending=new Set<string>();
  private async save(){
    if(!this.hass?.user?.is_admin||!this._layout||this._busy)return;
    this._busy=true;this._error="";
    try{const r=await this.hass.callWS<Snapshot>({type:"neonplan3d/dashboard/save",layout:this._layout,base_revision:this.revision});this.revision=r.revision;this._layout=r.layout;this._dirty=false;window.dispatchEvent(new Event("neonplan3d-dashboard-saved"));}
    catch(e){this._error=errorText(e);}finally{this._busy=false;}
  }
  get hasUnsavedChanges(){return this._dirty||this._busy;}
  private get page(){return this._layout?.pages.find(p=>p.id===this._page)??this._layout?.pages[0];}
  private get widget(){return this.page?.widgets.find(w=>w.id===this._selected);}
  private get canEdit(){return this.editing&&!!this.hass?.user?.is_admin&&!this._preview;}
  private get device():DeviceLayout {
    if(this.editing)return this._device;
    const forced=new URLSearchParams(location.search).get("layout");
    return displayDevice(this._layout?.displayLayout,this._actual,forced);
  }
  private edit(fn:(d:DashboardStudio)=>void){if(!this.canEdit||this._busy||!this._layout)return;if(!this.drag){this.past.push(this._layout);if(this.past.length>60)this.past.shift();this.future=[];this._historyVersion++;}const d=JSON.parse(JSON.stringify(this._layout)) as DashboardStudio;fn(d);this._layout=d;this._dirty=true;}
  private history(undo:boolean){if(!this._layout||this._busy)return;const src=undo?this.past:this.future,dst=undo?this.future:this.past;const d=src.pop();if(!d)return;dst.push(this._layout);this._layout=d;this._dirty=true;this._historyVersion++;if(!d.pages.some(p=>p.id===this._page))this._page=d.startPageId;this._selected="";}
  private resizeSide(e:PointerEvent){e.preventDefault();const el=e.currentTarget as HTMLElement;const start=e.clientX,width=this._sideWidth;el.setPointerCapture(e.pointerId);const move=(ev:PointerEvent)=>this._sideWidth=Math.max(280,Math.min(560,width+start-ev.clientX));const end=()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerup",end);el.removeEventListener("pointercancel",end);};el.addEventListener("pointermove",move);el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);}
  private editWidget(id:string,patch:Partial<Widget>){const page=this.page?.id;this.edit(d=>{const p=d.pages.find(p=>p.id===page);if(!p)return;p.widgets=p.widgets.map(w=>w.id===id?{...w,...patch}:w);});}
  private position(id:string,b:Bounds){const w=this.page?.widgets.find(w=>w.id===id);if(!w)return;const bounds=clampBounds(b);if(this.device==="desktop")this.editWidget(id,{bounds});else this.editWidget(id,{responsive:{...w.responsive,[this.device]:bounds}});}
  private add(kind:WidgetKind){
    if(!this.page||this.page.widgets.length>=80)return;
    const id=newId(), page=this.page.id;
    const b:Bounds=kind==="building"?{x:22,y:3,width:75,height:82}:kind==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+((this.page.widgets.length*13)%70),width:18,height:12};
    const w:Widget={id,kind,title:label(kind),bounds:b,transparent:kind==="building",...(kind==="building"?{planId:"main",showRoof:true,showFurniture:true}:{}),...(kind==="text"?{text:"Eigener Text"}:{}),...(kind==="navigation"?{targetPageId:this._layout!.startPageId}:{})};
    this.edit(d=>d.pages.find(p=>p.id===page)?.widgets.push(w));this._selected=id;this._inspectorTab="element";
  }
  private starter(){if(!this.page||this.page.widgets.length)return;this.add("building");this.add("clock");this.add("weather");}
  private pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;const id=newId();this.edit(d=>d.pages.push({id,title:"Neue Seite",widgets:[]}));this._page=id;this._selected="";}
  private pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;const id=this.page.id;this.edit(d=>{d.pages=d.pages.filter(p=>p.id!==id);if(d.startPageId===id)d.startPageId=d.pages[0].id;for(const p of d.pages)for(const w of p.widgets)if(w.targetPageId===id)w.targetPageId=d.startPageId;});this._page=this._layout!.startPageId;this._selected="";}
  private begin(e:PointerEvent,w:Widget,resize:boolean){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation();e.preventDefault();const c=this.renderRoot.querySelector(".canvas");if(!c)return;this._selected=w.id;this._inspectorTab="element";if(this._layout){this.past.push(this._layout);if(this.past.length>60)this.past.shift();this.future=[];this._historyVersion++;}this.drag={id:w.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:c.getBoundingClientRect(),bounds:{...boundsFor(w,this.device)},resize};(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);}
  private move=(e:PointerEvent)=>{const d=this.drag;if(!d||d.pointer!==e.pointerId||!d.rect.width||!d.rect.height)return;const x=(e.clientX-d.x)/d.rect.width*100,y=(e.clientY-d.y)/d.rect.height*100;const b=d.bounds;const round=(v:number)=>this._snap?Math.round(v/2)*2:Math.round(v*10)/10;
    this.position(d.id,d.resize?{...b,width:Math.max(3,Math.min(100-b.x,round(b.width+x))),height:Math.max(3,Math.min(100-b.y,round(b.height+y)))}:{...b,x:round(b.x+x),y:round(b.y+y)});}
  private end=(e:PointerEvent)=>{if(this.drag?.pointer===e.pointerId)this.drag=null;}
  private effectiveWidget(w:Widget):Widget{
    const patch=this._overrides[w.id];return patch?{...w,...patch,view:{...w.view,...patch.view}}:w;
  }
  private updateView(w:Widget,patch:Partial<Widget>){
    const previous=this._overrides[w.id];this._overrides={...this._overrides,[w.id]:{...previous,...patch,view:{...previous?.view,...patch.view}}};
  }
  private themeOptions(w:Widget):[string,string][]{
    const id=!w.planId||w.planId==="site"?"main":w.planId;
    const custom=this._catalog[id]?.settings.styles_custom??[];
    const all=new Map<string,string>([["auto","Tag / Nacht"],["house","Haus-Einstellung"],...STYLES.map(s=>[s.id,translate(this.hass,`style_${s.id}` as I18nKey)] as [string,string]),...custom.map(s=>[s.id,s.name] as [string,string])]);
    for(const choice of [w.view?.theme,w.view?.zoom_style])if(choice&&!all.has(choice))all.set(choice,choice);
    return [...all.entries()];
  }
  private settingsWidget(w:Widget){
    const target=this.page?.widgets.find(v=>v.id===w.targetWidgetId&&v.kind==="building")??this.page?.widgets.find(v=>v.kind==="building");
    if(!target)return html`<div class="widget-content">Keine 3D-Karte auf dieser Seite</div>`;
    const t=this.effectiveWidget(target),v=t.view??{};
    const change=(patch:ViewOptions)=>this.updateView(target,{view:patch});
    const toggle=(name:string,on:boolean,fn:()=>void)=>html`<button class=${on?"active":""} ?disabled=${this.canEdit} @click=${fn}>${name}</button>`;
    return html`<div class="control-card"><b>${w.title}</b><select aria-label="3D-Stil" ?disabled=${this.canEdit} .value=${v.theme??"neon"} @change=${(e:Event)=>change({theme:(e.target as HTMLSelectElement).value})}>${this.themeOptions(t).map(([id,n])=>html`<option value=${id} ?selected=${id===(v.theme??"neon")}>${n}</option>`)}</select>
      <div class="add">${toggle("Dach",t.showRoof!==false,()=>this.updateView(target,{showRoof:t.showRoof===false}))}${toggle("Möbel",t.showFurniture!==false,()=>this.updateView(target,{showFurniture:t.showFurniture===false}))}
      ${toggle("Wetter",v.weather!==false,()=>change({weather:v.weather===false}))}
      ${toggle("Wärme-Fokus",v.thermal_mode==="focus",()=>change({thermal_mode:v.thermal_mode==="focus"?"normal":"focus"}))}
      ${toggle("Wärme sichtbar",v.thermal_mode!=="off",()=>change({thermal_mode:v.thermal_mode==="off"?"normal":"off"}))}
      ${toggle("Namen",v.room_names!==false,()=>change({room_names:v.room_names===false}))}
      ${toggle("Umgebung",v.surroundings!==false,()=>change({surroundings:v.surroundings===false}))}
      ${toggle("Etagen",v.explode===true,()=>change({explode:!v.explode}))}</div>
      <button ?disabled=${this.canEdit} @click=${()=>{const p={...this._overrides};delete p[target.id];this._overrides=p;}}>Standard wiederherstellen</button></div>`;
  }
  private cardConfig(w:Widget):Record<string,unknown>|null{
    if(w.kind==="ha-card")return w.cardConfig??null;
    const entities=(w.entities??[]).filter(Boolean);
    if(!entities.length)return null;
    return w.kind==="chart"?{type:"history-graph",title:w.showTitle===false?undefined:w.title,entities,hours_to_show:24}:{type:"entities",title:w.showTitle===false?undefined:w.title,entities,show_header_toggle:false};
  }
  private showWidget(w:Widget){
    const state=w.entityId?this.hass?.states[w.entityId]:undefined;
    const value=state?.state??"–", unit=String(state?.attributes.unit_of_measurement??"");
    const title=w.title;
    if(w.kind==="building")return this.canEdit?html`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${w.planId==="site"?"Gesamtes Grundstück":this._plans.find(p=>p.id===w.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:html`<neonplan3d-studio-building .hass=${this.hass} .widget=${this.effectiveWidget(w)}></neonplan3d-studio-building>`;
    if(w.kind==="navigation")return html`<button class="nav-widget" ?disabled=${this.canEdit} @click=${()=>{if(w.targetPageId)this._page=w.targetPageId;}}>${title||"Weiter"} ›</button>`;
    if(w.kind==="clock"){const d=new Date(this._time);return html`<div class="widget-content"><div class="widget-value">${d.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span>${d.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`;}
    if(w.kind==="weather")return weatherWidget(this.hass,w);
    if(w.kind==="settings")return this.settingsWidget(w);
    if(w.kind==="gauge"){const n=Number(value),min=w.min??0,max=w.max??100,pct=gaugePercent(n,min,max);return html`<div class="widget-content">${w.showTitle!==false?html`<small>${title}</small>`:nothing}<div class="gauge" style=${"--gauge:"+pct+"%"}><div class="widget-value">${value} ${unit}</div></div><div class="gauge-range">${min} · ${max}</div></div>`;}
    if(w.kind==="ha-card"||w.kind==="entities"||w.kind==="chart"){const cfg=this.cardConfig(w);return this.canEdit?html`<div class="widget-content"><ha-icon icon="mdi:card-outline"></ha-icon><b>${title}</b><small>${cfg?String(cfg.type):"Karte konfigurieren"} · Live in der Vorschau</small></div>`:cfg?html`<neonplan3d-studio-native .hass=${this.hass} .config=${cfg}></neonplan3d-studio-native>`:html`<div class="widget-content">Karte noch nicht konfiguriert</div>`;}
    if(w.kind==="sensor")return html`<div class="widget-content">${w.icon?html`<ha-icon icon=${w.icon}></ha-icon>`:nothing}${w.showTitle!==false?html`<small>${title}</small>`:nothing}<div class="widget-value">${value} ${unit}</div></div>`;
    return html`<div class="widget-content">${w.showTitle!==false?html`<small>${title}</small>`:nothing}<span class="widget-text">${w.text??""}</span></div>`;
  }
  private inspector(){
    const w=this.widget;if(!w)return html`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;
    const field=(title:string,value:string,fn:(v:string)=>void)=>html`<label>${title}<input .value=${value} @change=${(e:Event)=>fn((e.target as HTMLInputElement).value)}></label>`;
    const select=(title:string,value:string,opts:[string,string][],fn:(v:string)=>void)=>html`<label>${title}<select .value=${value} @change=${(e:Event)=>fn((e.target as HTMLSelectElement).value)}>${opts.map(([id,n])=>html`<option value=${id} ?selected=${id===value}>${n}</option>`)}</select></label>`;
    const set=(p:Partial<Widget>)=>this.editWidget(w.id,p);
    const b=boundsFor(w,this.device);
    const catalog=this._catalog[!w.planId||w.planId==="site"?"main":w.planId];
    const v=w.view??{}, appearance=w.appearance??{};
    const view=(p:ViewOptions)=>set({view:{...v,...p}});
    const style=(p:NonNullable<Widget["appearance"]>)=>set({appearance:{...appearance,...p}});
    const check=(name:string,on:boolean,fn:(v:boolean)=>void)=>html`<label class="check"><input type="checkbox" .checked=${on} @change=${(e:Event)=>fn((e.target as HTMLInputElement).checked)}>${name}</label>`;
    const range=(name:string,value:number,min:number,max:number,step:number,fn:(n:number)=>void)=>html`<label>${name} · ${value}<input type="range" min=${min} max=${max} step=${step} .value=${String(value)} @change=${(e:Event)=>fn(Number((e.target as HTMLInputElement).value))}></label>`;
    return html`<h3>${label(w.kind)}</h3>
      ${field("Titel",w.title,v=>set({title:v.slice(0,120)}))}
      ${w.kind==="text"?field("Text",w.text??"",v=>set({text:v.slice(0,2000)})):nothing}
      ${check("Titel anzeigen",w.showTitle!==false,on=>set({showTitle:on}))}
      ${w.kind==="sensor"?field("Icon (mdi:...)",w.icon??"",s=>set({icon:s.slice(0,100)})):nothing}
      ${w.kind==="gauge"?html`<div class="numbers">${field("Minimum",String(w.min??0),x=>{const n=Number(x);if(Number.isFinite(n))set({min:n});})}${field("Maximum",String(w.max??100),x=>{const n=Number(x);if(Number.isFinite(n))set({max:n});})}</div>`:nothing}
      ${w.kind==="entities"||w.kind==="chart"?html`<label>Entitäten (eine pro Zeile)<textarea rows="5" .value=${(w.entities??[]).join("\n")} @change=${(e:Event)=>set({entities:(e.target as HTMLTextAreaElement).value.split(/[\n,]+/).map(x=>x.trim()).filter(Boolean).slice(0,30)})}></textarea></label><label>Entität hinzufügen<select @change=${(e:Event)=>{const x=(e.target as HTMLSelectElement).value;if(x)set({entities:[...new Set([...(w.entities??[]),x])].slice(0,30)});}}><option value="">Auswählen …</option>${Object.keys(this.hass?.states??{}).sort().map(x=>html`<option value=${x}>${this.hass.states[x]?.attributes.friendly_name??x} · ${x}</option>`)}</select></label>`:nothing}
      ${w.kind==="ha-card"?html`<label>Karten-Konfiguration (JSON)<textarea rows="9" spellcheck="false" .value=${JSON.stringify(w.cardConfig??{type:"entities",entities:[]},null,2)} @change=${(e:Event)=>{try{set({cardConfig:parseCardConfig((e.target as HTMLTextAreaElement).value)});this._error="";}catch(err){this._error=errorText(err);}}}></textarea></label><div class="add"><button @click=${()=>set({cardConfig:{type:"weather-forecast",entity:Object.keys(this.hass?.states??{}).find(x=>x.startsWith("weather."))??"weather.home",show_forecast:true,forecast_type:"daily"}})}>Wettervorhersage</button><button @click=${()=>set({cardConfig:{type:"entities",entities:[]}})}>Entitäten</button><button @click=${()=>set({cardConfig:{type:"markdown",content:"## Eigene Karte"}})}>Markdown</button><button @click=${()=>set({cardConfig:{type:"button",entity:"light.example"}})}>Button</button></div><small class="muted">HA-Karten und installierte Custom Cards; deren Typ muss auf diesem Gerät verfügbar sein.</small>`:nothing}
      ${w.kind==="settings"?html`${select("3D-Zielkarte",w.targetWidgetId??"",[["","Erste 3D-Karte"],...(this.page?.widgets??[]).filter(x=>x.kind==="building").map(x=>[x.id,x.title] as [string,string])],x=>set({targetWidgetId:x||undefined}))}<small class="muted">Änderungen in der Anzeige gelten nur für diese Sitzung und verändern nicht das gespeicherte Layout.</small>`:nothing}
      ${w.kind==="navigation"?select("Zielseite",w.targetPageId??this._layout!.startPageId,this._layout!.pages.map(p=>[p.id,p.title]),v=>set({targetPageId:v})):nothing}
      ${w.kind==="sensor"||w.kind==="weather"||w.kind==="gauge"?html`<label>Entität<input list="studio-entities" .value=${w.entityId??""} @change=${(e:Event)=>set({entityId:(e.target as HTMLInputElement).value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(id=>w.kind!=="weather"||id.startsWith("weather.")).sort().map(id=>html`<option value=${id}>${this.hass.states[id]?.attributes.friendly_name??id}</option>`)}</datalist>`:nothing}
      ${w.kind==="building"?html`${select("Gebäude",w.planId??"main",[["main","Haus"],...this._plans.filter(p=>p.id!=="main").map(p=>[p.id,p.name??p.id] as [string,string]),["site","Gesamtes Grundstück"]],v=>set({planId:v,floorId:undefined,roomIds:[]}))}
        ${catalog&&w.planId!=="site"?html`${select("Etage",w.floorId??"",[["","Alle Etagen"],...catalog.floors.map(f=>[f.id,f.name] as [string,string])],v=>set({floorId:v||undefined,roomIds:[]}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${(e:Event)=>set({roomIds:Array.from((e.target as HTMLSelectElement).selectedOptions,o=>o.value)})}>${catalog.floors.filter(f=>!w.floorId||f.id===w.floorId).flatMap(f=>f.rooms.map(r=>html`<option value=${r.id} ?selected=${w.roomIds?.includes(r.id)}>${r.name} · ${f.name}</option>`))}</select></label>`:nothing}
        <label class="check"><input type="checkbox" .checked=${w.showRoof!==false} @change=${(e:Event)=>set({showRoof:(e.target as HTMLInputElement).checked})}>Dach anzeigen</label>
        <label class="check"><input type="checkbox" .checked=${w.showFurniture!==false} @change=${(e:Event)=>set({showFurniture:(e.target as HTMLInputElement).checked})}>Möbel anzeigen</label>
      <h3>3D-Darstellung</h3>
      ${select("Stil",v.theme??"neon",this.themeOptions(w),x=>view({theme:x}))}
      ${select("Stil beim Zoomen",v.zoom_style??"",[["","Kein Wechsel"],...this.themeOptions(w).filter(([id])=>id!=="auto"&&id!=="house")],x=>view({zoom_style:x}))}
      ${select("Wärmedarstellung",v.thermal_mode??"normal",[["normal","Heizung anzeigen"],["focus","Wärme hervorheben"],["off","Heizung ausblenden"]],x=>view({thermal_mode:x as ViewOptions["thermal_mode"]}))}
      ${select("Qualität",v.quality??"auto",[["auto","Automatisch"],["low","Sparsam"],["high","Hoch"]],x=>view({quality:x as ViewOptions["quality"]}))}
      ${select("Wände",v.walls??"auto",[["auto","Automatisch"],["cut","Geschnitten"]],x=>view({walls:x as ViewOptions["walls"]}))}
      ${select("Etagenansicht",v.floor_stack??"dim",[["dim","Untere abgedunkelt"],["stacked","Gestapelt"],["single","Nur gewählte Etage"]],x=>view({floor_stack:x as ViewOptions["floor_stack"]}))}
      ${select("Gerätesymbole",v.markers??"important",[["none","Keine"],["important","Wichtige"],["all","Alle"],["room","Nur Raum"]],x=>view({markers:x as ViewOptions["markers"]}))}
      ${select("Raumwerte",v.heatmap??"none",[["none","Aus"],["temperature","Temperatur"],["humidity","Feuchte"],["co2","CO₂"],["values","Messwerte"]],x=>view({heatmap:x as ViewOptions["heatmap"]}))}
      ${select("Wetterentität",v.weather_entity??"",[["","Automatisch"],...Object.keys(this.hass?.states??{}).filter(x=>x.startsWith("weather.")).map(x=>[x,x] as [string,string])],x=>view({weather_entity:x}))}
      <label>Akzentfarbe<input type="color" .value=${v.accent??"#37e0ff"} @change=${(e:Event)=>view({accent:(e.target as HTMLInputElement).value})}></label>
      ${VIEW_SWITCHES.map(([key,name,def])=>check(name,typeof v[key]==="boolean"?Boolean(v[key]):def,on=>view({[key]:on})))}
      ${html`<h3>Dachanimation</h3>${range("Ausblendung beginnt bei Zoom (%)",v.roof_fade_start??catalog?.settings.roof_fade_start??8,0,90,1,n=>view({roof_fade_start:n,roof_fade:true}))}${range("Übergangsbereich (%)",v.roof_fade_range??catalog?.settings.roof_fade_range??30,5,50,1,n=>view({roof_fade_range:n,roof_fade:true}))}<small class="muted">0 % = Startansicht, 100 % = nächster Zoom. Höhere Werte lassen das Dach länger stehen. Beim Verstellen der Regler wird die Animation eingeschaltet. Dach anzeigen und Wände Automatisch müssen aktiv sein.</small><button @click=${()=>{const next={...v};delete next.roof_fade_start;delete next.roof_fade_range;set({view:next});}}>Hauseinstellung übernehmen</button>`}
      `:nothing}
      <label class="check"><input type="checkbox" .checked=${!!w.transparent} @change=${(e:Event)=>set({transparent:(e.target as HTMLInputElement).checked})}>Ohne Rahmen / transparent</label>
      <h3>Karten-Design</h3><div class="numbers"><label>Hintergrund<input type="color" .value=${appearance.background??"#202d40"} @change=${(e:Event)=>style({background:(e.target as HTMLInputElement).value})}></label><label>Schriftfarbe<input type="color" .value=${appearance.color??"#e4eefb"} @change=${(e:Event)=>style({color:(e.target as HTMLInputElement).value})}></label></div>
      ${range("Ecken",appearance.radius??12,0,40,1,n=>style({radius:n}))}
      ${range("Schriftfaktor",appearance.fontScale??1,.5,2.5,.1,n=>style({fontScale:n}))}
      ${range("Hintergrund-Deckkraft",appearance.opacity??.85,0,1,.05,n=>style({opacity:n}))}
      <h3>Position & Größe · ${this.device}</h3>
      <div class="numbers">${(["x","y","width","height"] as const).map(k=>html`<label>${{x:"Links",y:"Oben",width:"Breite",height:"Höhe"}[k]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(b[k]*10)/10)} @change=${(e:Event)=>{const v=(e.target as HTMLInputElement).valueAsNumber;if(Number.isFinite(v))this.position(w.id,{...b,[k]:v});}}></label>`)}</div>
      ${this.device!=="desktop"?html`<button @click=${()=>{const r={...w.responsive};delete r[this.device];set({responsive:r});}}>Desktop-Position übernehmen</button>`:nothing}
      <div class="add"><button @click=${()=>{if(!this.page||this.page.widgets.length>=80)return;const id=newId(),p=this.page.id;const copy=JSON.parse(JSON.stringify(w)) as Widget;copy.id=id;copy.bounds=clampBounds({...copy.bounds,x:copy.bounds.x+2,y:copy.bounds.y+2});if(copy.responsive)for(const k of Object.keys(copy.responsive) as DeviceLayout[]){const b=copy.responsive[k];if(b)copy.responsive[k]=clampBounds({...b,x:b.x+2,y:b.y+2});}this.edit(d=>d.pages.find(x=>x.id===p)?.widgets.push(copy));this._selected=id;}}>Duplizieren</button><button @click=${()=>{const p=this.page!.id;this.edit(d=>{const list=d.pages.find(x=>x.id===p)!.widgets;const i=list.findIndex(x=>x.id===w.id);list.push(...list.splice(i,1));});}}>Nach vorne</button></div>
      <button class="danger" @click=${()=>{const id=this.page!.id;this.edit(d=>{const p=d.pages.find(p=>p.id===id)!;p.widgets=p.widgets.filter(v=>v.id!==w.id);});this._selected="";}}>Element entfernen</button>`;
  }
  protected render(){
    const d=this._layout,p=this.page;
    if(!d||!p)return html`<div class="empty">${this._error||"Dashboard wird geladen …"}<button @click=${()=>void this.load(true)}>Neu laden</button></div>`;
    const editor=this.canEdit;
    return html`<div class="root ${editor?"editing":""}">
      ${this.editing?html`<header><div class="studio-brand"><ha-icon icon="mdi:view-dashboard-variant-outline"></ha-icon><div><strong>Dashboard Studio</strong><small>LAYOUT & DESIGN</small></div></div><span class="spacer"></span><button @click=${()=>{this._preview=!this._preview;}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>void this.save()}>${this._busy?"Speichert …":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/neonplan3d-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:nothing}
      ${this._error?html`<div class="error">${this._error} <button @click=${()=>{if(!this._dirty||confirm("Ungespeicherte Änderungen verwerfen?"))void this.load(true);}}>Neu laden</button></div>`:nothing}
      ${editor?html`<div class="toolbar"><button title="Rückgängig" ?disabled=${!this.past.length} @click=${()=>this.history(true)}>↶</button><button title="Wiederholen" ?disabled=${!this.future.length} @click=${()=>this.history(false)}>↷</button><button class=${this._snap?"active":""} @click=${()=>this._snap=!this._snap}>Einrasten</button><button class=${this._grid?"active":""} @click=${()=>this._grid=!this._grid}>Raster</button><select .value=${p.id} @change=${(e:Event)=>{this._page=(e.target as HTMLSelectElement).value;this._selected="";}}>${d.pages.map(v=>html`<option value=${v.id} ?selected=${v.id===p.id}>${v.title}</option>`)}</select><button @click=${()=>this.pageAdd()}>＋ Seite</button><button ?disabled=${d.pages.length<2} @click=${()=>{if(confirm("Seite entfernen?"))this.pageDelete();}}>Seite löschen</button><span class="spacer"></span>${(["desktop","tablet","phone"] as const).map(v=>html`<button class=${v===this._device?"active":""} @click=${()=>this._device=v}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[v]}</button>`)}</div>`:nothing}
      <main>
        <div class="workspace ${editor?"design":""}">
          <div class="canvas ${editor?this.device:""} ${editor&&this._grid?"grid-on":""}" style=${"background:"+(d.background??"#101827")} @pointerdown=${()=>{if(editor){this._selected="";this._inspectorTab="cards";}}}>
            ${repeat(p.widgets,w=>w.id,w=>{const b=boundsFor(w,this.device);return html`<article class=${"widget "+(w.transparent?"transparent ":"")+(editor&&w.id===this._selected?"selected":"")} style=${`left:${b.x}%;top:${b.y}%;width:${b.width}%;height:${b.height}%;--studio-card-color:${w.appearance?.background??"#202d40"}${Math.round((w.appearance?.opacity??.85)*255).toString(16).padStart(2,"0")};--studio-fg:${w.appearance?.color??"#e4eefb"};--studio-radius:${w.appearance?.radius??12}px;--studio-font:${w.appearance?.fontScale??1}` } @pointerdown=${(e:PointerEvent)=>{if(editor){e.stopPropagation();this._selected=w.id;this._inspectorTab="element";}}}>
              ${this.showWidget(w)}
              ${editor?html`<button class="drag" aria-label="Element verschieben" @pointerdown=${(e:PointerEvent)=>this.begin(e,w,false)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${w.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${(e:PointerEvent)=>this.begin(e,w,true)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:nothing}
            </article>`;})}
            ${editor&&!p.widgets.length?html`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:nothing}
          </div>
          ${!editor&&d.pages.length>1?html`<nav>${d.pages.map(v=>html`<button class=${v.id===p.id?"active":""} @click=${()=>this._page=v.id}>${v.title}</button>`)}</nav>`:nothing}
        </div>
        ${editor?html`<div class="side-grip" @pointerdown=${(e:PointerEvent)=>this.resizeSide(e)}></div><aside style=${"width:"+this._sideWidth+"px"}><div class="inspector-tabs">${([["cards","Karten"],["element","Eigenschaften"],["page","Seite"]] as const).map(([id,n])=>html`<button class=${this._inspectorTab===id?"active":""} @click=${()=>this._inspectorTab=id}>${n}</button>`)}</div>${this._inspectorTab==="page"?html`<h3>Seiteneinstellungen</h3><label>Name<input .value=${p.title} maxlength="120" @change=${(e:Event)=>this.edit(v=>{v.pages.find(x=>x.id===p.id)!.title=(e.target as HTMLInputElement).value||"Seite";})}></label><label>Hintergrund<input type="color" .value=${d.background??"#101827"} @change=${(e:Event)=>this.edit(v=>v.background=(e.target as HTMLInputElement).value)}></label><button ?disabled=${d.startPageId===p.id} @click=${()=>this.edit(v=>v.startPageId=p.id)}>${d.startPageId===p.id?"✓ Startseite":"Als Startseite"}</button>
          <label>Layout in HA-Seitenleiste<select .value=${d.displayLayout??"tablet"} @change=${(e:Event)=>this.edit(v=>v.displayLayout=(e.target as HTMLSelectElement).value as DisplayLayout)}>${(["tablet","desktop","phone","auto"] as const).map(v=>html`<option value=${v} ?selected=${v===(d.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[v]}</option>`)}</select></label><span class="muted">Die Anzeige verwendet dieses gespeicherte Layout. Die Tablet-Ansicht öffnet immer das Tablet-Layout.</span>`:this._inspectorTab==="cards"?html`<h3>Kartenbibliothek</h3><p class="muted">Wähle ein Element für deine Seite.</p><div class="card-library">${KINDS.map(([k,n])=>html`<button @click=${()=>this.add(k)}><ha-icon icon=${"mdi:"+CARD_ICONS[k]}></ha-icon><span>${n}</span><small>＋</small></button>`)}</div><h3>Auf dieser Seite</h3>${p.widgets.map(w=>html`<button class="layer-row" @click=${()=>{this._selected=w.id;this._inspectorTab="element";}}><ha-icon icon=${"mdi:"+CARD_ICONS[w.kind]}></ha-icon>${w.title}</button>`)} `:this.inspector()}</aside>`:nothing}
      </main>
    </div>`;
  }
  static styles=css`
    :host{display:block;height:100%;min-height:0;color:var(--primary-text-color,#e4eefb);font:inherit}
    *{box-sizing:border-box} .root{height:100%;min-height:0;display:flex;flex-direction:column;background:#101827;color:#e4eefb}
    header,.toolbar,nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 12px;background:#162235;border-bottom:1px solid #35445a}
    header a{color:#65deef;font-size:13px}.spacer{flex:1}
    button,select,input,textarea{font:inherit;border:1px solid #43556d;background:#1a293d;color:#eef6ff;border-radius:7px;padding:7px 9px;min-width:0}
    button{cursor:pointer}button:disabled{opacity:.5;cursor:default}.primary,.active{background:#37dfff;color:#102334;border-color:#37dfff}.danger{color:#ff9797}
    main{display:flex;flex:1;min-height:0;min-width:0;overflow:hidden}.workspace{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:auto;background:#0b111c}
    .canvas{position:relative;width:100%;height:100%;min-height:0;overflow:hidden;flex:1}
    .design{padding:10px}.design .canvas{flex:none;outline:1px solid #40516a;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:20px 20px}
    .design .desktop{width:100%;height:auto;aspect-ratio:16/9;max-height:100%}.design .tablet{width:100%;height:auto;aspect-ratio:16/10;max-height:100%}.design .phone{height:100%;width:auto;aspect-ratio:9/16;max-width:100%}
    .widget{position:absolute;overflow:hidden;border:1px solid #506079;border-radius:var(--studio-radius,12px);background:#202d40d9;background:var(--studio-bg,#202d40);background:var(--studio-card-color,#202d40d9);color:var(--studio-fg,#e4eefb);display:flex;align-items:stretch;justify-content:stretch;min-width:0}
    .widget.transparent{background:transparent;border-color:transparent;border-radius:0}.editing .widget{outline:1px dashed #5e7087}.editing .selected{outline:2px solid #37dfff;z-index:2}
    .widget-content,.building-placeholder{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;padding:8px;overflow:hidden}
    .widget-value{font-size:calc(clamp(16px,2.4vw,36px) * var(--studio-font,1));font-weight:650;line-height:1.15;overflow-wrap:anywhere}.widget-text{white-space:pre-wrap;overflow-wrap:anywhere}.building-placeholder ha-icon{--mdc-icon-size:58px;color:#37dfff}.building-placeholder{background:linear-gradient(150deg,#1b3045,#112133);color:#aac9df}
    .nav-widget{width:100%;height:100%;background:#213b50;border:0;border-radius:inherit;color:#dcf7ff;font-weight:600}.nav-widget:disabled{opacity:1}.drag,.resize{position:absolute;z-index:4;touch-action:none;user-select:none;opacity:.85;font-size:12px}.drag{top:0;left:0;cursor:grab;max-width:90%;overflow:hidden;white-space:nowrap;padding:3px 7px}.resize{bottom:0;right:0;cursor:nwse-resize;padding:3px 5px}
    aside{width:300px;max-width:40%;overflow:auto;background:#152034;border-left:1px solid #40516a;padding:14px;display:flex;flex-direction:column;gap:10px}aside h3{font-size:15px;margin:6px 0;color:#83d9ec}label{display:flex;flex-direction:column;gap:4px;font-size:13px}label.check{flex-direction:row;align-items:center}.numbers,.add{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}input[type=color]{height:32px;width:100%}hr{width:100%;border:0;border-top:1px solid #40516a}.muted{color:#9aaec5}.error{padding:10px;background:#572b35}.empty,.empty-canvas{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;text-align:center}.empty-canvas{position:absolute;inset:0}.empty{height:100%}nav{width:100%;justify-content:center;border-top:1px solid #35445a;border-bottom:0}
    .widget-content small,.widget-content span{font-size:calc(13px * var(--studio-font,1))}.weather-main{display:flex;align-items:center;gap:8px}.weather-main>ha-icon{--mdc-icon-size:clamp(26px,4vw,58px);color:#93d9fa}.weather-meta{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.weather-meta span{display:flex;align-items:center;gap:3px}.weather-meta ha-icon{--mdc-icon-size:16px}.control-card{display:flex;flex-direction:column;gap:6px;overflow:auto;padding:8px;width:100%}.control-card button{padding:5px}.gauge{width:95%;border-radius:16px;background:linear-gradient(90deg,#1d8da5 var(--gauge),#ffffff16 var(--gauge));padding:10px 4px}.gauge-range{font-size:11px;opacity:.7}.widget-content>ha-icon{color:#7fdcf3}textarea{width:100%;resize:vertical;font-family:monospace;font-size:12px}aside{width:340px}
    .studio-brand{display:flex;align-items:center;gap:12px}.studio-brand>ha-icon{--mdc-icon-size:30px;color:#75dbe9}.studio-brand strong{display:block;font-size:17px;letter-spacing:-.3px}.studio-brand small{display:block;font-size:9px;letter-spacing:1.6px;color:#8296b2;margin-top:3px}
    .editing header{padding:13px 18px;background:linear-gradient(110deg,#18263a,#111b2b)}.toolbar{background:#121d2d;padding:10px 16px}.editing button{transition:background .15s,border-color .15s}.editing button:hover:not(:disabled){border-color:#72d4e4}.editing .active{background:#224d5c;color:#a8f4ff;border-color:#427f8c}.editing .primary{background:#8ce4ef;color:#143142;border-color:#8ce4ef;font-weight:650}
    .editing .design{padding:22px;background:radial-gradient(ellipse at 50% 20%,#26364d,#0b111c 75%)}.design .canvas{border-radius:14px;box-shadow:0 12px 40px #0008;background-image:none}.design .canvas.grid-on{background-image:linear-gradient(#ffffff09 1px,transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px);background-size:2% 2%}.editing aside{background:#111c2c;border:0;padding:16px;max-width:48%;gap:12px}.side-grip{width:7px;flex:none;cursor:col-resize;background:#30445b;touch-action:none}.side-grip:hover{background:#69cfe1}.inspector-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;padding:4px;border:1px solid #293c53;border-radius:12px;background:#0c1625}.inspector-tabs button{font-size:12px;border-color:transparent;padding:9px 3px}.editing aside h3{margin:8px 0 0;color:#e4edf9;font-size:15px;letter-spacing:.1px}.editing aside label{color:#b4c7db}.editing aside input,.editing aside select,.editing aside textarea{border-color:#30445b;background:#17263a}.card-library{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.card-library button{display:flex;flex-direction:column;align-items:flex-start;gap:9px;text-align:left;position:relative;min-height:84px;padding:13px;background:linear-gradient(145deg,#21354b,#17263a);border:1px solid #314961;border-radius:12px}.card-library ha-icon,.layer-row ha-icon{color:#79d9e8;--mdc-icon-size:25px}.card-library small{position:absolute;right:9px;top:9px;color:#8da4bf}.layer-row{display:flex;align-items:center;gap:9px;text-align:left}.widget{box-shadow:0 3px 15px #0002}.widget.transparent{box-shadow:none}.editing .drag,.editing .resize{background:#1b3347;border-color:#467b8d;color:#d0f4fb}
    @media(max-width:700px){.editing main{flex-direction:column;overflow:auto}.editing aside{width:100%;max-width:none;min-height:250px;flex:none}.editing .workspace{min-height:300px}.design .phone{height:300px}.widget-value{font-size:clamp(15px,4vw,30px)}}
  `;
}
if(!customElements.get("neonplan3d-dashboard-editor"))customElements.define("neonplan3d-dashboard-editor",StudioDashboard);
class DashboardPanel extends StudioDashboard {
  connectedCallback(){
    // HA's custom-panel wrapper has no explicit height; percentage heights collapse.
    this.style.height = "calc(100vh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))";
    super.connectedCallback();
  }
}
if(!customElements.get("neonplan3d-dashboard-panel"))customElements.define("neonplan3d-dashboard-panel",DashboardPanel);
class DashboardCard extends StudioDashboard {
  static getStubConfig(){return {type:"custom:neonplan3d-dashboard-card"};}
  setConfig(config:{height?:number}){this.style.height=typeof config.height==="number"?Math.max(200,config.height)+"px":"calc(100vh - var(--header-height, 56px) - 8px)";}
  getCardSize(){return 12;}
}
if(!customElements.get("neonplan3d-dashboard-card"))customElements.define("neonplan3d-dashboard-card",DashboardCard);
const registry=window as Window & {customCards?:{type:string;name:string;description:string}[]};
registry.customCards??=[];
if(!registry.customCards.some(c=>c.type==="neonplan3d-dashboard-card"))registry.customCards.push({type:"neonplan3d-dashboard-card",name:"HomeStudio Dashboard",description:"Das in HomeStudio konfigurierte Dashboard anzeigen."});
