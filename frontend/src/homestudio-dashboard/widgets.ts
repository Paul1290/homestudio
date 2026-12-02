import { css, html, LitElement, nothing } from "lit";
import type { HomeAssistant } from "../types.ts";
import { weatherEntity } from "../weather.ts";
import type { Widget } from "./model.ts";

const conditions: Record<string,[string,string]> = {
  sunny:["weather-sunny","Sonnig"],"clear-night":["weather-night","Klare Nacht"],
  partlycloudy:["weather-partly-cloudy","Teilweise bewölkt"],cloudy:["weather-cloudy","Bewölkt"],
  rainy:["weather-rainy","Regen"],pouring:["weather-pouring","Starkregen"],snowy:["weather-snowy","Schnee"],
  "snowy-rainy":["weather-snowy-rainy","Schneeregen"],fog:["weather-fog","Nebel"],
  hail:["weather-hail","Hagel"],lightning:["weather-lightning","Gewitter"],
  "lightning-rainy":["weather-lightning-rainy","Gewitter mit Regen"],windy:["weather-windy","Windig"],
  "windy-variant":["weather-windy-variant","Windig"],exceptional:["alert-outline","Außergewöhnlich"]
};
export function weatherWidget(hass:HomeAssistant|undefined,w:Widget) {
  const id=hass && (w.entityId || weatherEntity(hass));
  const state=id && hass?.states[id];
  const attrs=state && state.attributes || {};
  const [icon,label]=conditions[state && state.state || ""]??["weather-cloudy-alert","Keine Wetterdaten"];
  const fmt=(v:unknown,unit:unknown)=>typeof v==="number"?`${v.toLocaleString("de-DE",{maximumFractionDigits:1})} ${String(unit??"")}`:"–";
  return html`<div class="widget-content weather-card">
    ${w.showTitle!==false?html`<small>${w.title}</small>`:nothing}
    <div class="weather-main"><ha-icon icon=${"mdi:"+icon}></ha-icon><div><div class="widget-value">${fmt(attrs.temperature,attrs.temperature_unit??"°C")}</div><span>${label}</span></div></div>
    <div class="weather-meta">${typeof attrs.humidity==="number"?html`<span><ha-icon icon="mdi:water-percent"></ha-icon>${fmt(attrs.humidity,"%")}</span>`:nothing}${typeof attrs.wind_speed==="number"?html`<span><ha-icon icon="mdi:weather-windy"></ha-icon>${fmt(attrs.wind_speed,attrs.wind_speed_unit)}</span>`:nothing}</div>
  </div>`;
}

type NativeCard=HTMLElement & {hass?:HomeAssistant;setConfig(config:Record<string,unknown>):void};
type Helpers={createCardElement(config:Record<string,unknown>):NativeCard|Promise<NativeCard>};
/** Real HA cards via Lovelace helpers. Configuration is authored by an administrator. */
export class StudioNativeCard extends LitElement {
  static properties={hass:{attribute:false},config:{attribute:false},_error:{state:true}};
  declare hass:HomeAssistant; declare config:Record<string,unknown>; private declare _error:string;
  private card?:NativeCard;private key="";private generation=0;
  constructor(){super();this._error="";}
  protected render(){return html`<div class="native-host"></div>${this._error?html`<p>${this._error}</p>`:nothing}`;}
  protected updated(){
    if(this.card)this.card.hass=this.hass;
    const key=JSON.stringify(this.config);
    if(key!==this.key){this.key=key;void this.build();}
  }
  disconnectedCallback(){this.generation++;this.key="";this.card=undefined;super.disconnectedCallback();}
  private async build(){
    const seq=++this.generation;this._error="";
    const host=this.renderRoot.querySelector(".native-host");
    if(!host)return;host.replaceChildren();this.card=undefined;
    try{
      const loader=(window as Window & {loadCardHelpers?:()=>Promise<Helpers>}).loadCardHelpers;
      if(!loader)throw new Error("Home Assistant Karten-Helfer nicht verfügbar. Öffne einmal ein normales HA-Dashboard.");
      const helper=await loader();const card=await helper.createCardElement(this.config);
      if(seq!==this.generation||!this.isConnected)return;
      this.card=card;card.hass=this.hass;host.append(card);
    }catch(e){if(seq===this.generation)this._error=String((e as Error).message??e);}
  }
  static styles=css`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-background:transparent}p{padding:10px;color:#ffadad}`;
}
if(!customElements.get("neonplan3d-studio-native"))customElements.define("neonplan3d-studio-native",StudioNativeCard);
