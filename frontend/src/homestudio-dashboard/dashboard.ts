import { css, html, LitElement, nothing, type PropertyValues } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { listPlans, fetchBuilding, type PlanEntry } from "../api.ts";
import type { Building } from "../model.ts";
import type { HomeAssistant } from "../types.ts";
import type { CardConfig } from "../card-config.ts";
import { boundsFor, clampBounds, displayDevice, type Bounds, type DashboardStudio, type DeviceLayout, type DisplayLayout, type Widget, type WidgetKind } from "./model.ts";

type Snapshot = {revision:number; layout:DashboardStudio};
const KINDS: [WidgetKind,string][] = [["building","3D-Gebäude"],["clock","Uhr"],["weather","Wetter"],["sensor","Messwert"],["text","Text"],["navigation","Navigation"]];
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
    const cfg:CardConfig={type:"custom:neonplan3d-card",plan:w.planId||"main",floor:w.floorId||undefined,rooms:w.roomIds?.length?w.roomIds:undefined,roof:w.showRoof!==false,plain:w.showFurniture===false,explode:false,height:Math.max(101,this._height-2),controls:false,central:false,walk:false,fullscreen_button:false,weather:false,household_card:false,energy:false,room_panel:true};
    const key=JSON.stringify(cfg);
    if(key!==this.key){c.setConfig(cfg);this.key=key;}
  }
  static styles=css`:host{display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}neonplan3d-card{display:block;height:100%}`;
}
if(!customElements.get("neonplan3d-studio-building"))customElements.define("neonplan3d-studio-building",StudioBuilding);

export class StudioDashboard extends LitElement {
  static properties={hass:{attribute:false},editing:{type:Boolean},_layout:{state:true},_page:{state:true},_selected:{state:true},_device:{state:true},_actual:{state:true},_preview:{state:true},_dirty:{state:true},_busy:{state:true},_error:{state:true},_plans:{state:true},_catalog:{state:true},_time:{state:true}};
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
  private revision=0;
  private loading=false;
  private observer?:ResizeObserver;
  private timer?:number;
  private drag:{id:string;pointer:number;x:number;y:number;rect:DOMRect;bounds:Bounds;resize:boolean}|null=null;
  constructor(){super();this.editing=false;this._layout=null;this._page="";this._selected="";this._device="tablet";this._actual="tablet";this._preview=false;this._dirty=false;this._busy=false;this._error="";this._plans=[];this._catalog={};this._time=Date.now();}
  private refreshDisplay=()=>{if(!this.editing)void this.load();};
  connectedCallback(){super.connectedCallback();this.observer=new ResizeObserver(()=>{const w=this.clientWidth;if(w>0)this._actual=w<650?"phone":w<1200?"tablet":"desktop";});this.observer.observe(this);this.timer=window.setInterval(()=>{this._time=Date.now();this.refreshDisplay();},5000);window.addEventListener("focus",this.refreshDisplay);window.addEventListener("neonplan3d-dashboard-saved",this.refreshDisplay);if(this.hass)this.refreshDisplay();}
  disconnectedCallback(){this.observer?.disconnect();window.clearInterval(this.timer);window.removeEventListener("focus",this.refreshDisplay);window.removeEventListener("neonplan3d-dashboard-saved",this.refreshDisplay);super.disconnectedCallback();}
  protected updated(changed:PropertyValues){
    if(changed.has("hass")&&this.hass&&!this._layout&&!this.loading&&!this._error)void this.load();
    if(changed.has("_selected")||changed.has("_layout")){const w=this.widget;if(this.editing&&w?.kind==="building"&&w.planId!=="site")void this.catalog(w.planId||"main");}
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
  private edit(fn:(d:DashboardStudio)=>void){if(!this.canEdit||this._busy||!this._layout)return;const d=JSON.parse(JSON.stringify(this._layout)) as DashboardStudio;fn(d);this._layout=d;this._dirty=true;}
  private editWidget(id:string,patch:Partial<Widget>){const page=this.page?.id;this.edit(d=>{const p=d.pages.find(p=>p.id===page);if(!p)return;p.widgets=p.widgets.map(w=>w.id===id?{...w,...patch}:w);});}
  private position(id:string,b:Bounds){const w=this.page?.widgets.find(w=>w.id===id);if(!w)return;const bounds=clampBounds(b);if(this.device==="desktop")this.editWidget(id,{bounds});else this.editWidget(id,{responsive:{...w.responsive,[this.device]:bounds}});}
  private add(kind:WidgetKind){
    if(!this.page||this.page.widgets.length>=80)return;
    const id=newId(), page=this.page.id;
    const b:Bounds=kind==="building"?{x:22,y:3,width:75,height:82}:kind==="navigation"?{x:25,y:87,width:25,height:10}:{x:3,y:3+((this.page.widgets.length*13)%70),width:18,height:12};
    const w:Widget={id,kind,title:label(kind),bounds:b,transparent:kind==="building",...(kind==="building"?{planId:"main",showRoof:true,showFurniture:true}:{}),...(kind==="text"?{text:"Eigener Text"}:{}),...(kind==="navigation"?{targetPageId:this._layout!.startPageId}:{})};
    this.edit(d=>d.pages.find(p=>p.id===page)?.widgets.push(w));this._selected=id;
  }
  private starter(){if(!this.page||this.page.widgets.length)return;this.add("building");this.add("clock");this.add("weather");}
  private pageAdd(){if(!this._layout||this._layout.pages.length>=20)return;const id=newId();this.edit(d=>d.pages.push({id,title:"Neue Seite",widgets:[]}));this._page=id;this._selected="";}
  private pageDelete(){if(!this.page||!this._layout||this._layout.pages.length<=1)return;const id=this.page.id;this.edit(d=>{d.pages=d.pages.filter(p=>p.id!==id);if(d.startPageId===id)d.startPageId=d.pages[0].id;for(const p of d.pages)for(const w of p.widgets)if(w.targetPageId===id)w.targetPageId=d.startPageId;});this._page=this._layout!.startPageId;this._selected="";}
  private begin(e:PointerEvent,w:Widget,resize:boolean){if(!this.canEdit||e.button!==0||this._busy)return;e.stopPropagation();e.preventDefault();const c=this.renderRoot.querySelector(".canvas");if(!c)return;this._selected=w.id;this.drag={id:w.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,rect:c.getBoundingClientRect(),bounds:{...boundsFor(w,this.device)},resize};(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);}
  private move=(e:PointerEvent)=>{const d=this.drag;if(!d||d.pointer!==e.pointerId||!d.rect.width||!d.rect.height)return;const x=(e.clientX-d.x)/d.rect.width*100,y=(e.clientY-d.y)/d.rect.height*100;const b=d.bounds;const round=(v:number)=>Math.round(v*10)/10;
    this.position(d.id,d.resize?{...b,width:Math.max(3,Math.min(100-b.x,round(b.width+x))),height:Math.max(3,Math.min(100-b.y,round(b.height+y)))}:{...b,x:round(b.x+x),y:round(b.y+y)});}
  private end=(e:PointerEvent)=>{if(this.drag?.pointer===e.pointerId)this.drag=null;}
  private showWidget(w:Widget){
    const state=w.entityId?this.hass?.states[w.entityId]:undefined;
    const value=state?.state??"–", unit=String(state?.attributes.unit_of_measurement??"");
    const title=w.title;
    if(w.kind==="building")return this.canEdit?html`<div class="building-placeholder"><ha-icon icon="mdi:home-city-outline"></ha-icon><b>3D-Gebäude</b><span>${w.planId==="site"?"Gesamtes Grundstück":this._plans.find(p=>p.id===w.planId)?.name??"Haus"}</span><small>Live in der Vorschau</small></div>`:html`<neonplan3d-studio-building .hass=${this.hass} .widget=${w}></neonplan3d-studio-building>`;
    if(w.kind==="navigation")return html`<button class="nav-widget" ?disabled=${this.canEdit} @click=${()=>{if(w.targetPageId)this._page=w.targetPageId;}}>${title||"Weiter"} ›</button>`;
    if(w.kind==="clock"){const d=new Date(this._time);return html`<div class="widget-content"><div class="widget-value">${d.toLocaleTimeString(this.hass?.language||"de",{hour:"2-digit",minute:"2-digit"})}</div><span>${d.toLocaleDateString(this.hass?.language||"de",{weekday:"long",day:"numeric",month:"long"})}</span></div>`;}
    if(w.kind==="weather"){const weather=state??Object.values(this.hass?.states??{}).find(s=>s.entity_id.startsWith("weather."));return html`<div class="widget-content"><small>${title}</small><div class="widget-value">${weather?.attributes.temperature??"–"} ${weather?.attributes.temperature_unit??"°C"}</div><span>${weather?.state??"Keine Wetterentität"}</span></div>`;}
    if(w.kind==="sensor")return html`<div class="widget-content"><small>${title}</small><div class="widget-value">${value} ${unit}</div></div>`;
    return html`<div class="widget-content"><small>${title}</small><span class="widget-text">${w.text??""}</span></div>`;
  }
  private inspector(){
    const w=this.widget;if(!w)return html`<p class="muted">Ein Element auswählen oder ein neues hinzufügen.</p>`;
    const field=(title:string,value:string,fn:(v:string)=>void)=>html`<label>${title}<input .value=${value} @change=${(e:Event)=>fn((e.target as HTMLInputElement).value)}></label>`;
    const select=(title:string,value:string,opts:[string,string][],fn:(v:string)=>void)=>html`<label>${title}<select .value=${value} @change=${(e:Event)=>fn((e.target as HTMLSelectElement).value)}>${opts.map(([id,n])=>html`<option value=${id} ?selected=${id===value}>${n}</option>`)}</select></label>`;
    const set=(p:Partial<Widget>)=>this.editWidget(w.id,p);
    const b=boundsFor(w,this.device);
    const catalog=this._catalog[w.planId||"main"];
    return html`<h3>${label(w.kind)}</h3>
      ${field("Titel",w.title,v=>set({title:v.slice(0,120)}))}
      ${w.kind==="text"?field("Text",w.text??"",v=>set({text:v.slice(0,2000)})):nothing}
      ${w.kind==="navigation"?select("Zielseite",w.targetPageId??this._layout!.startPageId,this._layout!.pages.map(p=>[p.id,p.title]),v=>set({targetPageId:v})):nothing}
      ${w.kind==="sensor"||w.kind==="weather"?html`<label>Entität<input list="studio-entities" .value=${w.entityId??""} @change=${(e:Event)=>set({entityId:(e.target as HTMLInputElement).value.trim()})}></label><datalist id="studio-entities">${Object.keys(this.hass?.states??{}).filter(id=>w.kind!=="weather"||id.startsWith("weather.")).sort().map(id=>html`<option value=${id}>${this.hass.states[id]?.attributes.friendly_name??id}</option>`)}</datalist>`:nothing}
      ${w.kind==="building"?html`${select("Gebäude",w.planId??"main",[["main","Haus"],...this._plans.filter(p=>p.id!=="main").map(p=>[p.id,p.name??p.id] as [string,string]),["site","Gesamtes Grundstück"]],v=>set({planId:v,floorId:undefined,roomIds:[]}))}
        ${catalog&&w.planId!=="site"?html`${select("Etage",w.floorId??"",[["","Alle Etagen"],...catalog.floors.map(f=>[f.id,f.name] as [string,string])],v=>set({floorId:v||undefined,roomIds:[]}))}
          <label>Räume (keine Auswahl = alle)<select multiple size="4" @change=${(e:Event)=>set({roomIds:Array.from((e.target as HTMLSelectElement).selectedOptions,o=>o.value)})}>${catalog.floors.filter(f=>!w.floorId||f.id===w.floorId).flatMap(f=>f.rooms.map(r=>html`<option value=${r.id} ?selected=${w.roomIds?.includes(r.id)}>${r.name} · ${f.name}</option>`))}</select></label>`:nothing}
        <label class="check"><input type="checkbox" .checked=${w.showRoof!==false} @change=${(e:Event)=>set({showRoof:(e.target as HTMLInputElement).checked})}>Dach anzeigen</label>
        <label class="check"><input type="checkbox" .checked=${w.showFurniture!==false} @change=${(e:Event)=>set({showFurniture:(e.target as HTMLInputElement).checked})}>Möbel anzeigen</label>`:nothing}
      <label class="check"><input type="checkbox" .checked=${!!w.transparent} @change=${(e:Event)=>set({transparent:(e.target as HTMLInputElement).checked})}>Ohne Rahmen / transparent</label>
      <h3>Position & Größe · ${this.device}</h3>
      <div class="numbers">${(["x","y","width","height"] as const).map(k=>html`<label>${{x:"Links",y:"Oben",width:"Breite",height:"Höhe"}[k]} %<input type="number" min="0" max="100" step="0.5" .value=${String(Math.round(b[k]*10)/10)} @change=${(e:Event)=>{const v=(e.target as HTMLInputElement).valueAsNumber;if(Number.isFinite(v))this.position(w.id,{...b,[k]:v});}}></label>`)}</div>
      ${this.device!=="desktop"?html`<button @click=${()=>{const r={...w.responsive};delete r[this.device];set({responsive:r});}}>Desktop-Position übernehmen</button>`:nothing}
      <button class="danger" @click=${()=>{const id=this.page!.id;this.edit(d=>{const p=d.pages.find(p=>p.id===id)!;p.widgets=p.widgets.filter(v=>v.id!==w.id);});this._selected="";}}>Element entfernen</button>`;
  }
  protected render(){
    const d=this._layout,p=this.page;
    if(!d||!p)return html`<div class="empty">${this._error||"Dashboard wird geladen …"}<button @click=${()=>void this.load(true)}>Neu laden</button></div>`;
    const editor=this.canEdit;
    return html`<div class="root ${editor?"editing":""}">
      ${this.editing?html`<header><strong>Dashboard konfigurieren</strong><span class="spacer"></span><button @click=${()=>{this._preview=!this._preview;}}>${this._preview?"Bearbeiten":"Live-Vorschau"}</button><button ?disabled=${!this._dirty||this._busy} class="primary" @click=${()=>void this.save()}>${this._busy?"Speichert …":this._dirty?"Speichern *":"Gespeichert"}</button><a href="/neonplan3d-dashboard?layout=tablet" target="_blank" rel="noopener">Tablet-Ansicht ↗</a></header>`:nothing}
      ${this._error?html`<div class="error">${this._error} <button @click=${()=>{if(!this._dirty||confirm("Ungespeicherte Änderungen verwerfen?"))void this.load(true);}}>Neu laden</button></div>`:nothing}
      ${editor?html`<div class="toolbar"><select .value=${p.id} @change=${(e:Event)=>{this._page=(e.target as HTMLSelectElement).value;this._selected="";}}>${d.pages.map(v=>html`<option value=${v.id} ?selected=${v.id===p.id}>${v.title}</option>`)}</select><button @click=${()=>this.pageAdd()}>＋ Seite</button><button ?disabled=${d.pages.length<2} @click=${()=>{if(confirm("Seite entfernen?"))this.pageDelete();}}>Seite löschen</button><span class="spacer"></span>${(["desktop","tablet","phone"] as const).map(v=>html`<button class=${v===this._device?"active":""} @click=${()=>this._device=v}>${{desktop:"PC",tablet:"Tablet",phone:"Handy"}[v]}</button>`)}</div>`:nothing}
      <main>
        <div class="workspace ${editor?"design":""}">
          <div class="canvas ${editor?this.device:""}" style=${"background:"+(d.background??"#101827")} @pointerdown=${()=>{if(editor)this._selected="";}}>
            ${repeat(p.widgets,w=>w.id,w=>{const b=boundsFor(w,this.device);return html`<article class=${"widget "+(w.transparent?"transparent ":"")+(editor&&w.id===this._selected?"selected":"")} style=${`left:${b.x}%;top:${b.y}%;width:${b.width}%;height:${b.height}%`} @pointerdown=${(e:PointerEvent)=>{if(editor){e.stopPropagation();this._selected=w.id;}}}>
              ${this.showWidget(w)}
              ${editor?html`<button class="drag" aria-label="Element verschieben" @pointerdown=${(e:PointerEvent)=>this.begin(e,w,false)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>⠿ ${w.title}</button><button class="resize" aria-label="Element skalieren" @pointerdown=${(e:PointerEvent)=>this.begin(e,w,true)} @pointermove=${this.move} @pointerup=${this.end} @pointercancel=${this.end} @lostpointercapture=${this.end}>◢</button>`:nothing}
            </article>`;})}
            ${editor&&!p.widgets.length?html`<div class="empty-canvas"><b>Dein Dashboard ist leer</b><button @click=${()=>this.starter()}>Starter-Layout einfügen</button><span>Oder rechts eigene Elemente hinzufügen.</span></div>`:nothing}
          </div>
          ${!editor&&d.pages.length>1?html`<nav>${d.pages.map(v=>html`<button class=${v.id===p.id?"active":""} @click=${()=>this._page=v.id}>${v.title}</button>`)}</nav>`:nothing}
        </div>
        ${editor?html`<aside><h3>Seite</h3><label>Name<input .value=${p.title} maxlength="120" @change=${(e:Event)=>this.edit(v=>{v.pages.find(x=>x.id===p.id)!.title=(e.target as HTMLInputElement).value||"Seite";})}></label><label>Hintergrund<input type="color" .value=${d.background??"#101827"} @change=${(e:Event)=>this.edit(v=>v.background=(e.target as HTMLInputElement).value)}></label><button ?disabled=${d.startPageId===p.id} @click=${()=>this.edit(v=>v.startPageId=p.id)}>${d.startPageId===p.id?"✓ Startseite":"Als Startseite"}</button>
          <label>Layout in HA-Seitenleiste<select .value=${d.displayLayout??"tablet"} @change=${(e:Event)=>this.edit(v=>v.displayLayout=(e.target as HTMLSelectElement).value as DisplayLayout)}>${(["tablet","desktop","phone","auto"] as const).map(v=>html`<option value=${v} ?selected=${v===(d.displayLayout??"tablet")}>${{tablet:"Tablet",desktop:"PC",phone:"Handy",auto:"Automatisch"}[v]}</option>`)}</select></label><span class="muted">Die Anzeige verwendet dieses gespeicherte Layout. Die Tablet-Ansicht öffnet immer das Tablet-Layout.</span><h3>Element hinzufügen</h3><div class="add">${KINDS.map(([k,n])=>html`<button @click=${()=>this.add(k)}>${n}</button>`)}</div><hr/>${this.inspector()}</aside>`:nothing}
      </main>
    </div>`;
  }
  static styles=css`
    :host{display:block;height:100%;min-height:0;color:var(--primary-text-color,#e4eefb);font:inherit}
    *{box-sizing:border-box} .root{height:100%;min-height:0;display:flex;flex-direction:column;background:#101827;color:#e4eefb}
    header,.toolbar,nav{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:9px 12px;background:#162235;border-bottom:1px solid #35445a}
    header a{color:#65deef;font-size:13px}.spacer{flex:1}
    button,select,input{font:inherit;border:1px solid #43556d;background:#1a293d;color:#eef6ff;border-radius:7px;padding:7px 9px;min-width:0}
    button{cursor:pointer}button:disabled{opacity:.5;cursor:default}.primary,.active{background:#37dfff;color:#102334;border-color:#37dfff}.danger{color:#ff9797}
    main{display:flex;flex:1;min-height:0;min-width:0;overflow:hidden}.workspace{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:center;overflow:auto;background:#0b111c}
    .canvas{position:relative;width:100%;height:100%;min-height:0;overflow:hidden;flex:1}
    .design{padding:10px}.design .canvas{flex:none;outline:1px solid #40516a;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:20px 20px}
    .design .desktop{width:100%;height:auto;aspect-ratio:16/9;max-height:100%}.design .tablet{width:100%;height:auto;aspect-ratio:16/10;max-height:100%}.design .phone{height:100%;width:auto;aspect-ratio:9/16;max-width:100%}
    .widget{position:absolute;overflow:hidden;border:1px solid #506079;border-radius:12px;background:#202d40d9;display:flex;align-items:stretch;justify-content:stretch;min-width:0}
    .widget.transparent{background:transparent;border-color:transparent;border-radius:0}.editing .widget{outline:1px dashed #5e7087}.editing .selected{outline:2px solid #37dfff;z-index:2}
    .widget-content,.building-placeholder{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;text-align:center;padding:8px;overflow:hidden}
    .widget-value{font-size:clamp(16px,2.4vw,36px);font-weight:650;line-height:1.15;overflow-wrap:anywhere}.widget-text{white-space:pre-wrap;overflow-wrap:anywhere}.building-placeholder ha-icon{--mdc-icon-size:58px;color:#37dfff}.building-placeholder{background:linear-gradient(150deg,#1b3045,#112133);color:#aac9df}
    .nav-widget{width:100%;height:100%;background:#213b50;border:0;border-radius:inherit;color:#dcf7ff;font-weight:600}.nav-widget:disabled{opacity:1}.drag,.resize{position:absolute;z-index:4;touch-action:none;user-select:none;opacity:.85;font-size:12px}.drag{top:0;left:0;cursor:grab;max-width:90%;overflow:hidden;white-space:nowrap;padding:3px 7px}.resize{bottom:0;right:0;cursor:nwse-resize;padding:3px 5px}
    aside{width:300px;max-width:40%;overflow:auto;background:#152034;border-left:1px solid #40516a;padding:14px;display:flex;flex-direction:column;gap:10px}aside h3{font-size:15px;margin:6px 0;color:#83d9ec}label{display:flex;flex-direction:column;gap:4px;font-size:13px}label.check{flex-direction:row;align-items:center}.numbers,.add{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}input[type=color]{height:32px;width:100%}hr{width:100%;border:0;border-top:1px solid #40516a}.muted{color:#9aaec5}.error{padding:10px;background:#572b35}.empty,.empty-canvas{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;text-align:center}.empty-canvas{position:absolute;inset:0}.empty{height:100%}nav{width:100%;justify-content:center;border-top:1px solid #35445a;border-bottom:0}
    @media(max-width:700px){.editing main{flex-direction:column;overflow:auto}.editing aside{width:100%;max-width:none;min-height:250px;flex:none}.editing .workspace{min-height:300px}.design .phone{height:300px}.widget-value{font-size:clamp(15px,4vw,30px)}}
  `;
}
if(!customElements.get("neonplan3d-dashboard-editor"))customElements.define("neonplan3d-dashboard-editor",StudioDashboard);
class DashboardPanel extends StudioDashboard {
  connectedCallback(){
    // HA's custom-panel wrapper has no explicit height; percentage heights collapse.
    // Keep the embedded editor and Lovelace card sized by their own containers.
    const viewport = CSS.supports("height", "100dvh") ? "100dvh" : "100vh";
    this.style.height = "calc(" + viewport + " - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px))";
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
