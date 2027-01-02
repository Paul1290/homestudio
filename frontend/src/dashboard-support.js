// Dashboard widget components and shared metadata, migrated from the shipped runtime.
// Inject dependencies to share the implementation between transitional and future built bundles.
function defineDashboardSupport({ LitElement: ne, html: f, css: se, nothing: y, weatherEntity: Ne, icon: hs40Icon }) {
  var W_ = { sunny: ["weather-sunny", "Sonnig"], "clear-night": ["weather-night", "Klare Nacht"], partlycloudy: ["weather-partly-cloudy", "Teilweise bew\xF6lkt"], cloudy: ["weather-cloudy", "Bew\xF6lkt"], rainy: ["weather-rainy", "Regen"], pouring: ["weather-pouring", "Starkregen"], snowy: ["weather-snowy", "Schnee"], "snowy-rainy": ["weather-snowy-rainy", "Schneeregen"], fog: ["weather-fog", "Nebel"], hail: ["weather-hail", "Hagel"], lightning: ["weather-lightning", "Gewitter"], "lightning-rainy": ["weather-lightning-rainy", "Gewitter mit Regen"], windy: ["weather-windy", "Windig"], "windy-variant": ["weather-windy-variant", "Windig"], exceptional: ["alert-outline", "Au\xDFergew\xF6hnlich"] };
  function hsStudioForecastRange(rows) {
    const values = rows.flatMap((r) => [r.temperature, r.templow]).filter(Number.isFinite);
    const min = values.length ? Math.min(...values) : 0, max = values.length ? Math.max(...values) : 1;
    return { min, span: Math.max(1, max - min) };
  }
  function hsStudioWeatherIcon(condition) {
    return W_[condition]?.[0] ?? "weather-cloudy-alert";
  }
  function hsStudioWeatherTone(condition) {
    return /sunny|partlycloudy/.test(condition ?? "") ? "sun" : /rain|lightning|hail/.test(condition ?? "") ? "rain" : /snow/.test(condition ?? "") ? "snow" : "cloud";
  }
  class HsStudioWeather extends ne {
    static properties = { hass: { attribute: false }, widget: { attribute: false }, _forecasts: { state: true }, _day: { state: true } };
    constructor() {
      super();
      this._forecasts = {};
      this._key = "";
      this._generation = 0;
      this._unsubs = [];
    }
    connectedCallback() {
      super.connectedCallback();
      this.requestUpdate();
    }
    disconnectedCallback() {
      this.stopForecasts();
      super.disconnectedCallback();
    }
    stopForecasts() {
      this._generation++;
      for (const unsub of this._unsubs) Promise.resolve().then(() => unsub()).catch(() => {
      });
      this._unsubs = [];
      this._key = "";
    }
    shouldUpdate(changed) {
      const old=changed.get("hass"),h=this.hass;
      if(changed.size!==1||!old||!h||!this._key||h.connection!==old.connection||
         h.language!==old.language||h.config?.time_zone!==old.config?.time_zone)return true;
      const id=this.widget?.entityId||Ne(h);
      return id!==(this.widget?.entityId||Ne(old))||h.states?.[id]!==old.states?.[id];
    }
    updated() {
      const id = this.widget?.entityId || this.hass && Ne(this.hass), conn = this.hass?.connection, state = id && this.hass?.states?.[id];
      if (!id || !conn || !state) {
        if (this._key) this.stopForecasts();
        if (Object.keys(this._forecasts).length) this._forecasts = {};
        return;
      }
      const features = Number(state.attributes?.supported_features ?? 0);
      const key = id + ":" + features;
      if (key === this._key && conn === this._conn) return;
      this.stopForecasts();
      this._conn = conn;
      this._key = key;
      this._day = "";
      this._forecasts = {};
      const generation = this._generation;
      for (const [kind, bit] of [["daily", 1], ["hourly", 2]]) {
        if (features && !(features & bit)) continue;
        Promise.resolve().then(() => conn.subscribeMessage((event) => {
          if (generation === this._generation && this.isConnected) {
            const rows = event?.forecast ?? event?.event?.forecast;
            if (Array.isArray(rows)) this._forecasts = { ...this._forecasts, [kind]: rows };
          }
        }, { type: "weather/subscribe_forecast", entity_id: id, forecast_type: kind })).then((unsub) => {
          if (generation !== this._generation || !this.isConnected) {
            return unsub();
          }
          this._unsubs.push(unsub);
        }).catch(() => {
        });
      }
    }
    render() {
      const e = this.widget ?? {}, id = e.entityId || this.hass && Ne(this.hass), state = id && this.hass?.states?.[id], a = state?.attributes ?? {}, condition = state?.state ?? "", locale = this.hass?.language || "de", unit = a.temperature_unit ?? "\xB0C", fmt = (n, suffix = "\xB0") => Number.isFinite(n) ? Math.round(n) + suffix : "\u2013", icon = (c) => customElements.get("ha-icon") ? f`<ha-icon class=${"wx-icon " + hsStudioWeatherTone(c)} icon=${"mdi:" + hsStudioWeatherIcon(c)}></ha-icon>` : f`<span class="wx-icon symbol">${hs40Icon(/rain|pour|hail|lightning/.test(c) ? "rain" : c === "sunny" ? "sun" : "cloud")}</span>`;
      const timeZone=this.hass?.config?.time_zone;
      const local=new Intl.DateTimeFormat("sv-SE",{timeZone});
      const dateOnly=d=>/^\d{4}-\d{2}-\d{2}$/.test(d);
      const key=d=>d&&Number.isFinite(Date.parse(d))?dateOnly(d)?d:local.format(new Date(d)):"";
      const when=(d,options)=>new Date(d).toLocaleString(locale,{...options,timeZone:dateOnly(d)?"UTC":timeZone});
      const daily=(this._forecasts.daily??[]).filter(r=>key(r?.datetime)).slice(0,7), range=hsStudioForecastRange(daily);
      const selected=daily.find(r=>key(r.datetime)===this._day), data=selected??a;
      const hours=(this._forecasts.hourly??[]).filter(r=>key(r?.datetime));
      const hourly=selected?hours.filter(r=>key(r.datetime)===this._day):hours.slice(0,6);
      const weather=selected?selected.condition:condition;
      const choose=day=>{this._day=day;this.renderRoot.querySelector(".wx-card").scrollTop=0;};
      return f`<section class="wx-card">
        ${selected?f`<header><b>${when(selected.datetime,{weekday:"long",day:"numeric",month:"long"})}</b><button @click=${()=>choose("")}>Jetzt</button></header>`:
          e.showTitle!==false?f`<header><span>WETTER</span><span class="live"><i></i> Live</span></header>`:y}
        <div class="current" aria-live="polite">${icon(weather)}<div class="reading"><strong>${fmt(data.temperature)}</strong>
          <span>${W_[weather]?.[1]??"Keine Wetterdaten"} ${unit!=="°C"?unit:""}</span></div></div>
        <div class="meta">
          ${selected&&Number.isFinite(data.templow)?f`<span>Tief ${fmt(data.templow)}</span>`:y}
          ${Number.isFinite(data.precipitation_probability)?f`<span>Niederschlagsrisiko ${data.precipitation_probability} %</span>`:y}
          ${Number.isFinite(data.precipitation)?f`<span>Niederschlag ${data.precipitation} ${a.precipitation_unit??""}</span>`:y}
          ${Number.isFinite(data.humidity)?f`<span>Feuchte ${Math.round(data.humidity)} %</span>`:y}
          ${Number.isFinite(data.wind_speed)?f`<span>Wind ${data.wind_speed} ${a.wind_speed_unit??""}</span>`:y}
        </div>
        ${hourly.length?f`<div class="forecast hourly"><div class="section-title">${selected?"Stundenverlauf":"Nächste Stunden"}</div>
          <div class="hours">${hourly.map(r=>f`<div><span>${when(r.datetime,{hour:"2-digit",minute:"2-digit"})}</span>${icon(r.condition)}<b>${fmt(r.temperature)}</b></div>`)}</div></div>`:y}
        ${daily.length?f`<div class="forecast daily"><div class="section-title">Tagesvorhersage</div>${daily.map((r) => {
        const hi = r.temperature, lo = r.templow, has = Number.isFinite(hi) && Number.isFinite(lo), low = Math.min(lo, hi), high = Math.max(lo, hi), start = has ? Math.max(0, Math.min(100, (low - range.min) / range.span * 100)) : 0, width = has ? Math.max(0, Math.min(100 - start, (high - low) / range.span * 100)) : 0;
        return f`<button class="day" aria-pressed=${r===selected} @click=${()=>choose(r===selected?"":key(r.datetime))}><span>${when(r.datetime, { weekday: "short",day:"numeric" })}</span>${icon(r.condition)}<b class="low">${fmt(lo)}</b><div class="track">${has ? f`<i style=${"left:" + start + "%;width:" + width + "%"}></i>` : y}</div><b>${fmt(hi)}</b></button>`;
      })}</div>` : y}</section>`;
    }
    static styles = se`
 :host{display:block;width:100%;height:100%;min-width:0;container-type:size;color:inherit;font-family:inherit}
 *{box-sizing:border-box}.wx-card{height:100%;overflow:auto;scrollbar-width:thin;scrollbar-color:#ffffff20 transparent;padding:clamp(10px,4cqw,20px);display:flex;flex-direction:column;gap:10px;font-size:calc(12px * var(--studio-font,1));font-variant-numeric:tabular-nums}
 header{display:flex;justify-content:space-between;align-items:center;color:#b8c5d2;font-size:.86em;font-weight:650;letter-spacing:.04em;gap:8px;flex-wrap:wrap}.live{display:flex;align-items:center;gap:5px;font-size:.85em;letter-spacing:0;font-weight:500}.live i{width:5px;height:5px;border-radius:50%;background:#75cbbb}
 .wx-card>*{flex:none;min-width:0}
 header b,.reading>span,.meta span{overflow-wrap:anywhere;min-width:0}
 .current{display:flex;align-items:center;gap:clamp(10px,5cqw,22px)}.current>.wx-icon{--mdc-icon-size:clamp(32px,24cqw,88px);flex:none;filter:drop-shadow(0 3px 8px #0002)}.reading{min-width:0;display:grid;gap:2px}.reading strong{font-size:calc(clamp(25px,19cqw,68px) * var(--studio-font,1));font-weight:550;letter-spacing:-.055em;line-height:1}.reading>span{font-size:.98em;color:#c3d0db;line-height:1.3}
 .wx-icon{color:#d2e0ed}.wx-icon.sun{color:#f3cb78}.wx-icon.rain{color:#8ac6e8}.wx-icon.snow{color:#d1efff}.meta{display:flex;flex-wrap:wrap;gap:6px 12px;color:#aabaca}.meta:empty{display:none}.meta span{display:flex;align-items:center;gap:4px}.meta ha-icon{--mdc-icon-size:15px}
 .forecast{border-top:1px solid #ffffff13;padding-top:9px;min-width:0}.section-title{font-size:.82em;letter-spacing:.7px;color:#aabaca;margin-bottom:8px}.hours{display:flex;overflow-x:auto;scrollbar-width:thin;padding-bottom:5px;gap:3px}.hours>div{display:grid;justify-items:center;gap:5px;min-width:max-content;flex:0 0 max(46px,calc((100% - 15px)/6));white-space:nowrap}.hours span{color:#b4c1ce;font-size:.84em}.hours ha-icon{--mdc-icon-size:clamp(15px,9cqw,28px)}b{font-weight:600}.day{display:grid;align-items:center;gap:6px}.day>span{color:#c6d1dc}.day ha-icon{--mdc-icon-size:18px}.day b{text-align:right}.low{color:#a1b6cb}.track{height:6px;border-radius:99px;background:#ffffff0e;position:relative;overflow:hidden}.track i{position:absolute;height:100%;border-radius:99px;background:linear-gradient(90deg,#82b9de,#87cdbb,#eed092)}
 button{font:inherit;color:inherit;border:0;background:none;border-radius:10px;cursor:pointer;padding:5px}
 button:hover,button[aria-pressed=true],header button{background:var(--hs-raised,#ffffff14);color:var(--hs-accent,#99edd0)}
 header button{padding:8px 14px;letter-spacing:normal}
 .day{width:100%;grid-template-columns:5.4em 20px 2.5em minmax(0,1fr) 2.5em;text-align:left;min-height:40px}
 .day>span:first-child{overflow-wrap:anywhere}
 @container(max-width:255px){.day{grid-template-columns:1fr 20px auto auto;padding-inline:0}.track{display:none}}
 @container(max-width:185px){.day{grid-template-columns:1fr auto auto}.day .wx-icon{display:none}.current{flex-wrap:wrap}}
 @container(min-width:380px){.wx-card{font-size:15px}.day{min-height:44px}}
 @container(max-height:150px){.wx-card{gap:5px}.forecast{display:none}.current>.wx-icon{--mdc-icon-size:clamp(28px,14cqh,48px)}.reading strong{font-size:calc(clamp(22px,25cqh,40px) * var(--studio-font,1))}}@container(max-width:150px){.meta{display:none}.current{gap:5px}.reading strong{font-size:calc(28px * var(--studio-font,1))}.day{gap:2px}}

 :host{font:400 14px/1.4 var(--primary-font-family,system-ui,sans-serif);--w-text:var(--hs-soft,#b8c5d2)}
 :host :is(header,.meta,.section-title,.reading span,.hours span){color:var(--w-text)}
 :host .live i{background:var(--hs-accent,#99edd0)}
 :host .forecast{border-color:var(--hs-line,#ffffff20)}
 :host .current .wx-icon{color:var(--hs-accent,#99edd0)}
 .wx-icon svg{height:100%;width:100%;display:block}
 :host([compact]) .wx-card{justify-content:center;gap:clamp(6px,6cqh,18px);padding:clamp(8px,8cqw,28px);overflow:hidden}
 :host([compact]) .current{gap:clamp(8px,5cqw,24px)}
 :host([compact]) .reading strong{font-size:clamp(24px,min(18cqw,33cqh),60px);letter-spacing:-.04em}
 :host([compact]) .forecast{display:none}
 :host([compact]) .wx-icon{color:var(--hs-accent);--mdc-icon-size:clamp(28px,min(21cqw,35cqh),72px)}
 .wx-icon.symbol{width:var(--mdc-icon-size,18px);height:var(--mdc-icon-size,18px);display:inline-flex}
 @container(max-height:165px){:host([compact]) .meta{display:none}}
 @container(max-height:122px){:host([compact]) header{display:none}:host([compact]) .wx-card{padding:8px}}
 @container(max-height:76px){:host([compact]) .reading span{display:none}}
 @container(max-width:128px){:host([compact]) .wx-icon{display:none}}


 `;
  }
  customElements.get("homestudio-studio-weather") || customElements.define("homestudio-studio-weather", HsStudioWeather);
  var Za = class extends ne {
    static properties = { hass: { attribute: false }, config: { attribute: false }, _error: { state: true } };
    card;
    key = "";
    generation = 0;
    constructor() {
      super(), this._error = "";
    }
    render() {
      return f`<div class="native-host"></div>${this._error ? f`<p>${this._error}</p>` : y}`;
    }
    updated() {
      this.card && (this.card.hass = this.hass);
      let e = JSON.stringify(this.config);
      e !== this.key && (this.key = e, this.build());
    }
    connectedCallback() {
      super.connectedCallback();
      this.requestUpdate();
    }
    disconnectedCallback() {
      this.generation++;
      this.key = "";
      this.card = undefined;
      this.renderRoot.querySelector(".native-host")?.replaceChildren();
      super.disconnectedCallback();
    }
    async build() {
      let e = ++this.generation;
      this._error = "";
      let t = this.renderRoot.querySelector(".native-host");
      if (t) {
        t.replaceChildren(), this.card = void 0;
        try {
          let n = window.loadCardHelpers;
          if (!n) throw new Error("Home Assistant Karten-Helfer nicht verf\xFCgbar. \xD6ffne einmal ein normales HA-Dashboard.");
          let r = await (await n()).createCardElement(this.config);
          if (e !== this.generation || !this.isConnected) return;
          this.card = r, r.hass = this.hass, t.append(r);
        } catch (n) {
          e === this.generation && (this._error = String(n.message ?? n));
        }
      }
    }
    static styles = se`:host{display:block;width:100%;height:100%;overflow:auto}.native-host{min-height:100%;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-border-radius:16px;--ha-card-background:transparent;--card-background-color:transparent;--primary-text-color:var(--studio-fg,#e4eefb);--secondary-text-color:#aabaca;--divider-color:#ffffff16;--primary-color:#8ec9d9;--mdc-theme-primary:#8ec9d9;--input-fill-color:#ffffff08;--mdc-text-field-fill-color:#ffffff08}p{padding:10px;color:#ffadad}`;
  };
  customElements.get("homestudio-studio-native") || customElements.define("homestudio-studio-native", Za);
  function dm(o, e, t) {
    return t === "desktop" || t === "tablet" || t === "phone" ? t : o === "auto" ? e : o ?? "tablet";
  }
  function cm(o, e, t) {
    return Number.isFinite(o) && t > e ? Math.max(0, Math.min(100, (o - e) / (t - e) * 100)) : 0;
  }
  function hm(o) {
    let e = JSON.parse(o);
    if (!e || typeof e != "object" || Array.isArray(e) || typeof e.type != "string" || !e.type) throw new Error("Eine Karten-Konfiguration mit type ist erforderlich.");
    if (/dashboard-card|dashboard-panel/.test(String(e.type))) throw new Error("Dashboard kann sich nicht selbst enthalten.");
    return e;
  }
  var mm = [["building", "3D-Geb\xE4ude"], ["clock", "Uhr"], ["weather", "Wetter"], ["sensor", "Messwert"], ["text", "Text"], ["navigation", "Navigation"], ["entities", "Entit\xE4ten"], ["gauge", "Anzeige / Gauge"], ["chart", "Verlauf"], ["ha-card", "Eigene HA-Karte"], ["settings", "3D-Steuerung"]], N_ = [["weather", "Animiertes Wetter", true], ["surroundings", "Umgebung / Karte", true], ["explode", "Etagen auseinanderziehen", false], ["room_names", "Raum- und Etagennamen", true], ["floor_thumbs", "Etagenbilder", false], ["controls", "3D-Bedienelemente", false], ["room_panel", "Raum-Detailpanel", true], ["roof_fade", "Dach beim Zoomen ausblenden", true], ["angle_lock", "Kamerawinkel sperren", false], ["view_only", "Nur ansehen", true], ["energy", "Energie anzeigen", false], ["flows", "Energiefl\xFCsse", false], ["walk", "Rundgang", false], ["marker_names", "Ger\xE4tenamen", false]], um = { building: "home-city-outline", sidebar: "dock-left", clock: "clock-outline", weather: "weather-partly-cloudy", sensor: "thermometer", text: "format-text", navigation: "arrow-right-bold-box-outline", entities: "format-list-bulleted", gauge: "gauge", chart: "chart-line", "ha-card": "card-outline", settings: "tune-variant" }, pm = (o) => mm.find(([e]) => e === o)?.[1] ?? o, Ya = () => "w_" + Math.random().toString(36).slice(2, 12), gr = (o) => String(o?.message ?? o?.error?.message ?? o), B_ = (o) => o.callWS({ type: "homestudio/dashboard/get" }), Qa = class extends ne {
    static properties = { hass: { attribute: false }, widget: { attribute: false }, _height: { state: true } };
    observer;
    key = "";
    constructor() {
      super(), this._height = 420;
    }
    connectedCallback() {
      super.connectedCallback(), this.observer = new ResizeObserver(() => {
        let e = Math.floor(this.clientHeight);
        e > 100 && (this._height = e);
      }), this.observer.observe(this);
    }
    disconnectedCallback() {
      this.observer?.disconnect(), super.disconnectedCallback();
    }
    render() {
      return f`<homestudio-card .hass=${this.hass}></homestudio-card>`;
    }
    updated() {
      let e = this.widget, t = this.renderRoot.querySelector("homestudio-card");
      if (!e || !t?.setConfig) return;
      let n = { type: "custom:homestudio-card", plan: e.planId || "main", floor: e.floorId || void 0, rooms: e.roomIds?.length ? e.roomIds : void 0, roof: e.showRoof !== false, plain: e.showFurniture === false, explode: false, height: Math.max(101, this._height - 2), controls: false, central: false, walk: false, fullscreen_button: false, household_card: false, energy: false, room_panel: true, room_names: true, floor_thumbs: false, floor_navigation: true, view_only: true, roof_fade: true, ...e.view, idle_return: e.view?.idle_return ?? 300, studio_start_floor: e.view?.start_floor ?? null, weather: e.view?.weather !== false, studio_weather: true }, i = JSON.stringify(n);
      i !== this.key && (t.setConfig(n), this.key = i);
    }
    static styles = se`:host{position:relative;display:block;width:100%;height:100%;overflow:hidden;--ha-card-border-width:0px;--ha-card-border-radius:0px;--ha-card-background:transparent}homestudio-card{display:block;height:100%}`;
  };
  customElements.get("homestudio-studio-building") || customElements.define("homestudio-studio-building", Qa);
  return { forecastRange: hsStudioForecastRange, weatherNames: W_, loadLayout: B_, errorText: gr, resolveProfile: dm, gaugePercent: cm, parseCardConfig: hm, widgetId: Ya, widgetTitle: pm, widgetKinds: mm, widgetIcons: um, viewFlags: N_ };
}
export {
  defineDashboardSupport
};
