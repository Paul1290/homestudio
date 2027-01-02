import {css,html,nothing,svg,type TemplateResult} from "lit";
import type {HomeAssistant} from "../types.ts";
import {heatMonth,heatNetwork,heatSources,pipeValues,pumpState,type HeatTarget} from "../heat-summary.ts";
import {readTemperature} from "../thermal-visuals.js";
import {openMoreInfo} from "../markers.ts";

type Panel = HTMLElement & {
  hass: HomeAssistant; targets: HeatTarget[];
  card?: { roomsLocked?:boolean; _config?: { floor?:string; view_only?:boolean } };
  hostPanel: {canEdit:boolean}; effective:{view?:{view_only?:boolean}};
  openCollector(t:HeatTarget):void; row(t:HeatTarget):TemplateResult;
};
const number=new Intl.NumberFormat("de-DE",{maximumFractionDigits:1});
const display=(v:number|null,suffix:string)=>v===null?"–":number.format(v)+suffix;
const temp=(v:number|null)=>display(v,"°");
const cache=new WeakMap<HeatTarget[],{sources:ReturnType<typeof heatSources>;expires:number}>();

function render(o:Panel) {
  const states=o.hass?.states??{};
  const restricted=o.card?.roomsLocked || o.card?._config?.floor;
  const readOnly=o.hostPanel.canEdit||o.card?._config?.view_only||o.effective.view?.view_only;
  // The target array changes with the entity registry, floor, room locks or plan.
  // Read live states on every HA update, scan for new meters only periodically.
  let found=cache.get(o.targets);
  if (!restricted && (!found||found.expires<Date.now())) {
    found={sources:heatSources(states),expires:Date.now()+60000};
    cache.set(o.targets,found);
  }
  const {total,circuits}=heatMonth(restricted?[]:found?.sources??[],states);
  const {stores,sources,rooms,pumps}=heatNetwork(o.targets,states);
  const assigned=new Set(circuits.flatMap(c=>states[c.pump]
    ? [c.pump,c.actuator] : []));
  const other=pumps.filter(p=>!assigned.has(p.id));
  const status=(id:string,label:string)=>{
    const active=pumpState(states,id);
    return html`<span class="hs-pump" data-state=${active===null?"unknown":active?"on":"off"}>
      <i></i>${label} ${active===null?"–":active?"läuft":"aus"}</span>`;
  };
  const values=(signals:{id:string;label:string}[],delta?:number|null)=>html`
    <span class="hs-values">${signals.map(a=>html`<span><small>${a.label}</small><b>${temp(readTemperature(states[a.id]))}</b></span>`)}
    ${delta!=null?html`<span><small>Spreizung</small><b>${display(delta," K")}</b></span>`:nothing}</span>`;
  return html`<div class="hs-heat-summary">
    ${circuits.length?html`
      <h3>${circuits.some(c=>c.metered)?"Monatsanteile":"Heizkreise"} ${total===null?nothing:html`<span>${display(total," kWh")}</span>`}</h3>
      <div class="hs-circuits">${circuits.map((c,i)=>{
        const id=states[c.energy]?c.energy:c.share;
        const target=states[id]&&!readOnly;
        const flow=pipeValues(states,c.supply,c.back);
        const power=states[c.power];
        const unit=power?.attributes?.unit_of_measurement;
        const watts=String(power?.state??"").trim()?Number(power.state):NaN;
        const live=Number.isFinite(watts) && (unit==="W"||unit==="kW");
        return html`<button class="hs-meter" style=${"--meter:var("+(i%2?"--hs-accent,#67d7c3":"--hs-heat,#ffbb80")+")"}
            ?disabled=${!target} @click=${()=>target&&openMoreInfo(o,id)}>
          <b>${c.name}</b>
          ${c.metered?html`<span class="hs-gauge">
            ${svg`<svg viewBox="0 0 112 60" aria-hidden="true" fill="none" stroke-width="8" stroke-linecap="round">
              <path d="M6 55a50 50 0 0 1 100 0" stroke="currentColor" opacity=".12"/>
              ${c.shareValue?svg`<path d="M6 55a50 50 0 0 1 100 0" stroke="var(--meter)" pathLength="100" stroke-dasharray=${c.shareValue+" 100"}/>`:nothing}
            </svg>`}
            <strong>${display(c.shareValue," %")}</strong>
          </span><span class="hs-kwh">${display(c.consumption," kWh")}</span>`:nothing}
          ${states[c.pump]?status(c.pump,"Pumpe"):nothing}
          ${states[c.supply]||states[c.back]?html`<span class="hs-flow"><span title="Vorlauf">VL <b>${temp(flow.supply)}</b></span>
            <span title="Rücklauf">RL <b>${temp(flow.back)}</b></span></span>`:nothing}
          ${live?html`<small>${display(watts," "+unit)} aktuell</small>`:nothing}
        </button>`;
      })}</div>`:nothing}
    ${stores.length?html`<h3>Speicher <span>${stores.length}</span></h3>`:nothing}
    ${stores.map(({target:t,layers,lines,pumps})=>{
      const info=t.tank?.infoCard;
      const delta=pipeValues(states,info?.supply,info?.return).delta;
      const local=pumps.filter(p=>!assigned.has(p.id));
      return html`<button class="hs-store" @click=${()=>o.openCollector(t)}>
        <span class="hs-title"><b>${t.name}</b><span aria-hidden="true">›</span></span>
        ${t.planName && !t.name.toLowerCase().includes(t.planName.toLowerCase())?html`<small>${t.planName}</small>`:nothing}
        ${layers.length?values(layers):nothing}
        ${lines.length?values(lines,lines.length===2?delta:null):nothing}
        ${local.map(p=>status(p.id,p.label))}
      </button>`;
    })}
    ${other.length?html`<h3>Pumpen</h3>${other.map(p=>status(p.id,p.label))}`:nothing}
    ${sources.length?html`<details><summary>Wärmequellen · ${sources.length}</summary>${sources.map(t=>o.row(t))}</details>`:nothing}
    ${rooms.length?html`<details><summary>Thermostate · ${rooms.length}</summary>${rooms.map(t=>o.row(t))}</details>`:nothing}
    ${!circuits.length&&!stores.length&&!other.length?html`<p>Keine Speicher oder Wärmezähler in dieser Ansicht. Einzelne Geräte findest du über die Suche.</p>`:nothing}
  </div>`;
}
const styles=css`
  .hs-heat-summary{font-size:13px;line-height:1.3;overflow-wrap:anywhere;padding:0 2px}
  .hs-heat-summary small,.hs-flow{font-size:11.5px;color:var(--soft)}
  .hs-circuits{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
  .hs-heat-summary .hs-store,.hs-heat-summary .hs-meter{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;
    background:var(--hs-raised,#ffffff08);border:1px solid var(--line);border-radius:15px;width:100%;gap:5px;text-align:left;padding:11px 12px;margin:0 0 6px;color:var(--fg)}
  .hs-heat-summary .hs-meter{padding:10px 5px;align-items:center;text-align:center;margin:0}
  .hs-heat-summary .hs-meter:only-child{grid-column:1/-1}
  .hs-heat-summary .hs-meter:disabled{cursor:default;opacity:1}
  .hs-heat-summary button:enabled:hover{background:var(--selected);color:var(--fg)}
  .hs-gauge{position:relative;width:min(100%,118px);display:block}
  .hs-gauge svg{display:block;width:100%;height:auto}
  .hs-gauge strong{position:absolute;inset:auto 0 0;font-size:clamp(12px,5.3cqw,18px);line-height:1.1;white-space:nowrap}
  .hs-kwh{font-size:12px;font-weight:600;color:var(--meter)}
  .hs-title,.hs-flow{display:flex;align-items:center;justify-content:space-between;gap:5px}
  .hs-title b{font-size:14px}.hs-title>span{color:var(--soft);font-size:18px;line-height:1}
  .hs-flow{flex-wrap:wrap;justify-content:center;gap:3px 8px}
  .hs-flow span{white-space:nowrap}.hs-flow b{color:var(--fg)}
  .hs-values{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(60px,100%),1fr));gap:6px;border-top:1px solid var(--line);padding-top:6px}
  .hs-values span{display:grid;gap:1px;align-content:start}.hs-values b{font-size:14px;font-weight:550}
  .hs-pump{display:flex;align-items:center;gap:6px;color:var(--soft);font-size:12px;line-height:1.5}
  .hs-pump i{flex:none;background:currentColor;opacity:.6;width:6px;height:6px;border-radius:50%}
  .hs-pump[data-state=on]{color:var(--hs-on,var(--accent))}.hs-pump[data-state=on] i{opacity:1;box-shadow:0 0 7px currentColor}
  .hs-meter .hs-pump{padding-top:6px;border-top:1px solid var(--line);width:100%;justify-content:center}
  .hs-heat-summary details{border-top:1px solid var(--line);margin-top:8px}
  .hs-heat-summary summary{cursor:pointer;color:var(--soft);padding:14px 3px;font-weight:500}
  @container sidebar (max-width:231px){.hs-circuits{grid-template-columns:1fr}.hs-meter .hs-gauge strong{font-size:16px}}
`;
export const heatPanel={styles,render};
