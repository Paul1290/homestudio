import { LitElement, html, css, nothing, type PropertyValues } from "lit";
import { parseWasteCalendar, type WasteDate, validSource, wasteCalendarsForHome, wasteSchedule, wasteSources, type Collection } from "../waste-schedule.ts";
import type { Building, Furniture } from "../model.ts";
import type { HomeAssistant } from "../types.ts";
import { pickupsOf, type Pickup } from "../household.ts";

class HomeWaste extends LitElement {
  static properties = {
    hass:{attribute:false}, building:{attribute:false}, dates:{attribute:false}, sources:{attribute:false}, tick:{attribute:false},
    expanded:{state:true}, events:{state:true}, done:{state:true},
  };
  declare hass: HomeAssistant;
  declare building?: Building;
  declare sources?: string[];
  declare dates?: WasteDate[];
  declare tick: number;
  private imported:Pickup[]=[];
  private declare expanded: boolean;
  private declare events: Map<string,Pickup[]>;
  private declare done: Record<string,number>;
  private bins: Furniture[] = [];
  private ids: string[] = [];
  private pending?: Promise<Map<string,Pickup[]>>;
  private nextDiscovery = 0;
  private get storage() { return "hs3d.waste."+ (this.hass.user?.id ?? "local"); }

  connectedCallback() {
    super.connectedCallback();
    this.nextDiscovery=0;
    this.requestUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.pending=undefined;
  }

  protected shouldUpdate(changes:PropertyValues<this>) {
    const previous=changes.get("hass");
    if (!this.hass || !this.isConnected) return false;
    // An imported all-day calendar only needs a clock refresh at midnight.
    if (this.imported.length && changes.size===1 && changes.has("tick") &&
      new Date(changes.get("tick")!).toDateString()===new Date(this.tick).toDateString()) return false;
    if (!this.imported.length && previous && previous.entities!==this.hass.entities) this.nextDiscovery=0;
    // Most HA state updates have nothing to do with the schedule.
    if (previous && changes.size===1 && this.nextDiscovery && previous.connection===this.hass.connection && previous.user?.id===this.hass.user?.id &&
      this.ids.every(id=>previous.states[id]===this.hass.states[id]) &&
      this.bins.every(b=>!b.bin_out || previous.states[b.bin_out]===this.hass.states[b.bin_out])) return false;
    return true;
  }

  protected willUpdate(changes:PropertyValues<this>) {
    const previous=changes.get("hass");
    const switched=previous && (previous.connection!==this.hass.connection || previous.user?.id!==this.hass.user?.id);
    if (!this.done || switched) {
      try { this.done=JSON.parse(localStorage.getItem(this.storage) || "{}") || {}; }
      catch { this.done={}; }
    }
    const now = new Date();
    if (changes.has("dates")) this.imported=pickupsOf(this.dates??[]);
    if (switched || changes.has("dates") || changes.has("sources") || changes.has("building") || Date.now()>=this.nextDiscovery) {
      this.bins = this.building?.floors.flatMap(f=>f.furniture.filter(b=>b.type==="waste_bin")) ?? [];
      const ids=this.imported.length?[]:wasteSources(this.hass,this.sources??[],this.bins);
      if (switched || ids.join()!==this.ids.join()) {
        this.events=new Map();
        this.pending=undefined;
        this.expanded=false;
      }
      this.ids=ids;
      // During HA startup the registry can precede the first calendar state.
      this.nextDiscovery=Date.now()+(ids.length || this.imported.length ? 600000 : 60000);
    }
    if (!this.ids.some(id=>id.startsWith("calendar."))) return;
    const request = wasteCalendarsForHome(this.hass,this.ids,now);
    if (request===this.pending) return;
    this.pending=request;
    void request.then(events=>{if (this.pending===request && this.isConnected) this.events=events;});
  }
  private toggle(item:Collection) {
    const done={...this.done};
    if (done[item.key]) delete done[item.key]; else done[item.key]=+item.day;
    const today=new Date().setHours(0,0,0,0);
    this.done=Object.fromEntries(Object.entries(done).filter(([,day])=>day>=today));
    try { localStorage.setItem(this.storage,JSON.stringify(this.done)); } catch { /* private browsing */ }
  }
  private row(item:Collection, next:boolean) {
    const checked=item.out || !!this.done[item.key];
    const when=item.days===0?"Heute":item.days===1?"Morgen":item.day.toLocaleDateString("de-DE",{weekday:"short",day:"2-digit",month:"2-digit"});
    const checkable=item.days<=1 && !item.out && !item.note;
    return html`<div class="row">
      <svg viewBox="0 0 24 24" aria-hidden="true" style=${"color:"+item.color}>
        <path d="M5 7h14l-1.5 14h-11z" fill="currentColor" opacity=".28"/>
        <path d="M3 6h18M9 6V3h6v3M5 6l1.5 15h11L19 6M10 10v7m4-7v7"/>
      </svg>
      <div><b>${item.label}</b><small>${item.note?item.note:checked?"Rausgestellt ✓":item.days===1?"Heute rausstellen":item.days===0?"Abholung heute":next?"Nächste Abholung":item.day.toLocaleDateString("de-DE",{weekday:"long"})}</small></div>
      <time>${when}</time>
      ${checkable?html`<button class="mark" aria-pressed=${checked} aria-label=${item.label+" rausgestellt"} @click=${()=>this.toggle(item)}>${checked?"✓":nothing}</button>`:nothing}
    </div>`;
  }
  protected render() {
    if (!this.ids.length && !this.imported.length) return nothing;
    const items=wasteSchedule(this.hass,this.ids,this.bins,this.events??new Map(),new Date(),this.imported);
    if (!items.length) return html`<small class="empty">Müllabfuhr · Kein Termin verfügbar</small>`;
    const first=items[0].days;
    const visible=items.filter(item=>item.days<=Math.max(first,1));
    const later=items.slice(visible.length).filter(i=>i.days<=Math.max(42,items[visible.length].days));
    return html`<section aria-label="Müllabfuhr">
      <button class="summary" aria-expanded=${!!this.expanded} @click=${()=>this.expanded=!this.expanded}>Müllabfuhr
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      ${visible.map(item=>this.row(item,true))}
      ${this.expanded?html`<div class="more">
        ${later.length?later.map(item=>this.row(item,false)):html`<small>Keine weiteren Termine gemeldet</small>`}
        ${visible.some(i=>i.days<=1&&!i.out&&!i.note)?html`<small>Häkchen gelten für diesen Termin auf diesem Gerät.</small>`:nothing}
      </div>`:later.length?html`<small class="next">Danach · ${later.filter(i=>i.days===later[0].days).map(i=>i.label).join(" + ")} · ${later[0].day.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit"})}</small>`:nothing}
    </section>`;
  }
  static styles=css`
    :host{display:block;color:inherit;font-size:13px;overflow-wrap:anywhere}
    section,.empty{margin:12px 0;padding:6px 12px 12px;border:1px solid var(--line);border-radius:18px;background:var(--panel,transparent)}
    button{display:flex;align-items:center;justify-content:space-between;border:0;cursor:pointer;padding:0;background:none;color:inherit;font:inherit;min-height:36px}
    button:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
    .summary{width:100%;font-weight:650}
    .summary[aria-expanded=true] svg{transform:rotate(180deg)}
    svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
    .row{display:flex;align-items:center;gap:6px;min-height:42px}
    section{container-type:inline-size}
    @container(max-width:190px){
      .row{display:grid;grid-template-columns:19px minmax(0,1fr) auto;gap:2px 5px;padding:4px 0}
      .row svg,.mark{grid-row:1/3}
      .row svg{grid-column:1}
      .mark{grid-column:3}
      .row div,time{grid-column:2}
    }
    .row div{flex:1;min-width:0}
    b{font-weight:600}
    small{display:block;color:var(--soft);line-height:1.4;font-size:11.5px}
    time{font-size:12px;white-space:nowrap}
    .mark{width:32px;flex:none;justify-content:center;position:relative;color:var(--accent);font-weight:bold}
    .mark::before{content:"";position:absolute;border:1px solid var(--soft);border-radius:7px;width:21px;height:21px}
    [aria-pressed=true]::before{border-color:currentColor;background:currentColor;opacity:.15}
    .more,.next{margin-top:7px;border-top:1px solid var(--line);padding-top:8px}
    .more{max-height:245px;overflow:auto}
  `;
}

// Keep the list of HA sensor entities out of the DOM until the user opens the picker.
class WasteSettings extends LitElement {
  static properties={hass:{attribute:false},sources:{attribute:false},dates:{attribute:false},error:{state:true},open:{state:true}};
  declare hass: HomeAssistant;
  declare sources?: string[];
  declare dates?: WasteDate[];
  private declare error?:string;
  private declare open: boolean;
  private setDates(dates:WasteDate[]){
    this.error="";
    this.dispatchEvent(new CustomEvent("dates-change",{detail:dates}));
  }
  private async importFile(e:Event){
    const input=e.target as HTMLInputElement,file=input.files?.[0];
    if(!file)return;
    input.value="";
    try{
      if(file.size>1048576)throw new Error("Der Kalender darf höchstens 1 MB groß sein.");
      const dates=parseWasteCalendar(await file.text());
      if(this.isConnected)this.setDates(dates);
    }catch(error){
      this.error=error instanceof Error ? error.message : "Datei konnte nicht gelesen werden.";
    }
  }
  private updateList(ids:string[]) {
    this.dispatchEvent(new CustomEvent("sources-change",{detail:ids}));
  }
  protected render(){
    const ids=this.sources??[];
    const dates=this.dates??[];
    return html`<details @toggle=${(e:Event)=>this.open=(e.target as HTMLDetailsElement).open}>
      <summary>Abfuhrtermine · ${dates.length?dates.length+" Termine":ids.length || "Automatisch"}</summary>
      ${this.open?html`
        ${dates.length?html`<p>Datei aktiv bis ${dates[dates.length-1].start.split("-").reverse().join(".")}. Home-Assistant-Quellen pausieren.</p>
          <button @click=${()=>this.setDates([])}>Import entfernen</button>`:html`<p>Wähle Abfallkalender oder Sensoren mit Datum oder Resttagen. Ohne Auswahl nutzt Home verknüpfte Mülltonnen oder erkennt passende Quellen automatisch.</p>
        ${ids.map(id=>html`<button @click=${()=>this.updateList(ids.filter(i=>i!==id))} aria-label=${id+" entfernen"}>${id} ×</button>`)}
        ${ids.length<12?html`<input list="waste-ids" aria-label="Abfallkalender oder Sensor hinzufügen" placeholder="Kalender oder Sensor hinzufügen" @change=${(e:Event)=>{
          const input=e.target as HTMLInputElement,id=input.value.trim();
          if(validSource(id)&&!ids.includes(id)){this.updateList([...ids,id]); input.value="";}
          else {input.setCustomValidity("Bitte eine weitere Kalender- oder Sensor-Entität wählen."); input.reportValidity();}
        }} @input=${(e:Event)=>(e.target as HTMLInputElement).setCustomValidity("")}>
        <datalist id="waste-ids">${Object.entries(this.hass.states).filter(([id])=>validSource(id)&&!ids.includes(id)).map(([id,state])=>html`<option value=${id}>${state.attributes.friendly_name}</option>`)}</datalist>`:nothing}`}
        <p>Einmaliger Import für dieses Dashboard. Gespeichert werden nur Datum und Abfallart.</p>
        <label>Abfallkalender (.ics) ${dates.length?"ersetzen":"importieren"}
          <input type="file" accept=".ics,text/calendar" @change=${this.importFile}>
        </label>
        ${this.error?html`<p role="alert">${this.error}</p>`:nothing}
      `:nothing}
    </details>`;
  }
  static styles=css`
    :host{display:block;font-size:13px}
    summary,button{cursor:pointer}
    p{line-height:1.45}
    input,button{box-sizing:border-box;width:100%;font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:10px;padding:9px;margin:4px 0;overflow-wrap:anywhere}
  `;
}
export function registerHomeWaste(){
  if (!customElements.get("hs3d-home-waste")) customElements.define("hs3d-home-waste",HomeWaste);
  if (!customElements.get("hs3d-waste-settings")) customElements.define("hs3d-waste-settings",WasteSettings);
}
